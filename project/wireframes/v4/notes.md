# v4. Version 2, cleaned for presenting

A presentation copy of v2: the same 20 pages, the same layout, the same links between pages. Still a low-fidelity wireframe: greys, system font, boxes and words. Desktop, drawn at 1440 px wide. Written 2026-11-27 by the flow designer.

v2 is untouched. A version the owner has seen is never edited, so this is a new folder. For what the layout is trying, how it differs from v1 and v3, and its trade-offs, read `../v2/notes.md`: all of it holds here.

## What changed from v2

Taken off every page:
- The grey note strip at the top (the version line, "Shows", "Picks", the SAMPLE paragraph, "Go to").
- Every small SAMPLE tag beside a name, a message, a dialog title or a notice. The content itself stays.
- The small line under Recent Activity that said it is unchanged from today.
- The word "wireframe" in brackets at the end of each tab title.

Added to every page, at the foot:
- One small line: `SAMPLE content: names, dates and prices are examples.`
- A folded list, "Other states". It holds the strip's "Go to" links that no control on that page leads to, and "Back to the start", which opens page 01. Links a button already covers (Undo, Cancel, Create and so on) are left out.

Wording, as decided or reviewed:

| v2 | v4 |
|---|---|
| Other versions (n) | Other itineraries (n) |
| All facts (with Show / Hide) | Show Details, and Hide Details while open |
| (assigned now) | Current, after a middle dot: "Test agent Two · Current" |
| Make Lead (confirm button) | Make This the Lead |
| Lead now | Current lead |
| Dialog title "Choose a new lead" | "Make Botswana Adventure inactive?", then: "Botswana Adventure is the current lead. Choose which itinerary becomes the lead." |
| Name (New Opportunity dialog) | Opportunity name |
| A name is needed. | Enter a name for this opportunity. |
| The lead was not changed. Nothing on the page has changed. | Couldn't make this the lead. Nothing was changed. Try again. |
| The opportunities could not be loaded. | Couldn't load the opportunities. Try again. |
| "Copy of Botswana Adventure" under the copy | removed; the copy is named once, "Botswana Adventure (copy)". The boxed "New copy" mark stays |
| 11/2 at 1:09:00PM | 2 Nov 2026 at 1:09 PM |
| Client header: small "Client Details" link, name, the word Email before the address | name and address only. The Client Details tab stays |
| Room kept for what comes next. (and two more sentences) | Room kept for change proposals. |
| Top bar as today, not wired | Top bar as today |

No layout change, no new state, no new flow, no restyling.

## The lead's judgment, for the owner to overrule

The owner could not be asked before the presentation. These three were worded by the lead on 2026-11-27, on the owner's instruction to use best judgment.

1. **Page 20, the page every click that leaves the client page lands on.** v2's page explained each way out with flow map step numbers, pick numbers and notes on what no source shows. Here it is a plain page: the heading "This step leaves the client page", the line "Not part of this prototype.", and one line per way out:
   - Build New Itinerary opens the itinerary builder.
   - Import Booking opens the booking import.
   - Share Client Portal opens sharing for the client portal.
   - Edit Itinerary opens the itinerary.
   - Copy to Builder opens the builder with a copy of the itinerary.
   - Client Details opens the client's details.

   Its button reads "Back to the client page". Nothing in the sources shows what Import Booking or Share Client Portal open today, so those two lines are the lead's wording, not a fact.
2. **The note on a control that does not work on a page.** It now begins "This is not part of this prototype." and then says where the same control does work, for example "It works on Botswana Adventure with Victoria Falls, in Claire Whitman Botswana." On pages 04, 05 and 06 the note on New Opportunity reads "It works on Claire Whitman's page."
3. **The current agent in the Assigned Agent menu** reads "Test agent Two · Current", with a middle dot between.

Also the lead's: the tab titles, "Back to the start", and removing the line under Recent Activity.

## The flow designer's judgments in this copy, which the owner can overrule

1. The line under the new dialog title: "Botswana Adventure is the current lead. Choose which itinerary becomes the lead." The lead has kept it.
2. "Other states" lists only the links no control on the page already covers, and one link per destination.
3. The foot sits 40 px under the content with 100 px of white under it (v2 had 140 px of white under the content), so the notice at the bottom left does not cover it.
4. "Show Details" is underlined as a whole, where v2 underlined only the word "Show".
5. In Rename the name is edited where it stands, as in v2, so its label "Opportunity name" is read out by a screen reader and is not drawn. Only the New Opportunity dialog shows the label.
6. The tab title of page 03 follows the new failure wording.
7. In the note of point 2 above, "It is wired on" became "It works on", and the New Opportunity note became "It works on Claire Whitman's page."
8. On page 20 the name of each button is in bold, the line a click landed on has the heavier edge and the words "(the one you pressed)" as in v2, and "Back to the client page" goes back to the page the click came from, as v2's Back did. Opened directly, it goes to page 01.
9. On page 04 the "Other states" link to the New Opportunity dialog is labelled "New Opportunity", the label page 01 uses for it.

## How to walk it

Open `01-client-opportunities.html` in a browser window at least 1440 px wide. The walk is the one in `../v2/notes.md`, with one difference: the states no button leads to are now in "Other states" at the foot of the page, not in a strip at the top.

- From page 01, "Other states" leads to: Loading, Could not load, A client with no opportunities, A client with only past opportunities, A client with one opportunity.
- The failed dialog: page 01, on "Botswana Adventure with Victoria Falls" press More, then Make this the lead. Scroll to the foot of that page, open "Other states", press "See it fail".

No control is silent: one that does not work on a page shows the small note described above.

## About the files

Plain HTML, one style block and one short script per page, no other files, no network. Written by `project/wireframes/_generator/build-v4.mjs`, which reads the pages in v2 and writes only into v4. It refuses to rewrite v4 once pages exist unless it is told to, and it never touches v1, v2, v3 or `index.html`. `index.html` does not list v4 yet; it is rewritten by `node tools/wireframe-index.mjs`.
