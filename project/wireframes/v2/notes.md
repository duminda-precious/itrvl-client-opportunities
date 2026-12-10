# v2. The list stays, and the opportunity shows beside it

Low-fidelity wireframe of the opportunities layer on the client details page. Greys, system font, boxes and words. Desktop, drawn at 1440 px wide. Written 2026-11-27 by the flow designer. Nothing here is picked: the owner chooses between v1, v2 and v3 at the Direction gate.

## What this version is trying

The page is split in two. On the left, a narrow list of the client's opportunities, Current then Past. On the right, the one opportunity that is picked: its name, its Assigned Agent, its actions, the lead as a full card, and the other versions as short rows. Pressing another opportunity on the left swaps the right side. The list never leaves.

The idea behind it: a designer on the phone with a client who has two trips in planning moves between those trips more than between clients. Here that move is one press, and the list of trips stays in view the whole time. When the lead changes on the right, the row on the left that follows it changes in the same glance.

## How it differs from the others

| | v1 | v2 (this one) | v3 |
|---|---|---|---|
| How an opportunity opens | In place, inside the list | Beside the list, which stays | On its own page |
| Levels | One page | One page, two panes | Two pages |
| How many can be open | Several | One | One |
| What a closed row looks like | One line in six columns | Four short lines in a narrow list | One table row, the name is a link |
| Itineraries inside | Today's cards, every fact showing | The lead as a card, the rest as short rows | One table, every version in the same columns |
| Recent Activity | Right column, as today | Under the list | Right column on the client page; not on the opportunity's page |

A second difference runs under the first one: how the itineraries are shown inside an opportunity (cards in v1, card and short rows here, a comparison table in v3). That choice can be mixed with any way of opening. If the owner likes one way of opening and another way of showing itineraries, that is a new version folder.

## The default, and why this is or is not it

The default here is the inbox layout: a list on the left, an empty pane on the right that says "choose something". This version is that layout, with two changes that come from this product. The right side is never empty on arrival: the first current opportunity is already showing, so arriving on a client and seeing the trip in hand is one step, not two. And each row on the left carries the lead's dates, status and Sell Price, the Assigned Agent and the number of itineraries, so the list answers "which trips are live and who has them" without the right side.

## A point the owner should weigh first

The decision of 2026-11-27 says opportunities are listed "in the main column of the client page as a list or table". Here the list is the narrower of two columns, and the wide column holds the opened opportunity. The approved flow overview names "list and detail side by side" as one of the three ways to open, which is why this version exists. Read strictly, the decision asks for the list to have the wide column, and this version does not give it that.

## Trade-offs

For:
- Moving between a client's trips is one press, with the list still in view.
- The row that follows the lead is on screen next to the change.
- The opened opportunity has a fixed place and a heading of its own, with room for its actions on one line.
- The page does not grow when an opportunity is opened; only the right side changes.

Against:
- One opportunity at a time. Two trips cannot be read together.
- The list is narrow, so a row stacks its facts on four short lines and cannot be scanned down a column the way a table can.
- Recent Activity loses its own column and sits under the list, lower on the page than today.
- The right side is about 930 px wide, less than today's main column, so only the lead is a full card. The other versions are short rows, with the rest of their facts behind "All facts".
- It is the furthest of the three from today's layout, and from the wording of the decision (see above).

## Where the room for what comes next is

A dashed box to the right of the lead card, inside the opened opportunity (Map 02, step 2.16). This is the most literal reading of "change proposals show next to the lead". It is labelled as kept room. Nothing is designed in it.

## How to walk it

Open `01-client-opportunities.html` in a browser window at least 1440 px wide. Every page has a grey strip at the top, marked "Wireframe note": it names the flow steps the page shows, the picks on it, and links to the states that no button leads to (loading, a failed load, the other sample clients, the failed dialog).

- **Open an opportunity:** page 01 arrives with "Claire Whitman Botswana" showing. Press another opportunity on the left to show it instead. Open "Past (2)" to reach the past ones.
- **Change the lead:** page 01, on "Botswana Adventure with Victoria Falls" press More, then Make this the lead. Cancel, Close or the Esc key go back. Make Lead goes to the result, with Undo. "See it fail" is in the strip.
- **Make an itinerary inactive:** page 01, on "Botswana Adventure, shorter stay" press More, then Make inactive. On the result, open "Inactive (2)" and use Make active on the same itinerary to bring it back.
- **Make the lead inactive:** page 01, on the lead press More, then Make inactive. A dialog asks for the new lead.
- **Create an opportunity:** New Opportunity, beside the heading. Clear the name to see Create become unavailable. Create leads to the new, empty opportunity; its More menu has Delete, with Undo afterwards.
- **Rename:** page 01, More on the opportunity's own line, then Rename.
- **Change the Assigned Agent:** page 01, press the agent's name on the opportunity's line and choose Test agent Four.
- **Copy:** page 01, on the lead press More, then Duplicate Itinerary.
- **Leaving the page:** Build New Itinerary, Import Booking, Share Client Portal, Edit Itinerary, Copy to Builder and the Client Details tab all lead to page 20, which says where each one goes.

One of each action is wired. The same action on another itinerary or opportunity shows a small note saying where it is wired, so no control is silent.

## Pages, and the lines of the MVP cut each one covers

This version has no separate "opportunity open" page: arriving on the client already shows one, so page 01 covers both.

