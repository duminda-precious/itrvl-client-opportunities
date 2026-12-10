// Writes the wireframe versions v1, v2 and v3 as plain HTML pages, one page per screen state.
// The pages it writes are the deliverable; this file only saves typing the same markup sixty times.
//
//   node project/wireframes/_generator/build.mjs            refuses to touch a version folder that exists
//   node project/wireframes/_generator/build.mjs --overwrite   rewrites the pages (never do this to a version the owner has seen)
//
// It writes only *.html inside v1, v2, v3. It never writes notes.md or index.html.
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OVERWRITE = process.argv.includes("--overwrite");

const esc = (s) => String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const SMP = '<span class="sample" title="Sample content, not from any source">SAMPLE</span>';

// ---------------------------------------------------------------------------
// Sample data. Agent names are today's six (facts #89). Everything else is SAMPLE.
// ---------------------------------------------------------------------------
const AGENTS = ["Test agent Zero", "Test agent One", "Test agent Two", "Test agent Three", "Test agent Four", "Test agent Five"];
const ME = "Test agent Two";

const A1 = { id: "a1", name: "Botswana Adventure", dates: "12 Mar to 22 Mar 2027", nights: "10 Nights", travelers: "2 Adults", status: "Quoted", ref: "274567", bagent: "Test agent Two", stays: "Abu, Wilderness King's Pool, Wilderness Little Mombo", supplier: "$24,300", margin: "$6,150", sell: "$30,450", invoiced: "$0" };
const A2 = { id: "a2", name: "Botswana Adventure with Victoria Falls", dates: "12 Mar to 25 Mar 2027", nights: "13 Nights", travelers: "2 Adults", status: "Quoted", ref: "773978", bagent: "Test agent Two", stays: "Matetsi Victoria Falls, Abu, Wilderness King's Pool, Wilderness Little Mombo", supplier: "$31,900", margin: "$8,050", sell: "$39,950", invoiced: "$0" };
const A3 = { id: "a3", name: "Botswana Adventure, shorter stay", dates: "14 Mar to 21 Mar 2027", nights: "7 Nights", travelers: "2 Adults", status: "Quoted", ref: "774014", bagent: "Test agent Two", stays: "Abu, Wilderness Little Mombo", supplier: "$17,400", margin: "$4,400", sell: "$21,800", invoiced: "$0" };
const A4 = { id: "a4", name: "Botswana Adventure, first draft", dates: "12 Mar to 20 Mar 2027", nights: "8 Nights", travelers: "2 Adults", status: "Quoted", ref: "111AAA", bagent: "Test agent One", stays: "Abu, Wilderness King's Pool", supplier: "$21,000", margin: "$5,300", sell: "$26,300", invoiced: "$0" };
const A1C = { ...A1, id: "a1c", name: "Botswana Adventure (copy)", ref: "", copyOf: "Botswana Adventure", isNew: true };
const B1 = { id: "b1", name: "A Wildlife Odyssey: Rwanda, South Africa and Seychelles", dates: "10 Aug to 28 Aug 2027", nights: "18 Nights", travelers: "2 Adults", status: "Confirmed", ref: "222BBB", bagent: "Test agent One", stays: "", supplier: "$62,400", margin: "$12,500", sell: "$74,900", invoiced: "$18,725" };
const C1 = { id: "c1", name: "Cape Town and the Winelands", dates: "1 Jun to 15 Jun 2025", nights: "14 Nights", travelers: "4 Adults, 1 Child", status: "Confirmed", ref: "640112", bagent: "Test agent Two", stays: "One&Only Cape Town, Client Own Stay in Cape Town", supplier: "$29,900", margin: "$6,650", sell: "$36,550", invoiced: "$36,550" };
const C2 = { id: "c2", name: "Cape Town and the Garden Route", dates: "1 Jun to 18 Jun 2025", nights: "17 Nights", travelers: "4 Adults, 1 Child", status: "Quoted", ref: "640105", bagent: "Test agent Two", stays: "One&Only Cape Town", supplier: "$35,200", margin: "$7,900", sell: "$43,100", invoiced: "$0" };
const C3 = { id: "c3", name: "Cape Town, first quote", dates: "1 Jun to 12 Jun 2025", nights: "11 Nights", travelers: "4 Adults, 1 Child", status: "Cancelled", ref: "640098", bagent: "Test agent Two", stays: "One&Only Cape Town", supplier: "$25,700", margin: "$5,700", sell: "$31,400", invoiced: "$0", cancelled: true };
const D1 = { id: "d1", name: "Botswana Adventure", dates: "14 Mar to 15 Mar 2020", nights: "1 Night", travelers: "2 Adults", status: "Confirmed", ref: "274001", bagent: "Test agent Zero", stays: "Abu", supplier: "$10,910", margin: "$2,760", sell: "$14,150", invoiced: "$14,150" };
const M1 = { id: "m1", name: "Tanzania Safari and Zanzibar", dates: "3 Sep to 15 Sep 2025", nights: "12 Nights", travelers: "2 Adults", status: "Confirmed", ref: "655340", bagent: "Test agent Three", stays: "", supplier: "$33,600", margin: "$7,600", sell: "$41,200", invoiced: "$41,200" };
const M2 = { id: "m2", name: "Tanzania Safari, without Zanzibar", dates: "3 Sep to 11 Sep 2025", nights: "8 Nights", travelers: "2 Adults", status: "Quoted", ref: "655338", bagent: "Test agent Three", stays: "", supplier: "$25,100", margin: "$5,700", sell: "$30,800", invoiced: "$0" };
const M3 = { id: "m3", name: "Kenya Family Safari", dates: "10 Feb to 19 Feb 2024", nights: "9 Nights", travelers: "2 Adults, 2 Children", status: "Confirmed", ref: "601877", bagent: "Test agent Three", stays: "", supplier: "$23,300", margin: "$5,400", sell: "$28,700", invoiced: "$28,700" };
const J1 = { id: "j1", name: "Namibia Desert Journey", dates: "5 May to 16 May 2027", nights: "11 Nights", travelers: "2 Adults", status: "Quoted", ref: "781203", bagent: "Test agent Two", stays: "", supplier: "$18,300", margin: "$4,600", sell: "$22,900", invoiced: "$0" };

const mk = (it, place) => ({ ...it, place });
const ACTIVITY = { title: "Client logged in", when: "11/2 at 1:09:00PM", ip: "IP Address: 127.0.0.1" };

const CLIENTS = {
  claire: { key: "claire", name: "Claire Whitman", email: "claire.whitman@example.com", activity: true },
  daniel: { key: "daniel", name: "Daniel Okafor", email: "daniel.okafor@example.com", activity: false },
  margaret: { key: "margaret", name: "Margaret Lindqvist", email: "margaret.lindqvist@example.com", activity: true },
  james: { key: "james", name: "James Achterberg", email: "james.achterberg@example.com", activity: true },
};

/** The sample client's opportunities, in one of the states the flows need. */
function data(clientKey, variant) {
  const client = CLIENTS[clientKey];
  if (clientKey === "daniel") return { client, current: [], past: [] };
  if (clientKey === "margaret") {
    return {
      client,
      current: [],
      past: [
        { id: "m", name: "Margaret Lindqvist Tanzania", agent: "Test agent Three", group: "Past", itins: [mk(M1, "Lead"), mk(M2, "Active")] },
        { id: "n", name: "February 2024 Kenya", agent: "Test agent Three", group: "Past", itins: [mk(M3, "Lead")] },
      ],
    };
  }
  if (clientKey === "james") {
    return { client, current: [{ id: "j", name: "James Achterberg Namibia", agent: ME, group: "Current", itins: [mk(J1, "Lead")] }], past: [] };
  }
  let items = [mk(A1, "Lead"), mk(A2, "Active"), mk(A3, "Active"), mk(A4, "Inactive")];
  if (variant === "inactive") items = [mk(A1, "Lead"), mk(A2, "Active"), mk(A3, "Inactive"), mk(A4, "Inactive")];
  if (variant === "leadChanged") items = [mk(A2, "Lead"), mk(A1, "Active"), mk(A3, "Active"), mk(A4, "Inactive")];
  if (variant === "leadInactiveDone") items = [mk(A2, "Lead"), mk(A3, "Active"), mk(A1, "Inactive"), mk(A4, "Inactive")];
  if (variant === "copy") items = [mk(A1, "Lead"), mk(A1C, "Active"), mk(A2, "Active"), mk(A3, "Active"), mk(A4, "Inactive")];
  const a = {
    id: "a",
    name: variant === "renamed" ? "Claire Whitman Botswana and Victoria Falls" : "Claire Whitman Botswana",
    agent: variant === "agentChanged" ? "Test agent Four" : ME,
    group: "Current",
    itins: items,
  };
  const b = { id: "b", name: "August 2027 Rwanda, South Africa, Seychelles", agent: "Test agent One", group: "Current", itins: [mk(B1, "Lead")] };
  const c = { id: "c", name: "Claire Whitman Cape Town", agent: ME, group: "Past", itins: [mk(C1, "Lead"), mk(C2, "Active"), mk(C3, "Inactive")] };
  const d = { id: "d", name: "March 2020 Botswana", agent: "Test agent Zero", group: "Past", itins: [mk(D1, "Lead")] };
  const e = { id: "e", name: "Claire Whitman Kenya", agent: ME, group: "Current", itins: [] };
  return { client, current: variant === "created" ? [e, a, b] : [a, b], past: [c, d] };
}

