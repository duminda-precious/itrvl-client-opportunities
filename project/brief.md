# Project brief

The list of what a proper design needs. The project does not move past intake until every blank below is filled or waived: that is the Brief gate.

## How to fill it

- **Answer:** a short answer, one line. Longer detail goes under the blank's heading further down.
- **Source:** where the answer came from, exactly enough to find it again: a file in `sources/` and the place in it, or "owner, interview" with the date. Client flows and wireframes are a source, never the answer itself.
- **Status** is one of:
  - `empty`: not looked at yet.
  - `asked`: the owner has been asked and the answer is awaited.
  - `filled`: has an answer and a source.
  - `waived`: the owner chose to go ahead without it. The Source cell then holds the owner's reason and the date.
- Nothing is filled from a guess. If no source gives the answer, the owner is asked.
- Do not use the `|` character inside a cell.

Check the gate with `node tools/gate-check.mjs brief`. It lists every blank that still blocks.

## The blanks

| # | Blank | Answer | Source | Status |
|---|---|---|---|---|
| 1 | What the product is and what it is for | An opportunities layer on the client details page of the itrvl agent app: client, then opportunities, then itineraries, so the page works more like a CRM | facts #7, #8, #11, #124 (1 Design brief.pdf p.1 "The idea"; 6 Meeting notes lines 11-12) | filled |
| 2 | Who uses it, why, and in what situation | Travel designers and agents. Jacada's clients often plan several trips at once, handled by different agents. Clients never see opportunities | facts #9, #14, #25, #137 (1 Design brief.pdf pp.1-2; 6 Meeting notes lines 48-49) | filled |
| 3 | The journeys and stories the client described | Six flows in the brief, and nine post-confirmation moments in the ROW walkthrough. Listed under the heading below | facts #14-#19, #35-#46 (1 Design brief.pdf p.2 "Flows to design"; 2 ROW walkthrough.html) | filled |
| 4 | Platforms and devices | Desktop web, designed at 1440 px wide like the production captures | lead's judgment, authorised by the owner 2026-11-27; no source states it (facts #84, #164) | filled |
| 5 | Stack: the client's, or the kit default | The kit default (Vite, React, TypeScript, Motion) for the prototype. No source names the client's framework | lead's judgment, authorised by the owner 2026-11-27; facts #5, #164 | filled |
| 6 | Brand: logo, fonts, colours, and whether the fonts are licensed | Colours and type from the short style sheet. Athelas and Atyp Display are licensed and no files were supplied, so the prototype uses the sheet's own fallbacks, Georgia and system-ui. No logo is used | facts #52-#54, #61, #90; fallbacks and no logo: lead's judgment, authorised by the owner 2026-11-27 | filled |
| 7 | Content and data: real, or sample | Sample content tagged SAMPLE. Names and numbers need not be accurate in the prototype | owner, in session, 2026-11-27; the style sheets' real-data-only lines (facts #51, #59, #62, #81) are read as rules for the live product | filled |
| 8 | Scope, the MVP deadline, and what must be delivered | Scope: the client details page only, including creating a new opportunity from it; the builder set-up pick is a to-do. To deliver first: a working wireframe; visual polish comes later. No delivery date is set in any source | facts #2, #4, #6, #128, #164; scope and priority: owner, interview, 2026-11-27 | filled |
| 9 | Client material received, kept as reference only | Ten files in the handoff folder, plus two links to an older builder. Listed under the heading below | facts #26-#31, #165; sources/README.md | filled |
| 10 | Who gives feedback and how it arrives | Nick reviews. His feedback reaches the project through the owner, who brings it into the session | facts #2, #122, #161; the route: lead's judgment, authorised by the owner 2026-11-27 | filled |
| 11 | Constraints: accessibility, languages, anything the client ruled out | Four fixed rules and the style sheet's don'ts, listed under the heading below. Accessibility: what the style sheets ask (reduced motion, status never colour alone). English only | facts #22-#25, #56, #57, #81; accessibility level and language: lead's judgment, authorised by the owner 2026-11-27 | filled |

## Detail

Longer answers, one heading per blank. Every statement keeps its source.

### 1. What the product is and what it is for

### 2. Who uses it, why, and in what situation

### 3. The journeys and stories the client described

Flows in the brief (1 Design brief.pdf p.2):

1. See a client's trips: opportunities current and past, starting with a client who has no trips yet (fact #14).
2. Work inside an opportunity: its lead itinerary and other versions; assigned agent, share client portal, import booking and build new itinerary move here (fact #15).
3. Change the lead (fact #16).
4. Start a new opportunity from the client page (fact #17).
5. Start a trip in the builder: pick the client, then the opportunity (fact #18).
6. Copy a trip: Copy to Builder and Duplicate land in the same opportunity (fact #19).

Coming next, to leave room for: change proposals next to the lead, and a summary of what changed between versions (fact #20).

Post-confirmation moments in the ROW walkthrough (2 ROW walkthrough.html): U09, U01, U02, U08, U03, U04, U05, U06, U07 (facts #35-#46).

### 4. Platforms and devices

### 5. Stack

The kit default is Vite, React, TypeScript and Motion, pushed to GitHub and deployed by Vercel. It is used unless the client names their own stack here.

### 6. Brand

### 7. Content and data

### 8. Scope, the MVP deadline, and what must be delivered

### 9. Client material received

In `project/sources/duminda-handoff/` (facts #26-#31): 1 Design brief.pdf; 2 ROW walkthrough.html; 3 Style sheet for Claude.md; 4 Full style sheet.html; 5 Production screens (five captures of today's client page, trip builder set-up and Edit Itinerary); 6 Meeting notes and transcript.md (sync on 24 Nov 2026). Two links to an older itinerary builder and its repo, background only (fact #165).

List each item and what it is. These are references and inspiration, never the spec: they usually miss microflows, dead ends and sad paths.

### 10. Who gives feedback and how it arrives

### 11. Constraints

Fixed rules (1 Design brief.pdf p.2): every itinerary belongs to a client and an opportunity (fact #22); an itinerary can't be moved to another opportunity (fact #23; it conflicted with #138, and the owner settled on 2026-11-27 that the rule holds); an opportunity stays active while any of its itineraries is in the future (fact #24); clients never see opportunities (fact #25).

From the style sheets: reduced motion means fades only (fact #56); status is never colour alone (fact #57); no emoji, and "stay" not "camp" in anything travellers see (fact #81).
