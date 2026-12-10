# v1. The opportunity opens in place

Low-fidelity wireframe of the opportunities layer on the client details page. Greys, system font, boxes and words. Desktop, drawn at 1440 px wide. Written 2026-11-27 by the flow designer. Nothing here is picked: the owner chooses between v1, v2 and v3 at the Direction gate.

## What this version is trying

The client page stays one page with one level. Each opportunity is a row in the list. Pressing a row unfolds it where it stands and shows that opportunity's actions and its itineraries, drawn as today's itinerary cards. More than one row can be open at once.

The idea behind it: today's page is one flat list of itinerary cards (fact #98). This version keeps that page and those cards, and only groups them. Because these clients often plan several trips at once with different agents (brief, blank 2), two opportunities can be open together and read one above the other.

## How it differs from the others

| | v1 (this one) | v2 | v3 |
|---|---|---|---|
| How an opportunity opens | In place, inside the list | Beside the list, which stays | On its own page |
| Levels | One page | One page, two panes | Two pages |
| How many can be open | Several | One | One |
| What a closed row looks like | One line in six columns | Four short lines in a narrow list | One table row, the name is a link |
| Itineraries inside | Today's cards, every fact showing | The lead as a card, the rest as short rows | One table, every version in the same columns |
| Recent Activity | Right column, as today | Under the list | Right column on the client page; not on the opportunity's page |

A second difference runs under the first one: how the itineraries are shown inside an opportunity (cards here, card and short rows in v2, a comparison table in v3). That choice can be mixed with any way of opening. If the owner likes one way of opening and another way of showing itineraries, that is a new version folder.

## The default, and why this is or is not it

The default for "a list of things that each hold a list" is an accordion, usually with one section open at a time. This version is close to that default, on purpose: it is the smallest change from today's page. It departs in two places. More than one opportunity can be open, because the designer may be comparing two trips. And a client with exactly one opportunity arrives with it already open (Map 01, step 1.13), so the common case costs no click.

## Trade-offs

For:
- One page and one level. Nothing leaves view, and the row that follows the lead changes right above the itinerary that was changed.
- Two trips can be open at once.
- The itinerary cards are the ones designers know, with every fact showing.
- A client with one opportunity needs no click.

Against:
- The page gets long as soon as an opportunity with several versions is open: each itinerary is a full card.
- An open row repeats itself: the row shows the lead's dates, status and price, and the lead's card just under it shows them again. The Assigned Agent is in the row and in the line below it.
- The line of actions (Build New Itinerary, Import Booking, Share Client Portal, More) appears once per open opportunity.
- An open opportunity has no address of its own. Coming back from Edit Itinerary or the builder to "the same opportunity, open" (Map 07, step 7.7) has to be remembered by the page.
- The room for what comes next is a strip under the lead. A change proposal "next to the lead" would push the other versions further down.

## Where the room for what comes next is

A dashed box directly under the lead card, inside every open opportunity that has a lead (Map 02, step 2.16). It is labelled as kept room. Nothing is designed in it.

## How to walk it

Open `01-client-opportunities.html` in a browser window at least 1440 px wide. Every page has a grey strip at the top, marked "Wireframe note": it names the flow steps the page shows, the picks on it, and links to the states that no button leads to (loading, a failed load, the other sample clients, the failed dialog).

- **Open an opportunity:** on page 01 press the row "Claire Whitman Botswana". It unfolds on the same page. Page 07 is the same thing, already open.
- **Change the lead:** page 07, on "Botswana Adventure with Victoria Falls" press More, then Make this the lead. Cancel, Close or the Esc key go back. Make Lead goes to the result, with Undo. "See it fail" is in the strip.
- **Make an itinerary inactive:** page 07, on "Botswana Adventure, shorter stay" press More, then Make inactive. On the result, open "Inactive (2)" and use Make active on the same itinerary to bring it back.
- **Make the lead inactive:** page 07, on the lead press More, then Make inactive. A dialog asks for the new lead.
- **Create an opportunity:** New Opportunity, beside the heading. Clear the name to see Create become unavailable. Create leads to the new, empty opportunity; its More menu has Delete, with Undo afterwards.
- **Rename:** page 07, More on the opportunity's own line, then Rename.
- **Change the Assigned Agent:** page 07, press the agent's name on the opportunity's line and choose Test agent Four.
- **Copy:** page 07, on the lead press More, then Duplicate Itinerary.
- **Leaving the page:** Build New Itinerary, Import Booking, Share Client Portal, Edit Itinerary, Copy to Builder and the Client Details tab all lead to page 21, which says where each one goes.