const leadOf = (o) => o.itins.find((i) => i.place === "Lead");
const countText = (o) => (o.itins.length === 0 ? "" : o.itins.length === 1 ? "1 itinerary" : `${o.itins.length} itineraries`);

// ---------------------------------------------------------------------------
// Screen states, shared by every version. Each version lays the same state out its own way.
// ---------------------------------------------------------------------------
const BASE_WIRES = {
  "lead:a2": "leadConfirm",
  "inactive:a3": "inactive",
  "inactive:a1": "leadInactiveAsk",
  "dup:a1": "copy",
  "rename:a": "rename",
  "agent:a:Test agent Four": "agentChanged",
};

const NAME_NOTE = "Whatever is typed, the next page shows the sample name.";

const STATES = {
  list: {
    title: "Client page, opportunities",
    client: "claire",
    focus: "a",
    openV1: false,
    wires: BASE_WIRES,
    shows: "Map 01, steps 1.1, 1.3, 1.4, 1.5, 1.7, 1.9 and 1.22",
    picks: "the tab is named Opportunities (UN-05); Past is folded on arrival (UN-03); a row shows the lead's travel dates, status and Sell Price, the Assigned Agent and the number of itineraries (UN-04); nothing about agents stays in the client header (UN-07); Recent Activity is unchanged (UN-26). Not in the maps, drawn by judgment: Current is ordered with the soonest trip first",
    next: [["Loading", "loading"], ["Could not load", "failed"], ["A client with no opportunities", "empty"], ["A client with only past opportunities", "onlyPast"], ["A client with one opportunity", "one"], ["An opportunity, open", "open"], ["New Opportunity", "newOpp"]],
  },
  loading: {
    title: "Loading",
    client: "claire",
    mode: "loading",
    shows: "Map 01, step 1.2; Map 07, step 7.1",
    picks: "none. The client's name and email show first; nothing in the list can be pressed yet",
    next: [["The page once loaded", "list"], ["Could not load", "failed"]],
  },
  failed: {
    title: "Opportunities could not be loaded",
    client: "claire",
    mode: "failed",
    shows: "Map 01, step 1.16 (the way out of dead end DE-08); Map 07, step 7.3",
    picks: "none. Try Again leads to the loading state",
    next: [["Loading", "loading"], ["The page once loaded", "list"]],
  },
  empty: {
    title: "Client with no opportunities",
    client: "daniel",
    shows: "Map 01, steps 1.10 (the way out of dead end DE-06) and 1.22",
    picks: "both Build New Itinerary and New Opportunity are offered (UN-06); nothing about agents is in the client header (UN-07)",
    next: [["The main sample client", "list"], ["New Opportunity, drawn on the main client", "newOpp"]],
  },
  onlyPast: {
    title: "Client with only past opportunities",
    client: "margaret",
    focus: "m",
    openV1: false,
    pastOpen: true,
    shows: "Map 01, step 1.11; Map 02, step 2.22; Map 03, step 3.15; Map 05, step 5.26",
    picks: "Past opens by itself when nothing is current (UN-03); a past opportunity is not locked and has every action (UN-23)",
    next: [["The main sample client", "list"]],
  },
  one: {
    title: "Client with one opportunity",
    client: "james",
    focus: "j",
    openV1: true,
    shows: "Map 01, steps 1.12 and 1.13; Map 02, step 2.18; Map 03, step 3.14",
    picks: "no Past group is shown when nothing is past (Map 01, step 1.12)",
    next: [["The main sample client", "list"]],
  },
  open: {
    title: "Opportunity, open",
    client: "claire",
    focus: "a",
    openV1: true,
    wires: BASE_WIRES,
    shows: "Map 01, step 1.6; Map 02, steps 2.1 to 2.6, 2.8, 2.15 and 2.26, with room kept for step 2.16; Map 05, steps 5.9, 5.10 and 5.25; Map 06, step 6.1",
    picks: "itineraries are ordered lead first, then active by most recently changed, then inactive, folded (UN-12); the booking status is a word, not a button (UN-13); Make inactive and Make active are on the itinerary's menu (UN-11); copies start from the itinerary's menu (UN-24); the Assigned Agent is picked from a list and saved at once (UN-20); Delete is available only when the opportunity is empty (UN-21); Share Client Portal and Import Booking stay as today, placed in each opportunity (UN-08, UN-09)",
    next: [["Make this the lead", "leadConfirm"], ["An itinerary made inactive", "inactive"], ["The lead made inactive", "leadInactiveAsk"], ["Rename", "rename"], ["Assigned Agent changed", "agentChanged"], ["A copy arrived", "copy"], ["Where the journey leaves the page", "leaves"]],
  },
  oppB: {
    title: "Opportunity with one itinerary",
    client: "claire",
    focus: "b",
    openV1: true,
    shows: "Map 02, step 2.18; Map 03, step 3.14",
    picks: "the first itinerary in an opportunity is the lead by itself (UN-10). This opportunity carries a name the builder would give it, month and countries (Map 04, step 4.16)",
    next: [["The client page", "list"]],
  },
  oppC: {
    title: "Past opportunity",
    client: "claire",
    focus: "c",
    openV1: true,
    pastOpen: true,
    shows: "Map 02, steps 2.22 and 2.5; Map 03, step 3.15; Map 05, step 5.26",
    picks: "a past opportunity is not locked: it has every action a current one has (UN-23). A cancelled itinerary is inactive, keeps its booking status and has no Make active",
    next: [["The client page", "list"]],
  },
  inactive: {
    title: "Itinerary made inactive",
    client: "claire",
    variant: "inactive",
    focus: "a",
    openV1: true,
    wires: { "active:a3": "open" },
    notice: { html: "<b>Botswana Adventure, shorter stay</b> is now inactive.", undo: "open" },
    shows: "Map 02, steps 2.5, 2.9 and 2.10; Map 07, steps 7.9 and 7.10",
    picks: "Make inactive happens at once, with Undo and no confirmation (UN-11). Open the Inactive group to find Make active on the same itinerary",
    next: [["Undo", "open"]],
  },
  leadConfirm: {
    title: "Make this the lead, confirmation",
    client: "claire",
    focus: "a",
    openV1: true,
    dialog: { kind: "lead", cancel: "open" },
    shows: "Map 03, steps 3.1, 3.2 and 3.5; Map 07, step 7.8",
    picks: "the old lead becomes Active (UN-14); the confirmation says only what changes on this page, nothing about what the client sees (UN-17)",
    next: [["See it fail", "leadFailed"], ["See it work", "leadChanged"], ["Cancel", "open"]],
  },
  leadFailed: {
    title: "Make this the lead, failed",
    client: "claire",
    focus: "a",
    openV1: true,
    dialog: { kind: "leadFailed", cancel: "open" },
    shows: "Map 03, step 3.6; Map 07, step 7.3. This is the one place the failed action is drawn; rename, reassign, delete and copy fail the same way",
    picks: "none. The dialog stays open and the page behind still shows the old lead",
    next: [["Try Again works", "leadChanged"], ["Cancel", "open"]],
  },
  leadChanged: {
    title: "Lead changed",
    client: "claire",
    variant: "leadChanged",
    focus: "a",
    openV1: true,
    notice: { html: "<b>Botswana Adventure with Victoria Falls</b> is now the lead of Claire Whitman Botswana.", undo: "open" },
    shows: "Map 03, steps 3.4 and 3.11; Map 07, step 7.10",
    picks: "the old lead becomes Active and sits next in the list (UN-14, UN-12); the opportunity's row now shows the new lead's dates, status and Sell Price (UN-04)",
    next: [["Undo", "open"]],
  },
  listAfterLead: {
    title: "Client page after the lead changed",
    client: "claire",
    variant: "leadChanged",
    focus: "a",
    openV1: false,
    shows: "Map 03, step 3.4: the opportunity's row follows the new lead",
    picks: "the row's dates, status and Sell Price are the lead's (UN-04)",
    next: [["Back to the opportunity", "leadChanged"]],
  },
  leadInactiveAsk: {
    title: "Lead made inactive, choose the new lead",
    client: "claire",
    focus: "a",
    openV1: true,
    dialog: { kind: "leadInactive", cancel: "open" },
    shows: "Map 03, step 3.9, reached from Map 02, step 2.9 pressed on the lead",
    picks: "pressing Make inactive on the lead asks for the new lead in the same step (UN-15). The next page always shows the first choice",
    next: [["Result", "leadInactiveDone"], ["Cancel", "open"]],
  },
  leadInactiveDone: {
    title: "Lead made inactive, done",
    client: "claire",
    variant: "leadInactiveDone",
    focus: "a",
    openV1: true,
    notice: { html: "<b>Botswana Adventure</b> is now inactive. <b>Botswana Adventure with Victoria Falls</b> is the lead.", undo: "open" },
    shows: "Map 03, step 3.9, the result; Map 07, step 7.10",
    picks: "the designer chose the new lead; nothing was promoted by the page (UN-15)",
    next: [["Undo", "open"]],
  },
  newOpp: {
    title: "New Opportunity, dialog",
    client: "claire",
    focus: "a",
    openV1: false,
    dialog: { kind: "new", cancel: "list" },
    shows: "Map 04, steps 4.1 to 4.5, 4.8 and 4.10; Map 07, step 7.8",
    picks: "the name starts with the client's name and the designer adds the place (UN-18); the Assigned Agent is pre-filled with the agent creating it. Clear the name to see Create become unavailable. " + NAME_NOTE,
    next: [["Created", "created"], ["Cancel", "list"]],
  },
  created: {
    title: "Opportunity created",
    client: "claire",
    variant: "created",
    focus: "e",
    openV1: true,
    wires: { "delete:e": "deleted" },
    shows: "Map 04, steps 4.6, 4.7, 4.14 and 4.18; Map 01, step 1.14; Map 02, step 2.17",
    picks: "an opportunity with no itineraries sits in Current (UN-01); no notice is shown, the new opportunity is the feedback; Delete is available because it is empty (UN-21)",
    next: [["Delete it", "deleted"], ["The client page", "list"]],
  },
  listAfterCreate: {
    title: "Client page with the new opportunity",
    client: "claire",
    variant: "created",
    focus: "e",
    openV1: false,
    shows: "Map 01, step 1.14; Map 04, steps 4.6 and 4.18",
    picks: "an opportunity with no itineraries sits in Current, first (UN-01); its row says No itineraries yet where the lead's facts would be (UN-04)",
    next: [["Back to the new opportunity", "created"]],
  },
  rename: {
    title: "Rename",
    client: "claire",
    focus: "a",
    openV1: true,
    renameId: "a",
    shows: "Map 05, steps 5.1, 5.2 and 5.4",
    picks: "the name is edited where it stands, with no dialog. Clear the field and press Save to see the message. " + NAME_NOTE,
    next: [["Saved", "renamed"], ["Cancel", "open"]],
  },
  renamed: {
    title: "Renamed",
    client: "claire",
    variant: "renamed",
    focus: "a",
    openV1: true,
    shows: "Map 05, steps 5.3 and 5.8",
    picks: "no notice is shown: the changed name is the feedback (Map 07, step 7.9)",
    next: [["Back to the opportunity as it was", "open"]],
  },
  agentChanged: {
    title: "Assigned Agent changed",
    client: "claire",
    variant: "agentChanged",
    focus: "a",
    openV1: true,
    notice: { html: "<b>Test agent Four</b> is now the Assigned Agent of Claire Whitman Botswana.", undo: "open" },
    shows: "Map 05, steps 5.9 to 5.11 and 5.16; Map 07, step 7.10",
    picks: "the change is saved at once, with Undo and no confirmation (UN-20); the list has no choice for nobody",
    next: [["Undo", "open"]],
  },
  deleted: {
    title: "Opportunity deleted",
    client: "claire",
    focus: "a",
    openV1: false,
    wires: BASE_WIRES,
    notice: { html: "<b>Claire Whitman Kenya</b> was deleted.", undo: "created" },
    shows: "Map 05, step 5.24 (the way out of dead end DE-04); Map 07, step 7.10",
    picks: "an empty opportunity is deleted at once, with Undo and no confirmation (UN-21)",
    next: [["Undo", "created"]],
  },
  copy: {
    title: "Copy arrived",
    client: "claire",
    variant: "copy",
    focus: "a",
    openV1: true,
    notice: { html: "A copy was added to Claire Whitman Botswana: <b>Botswana Adventure (copy)</b>.", link: ["Open Copy", "leaves", "#edit-itinerary"] },
    shows: "Map 06, steps 6.1, 6.3, 6.4, 6.8 and 6.10",
    picks: "the copy starts from the itinerary's menu, lands in the same opportunity as Active, is named with (copy), and the designer stays on this page (UN-24). The copy of the lead is not the lead",
    next: [["Back to the opportunity as it was", "open"]],
  },
  leaves: {
    title: "Where the journey leaves this page",
    client: "claire",
    shows: "Map 02, steps 2.7, 2.11, 2.13 and 2.14; Map 06, step 6.5; Map 01, step 1.8",
    picks: "Share Client Portal and Import Booking are kept as today (UN-08, UN-09); the first itinerary to arrive is the lead by itself (UN-10)",
    next: [["The opportunity, open", "open"]],
  },
};