| Page | Shows | In lines of `flows/mvp-cut.md` |
|---|---|---|
| 01-client-opportunities | The list, and the first current opportunity beside it: lead, other versions, inactive folded; the four moved actions; both menus; Delete unavailable with its reason | 1.1, 1.3, 1.4, 1.5, 1.6, 1.7, 1.9, 1.22, 2.1 to 2.6, 2.8, 2.15, 2.18, 2.22, 2.26, 4.16, 5.9, 5.10, 5.16, 5.19, 5.25, 6.1, 7.12 |
| 02-loading | The header first, the list and the right side as grey blocks | 1.2, 7.1 |
| 03-could-not-load | The list failed; Try Again | 1.16, 7.3 |
| 04-no-opportunities | A client with none; both ways to start | 1.10, 1.12, 1.22 |
| 05-only-past-opportunities | Nothing current; Past open; a past opportunity showing | 1.11, 2.22, 3.15, 5.26 |
| 06-one-opportunity | One opportunity, showing, with one itinerary | 1.12, 1.13, 2.18, 3.14 |
| 07-itinerary-made-inactive | Moved to Inactive; notice with Undo; Make active | 2.5, 2.9, 2.10, 7.9, 7.10 |
| 08-make-this-the-lead | The short confirmation; Cancel | 3.1, 3.2, 3.5, 7.8 |
| 09-make-lead-failed | The dialog stays and says it failed; Try Again | 3.6, 7.3 |
| 10-lead-changed | The word Lead moved; the row on the left follows; Undo | 3.4, 3.11, 7.10 |
| 11-lead-made-inactive | Make inactive pressed on the lead: choose the new lead | 3.9 |
| 12-lead-made-inactive-done | The result, with Undo | 3.9, 7.10 |
| 13-new-opportunity | The small dialog: name, Assigned Agent, client; no empty name; Cancel | 4.1 to 4.5, 4.8, 4.10, 7.8 |
| 14-opportunity-created | First in Current, showing, no itineraries yet | 4.6, 4.7, 4.14, 4.18, 1.14, 2.17 |
| 15-rename | The name as a field where it stands; no empty name | 5.1, 5.2, 5.4 |
| 16-renamed | The new name, in the heading and in the list | 5.3, 5.8 |
| 17-assigned-agent-changed | The new agent in the list and on the line; Undo | 5.9, 5.10, 5.11, 7.10 |
| 18-opportunity-deleted | The empty opportunity is gone; Undo | 5.24, 4.14, 7.10 |
| 19-copy-arrived | The copy in the same opportunity, marked, with a notice | 6.1, 6.3, 6.4, 6.6, 6.8, 6.10 |
| 20-leaves-this-page | Stand-in for every click that leaves the client page | 2.7, 2.11, 2.12, 2.13, 2.14, 6.5 |

In lines with no screen of their own, as the cut says: 2.12 and 4.16 (shown by sample data: "August 2027 Rwanda, South Africa, Seychelles" carries a name the builder would give), 5.19 (the Past group), 5.8 and 5.16 (rules).

## How sample content is tagged

- The strip at the top of every page has a line starting **SAMPLE** that says what on the page is sample content.
- A small dashed tag reading SAMPLE sits beside the client's name, the caption over the list, every message (empty, loading, failed), every dialog title and every notice.
- Agent names (Test agent Zero to Five) and the labels Build New Itinerary, Import Booking, Share Client Portal, Edit Itinerary, Cost Summary and its four lines, Booking Reference, Travelers, Nights, Booking Agent, Recent Activity, Duplicate Itinerary and Copy to Builder are the client's own, from today's screens. "Make this the lead" is the decided wording.
- Every other name, date, price, label and message is sample content.

## Picks drawn here, which the owner can overrule

Each page's strip lists the picks on that page by number (UN-01 to UN-26, from `flows/00-overview.md`). All were approved on 2026-11-27 as the basis for the wireframe.

## Wireframe judgments that are not in the flow maps

The maps do not settle these. They are drawn one way so the pages work, and each is open to the owner.

1. Order inside Current: the soonest trip first, and a new, empty opportunity first of all. Past: the most recent first.
2. The first current opportunity is showing on arrival. With nothing current, the most recent past one is showing.
3. The opportunity that is showing is marked in the list with the word "Showing" and a heavier edge, not by shade alone.
4. The opened opportunity carries the word Current or Past beside its name.
5. Recent Activity sits under the list.
6. The booking status is labelled "Status" on the card. The place (Lead, Active, Inactive) is a boxed word with no label, so the two words stay apart.
7. The Assigned Agent's name is itself the control that opens the list of agents. There is no separate "Change" label.
8. An opportunity with no itineraries offers Build New Itinerary and Import Booking in its empty block, while its own line above still has them. One of the two places could go.
9. A short row for another version shows name, dates, nights, status and Sell Price; the rest is behind "All facts".
10. A fresh copy shows no Booking Reference, because no source says what a copy's reference is.
11. Dates are written "12 Mar to 22 Mar 2027" and money without cents, after the short style sheet.
12. Notices sit at the bottom left of the window.
13. The dialog for a lead made inactive is titled "Choose a new lead" and its button reads "Make Inactive".
14. The client header keeps its "Client Details" link, as today.

## Not drawn

Everything marked Out in `flows/mvp-cut.md`. The ones a reader may look for: a manual close and reopen; making an inactive itinerary the lead in one step (so an inactive itinerary's menu has no Make this the lead); the working state of a button; two agents changing the same opportunity; a lost connection; long lists; the same name twice; a cancelled lead; the Client Details tab; Edit Itinerary, the builder, the import screen and the client portal.

## About the files

Plain HTML. Each page carries its own style and one short script (showing the pressed opportunity, menus that close, the Esc key, the name fields, and the note on controls that are not wired). No framework, no other files, no network. The pages were written out by `project/wireframes/_generator/build.mjs`; that script refuses to rewrite a version folder that already has pages unless it is told to.
