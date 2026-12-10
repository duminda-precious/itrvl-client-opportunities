# v3. Each opportunity opens on its own page

Low-fidelity wireframe of the opportunities layer on the client details page. Greys, system font, boxes and words. Desktop, drawn at 1440 px wide. Written 2026-11-27 by the flow designer. Nothing here is picked: the owner chooses between v1, v2 and v3 at the Direction gate.

## What this version is trying

The client page holds a plain table of opportunities, Current then Past, and nothing unfolds on it. The name in each row is a link. It opens that opportunity on a page of its own, one level below the client, with a "Back to" link at the top. On that page every itinerary of the opportunity is a row in one table, the lead first, all in the same columns.

The idea behind it: the itineraries in an opportunity are versions of one trip, and the work on them is comparing: which dates, how many nights, what margin, what price. A table lines those up; cards do not. And the brief says more is coming to this spot: change proposals next to the lead, and a summary of what changed between versions (fact #20). A page of its own is the only one of the three that has spare width for that today.

## How it differs from the others

| | v1 | v2 | v3 (this one) |
|---|---|---|---|
| How an opportunity opens | In place, inside the list | Beside the list, which stays | On its own page |
| Levels | One page | One page, two panes | Two pages |
| How many can be open | Several | One | One |
| What a closed row looks like | One line in six columns | Four short lines in a narrow list | One table row, the name is a link |
| Itineraries inside | Today's cards, every fact showing | The lead as a card, the rest as short rows | One table, every version in the same columns |
| Recent Activity | Right column, as today | Under the list | Right column on the client page; not on the opportunity's page |

A second difference runs under the first one: how the itineraries are shown inside an opportunity (cards in v1, card and short rows in v2, a comparison table here). That choice can be mixed with any way of opening. If the owner likes one way of opening and another way of showing itineraries, that is a new version folder.

## The default, and why this is or is not it

The default for "a record with its own page" is the CRM deal page: tabs, a side column of fields, an activity timeline, related lists. This version is not that. An opportunity here has two facts of its own, a name and an Assigned Agent; everything else it shows belongs to its itineraries. So its page is a heading, one line of actions, the table of versions, and the kept room. There are no tabs, no field column and no timeline, because there is nothing to put in them.

## A point the owner should weigh first

The approved flow overview says "Two levels on one page, no more" and notes that an own page "adds a level". This version adds that level. Edit Itinerary then sits three steps below the client instead of two.

## Trade-offs

For:
- The most room for one trip: every version's dates, nights, status, margin and price line up in columns, lead first.
- A right-hand column is free beside the table for change proposals and the summary of what changed.
- The opportunity has an address. A link can point at it, and coming back from Edit Itinerary or the builder has an obvious place to land.
- The client page stays short however many versions a trip collects.

Against:
- One level deeper, against the overview's "two levels on one page".
- Seeing any itinerary costs a press and a change of page, even for a client with a single opportunity.
- The list is out of view while working. The row that follows the lead, and the row of a new opportunity, change on a page the designer is not looking at (pages 14 and 19 show them after going back).
- New Opportunity and Recent Activity are a step back, on the client page.
- Two trips cannot be read together.
- A table shows fewer facts per itinerary at once than a card: stays, Booking Reference, Travelers, Booking Agent, Supplier Cost and Invoiced are behind "All facts" on each row.

## Where the room for what comes next is

A dashed box in the right-hand column of the opportunity's page, beside the table, level with the lead's row (Map 02, step 2.16). It is labelled as kept room. Nothing is designed in it.

## How to walk it

Open `01-client-opportunities.html` in a browser window at least 1440 px wide. Every page has a grey strip at the top, marked "Wireframe note": it names the flow steps the page shows, the picks on it, and links to the states that no button leads to (loading, a failed load, the other sample clients, the failed dialog).

- **Open an opportunity:** on page 01 press the name "Claire Whitman Botswana". It opens page 07. "August 2027 Rwanda, South Africa, Seychelles" opens page 08 (one itinerary). Open "Past (2)" and press "Claire Whitman Cape Town" for page 09 (a past opportunity).
- **Change the lead:** page 07, on "Botswana Adventure with Victoria Falls" press More, then Make this the lead. Cancel, Close or the Esc key go back. Make Lead goes to the result, with Undo. From the result, "Back to Claire Whitman" shows the row following the new lead. "See it fail" is in the strip.
- **Make an itinerary inactive:** page 07, on "Botswana Adventure, shorter stay" press More, then Make inactive. On the result, open "Inactive (2)" and use Make active on the same itinerary to bring it back.
- **Make the lead inactive:** page 07, on the lead press More, then Make inactive. A dialog asks for the new lead.
- **Create an opportunity:** New Opportunity, beside the heading on the client page. Clear the name to see Create become unavailable. Create lands on the new opportunity's own, empty page (page 18). "Back to Claire Whitman" shows its row on the client page (page 19). Its More menu has Delete, which goes back to the client page with Undo.
- **Rename:** page 07, More on the opportunity's own line, then Rename.
- **Change the Assigned Agent:** page 07, press the agent's name and choose Test agent Four.
- **Copy:** page 07, on the lead press More, then Duplicate Itinerary.
- **Leaving the page:** Build New Itinerary, Import Booking, Share Client Portal, Edit Itinerary, Copy to Builder and the Client Details tab all lead to page 25, which says where each one goes.

One of each action is wired. The same action on another itinerary or opportunity shows a small note saying where it is wired, so no control is silent. "Back" from a changed opportunity goes to page 01, which does not carry the change, except after a change of lead (page 14) and after Create (page 19).

## Pages, and the lines of the MVP cut each one covers

| Page | Shows | In lines of `flows/mvp-cut.md` |
|---|---|---|
| 01-client-opportunities | The table on arrival: Current, Past folded, New Opportunity, Recent Activity | 1.1, 1.3, 1.4, 1.5, 1.6, 1.7, 1.9, 1.22, 4.16, 5.19, 7.12 |
| 02-loading | The header first, the list as grey rows | 1.2, 7.1 |
| 03-could-not-load | The list failed; Try Again | 1.16, 7.3 |
| 04-no-opportunities | A client with none; both ways to start | 1.10, 1.12, 1.22 |
| 05-only-past-opportunities | Nothing current; Past open | 1.11 |
| 06-one-opportunity | A client with one opportunity: a table of one row | 1.12, 1.13 |
| 07-opportunity | The opportunity's page: versions in one table, lead first; inactive folded; the four moved actions; both menus; Delete unavailable with its reason | 2.1 to 2.6, 2.8, 2.15, 2.26, 5.9, 5.10, 5.16, 5.25, 6.1 |
| 08-opportunity-one-itinerary | One itinerary: a single card, no table, no Make this the lead | 2.18, 3.14, 2.12, 4.16 |
| 09-past-opportunity | A past opportunity: the same page and the same actions; a cancelled itinerary under Inactive | 2.22, 2.5, 3.15, 5.26 |
| 10-itinerary-made-inactive | Moved to Inactive; notice with Undo; Make active | 2.5, 2.9, 2.10, 7.9, 7.10 |
| 11-make-this-the-lead | The short confirmation; Cancel | 3.1, 3.2, 3.5, 7.8 |
| 12-make-lead-failed | The dialog stays and says it failed; Try Again | 3.6, 7.3 |
| 13-lead-changed | The word Lead moved to the new first row; Undo | 3.4, 3.11, 7.10 |
| 14-client-page-after-lead-change | The client page: the row now shows the new lead's dates and price | 3.4 |
| 15-lead-made-inactive | Make inactive pressed on the lead: choose the new lead | 3.9 |
| 16-lead-made-inactive-done | The result, with Undo | 3.9, 7.10 |
| 17-new-opportunity | The small dialog over the client page: name, Assigned Agent, client; no empty name; Cancel | 4.1 to 4.5, 4.8, 4.10, 7.8 |
| 18-opportunity-created | The new opportunity's own page, no itineraries yet | 4.6, 4.7, 4.14, 2.17 |
| 19-client-page-with-new-opportunity | The client page after going back: the new row first in Current, "No itineraries yet" | 1.14, 4.6, 4.18 |
| 20-rename | The name as a field where it stands; no empty name | 5.1, 5.2, 5.4 |
| 21-renamed | The new name | 5.3, 5.8 |
| 22-assigned-agent-changed | The new agent; Undo | 5.9, 5.10, 5.11, 7.10 |
| 23-opportunity-deleted | Back on the client page, the empty opportunity gone; Undo | 5.24, 4.14, 7.10 |
| 24-copy-arrived | The copy as the second row of the table, marked, with a notice | 6.1, 6.3, 6.4, 6.6, 6.8, 6.10 |
| 25-leaves-this-page | Stand-in for every click that leaves the client page | 2.7, 2.11, 2.12, 2.13, 2.14, 6.5 |

Two In lines need a second page here that v1 and v2 show on one: the row that follows the lead (3.4, page 14) and the row of an opportunity with no itineraries (1.14, page 19). Both are on the client page, which is out of view while the designer is on the opportunity's page.

In lines with no screen of their own, as the cut says: 5.19 (the Past group), 5.8 and 5.16 (rules).

## How sample content is tagged

- The strip at the top of every page has a line starting **SAMPLE** that says what on the page is sample content.
- A small dashed tag reading SAMPLE sits beside the client's name, the caption over a table, every message (empty, loading, failed), every dialog title and every notice.
- Agent names (Test agent Zero to Five) and the labels Build New Itinerary, Import Booking, Share Client Portal, Edit Itinerary, Cost Summary and its four lines, Booking Reference, Travelers, Nights, Booking Agent, Recent Activity, Duplicate Itinerary and Copy to Builder are the client's own, from today's screens. "Make this the lead" is the decided wording.
- Every other name, date, price, label and message is sample content.

## Picks drawn here, which the owner can overrule

Each page's strip lists the picks on that page by number (UN-01 to UN-26, from `flows/00-overview.md`). All were approved on 2026-11-27 as the basis for the wireframe.

## Wireframe judgments that are not in the flow maps

The maps do not settle these. They are drawn one way so the pages work, and each is open to the owner.

1. Order inside Current: the soonest trip first. Past: the most recent first.
2. After Create, the designer lands on the new opportunity's own page. The other reading of Map 04, step 4.6 is to stay on the client page with the new row first in Current.
3. After Delete, the designer is back on the client page, with the notice and Undo there.
4. The opportunity's page shows the client's name and email in one small line, and the word Current or Past beside the opportunity's name. It has no tabs and no Recent Activity: both belong to the client.
5. The way back is a text link, "Back to" and the client's name.
6. The table of versions has the columns Itinerary, Travel dates, Nights, Status, My Margin and Sell Price. Which facts earn a column is a choice.
7. An opportunity with one itinerary shows it as a card, not as a table of one row (Map 02, step 2.18).
8. The booking status is under the column "Status". The place (Lead, Active, Inactive) is a boxed word beside the name, so the two words stay apart.
9. The Assigned Agent's name is itself the control that opens the list of agents. There is no separate "Change" label.
10. An opportunity with no itineraries offers Build New Itinerary and Import Booking in its empty block, while its own line above still has them. One of the two places could go.
11. A fresh copy shows no Booking Reference, because no source says what a copy's reference is.
12. Dates are written "12 Mar to 22 Mar 2027" and money without cents, after the short style sheet.
13. Notices sit at the bottom left of the window.
14. The dialog for a lead made inactive is titled "Choose a new lead" and its button reads "Make Inactive".
15. The client header keeps its "Client Details" link, as today.

## Not drawn

Everything marked Out in `flows/mvp-cut.md`. The ones a reader may look for: a manual close and reopen; making an inactive itinerary the lead in one step (so an inactive itinerary's menu has no Make this the lead); the working state of a button; two agents changing the same opportunity; a lost connection; long lists; the same name twice; a cancelled lead; the Client Details tab; Edit Itinerary, the builder, the import screen and the client portal.

Also not drawn in this version: the pages of the past opportunities of the second sample client (page 05) and of the single opportunity of the third (page 06). Their rows say so when pressed and point to pages 07 to 09.

## About the files

Plain HTML. Each page carries its own style and one short script (menus that close, the Esc key, the name fields, and the note on controls that are not wired). No framework, no other files, no network. The pages were written out by `project/wireframes/_generator/build.mjs`; that script refuses to rewrite a version folder that already has pages unless it is told to.