// ---------------------------------------------------------------------------
// The three versions: which states each one draws, in flow order.
// ---------------------------------------------------------------------------
const VERSIONS = [
  {
    id: "v1",
    oneLine: "Version 1: an opportunity opens in place, inside the list.",
    body: v1Body,
    pages: [
      ["list", "01-client-opportunities"], ["loading", "02-loading"], ["failed", "03-could-not-load"], ["empty", "04-no-opportunities"],
      ["onlyPast", "05-only-past-opportunities"], ["one", "06-one-opportunity"], ["open", "07-opportunity-open"],
      ["inactive", "08-itinerary-made-inactive"], ["leadConfirm", "09-make-this-the-lead"], ["leadFailed", "10-make-lead-failed"],
      ["leadChanged", "11-lead-changed"], ["leadInactiveAsk", "12-lead-made-inactive"], ["leadInactiveDone", "13-lead-made-inactive-done"],
      ["newOpp", "14-new-opportunity"], ["created", "15-opportunity-created"], ["rename", "16-rename"], ["renamed", "17-renamed"],
      ["agentChanged", "18-assigned-agent-changed"], ["deleted", "19-opportunity-deleted"], ["copy", "20-copy-arrived"], ["leaves", "21-leaves-this-page"],
    ],
    extra: {
      list: "Wireframe judgment: with more than one opportunity, every row is closed on arrival. Press a row to open it here; more than one can be open",
      one: "The only opportunity is already open on arrival (Map 01, step 1.13). Its only itinerary is the lead by itself (UN-10); there is no list of other versions and no Make this the lead",
      onlyPast: "Press a past row to open it in place",
    },
  },
  {
    id: "v2",
    oneLine: "Version 2: the list stays on the left and the picked opportunity shows beside it.",
    body: v2Body,
    alias: { open: "list" },
    pages: [
      ["list", "01-client-opportunities"], ["loading", "02-loading"], ["failed", "03-could-not-load"], ["empty", "04-no-opportunities"],
      ["onlyPast", "05-only-past-opportunities"], ["one", "06-one-opportunity"],
      ["inactive", "07-itinerary-made-inactive"], ["leadConfirm", "08-make-this-the-lead"], ["leadFailed", "09-make-lead-failed"],
      ["leadChanged", "10-lead-changed"], ["leadInactiveAsk", "11-lead-made-inactive"], ["leadInactiveDone", "12-lead-made-inactive-done"],
      ["newOpp", "13-new-opportunity"], ["created", "14-opportunity-created"], ["rename", "15-rename"], ["renamed", "16-renamed"],
      ["agentChanged", "17-assigned-agent-changed"], ["deleted", "18-opportunity-deleted"], ["copy", "19-copy-arrived"], ["leaves", "20-leaves-this-page"],
    ],
    extra: {
      list: "Wireframe judgment: the first current opportunity is showing on arrival, so this page is also the opened opportunity. Press another opportunity on the left to show it instead; Recent Activity moves under the list",
      onlyPast: "Wireframe judgment: with nothing current, the most recent past opportunity is showing",
      one: "The only opportunity is showing on arrival (Map 01, step 1.13). Its only itinerary is the lead by itself (UN-10); there is no list of other versions and no Make this the lead",
    },
  },
  {
    id: "v3",
    oneLine: "Version 3: each opportunity opens on its own page, one level below the client.",
    body: v3Body,
    pages: [
      ["list", "01-client-opportunities"], ["loading", "02-loading"], ["failed", "03-could-not-load"], ["empty", "04-no-opportunities"],
      ["onlyPast", "05-only-past-opportunities"], ["one", "06-one-opportunity"], ["open", "07-opportunity"], ["oppB", "08-opportunity-one-itinerary"], ["oppC", "09-past-opportunity"],
      ["inactive", "10-itinerary-made-inactive"], ["leadConfirm", "11-make-this-the-lead"], ["leadFailed", "12-make-lead-failed"],
      ["leadChanged", "13-lead-changed"], ["listAfterLead", "14-client-page-after-lead-change"], ["leadInactiveAsk", "15-lead-made-inactive"],
      ["leadInactiveDone", "16-lead-made-inactive-done"], ["newOpp", "17-new-opportunity"], ["created", "18-opportunity-created"], ["listAfterCreate", "19-client-page-with-new-opportunity"],
      ["rename", "20-rename"], ["renamed", "21-renamed"], ["agentChanged", "22-assigned-agent-changed"], ["deleted", "23-opportunity-deleted"],
      ["copy", "24-copy-arrived"], ["leaves", "25-leaves-this-page"],
    ],
    shows: {
      one: "Map 01, steps 1.12 and 1.13. The one-itinerary opportunity itself (Map 02, step 2.18) is drawn on page 08",
      onlyPast: "Map 01, step 1.11. A past opportunity opened (Map 02, step 2.22; Map 05, step 5.26) is drawn on page 09, for the main sample client",
    },
    rowWires: { list: { "openrow:a": "open", "openrow:b": "oppB", "openrow:c": "oppC" }, deleted: { "openrow:a": "open", "openrow:b": "oppB", "openrow:c": "oppC" }, listAfterLead: { "openrow:a": "leadChanged", "openrow:b": "oppB", "openrow:c": "oppC" }, listAfterCreate: { "openrow:e": "created", "openrow:a": "open", "openrow:b": "oppB", "openrow:c": "oppC" } },
    extra: {
      list: "The row's name is a link to the opportunity's own page. Open Past to reach a past opportunity",
      one: "With one opportunity the designer still opens it: the list does not skip itself",
      created: "Wireframe judgment: the designer lands on the new opportunity's own page. Back shows its row on the client page",
      deleted: "After a delete the designer is back on the client page",
      leadChanged: "The row that follows the lead is on the client page, out of view from here: use Back to see it",
      open: "Back goes to the client page",
    },
  },
];

