// Writes wireframe version 4: a presentation copy of version 2.
// It READS the pages in v2 and never writes to v1, v2, v3 or index.html. It writes only *.html inside v4.
// Same 20 pages, same layout, same links. Removed: the grey "Wireframe note" strip and the small SAMPLE tags.
// Applied: the reviewed wording. The strip's "Go to" links that no control on the page leads to are kept
// in one folded "Other states" list at the foot of the page. Also removed, on the lead's judgment for the
// presentation: the working-draft wording on page 20, in the not-wired note, under Recent Activity and in
// the tab titles.
//
//   node project/wireframes/_generator/build-v4.mjs                 refuses if v4 already has pages
//   node project/wireframes/_generator/build-v4.mjs --overwrite-v4  rewrites v4 (never once the owner has seen v4)
//
// It never writes notes.md. Every wording rule below is counted, and the run stops if an old wording is left.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = join(ROOT, "v2");
const OUT = join(ROOT, "v4");
const OVERWRITE = process.argv.includes("--overwrite-v4");

const FOOT_LINE = "SAMPLE content: names, dates and prices are examples.";

// Added after v2's own style. Nothing in v2's layout rules is edited, with one exception that keeps the
// page the same height: the 140px of white under the content is split into 40px above the foot and 100px
// under it, so the notice at the bottom left never sits on the foot.
const CSS_ADD = `details.fold.inline>summary::after{content:none}
details.fold.inline>summary{text-decoration:underline}
details.fold.inline[open]>summary .closed,details.fold.inline:not([open])>summary .opened{display:none}
.page{padding-bottom:40px}
.foot{width:1440px;padding:0 60px;margin:0 0 100px;font-size:12px;color:#555}
.foot .in{position:relative;z-index:45;display:inline-block;background:#fff;padding:4px 8px;margin-left:-8px;max-width:820px}
.foot summary{cursor:pointer}
.foot details p{margin-top:4px}
.foot .in>p{margin-bottom:4px}
.exit:target p::after{content:" (the one you pressed)";font-size:12px}
`;

// Page 20, rewritten as a plain page (the lead's wording, 2026-11-27). Each line keeps the anchor that
// the buttons on the other pages land on.
const EXITS = [
  ["build-new-itinerary", "Build New Itinerary", "opens the itinerary builder."],
  ["import-booking", "Import Booking", "opens the booking import."],
  ["share-client-portal", "Share Client Portal", "opens sharing for the client portal."],
  ["edit-itinerary", "Edit Itinerary", "opens the itinerary."],
  ["copy-to-builder", "Copy to Builder", "opens the builder with a copy of the itinerary."],
  ["client-details", "Client Details", "opens the client's details."],
];
const LEAVES = `<h1>This step leaves the client page</h1>
<p class="lede">Not part of this prototype.</p>
${EXITS.map(([id, label, text]) => `<section class="exit" id="${id}"><p><b>${label}</b> ${text}</p></section>`).join("\n")}
<p><a class="btn main" href="$1" data-back>Back to the client page</a></p>`;