One of each action is wired. The same action on another itinerary or opportunity shows a small note saying where it is wired, so no control is silent.

## Pages, and the lines of the MVP cut each one covers

| Page | Shows | In lines of `flows/mvp-cut.md` |
|---|---|---|
| 01-client-opportunities | The list on arrival: Current, Past folded, New Opportunity, Recent Activity | 1.1, 1.3, 1.4, 1.5, 1.6, 1.7, 1.9, 1.22, 4.16, 5.19, 7.12 |
| 02-loading | The header first, the list as grey rows | 1.2, 7.1 |
| 03-could-not-load | The list failed; Try Again | 1.16, 7.3 |
| 04-no-opportunities | A client with none; both ways to start | 1.10, 1.12, 1.22 |
| 05-only-past-opportunities | Nothing current; Past open; a past opportunity opened in place | 1.11, 2.22, 3.15, 5.26 |
| 06-one-opportunity | One opportunity, already open, with one itinerary | 1.12, 1.13, 2.18, 3.14 |
| 07-opportunity-open | Lead, other versions, inactive folded; the four moved actions; both menus; Delete unavailable with its reason | 1.6, 2.1 to 2.6, 2.8, 2.15, 2.26, 5.9, 5.10, 5.16, 5.25, 6.1 |
| 08-itinerary-made-inactive | Moved to Inactive; notice with Undo; Make active | 2.5, 2.9, 2.10, 7.9, 7.10 |
| 09-make-this-the-lead | The short confirmation; Cancel | 3.1, 3.2, 3.5, 7.8 |
| 10-make-lead-failed | The dialog stays and says it failed; Try Again | 3.6, 7.3 |
| 11-lead-changed | The word Lead moved; the row follows; Undo | 3.4, 3.11, 7.10 |
| 12-lead-made-inactive | Make inactive pressed on the lead: choose the new lead | 3.9 |
| 13-lead-made-inactive-done | The result, with Undo | 3.9, 7.10 |
| 14-new-opportunity | The small dialog: name, Assigned Agent, client; no empty name; Cancel | 4.1 to 4.5, 4.8, 4.10, 7.8 |
| 15-opportunity-created | First in Current, open, no itineraries yet | 4.6, 4.7, 4.14, 4.18, 1.14, 2.17 |
| 16-rename | The name as a field where it stands; no empty name | 5.1, 5.2, 5.4 |
| 17-renamed | The new name | 5.3, 5.8 |
| 18-assigned-agent-changed | The new agent on the row and the line; Undo | 5.9, 5.10, 5.11, 7.10 |
| 19-opportunity-deleted | The empty opportunity is gone; Undo | 5.24, 4.14, 7.10 |
| 20-copy-arrived | The copy in the same opportunity, marked, with a notice | 6.1, 6.3, 6.4, 6.6, 6.8, 6.10 |
| 21-leaves-this-page | Stand-in for every click that leaves the client page | 2.7, 2.11, 2.12, 2.13, 2.14, 6.5 |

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
2. With more than one opportunity, every row is closed on arrival.
3. The booking status is labelled "Status". The place (Lead, Active, Inactive) is a boxed word with no label, so the two words stay apart.
4. The Assigned Agent's name is itself the control that opens the list of agents. There is no separate "Change" label.
5. An opportunity with no itineraries offers Build New Itinerary and Import Booking in its empty block, while its own line above still has them. One of the two places could go.
6. A fresh copy shows no Booking Reference, because no source says what a copy's reference is.
7. Dates are written "12 Mar to 22 Mar 2027" and money without cents, after the short style sheet.
8. Notices sit at the bottom left of the window.
9. The dialog for a lead made inactive is titled "Choose a new lead" and its button reads "Make Inactive".
10. The client header keeps its "Client Details" link, as today.
11. A sample itinerary photo is a grey box marked "Photo".

## Not drawn

Everything marked Out in `flows/mvp-cut.md`. The ones a reader may look for: a manual close and reopen; making an inactive itinerary the lead in one step (so an inactive itinerary's menu has no Make this the lead); the working state of a button; two agents changing the same opportunity; a lost connection; long lists; the same name twice; a cancelled lead; the Client Details tab; Edit Itinerary, the builder, the import screen and the client portal.

## About the files

Plain HTML. Each page carries its own style and one short script (menus that close, the Esc key, the name fields, and the note on controls that are not wired). No framework, no other files, no network. The pages were written out by `project/wireframes/_generator/build.mjs`; that script refuses to rewrite a version folder that already has pages unless it is told to.