let cur = null; // the version being written
let here = ""; // the file being written
const L = (key) => `${cur.files[(cur.alias && cur.alias[key]) || key]}.html`;

const HINT = {
  lead: "It is wired on Botswana Adventure with Victoria Falls, in Claire Whitman Botswana.",
  inactive: "It is wired on Botswana Adventure, shorter stay, and on Botswana Adventure, the lead, both in Claire Whitman Botswana.",
  active: "It is wired on Botswana Adventure, shorter stay, once that itinerary has been made inactive.",
  dup: "It is wired on Botswana Adventure, the lead of Claire Whitman Botswana.",
  rename: "It is wired on Claire Whitman Botswana.",
  agent: "It is wired for Test agent Four, on Claire Whitman Botswana.",
  delete: "It is wired on a new, empty opportunity.",
  openrow: "Every row opens its own page. Three rows are wired, all on Claire Whitman's page: Claire Whitman Botswana, August 2027 Rwanda, South Africa, Seychelles, and Claire Whitman Cape Town (under Past).",
};

/** A control: a link to the state it leads to, or a note saying where the same control is wired. */
function W(S, kind, id, label) {
  const wires = { ...(S.wires || {}), ...((cur.rowWires && cur.rowWires[S.key]) || {}) };
  const to = wires[`${kind}:${id}`];
  if (to) return { label, href: L(to) };
  const target = kind === "openrow" ? L("list") : kind === "delete" ? L("created") : L("open");
  return { label, unwired: HINT[kind], go: target === here ? "" : target };
}

const attrs = (c) => (c.href ? `href="${c.href}"` : `href="#" data-unwired="${esc(c.unwired)}"${c.go ? ` data-go="${c.go}"` : ""}`);

function menu(label, items, opts = {}) {
  const lis = items
    .filter(Boolean)
    .map((i) => {
      if (i.unavailable) return `<li class="na"><span aria-disabled="true">${esc(i.label)}</span><small>Not available: ${esc(i.unavailable)}</small></li>`;
      if (i.current) return `<li class="na"><span aria-current="true">${esc(i.label)} <small>(assigned now)</small></span></li>`;
      return `<li><a ${attrs(i)}>${esc(i.label)}</a></li>`;
    })
    .join("");
  return `<details class="menu${opts.left ? " left" : ""}"><summary aria-label="${esc(opts.aria || label)}">${esc(label)}</summary><ul>${lis}</ul></details>`;
}

// ---------------------------------------------------------------------------
// Pieces every version uses
// ---------------------------------------------------------------------------
const placeWord = (it) => `<span class="word ${it.place === "Lead" ? "lead" : it.place === "Inactive" ? "inactive" : ""}">${it.place}</span>`;
const fact = (dt, dd) => (dd ? `<div><dt>${dt}</dt><dd>${esc(dd)}</dd></div>` : "");
const factsDl = (it) => `<dl class="facts">${fact("Status", it.status)}${fact("Booking Reference", it.ref)}${fact("Travelers", it.travelers)}${fact("Nights", it.nights)}${fact("Booking Agent", it.bagent)}</dl>`;
const costDl = (it) => `<dl class="facts">${fact("Supplier Cost", it.supplier)}${fact("My Margin", it.margin)}${fact("Sell Price", it.sell)}${fact("Invoiced", it.invoiced)}</dl>`;
const newWord = (it) => (it.isNew ? ' <span class="word new">New copy</span>' : "");
const copyLine = (it) => (it.copyOf ? `<p class="small">Copy of ${esc(it.copyOf)}</p>` : "");
const editLink = () => `<a href="${L("leaves")}#edit-itinerary">Edit Itinerary</a>`;

function itinMenu(S, o, it) {
  const single = o.itins.length === 1;
  const items = [];
  if (it.place === "Active" && !single) items.push(W(S, "lead", it.id, "Make this the lead"));
  if (it.place === "Inactive") {
    if (!it.cancelled) items.push(W(S, "active", it.id, "Make active"));
  } else {
    items.push(W(S, "inactive", it.id, "Make inactive"));
  }
  items.push(W(S, "dup", it.id, "Duplicate Itinerary"));
  items.push({ label: "Copy to Builder", href: `${L("leaves")}#copy-to-builder` });
  return menu("More", items, { aria: `more edit itinerary options: ${it.name}` });
}

/** The itinerary as today's card: every fact showing. */
function card(S, o, it, stack) {
  return `<article class="card${stack ? " stack" : ""}" aria-label="${esc(it.name)}">
  <div class="ph" aria-hidden="true">Photo</div>
  <div class="cmain">
    <p class="ctitle">${placeWord(it)} <b>${esc(it.name)}</b>${newWord(it)}</p>
    <p>${esc(it.dates)}</p>
    ${it.stays ? `<p class="small muted">${esc(it.stays)}</p>` : ""}${copyLine(it)}
    ${factsDl(it)}
  </div>
  <div class="cost"><h4>Cost Summary</h4>${costDl(it)}</div>
  <div class="cact">${editLink()}${itinMenu(S, o, it)}</div>
</article>`;
}

const room = () => `<div class="room"><b>Room kept for what comes next.</b> Change proposals next to the lead, and a summary of what changed between versions (Map 02, step 2.16). Nothing is designed here yet.</div>`;

function emptyOpp() {
  return `<div class="empty"><p><b>No itineraries yet</b> ${SMP}</p><p>Build New Itinerary or Import Booking adds the first one. It becomes the lead.</p>
<p><a class="btn" href="${L("leaves")}#build-new-itinerary">Build New Itinerary</a> <a class="btn" href="${L("leaves")}#import-booking">Import Booking</a></p></div>`;
}

/** The opportunity's own line: Assigned Agent, the three actions that moved here, and a menu. */
function oppBar(S, o) {
  const agents = AGENTS.map((a) => (a === o.agent ? { label: a, current: true } : W(S, "agent", `${o.id}:${a}`, a)));
  const more = [
    W(S, "rename", o.id, "Rename"),
    o.itins.length ? { label: "Delete", unavailable: "this opportunity holds itineraries. Only an empty opportunity can be deleted." } : W(S, "delete", o.id, "Delete"),
  ];
  return `<div class="obar">
  <div class="agent"><span class="muted">Assigned Agent:</span> ${menu(o.agent, agents, { left: true, aria: `Assigned Agent: ${o.agent}. Change` })}</div>
  <div class="acts"><a class="btn" href="${L("leaves")}#build-new-itinerary">Build New Itinerary</a> <a class="btn" href="${L("leaves")}#import-booking">Import Booking</a> <a class="btn" href="${L("leaves")}#share-client-portal">Share Client Portal</a> ${menu("More", more, { aria: `More for ${o.name}` })}</div>
</div>`;
}

function renameForm(S, o) {
  return `<form class="rn" id="rnf" novalidate data-go="${L("renamed")}"><label class="vh" for="rn">Opportunity name</label><input id="rn" value="${esc(o.name)}" aria-describedby="rn-msg" autocomplete="off"> <button class="btn main" type="submit">Save</button> <a class="btn" href="${L("open")}" data-esc>Cancel</a><p id="rn-msg" class="fmsg" hidden>A name is needed. ${SMP}</p></form>`;
}

function newBtn(S) {
  if (S.mode) return `<span class="btn off" aria-disabled="true">New Opportunity</span>`;
  if (S.client !== "claire") return `<a class="btn" href="#" data-unwired="The dialog is drawn on the main sample client, Claire Whitman." data-go="${L("newOpp")}">New Opportunity</a>`;
  return `<a class="btn" href="${L("newOpp")}">New Opportunity</a>`;
}

const listHead = (S) => `<div class="lhead"><h2>Opportunities</h2>${newBtn(S)}</div>`;
const caption = () => `<p class="small muted cap">Travel dates, status and Sell Price are the lead itinerary's. ${SMP}</p>`;

function emptyClient(S) {
  return `<div class="empty"><p><b>No opportunities yet</b> ${SMP}</p><p>Build New Itinerary starts a trip in the builder. New Opportunity sets one up here first, to build in later.</p>
<p><a class="btn" href="${L("leaves")}#build-new-itinerary">Build New Itinerary</a> ${newBtn(S)}</p></div>`;
}