// [name, pattern, replacement]. Each is counted per page; a rule that matches nowhere in the whole set stops the run.
const RULES = [
  ["title says v4", /<title>v2: /g, "<title>v4: "],
  ["title of the failed load", /<title>v4: Opportunities could not be loaded /g, "<title>v4: Couldn't load the opportunities "],
  ["style: SAMPLE tag rule removed", /^\.sample\{[^\n]*\n/gm, ""],
  ["style: strip rule removed", /^\.wf\{[^\n]*\n/gm, ""],
  ["style: notice SAMPLE rule removed", /^\.notice \.sample\{[^\n]*\n/gm, ""],
  ["style: v4 rules added", /<\/style>/g, `${CSS_ADD}</style>`],
  ["SAMPLE tags removed", / ?<span class="sample"(?: title="[^"]*")?>SAMPLE<\/span>/g, ""],
  ["Other versions -> Other itineraries", />Other versions \((\d+)\)</g, ">Other itineraries ($1)<"],
  ["All facts -> Show Details / Hide Details", /<summary>All facts<\/summary>/g, '<summary><span class="closed">Show Details</span><span class="opened">Hide Details</span></summary>'],
  ["(assigned now) -> · Current", /<small>\(assigned now\)<\/small>/g, "· <small>Current</small>"],
  ["title: (wireframe) dropped", / \(wireframe\)<\/title>/g, "</title>"],
  ["style: Recent Activity note rule removed", /^\.wfline\{[^\n]*\n/gm, ""],
  ["Recent Activity: As today, unchanged. removed", /<p class="small muted wfline">As today, unchanged\.<\/p>/g, ""],
  ["not-wired note: new opening words", /"Wireframe note: this is not wired on this page\. "/g, '"This is not part of this prototype. "'],
  ["not-wired note: It is wired on/for -> It works on/for", /data-unwired="It is wired (on|for) /g, 'data-unwired="It works $1 '],
  [
    "not-wired note on New Opportunity",
    /data-unwired="The dialog is drawn on the main sample client, Claire Whitman\."/g,
    'data-unwired="It works on Claire Whitman\'s page."',
  ],
  [
    "page 20 rewritten as a plain page",
    /<h1>The journey leaves the client page here<\/h1>[\s\S]*?<p><a class="btn main" href="([^"]+)" data-back>Back<\/a><\/p>/g,
    LEAVES,
  ],
  ["Make Lead -> Make This the Lead", /data-focus>Make Lead<\/a>/g, "data-focus>Make This the Lead</a>"],
  ["Lead now -> Current lead", /<dt>Lead now<\/dt>/g, "<dt>Current lead</dt>"],
  ["Choose a new lead -> Make [itinerary] inactive?", /<h2 id="dt">Choose a new lead<\/h2>/g, '<h2 id="dt">Make Botswana Adventure inactive?</h2>'],
  [
    "line under it: choose which itinerary becomes the lead",
    /<p><b>Botswana Adventure<\/b> is the lead\. When it is made inactive, another itinerary takes its place\.<\/p>/g,
    "<p><b>Botswana Adventure</b> is the current lead. Choose which itinerary becomes the lead.</p>",
  ],
  ["Name -> Opportunity name (new dialog)", /<label for="opp-name">Name<\/label>/g, '<label for="opp-name">Opportunity name</label>'],
  ["A name is needed. -> Enter a name for this opportunity.", /A name is needed\./g, "Enter a name for this opportunity."],
  [
    "failed lead message",
    /<b>The lead was not changed\.<\/b> Nothing on the page has changed\./g,
    "<b>Couldn't make this the lead.</b> Nothing was changed. Try again.",
  ],
  ["failed load message", /<p><b>The opportunities could not be loaded\.<\/b><\/p>/g, "<p><b>Couldn't load the opportunities.</b> Try again.</p>"],
  ["Copy of ... dropped", /<p class="small">Copy of [^<]*<\/p>/g, ""],
  ["Recent Activity time", /11\/2 at 1:09:00PM/g, "2 Nov 2026 at 1:09 PM"],
  ["client header: small Client Details link removed", /<div class="chead"><p class="small"><a href="[^"]*#client-details">Client Details<\/a><\/p>/g, '<div class="chead">'],
  ["client header: the word Email removed", /(<\/h1>)<p>Email: /g, "$1<p>"],
  [
    "room box shortened",
    /<div class="room"><b>Room kept for what comes next\.<\/b>[^<]*<\/div>/g,
    '<div class="room"><b>Room kept for change proposals.</b></div>',
  ],
  ["top bar: label without not wired", /aria-label="Top bar, as today, not wired"/g, 'aria-label="Top bar, as today"'],
  ["top bar: words without not wired", /<small>Top bar as today, not wired<\/small>/g, "<small>Top bar as today</small>"],
];

// Old wordings that must not be left anywhere in a v4 page.
const LEFTOVER = [
  /class="wf"/,
  /Wireframe note, not part of the design/,
  /<b>Shows:<\/b>/,
  /<b>Picks/,
  /<b>Go to:<\/b>/,
  /class="sample"/,
  />SAMPLE</,
  /Other versions/,
  /All facts/,
  /assigned now/,
  /Make Lead/,
  /Lead now/,
  /Choose a new lead/,
  />Name</,
  /A name is needed/,
  /The lead was not changed/,
  /could not be loaded/,
  /Copy of /,
  /11\/2 at/,
  /Email:/,
  /Room kept for what comes next/,
  /as today, not wired/,
  /v2/,
  /Map 0/,
  /UN-/,
  /No source/,
  /stand-in/,
  /Wireframe note/,
  /\(wireframe\)/,
  /As today, unchanged/,
  /main sample client/,
  /main client/,
  /It is wired/,
  /is drawn/,
  /Start of this version/,
];

if (!existsSync(SRC)) throw new Error("v2 is missing: nothing to copy from.");
if (existsSync(OUT) && readdirSync(OUT).some((f) => f.endsWith(".html")) && !OVERWRITE) {
  console.log("v4: pages exist, not touched. A change to a version the owner has seen is a new folder.");
  process.exit(0);
}

const files = readdirSync(SRC).filter((f) => f.endsWith(".html")).sort();
const start = files[0];
const totals = Object.fromEntries(RULES.map((r) => [r[0], 0]));
const out = {};
const statesReport = {};

for (const file of files) {
  let html = readFileSync(join(SRC, file), "utf8");

  // 1. Take the strip out, keeping its "Go to" links.
  const strip = html.match(/<aside class="wf" aria-label="Wireframe note">[\s\S]*?<\/aside>\n/);
  if (!strip) throw new Error(`${file}: no strip found.`);
  const goTo = strip[0].match(/<p><b>Go to:<\/b> ([\s\S]*?)<\/p>/);
  const links = goTo ? [...goTo[1].matchAll(/<a href="([^"]+)">([^<]+)<\/a>/g)].map((m) => ({ href: m[1], label: m[2] })) : [];
  html = html.replace(strip[0], "");

  // 2. Wording and tags.
  for (const [name, pattern, replacement] of RULES) {
    const n = (html.match(pattern) || []).length;
    totals[name] += n;
    html = html.replace(pattern, replacement);
  }

  // 3. "Other states": a "Go to" link is kept when no control on the page leads to the same page.
  //    A way back to the first page is always kept. One link per destination.
  const led = new Set();
  for (const m of html.matchAll(/<a\b[^>]*\bhref="([^"#]+\.html)(?:#[^"]*)?"/g)) led.add(m[1]);
  for (const m of html.matchAll(/<form\b[^>]*\bdata-go="([^"#]+\.html)"/g)) led.add(m[1]);
  const kept = [];
  for (const l of links) {
    const target = l.href.split("#")[0];
    if (target === start || led.has(target)) continue;
    if (kept.some((k) => k.href.split("#")[0] === target)) continue;
    // v2 called this link "New Opportunity, drawn on the main client"; its own first page calls it "New Opportunity".
    kept.push({ href: l.href, label: l.label.replace(/, drawn on the main client$/, "") });
  }
  if (file !== start) kept.push({ href: start, label: "Back to the start" });
  statesReport[file] = kept.map((k) => `${k.label} -> ${k.href}`);

  const states = kept.length ? `<details class="states"><summary>Other states</summary><p>${kept.map((k) => `<a href="${k.href}">${k.label}</a>`).join(" · ")}</p></details>` : "";
  const foot = `<footer class="foot" aria-label="About this wireframe"><div class="in"><p>${FOOT_LINE}</p>${states}</div></footer>\n`;
  if (!html.includes("<script>")) throw new Error(`${file}: no script found to place the foot before.`);
  html = html.replace("<script>", `${foot}<script>`);

  // 4. Nothing old may be left.
  for (const bad of LEFTOVER) if (bad.test(html)) throw new Error(`${file}: old wording left: ${bad}`);
  if (!html.includes(FOOT_LINE)) throw new Error(`${file}: the foot line is missing.`);
  out[file] = html;
}

const unused = Object.entries(totals).filter(([, n]) => n === 0);
if (unused.length) throw new Error(`These rules matched nothing: ${unused.map((u) => u[0]).join("; ")}`);

mkdirSync(OUT, { recursive: true });
for (const [file, html] of Object.entries(out)) writeFileSync(join(OUT, file), html);

console.log(`v4: ${files.length} pages written from v2.`);
console.log("\nHow many times each rule applied, over all pages:");
for (const [name, n] of Object.entries(totals)) console.log(`  ${String(n).padStart(4)}  ${name}`);
console.log("\nOther states on each page:");
for (const [file, list] of Object.entries(statesReport)) console.log(`  ${file}\n    ${list.join("\n    ") || "(none)"}`);