const noCurrent = (S) => `<div class="empty slim"><span>No current opportunities. ${SMP}</span> ${newBtn(S)}</div>`;

function failBox() {
  return `<div class="empty" role="alert"><p><b>The opportunities could not be loaded.</b> ${SMP}</p><p>The client's name, email and the Client Details tab still work.</p><p><a class="btn main" href="${L("loading")}">Try Again</a></p></div>`;
}

const loadingNote = () => `<p class="small muted" role="status">Loading opportunities ${SMP}</p>`;

function activity(S) {
  const c = S.data.client;
  const inner = c.activity ? `<p><b>${ACTIVITY.title}</b></p><p class="small">${ACTIVITY.when}</p><p class="small">${ACTIVITY.ip}</p>` : `<p class="muted">No Activity Found</p>`;
  return `<section class="box side" aria-label="Recent Activity"><h3>Recent Activity</h3>${inner}<p class="small muted wfline">As today, unchanged.</p></section>`;
}

function clientHead(S) {
  const c = S.data.client;
  return `<div class="chead"><p class="small"><a href="${L("leaves")}#client-details">Client Details</a></p><h1>${esc(c.name)} ${SMP}</h1><p>Email: ${esc(c.email)}</p></div>
<nav class="tabs" aria-label="Client sections"><span class="on" aria-current="page">Opportunities</span><a href="${L("leaves")}#client-details">Client Details</a></nav>`;
}

function topbar(S) {
  return `<header class="top" aria-label="Top bar, as today, not wired"><span>Navigation Menu</span><span>Home</span><small>Top bar as today, not wired</small><span class="sp"></span><span>Masquerade</span><span>search</span><span>Client: ${esc(S.data.client.name)}</span></header>`;
}

function leavesBody(S) {
  const block = (id, title, text) => `<section class="exit" id="${id}"><h2>${title}</h2><p>${text}</p></section>`;
  const back = L("open");
  return `<h1>The journey leaves the client page here</h1>
<p class="lede">This page is a stand-in, not a design. The wireframe stops at the click. Each block says where the button goes and what comes back.</p>
${block("edit-itinerary", "Edit Itinerary", "Opens Edit Itinerary, an existing page outside this project (Map 02, step 2.7). Its Client Details link brings the designer back to the client page.")}
${block("build-new-itinerary", "Build New Itinerary", "Goes to the builder (Map 02, step 2.11). Pressed inside an opportunity, the client and the opportunity are already known, so the builder does not ask for them. When the quote is generated, the new itinerary belongs to that opportunity; the first itinerary in an opportunity becomes the lead by itself (pick UN-10). If the designer leaves the builder without finishing, nothing is created. Pressed for a client with no opportunities, the builder makes the first opportunity when the quote is generated (pick UN-06).")}
${block("import-booking", "Import Booking", "No source shows what Import Booking opens today (Map 02, step 2.13). It is kept as it is (pick UN-09), and the imported booking lands in the opportunity it was pressed in.")}
${block("share-client-portal", "Share Client Portal", "No source shows what this action does today (Map 02, step 2.14). It does the same as today, placed in each opportunity (pick UN-08). Clients never see opportunities.")}
${block("copy-to-builder", "Copy to Builder", "Goes to the builder with everything preloaded (Map 06, step 6.5). Once the quote is generated, the copy is in the same opportunity as the itinerary it was made from, and shows as on the page where a copy arrives.")}
${block("client-details", "Client Details", "The Client Details tab is unchanged and is not redrawn (Map 01, step 1.8).")}
<p><a class="btn main" href="${back}" data-back>Back</a></p>`;
}

function dialog(S) {
  const d = S.dialog;
  const cancel = L(d.cancel);
  const close = `<a class="x" href="${cancel}">Close</a>`;
  if (d.kind === "lead" || d.kind === "leadFailed") {
    const failed = d.kind === "leadFailed";
    return `<div class="scrim"></div>
<div class="dialog" role="dialog" aria-modal="true" aria-labelledby="dt">${close}
<h2 id="dt">Make this the lead? ${SMP}</h2>
<dl class="dfacts"><div><dt>New lead</dt><dd><b>Botswana Adventure with Victoria Falls</b><br>12 Mar to 25 Mar 2027, Sell Price $39,950</dd></div>
<div><dt>Lead now</dt><dd><b>Botswana Adventure</b><br>It stays in this opportunity as Active.</dd></div></dl>
<p class="small">The row for Claire Whitman Botswana will show the new lead's travel dates, status and Sell Price.</p>
${failed ? `<p class="err" role="alert"><b>The lead was not changed.</b> Nothing on the page has changed.</p>` : ""}
<div class="acts"><a class="btn" href="${cancel}" data-esc>Cancel</a> <a class="btn main" href="${L("leadChanged")}" data-focus>${failed ? "Try Again" : "Make Lead"}</a></div>
</div>`;
  }
  if (d.kind === "leadInactive") {
    return `<div class="scrim"></div>
<div class="dialog" role="dialog" aria-modal="true" aria-labelledby="dt">${close}
<h2 id="dt">Choose a new lead ${SMP}</h2>
<p><b>Botswana Adventure</b> is the lead. When it is made inactive, another itinerary takes its place.</p>
<fieldset class="choices"><legend>New lead</legend>
<label><input type="radio" name="nl" checked data-focus> <span><b>Botswana Adventure with Victoria Falls</b><br>12 Mar to 25 Mar 2027, Sell Price $39,950</span></label>
<label><input type="radio" name="nl"> <span><b>Botswana Adventure, shorter stay</b><br>14 Mar to 21 Mar 2027, Sell Price $21,800</span></label>
</fieldset>
<div class="acts"><a class="btn" href="${cancel}" data-esc>Cancel</a> <a class="btn main" href="${L("leadInactiveDone")}">Make Inactive</a></div>
</div>`;
  }
  const options = AGENTS.map((a) => `<option${a === ME ? " selected" : ""}>${a}</option>`).join("");
  return `<div class="scrim"></div>
<form class="dialog" role="dialog" aria-modal="true" aria-labelledby="dt" id="newf" novalidate data-go="${L("created")}">${close}
<h2 id="dt">New Opportunity ${SMP}</h2>
<div class="field big"><label for="opp-name">Name</label><input id="opp-name" value="Claire Whitman " aria-describedby="name-msg" autocomplete="off"><p id="name-msg" class="fmsg" hidden>A name is needed. ${SMP}</p></div>
<div class="field"><label for="opp-agent">Assigned Agent</label><select id="opp-agent">${options}</select></div>
<div class="field"><span class="lbl">Client</span><p>Claire Whitman</p></div>
<div class="acts"><a class="btn" href="${cancel}" data-esc>Cancel</a> <button class="btn main" id="create" type="submit">Create</button></div>
</form>`;
}

function notice(S) {
  const n = S.notice;
  const act = n.undo ? `<a href="${L(n.undo)}">Undo</a>` : n.link ? `<a href="${L(n.link[1])}${n.link[2]}">${n.link[0]}</a>` : "";
  return `<div class="notice" role="status"><span>${n.html}</span>${act}<span class="sample">SAMPLE</span></div>`;
}

function strip(S) {
  const extra = cur.extra && cur.extra[S.key];
  const shows = S.key === "list" && cur.alias ? `${S.shows}. ${STATES.open.shows}` : (cur.shows && cur.shows[S.key]) || S.shows;
  const picks = S.key === "list" && cur.alias ? `${S.picks}; ${STATES.open.picks}` : S.picks;
  const next = (S.key === "list" && cur.alias ? [...S.next.filter((n) => n[1] !== "open"), ...STATES.open.next] : S.next)
    .filter(([, k]) => cur.files[(cur.alias && cur.alias[k]) || k] && L(k) !== here)
    .map(([label, k]) => `<a href="${L(k)}">${label}</a>`);
  if (S.key !== "list") next.push(`<a href="${L("list")}">Start of this version</a>`);
  return `<aside class="wf" aria-label="Wireframe note">
<p><b>${cur.id} · ${here.replace(".html", "")}</b> · Wireframe note, not part of the design. ${cur.oneLine} A control that is not wired on this page says so when pressed.</p>
<p><b>Shows:</b> ${shows}.</p>
<p><b>Picks the owner can overrule:</b> ${picks}.${extra ? ` <b>In this version:</b> ${extra}.` : ""}</p>
<p><b>SAMPLE:</b> the clients, opportunities, itineraries, dates, prices and every message are sample content. So are the labels the flow maps and this wireframe had to add, such as New Opportunity, Rename, Delete, More, Make inactive, Make active, Make Lead, Create, Save, Try Again, Undo, Other versions, New copy, Show and Hide. Agent names and today's labels (Build New Itinerary, Import Booking, Share Client Portal, Edit Itinerary, Cost Summary) come from the client's current page.</p>
<p><b>Go to:</b> ${next.join(" · ")}</p>
</aside>`;
}

// ---------------------------------------------------------------------------
// Version 1: the opportunity opens in place, inside the list
// ---------------------------------------------------------------------------
const v1Head = () => `<div class="ohead" aria-hidden="true"><span>Opportunity</span><span>Travel dates</span><span>Status</span><span>Sell Price</span><span>Assigned Agent</span><span>Itineraries</span><span></span></div>`;

function cardsInside(S, o, stack) {
  if (!o.itins.length) return emptyOpp();
  const lead = leadOf(o);
  const act = o.itins.filter((i) => i.place === "Active");
  const ina = o.itins.filter((i) => i.place === "Inactive");
  let h = "";
  if (lead) h += card(S, o, lead, stack) + room();
  if (act.length) h += `<h4 class="sub">Other versions (${act.length})</h4>${act.map((i) => card(S, o, i, stack)).join("")}`;
  if (ina.length) h += `<details class="fold"><summary><h4>Inactive (${ina.length})</h4></summary>${ina.map((i) => card(S, o, i, stack)).join("")}</details>`;
  return h;
}

function v1Row(S, o) {
  const ld = leadOf(o);
  const facts = ld ? `<span>${esc(ld.dates)}</span><span>${esc(ld.status)}</span><span>${esc(ld.sell)}</span>` : `<span class="span3 muted">No itineraries yet</span>`;
  const tail = `<span>${esc(o.agent)}</span><span>${countText(o)}</span>`;
  const body = `<div class="obody">${oppBar(S, o)}${cardsInside(S, o, false)}</div>`;
  if (S.renameId === o.id) {
    // The name is being edited where it stands, so this row is drawn open and is not a fold.
    return `<div class="orow open" id="opp-${o.id}"><div class="osum renaming">${renameForm(S, o)}</div>${body}</div>`;
  }
  const open = S.openV1 && S.focus === o.id;
  return `<details class="orow" id="opp-${o.id}"${open ? " open" : ""}><summary class="osum"><b>${esc(o.name)}</b>${facts}${tail}<span class="tog"></span></summary>${body}</details>`;
}

function v1Body(S) {
  if (S.key === "leaves") return leavesBody(S);
  const D = S.data;
  let main = listHead(S);
  if (S.mode === "loading") main += `${loadingNote()}<div class="skel" aria-hidden="true"></div><div class="skel" aria-hidden="true"></div><div class="skel" aria-hidden="true"></div>`;
  else if (S.mode === "failed") main += failBox();
  else if (!D.current.length && !D.past.length) main += emptyClient(S);
  else {
    main += caption();
    main += `<section class="grp"><h3>Current${D.current.length ? ` (${D.current.length})` : ""}</h3>${D.current.length ? v1Head() + D.current.map((o) => v1Row(S, o)).join("") : noCurrent(S)}</section>`;
    if (D.past.length) main += `<details class="fold grp"${S.pastOpen ? " open" : ""}><summary><h3>Past (${D.past.length})</h3></summary>${v1Head()}${D.past.map((o) => v1Row(S, o)).join("")}</details>`;
  }
  return `${clientHead(S)}<div class="cols"><div>${main}</div><aside>${activity(S)}</aside></div>`;
}

// ---------------------------------------------------------------------------
// Version 2: list and detail side by side
// ---------------------------------------------------------------------------
function v2Item(S, o) {
  const ld = leadOf(o);
  const on = S.focus === o.id;
  const lines = ld ? `<span>${esc(ld.dates)}</span><span>${esc(ld.status)}, Sell Price ${esc(ld.sell)}</span><span class="muted">${esc(o.agent)}, ${countText(o)}</span>` : `<span class="muted">No itineraries yet</span><span class="muted">${esc(o.agent)}</span>`;
  return `<li><a class="oitem${on ? " on" : ""}" href="#p-${o.id}" data-sel="${o.id}"${on ? ' aria-current="true"' : ""}><span class="showing">Showing</span><b>${esc(o.name)}</b>${lines}</a></li>`;
}

function v2Row(S, o, it) {
  return `<div class="vrow"><div class="vtop"><span class="grow">${placeWord(it)} <b>${esc(it.name)}</b>${newWord(it)}</span><span>${esc(it.dates)}</span><span>${esc(it.nights)}</span><span>${esc(it.status)}</span><span>Sell Price ${esc(it.sell)}</span>${editLink()}${itinMenu(S, o, it)}</div>
${copyLine(it)}<details class="fold inline"><summary>All facts</summary>${it.stays ? `<p class="small muted">${esc(it.stays)}</p>` : ""}<dl class="facts">${fact("Booking Reference", it.ref)}${fact("Travelers", it.travelers)}${fact("Booking Agent", it.bagent)}${fact("Supplier Cost", it.supplier)}${fact("My Margin", it.margin)}${fact("Invoiced", it.invoiced)}</dl></details></div>`;
}

function v2Panel(S, o) {
  const lead = leadOf(o);
  const act = o.itins.filter((i) => i.place === "Active");
  const ina = o.itins.filter((i) => i.place === "Inactive");
  let inner = "";
  if (!o.itins.length) inner = emptyOpp();
  else {
    if (lead) inner += `<div class="leadrow">${card(S, o, lead, true)}${room()}</div>`;
    if (act.length) inner += `<h4 class="sub">Other versions (${act.length})</h4>${act.map((i) => v2Row(S, o, i)).join("")}`;
    if (ina.length) inner += `<details class="fold"><summary><h4>Inactive (${ina.length})</h4></summary>${ina.map((i) => v2Row(S, o, i)).join("")}</details>`;
  }
  const name = S.renameId === o.id ? renameForm(S, o) : `<h2>${esc(o.name)}</h2> <span class="word">${o.group}</span>`;
  return `<section class="panel" id="p-${o.id}"${S.focus === o.id ? "" : " hidden"} aria-label="${esc(o.name)}"><div class="phead">${name}</div>${oppBar(S, o)}${inner}</section>`;
}

function v2Body(S) {
  if (S.key === "leaves") return leavesBody(S);
  const D = S.data;
  const all = [...D.current, ...D.past];
  let left = listHead(S);
  let right = "";
  if (S.mode === "loading") {
    left += `${loadingNote()}<div class="skel tall" aria-hidden="true"></div><div class="skel tall" aria-hidden="true"></div>`;
    right = `<div class="skel panelskel" aria-hidden="true"></div>`;
  } else if (S.mode === "failed") {
    left += failBox();
  } else if (!all.length) {
    left += `<p class="muted">None yet.</p>`;
    right = `<section class="panel">${emptyClient(S)}</section>`;
  } else {
    const focusPast = D.past.some((o) => o.id === S.focus);
    left += caption();
    left += `<h3>Current${D.current.length ? ` (${D.current.length})` : ""}</h3>${D.current.length ? `<ul class="olist">${D.current.map((o) => v2Item(S, o)).join("")}</ul>` : noCurrent(S)}`;
    if (D.past.length) left += `<details class="fold"${S.pastOpen || focusPast ? " open" : ""}><summary><h3>Past (${D.past.length})</h3></summary><ul class="olist">${D.past.map((o) => v2Item(S, o)).join("")}</ul></details>`;
    right = all.map((o) => v2Panel(S, o)).join("");
  }
  left += activity(S);
  return `${clientHead(S)}<div class="panes"><div class="left">${left}</div><div class="right">${right}</div></div>`;
}

// ---------------------------------------------------------------------------
// Version 3: each opportunity on its own page
// ---------------------------------------------------------------------------
const V3_OPP_PAGES = new Set(["open", "oppB", "oppC", "inactive", "leadConfirm", "leadFailed", "leadChanged", "leadInactiveAsk", "leadInactiveDone", "created", "rename", "renamed", "agentChanged", "copy"]);

function v3ListTable(S, opps) {
  const rows = opps
    .map((o) => {
      const ld = leadOf(o);
      const link = W(S, "openrow", o.id, o.name);
      const facts = ld ? `<td>${esc(ld.dates)}</td><td>${esc(ld.status)}</td><td class="num">${esc(ld.sell)}</td>` : `<td colspan="3" class="muted">No itineraries yet</td>`;
      return `<tr><td><a ${attrs(link)}><b>${esc(o.name)}</b></a></td>${facts}<td>${esc(o.agent)}</td><td>${countText(o)}</td></tr>`;
    })
    .join("");
  return `<table class="otable"><thead><tr><th>Opportunity</th><th>Travel dates</th><th>Status</th><th class="num">Sell Price</th><th>Assigned Agent</th><th>Itineraries</th></tr></thead><tbody>${rows}</tbody></table>`;
}

function v3Versions(S, o, items) {
  const rows = items
    .map(
      (it) => `<tr class="main"><td>${placeWord(it)} <b>${esc(it.name)}</b>${newWord(it)}${copyLine(it)}</td><td>${esc(it.dates)}</td><td>${esc(it.nights)}</td><td>${esc(it.status)}</td><td class="num">${esc(it.margin)}</td><td class="num">${esc(it.sell)}</td><td class="act">${editLink()} ${itinMenu(S, o, it)}</td></tr>
<tr class="more"><td colspan="7"><details class="fold inline"><summary>All facts</summary>${it.stays ? `<p class="small muted">${esc(it.stays)}</p>` : ""}<dl class="facts">${fact("Booking Reference", it.ref)}${fact("Travelers", it.travelers)}${fact("Booking Agent", it.bagent)}${fact("Supplier Cost", it.supplier)}${fact("Invoiced", it.invoiced)}</dl></details></td></tr>`,
    )
    .join("");
  return `<table class="vtable"><thead><tr><th>Itinerary</th><th>Travel dates</th><th>Nights</th><th>Status</th><th class="num">My Margin</th><th class="num">Sell Price</th><th><span class="vh">Actions</span></th></tr></thead><tbody>${rows}</tbody></table>`;
}

function v3Opp(S) {
  const D = S.data;
  const o = [...D.current, ...D.past].find((x) => x.id === S.focus);
  const back = S.key === "leadChanged" ? L("listAfterLead") : S.key === "created" ? L("listAfterCreate") : L("list");
  const act = o.itins.filter((i) => i.place !== "Inactive");
  const ina = o.itins.filter((i) => i.place === "Inactive");
  let inner = "";
  if (!o.itins.length) inner = emptyOpp();
  else if (o.itins.length === 1) inner = card(S, o, o.itins[0], false);
  else {
    inner = `<h3 class="sub0">Itineraries (${o.itins.length})</h3><p class="small muted cap">The lead is the first row. Every version is in the same columns, so they can be compared. ${SMP}</p>${v3Versions(S, o, act)}`;
    if (ina.length) inner += `<details class="fold"><summary><h4>Inactive (${ina.length})</h4></summary>${v3Versions(S, o, ina)}</details>`;
  }
  const name = S.renameId === o.id ? renameForm(S, o) : `<h1>${esc(o.name)}</h1> <span class="word">${o.group}</span>`;
  return `<p class="back"><a href="${back}">Back to ${esc(D.client.name)}</a></p>
<p class="small muted">Client: ${esc(D.client.name)}, ${esc(D.client.email)} ${SMP}</p>
<div class="phead top0">${name}</div>${oppBar(S, o)}
<div class="cols"><div>${inner}</div><aside>${o.itins.length ? room() : ""}</aside></div>`;
}

function v3Body(S) {
  if (S.key === "leaves") return leavesBody(S);
  if (V3_OPP_PAGES.has(S.key)) return v3Opp(S);
  const D = S.data;
  let main = listHead(S);
  if (S.mode === "loading") main += `${loadingNote()}<div class="skel" aria-hidden="true"></div><div class="skel" aria-hidden="true"></div><div class="skel" aria-hidden="true"></div>`;
  else if (S.mode === "failed") main += failBox();
  else if (!D.current.length && !D.past.length) main += emptyClient(S);
  else {
    main += caption();
    main += `<section class="grp"><h3>Current${D.current.length ? ` (${D.current.length})` : ""}</h3>${D.current.length ? v3ListTable(S, D.current) : noCurrent(S)}</section>`;
    if (D.past.length) main += `<details class="fold grp"${S.pastOpen ? " open" : ""}><summary><h3>Past (${D.past.length})</h3></summary>${v3ListTable(S, D.past)}</details>`;
  }
  return `${clientHead(S)}<div class="cols"><div>${main}</div><aside>${activity(S)}</aside></div>`;
}

// ---------------------------------------------------------------------------
// The page shell: greys, system font, no brand, no images
// ---------------------------------------------------------------------------
const CSS = `
*{box-sizing:border-box}
body{margin:0;min-width:1440px;font:14px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:#111;background:#fff}
a{color:#111}
h1,h2,h3,h4,p,dl,dd{margin:0}
h1{font-size:24px;line-height:1.25}h2{font-size:20px;line-height:1.3}h3{font-size:16px}h4{font-size:14px}
:focus-visible{outline:3px solid #111;outline-offset:2px}
[hidden]{display:none!important}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.muted{color:#555}.small{font-size:12px}
.sample{display:inline-block;font-size:10px;font-weight:400;letter-spacing:.06em;border:1px dashed #777;color:#555;background:#fff;padding:0 4px;margin-left:6px;vertical-align:middle}
.wf{background:#eee;border-bottom:2px dashed #777;padding:8px 60px;font-size:12px;line-height:1.5;color:#333}
.wfline{margin-top:8px;border-top:1px dashed #999;padding-top:4px}
.top{display:flex;align-items:center;gap:12px;height:56px;padding:0 60px;background:#444;color:#fff;font-size:13px}
.top span{border:1px solid #bbb;padding:4px 10px}.top .sp{flex:1;border:0}.top small{color:#ccc}
.page{width:1440px;padding:20px 60px 140px}
.chead{margin-bottom:12px}.chead h1{margin:2px 0}
.tabs{display:flex;border-bottom:1px solid #111;margin:16px 0 20px}
.tabs a,.tabs span{padding:8px 16px;border:1px solid #111;border-bottom:0;margin-right:4px;text-decoration:none}
.tabs .on{background:#111;color:#fff;font-weight:600}
.cols{display:grid;grid-template-columns:992px 300px;gap:28px;align-items:start}
.box{border:1px solid #111;padding:16px}.side h3{margin-bottom:8px}
.btn{display:inline-block;border:1px solid #111;background:#fff;color:#111;padding:6px 12px;font:inherit;line-height:1.45;text-decoration:none;cursor:pointer;white-space:nowrap}
.btn.main{border-width:2px;font-weight:600;padding:5px 11px}
.btn.off{color:#777;border-color:#999;border-style:dashed;cursor:not-allowed}
.word{display:inline-block;border:1px solid #111;padding:0 6px;font-size:12px;font-weight:600;white-space:nowrap;vertical-align:middle}
.word.lead{background:#111;color:#fff}.word.inactive{border-style:dashed;border-color:#555;color:#555}.word.new{border-style:double;border-width:3px}
.lhead{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}
.cap{margin-bottom:12px}
.grp{margin-bottom:20px}.grp>h3{margin-bottom:8px}
details.fold>summary{cursor:pointer;list-style:none;padding:8px 0}
details.fold>summary::-webkit-details-marker{display:none}
details.fold>summary>h3,details.fold>summary>h4{display:inline}
details.fold>summary::after{content:"Show";text-decoration:underline;margin-left:12px;font-size:12px}
details.fold[open]>summary::after{content:"Hide"}
details.fold.inline>summary{padding:4px 0 0;font-size:12px}
details.menu{position:relative;display:inline-block;vertical-align:middle}
details.menu>summary{list-style:none;display:inline-block;border:1px solid #111;padding:6px 12px;cursor:pointer;background:#fff;white-space:nowrap}
details.menu>summary::-webkit-details-marker{display:none}
details.menu>summary::after{content:" \\25BE"}
details.menu>ul{position:absolute;right:0;top:100%;z-index:20;margin:2px 0 0;padding:4px 0;list-style:none;background:#fff;border:1px solid #111;min-width:250px;box-shadow:4px 4px 0 #bbb;text-align:left;white-space:normal}
details.menu.left>ul{left:0;right:auto}
details.menu li a,details.menu li>span{display:block;padding:6px 12px;text-decoration:none}
details.menu li a:hover{background:#eee}
details.menu li.na>span{color:#666}
details.menu li.na>small{display:block;padding:0 12px 6px;color:#444}
.wfpop{display:block;margin:4px 8px;padding:4px 8px;border:1px dashed #777;background:#eee;font-size:12px;font-weight:400;color:#333;max-width:340px;white-space:normal;text-align:left}
.obar{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:16px}
.room{border:1px dashed #777;background:#f6f6f6;color:#444;font-size:12px;padding:10px 12px;margin:8px 0 16px}
.sub{margin:16px 0 8px}.sub0{margin:0 0 4px}
.empty{border:1px dashed #111;padding:24px}.empty p+p{margin-top:8px}
.empty.slim{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 16px}
.skel{height:46px;background:#e4e4e4;border:1px solid #ccc;margin-bottom:8px}.skel.tall{height:92px}.skel.panelskel{height:420px}
.card{display:grid;grid-template-columns:88px minmax(0,1fr) 200px 112px;gap:16px;border:1px solid #111;padding:12px;margin-bottom:8px;background:#fff}
.card .ph{height:66px;background:#e4e4e4;border:1px solid #bbb;display:flex;align-items:center;justify-content:center;font-size:12px;color:#555}
.ctitle{margin-bottom:2px}
dl.facts{display:flex;flex-wrap:wrap;gap:2px 20px;margin-top:6px}
dl.facts div{display:flex;gap:6px}dl.facts dt{color:#555}dl.facts dt::after{content:":"}dl.facts dd{font-weight:600}
.cost dl.facts{display:block}.cost dl.facts div{justify-content:space-between}
.cact{display:flex;flex-direction:column;align-items:flex-end;gap:8px}
.card.stack{grid-template-columns:88px minmax(0,1fr) 112px}
.card.stack .cost{grid-column:1/-1;grid-row:2;display:flex;gap:20px;align-items:baseline;border-top:1px solid #bbb;padding-top:8px}
.card.stack .cost dl.facts{display:flex;margin-top:0}
.ohead,.osum{display:grid;grid-template-columns:minmax(0,1fr) 168px 84px 80px 126px 92px 44px;gap:12px;align-items:center;padding:10px 16px}
.ohead{font-size:12px;color:#555;border:1px solid #111;padding-top:4px;padding-bottom:4px}
.orow{display:block;border:1px solid #111;border-top:0}
.orow>summary{list-style:none;cursor:pointer}
.orow>summary::-webkit-details-marker{display:none}
.orow .tog::after{content:"Open";text-decoration:underline;font-size:12px}
.orow[open]>summary .tog::after{content:"Close"}
.orow[open]>summary,.orow.open>.osum{background:#eee;border-bottom:1px solid #111}
.osum.renaming{display:block}
.span3{grid-column:span 3}
.obody{padding:16px}
.panes{display:grid;grid-template-columns:360px minmax(0,1fr);gap:28px;align-items:start}
.left h3{margin:12px 0 8px}.left .side{margin-top:24px}.left .side h3{margin-top:0}
.olist{list-style:none;margin:0 0 4px;padding:0}
.oitem{display:block;border:1px solid #111;border-top-width:0;padding:10px 12px;text-decoration:none}
.olist li:first-child .oitem{border-top-width:1px}
.oitem>span,.oitem>b{display:block}
.oitem .showing{display:none;float:right;font-size:12px;font-weight:600;border:1px solid #111;padding:0 6px;background:#fff}
.oitem.on{border-left-width:6px;padding-left:7px;background:#eee}
.oitem.on .showing{display:block}
.panel{border:1px solid #111;padding:20px}
.phead{display:flex;align-items:center;gap:12px;margin-bottom:12px}.phead.top0{margin-top:8px}
.leadrow{display:grid;grid-template-columns:minmax(0,1fr) 230px;gap:16px;align-items:start}.leadrow .room{margin:0}
.vrow{border:1px solid #111;padding:10px 12px;margin-bottom:8px}
.vtop{display:flex;align-items:center;gap:14px;flex-wrap:wrap}.vtop .grow{flex:1;min-width:220px}
table{border-collapse:collapse;width:100%;border:1px solid #111}
th,td{text-align:left;padding:10px 12px;border-bottom:1px solid #111;vertical-align:top}
th{font-size:12px;color:#555;font-weight:400}
.num{text-align:right}
tr.main td{border-bottom:0;padding-bottom:4px}tr.more td{padding-top:0}
td.act{white-space:nowrap;text-align:right}td.act>a{margin-right:8px}
.back{margin-bottom:8px}
.rn{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.rn input{font:inherit;font-size:18px;font-weight:600;padding:6px 8px;border:2px solid #111;width:460px}
.fmsg{font-size:12px;font-weight:600;margin-top:4px;flex-basis:100%}
.scrim{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:40}
.dialog{position:fixed;z-index:50;top:150px;left:50%;transform:translateX(-50%);width:500px;max-width:calc(100vw - 16px);background:#fff;border:2px solid #111;padding:20px}
.dialog h2{margin:0 60px 12px 0}
.dialog .x{position:absolute;top:18px;right:20px;font-size:12px}
.dialog .acts{display:flex;justify-content:flex-end;gap:8px;margin-top:20px}
.dialog p+p{margin-top:8px}
.dfacts div{display:grid;grid-template-columns:90px 1fr;gap:8px;padding:8px 0;border-top:1px solid #bbb}
.dfacts dt{color:#555}.dfacts{margin-bottom:8px;border-bottom:1px solid #bbb}
.field{margin-top:12px}.field label,.field .lbl{display:block;font-size:12px;font-weight:600;margin-bottom:4px}
.field input,.field select{width:100%;font:inherit;padding:8px;border:1px solid #111;background:#fff;color:#111}
.field.big input{font-size:18px;padding:10px;border-width:2px}
.choices{border:1px solid #111;margin:12px 0 0;padding:8px 12px}
.choices legend{font-size:12px;font-weight:600;padding:0 4px}
.choices label{display:flex;gap:10px;align-items:flex-start;padding:6px 0;cursor:pointer}
.err{border:1px solid #111;border-left-width:6px;padding:8px 10px;margin-top:12px}
.notice{position:fixed;left:60px;bottom:24px;z-index:30;background:#111;color:#fff;padding:12px 16px;display:flex;gap:16px;align-items:center;max-width:760px}
.notice a{color:#fff;font-weight:600;white-space:nowrap}
.notice .sample{color:#ccc;border-color:#aaa;background:transparent;margin-left:0}
.lede{margin:8px 0 16px;max-width:820px}
.exit{border:1px solid #999;padding:12px 16px;margin:12px 0;max-width:820px}
.exit h2{font-size:16px;margin-bottom:4px}
.exit:target{border:3px solid #111}
.exit:target h2::after{content:" (the one you pressed)";font-weight:400;font-size:12px}
`;

const JS = `
(function () {
  // A control that is not wired on this page says where the same control is wired.
  document.addEventListener("click", function (e) {
    var u = e.target.closest ? e.target.closest("[data-unwired]") : null;
    if (u) {
      e.preventDefault();
      var old = document.querySelector(".wfpop");
      if (old) old.remove();
      var n = document.createElement("span");
      n.className = "wfpop";
      n.setAttribute("role", "status");
      n.textContent = "Wireframe note: this is not wired on this page. " + u.getAttribute("data-unwired") + " ";
      var go = u.getAttribute("data-go");
      if (go) { var a = document.createElement("a"); a.href = go; a.textContent = "Go there"; n.appendChild(a); }
      u.insertAdjacentElement("afterend", n);
      return;
    }
    var b = e.target.closest ? e.target.closest("[data-back]") : null;
    if (b && history.length > 1) { e.preventDefault(); history.back(); return; }
    document.querySelectorAll("details.menu[open]").forEach(function (d) { if (!d.contains(e.target)) d.open = false; });
  });
  // Esc closes an open menu, or leaves a dialog or an edit by its Cancel.
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var open = document.querySelector("details.menu[open]");
    if (open) { open.open = false; return; }
    var c = document.querySelector("[data-esc]");
    if (c) location.href = c.getAttribute("href");
  });
  // Version 2: pressing an opportunity in the list shows it beside the list.
  document.querySelectorAll("[data-sel]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      var id = a.getAttribute("data-sel");
      document.querySelectorAll(".panel").forEach(function (p) { p.hidden = p.id !== "p-" + id; });
      document.querySelectorAll("[data-sel]").forEach(function (x) {
        var on = x === a;
        x.classList.toggle("on", on);
        if (on) x.setAttribute("aria-current", "true"); else x.removeAttribute("aria-current");
      });
    });
  });
  // A name field: no empty names. Used by the New Opportunity dialog and by Rename.
  function nameForm(formId, inputId, msgId, selectAll) {
    var form = document.getElementById(formId);
    if (!form) return;
    var f = document.getElementById(inputId), m = document.getElementById(msgId), btn = form.querySelector("button[type=submit]");
    function check(show) {
      var ok = f.value.trim() !== "";
      btn.classList.toggle("off", !ok);
      btn.setAttribute("aria-disabled", ok ? "false" : "true");
      if (ok) { m.hidden = true; f.removeAttribute("aria-invalid"); }
      else if (show) { m.hidden = false; f.setAttribute("aria-invalid", "true"); }
      return ok;
    }
    f.addEventListener("input", function () { check(false); });
    form.addEventListener("submit", function (e) { e.preventDefault(); if (check(true)) location.href = form.getAttribute("data-go"); else f.focus(); });
    f.focus();
    if (selectAll) f.select(); else f.setSelectionRange(f.value.length, f.value.length);
  }
  nameForm("newf", "opp-name", "name-msg", false);
  nameForm("rnf", "rn", "rn-msg", true);
  var first = document.querySelector("[data-focus]");
  if (first) first.focus();
})();
`;

function page(S) {
  const body = cur.body(S);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=1440">
<title>${cur.id}: ${esc(S.title)} (wireframe)</title>
<style>${CSS}</style>
</head>
<body>
${strip(S)}
<div id="app"${S.dialog ? " inert" : ""}>
${topbar(S)}
<main class="page">
${body}
</main>
</div>
${S.notice ? notice(S) : ""}
${S.dialog ? dialog(S) : ""}
<script>${JS}</script>
</body>
</html>
`;
}

// ---------------------------------------------------------------------------
for (const v of VERSIONS) {
  const dir = join(ROOT, v.id);
  if (existsSync(dir) && readdirSync(dir).some((f) => f.endsWith(".html")) && !OVERWRITE) {
    console.log(`${v.id}: pages exist, not touched. A change to a version the owner has seen is a new folder.`);
    continue;
  }
  mkdirSync(dir, { recursive: true });
  for (const f of existsSync(dir) ? readdirSync(dir) : []) if (f.endsWith(".html")) rmSync(join(dir, f));
  cur = v;
  cur.files = Object.fromEntries(v.pages);
  for (const [key, file] of v.pages) {
    const st = STATES[key];
    const S = { ...st, key, data: data(st.client, st.variant) };
    here = `${file}.html`;
    writeFileSync(join(dir, here), page(S));
  }
  console.log(`${v.id}: ${v.pages.length} pages written.`);
}
