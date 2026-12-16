# 00. Overview of the flow maps

Phase 3 Flows, written 2026-11-27 by the flow designer. Nothing here is approved: the owner approves the maps and the MVP cut together at the Flow gate.

Revised 2026-12-16 for Version A (F-74; spec 006): the names and the lists only. What changed is marked "2026-12-16" where it stands. The rest of this file is as written on 2026-11-27 and describes round 1.

**What is mapped:** the opportunities layer on the client details page of the itrvl agent app (client, then opportunities, then itineraries). Desktop web, 1440 px wide, English only.

**What is not mapped:** the trip builder, Edit Itinerary, the room modal, and the client portal. Where a journey leaves the client page, the map stops at the click and says so (`LEAVES PAGE`).

## The maps

| File | Journey | Where it comes from |
|---|---|---|
| `01-see-a-clients-trips.md` | Open a client and see their opportunities, current and past | Brief flow 1 (fact #14); walkthrough U01 (fact #39) |
| `02-work-inside-an-opportunity.md` | See the lead and the other versions; use the four actions that move here | Brief flow 2 (facts #15, #125, #151) |
| `03-change-the-lead.md` | Make a different itinerary the lead; and, since 2026-12-16, move a card and make it the favorite | Brief flow 3 (fact #16); decisions 2026-11-27, 2026-12-16; spec 006 |
| `04-start-a-new-opportunity.md` | Create an opportunity from the client page | Brief flow 4 (fact #17); decision 2026-11-27 |
| `05-edit-and-close-an-opportunity.md` | Rename it, change its Assigned Agent, and how it becomes past, closes or is deleted | Brief "Open for you to decide" 1, 3 and 4 (fact #21); fact #131; walkthrough U01 "Renaming a group" |
| `06-copy-a-trip.md` | See where a copy went, as far as it shows on the client page | Brief flow 6 (facts #19, #139) |
| `07-shared-states.md` | The small flows every journey shares: loading, failing, out-of-date pages, permissions, coming back | Nobody described these; added by the map |
| `differences.md` | Where the maps depart from what the client supplied, and why | |
| `mvp-cut.md` | Each step in or out of the first working wireframe, with the reason | |

**Added 2026-12-08, round 3, not approved:** maps `08-` to `16-` and `brief-questions.md` cover the client's brief of 5 December ("opportunities and changing a confirmed ROW trip"). They are not listed above, and nothing else in this file was changed for them. Start at `08-tell-the-four-kinds-apart.md`.

**Revised 2026-12-16 for Version A, not approved:** maps 03, 08, 10, 11, 12, 14 and 16 in full; in maps 02, 07 and 15 only the steps named at their top. Maps 09 and 13, `brief-questions.md` and `mvp-cut.md` were not revised and still describe the page before Version A. Three maps keep their file names and have new titles:

| File | Title now | Where to follow |
|---|---|---|
| `03-change-the-lead.md` | Change the lead, and the favorite | Making any card the lead (part A); making a card the favorite (part B) |
| `08-tell-the-four-kinds-apart.md` | Tell the four kinds apart | The favorite, the lead, a proposal, an original, a replaced original, the line above the list |
| `10-start-a-change-from-the-confirmed-lead.md` | Start a change from a confirmed itinerary | Any confirmed itinerary as the start; where a new proposal lands is unknown |
| `11-read-a-change-proposal.md` | Read a change proposal | Going from a proposal to its original and back (11.19 to 11.34) |
| `12-make-a-paid-proposal-the-lead.md` | The client says yes to a proposal, and it becomes the lead | "Mark as Confirmed", the changelog's question, the original afterwards |
| `14-several-proposals-under-one-lead.md` | Several proposals of one original | An original cancelled or made inactive (14.18, 14.19) |
| `16-fix-a-wrong-lead-or-grouping.md` | Fix a wrong lead or a wrong grouping | A wrong favorite (16.20) |

**Not mapped, listed only:** brief flow 5, "Start a trip in the builder" (pick the client, then the opportunity). Parked as open item O-17 by the decision of 2026-11-27. The maps touch it in one place: pressing Build New Itinerary inside an opportunity already tells the builder which client and which opportunity (step 2.11), so that route does not need the parked pick.

## How the journeys join

```mermaid
flowchart LR
  a["Open the client<br/>(map 01)"] --> b["Open an opportunity<br/>(map 02)"]
  a --> d["Start a new opportunity<br/>(map 04)"]
  d --> b
  b --> c["Change the lead<br/>(map 03)"]
  b --> e["Rename, reassign,<br/>close or delete<br/>(map 05)"]
  b --> f["Copy a trip<br/>(map 06)"]
  b --> g[["LEAVES PAGE<br/>Edit Itinerary"]]
  b --> h[["LEAVES PAGE<br/>the builder"]]
  h -->|"comes back with<br/>a new itinerary"| b
  g -->|"Client Details link"| a
  s(["Shared states<br/>(map 07)"]) -.-> a
  s -.-> b
```

## How to read a map

Every step has a number (1.1, 1.2 and so on) that a spec's `Flow step:` line can point to. Every step has one kind. The kind is always written as a word, never shown by colour alone.

| Kind | Means | In the diagram |
|---|---|---|
| Happy | The route when everything goes right | Plain box |
| Sad | Something goes wrong | Rounded box, label starts `SAD` |
| Dead end | A place a person could get stuck. Each has a way out, or is in the dead-end list below | Six-sided box, label starts `DEAD END` |
| Micro | A small flow around the main one: empty state, loading, a cancelled dialog, a return | Pill, label starts `MICRO` |
| Unknown | No source describes it. It is not guessed. Directions are offered and the owner chooses | Dashed box, label starts `UNKNOWN` |
| Leaves page | The journey goes to another product screen and the map stops | Double-edged box, label starts `LEAVES PAGE` |
| Out | Named so it is not lost, but outside this project or parked | Label starts `OUT` |

Three more labels are used in the step tables:

- **Source** gives the fact number in `project/facts.md`, the decision date in `project/decisions.md`, or the research report.
- **Flow designer's judgment** marks a small gap filled under the owner's rule of 2026-11-27 ("the lead uses its best judgment and fills the gaps"). The owner can overrule any of them.
- **SAMPLE** marks a name, number or wording no source gives.

## The things on the page, and their states

| Thing | States | Source |
|---|---|---|
| Client | Has no opportunities; has some | Fact #14 |
| Opportunity | **Current** or **Past**. "An opportunity stays active while any of its itineraries is in the future." Whether it can also be closed by hand is unknown (UN-02) | Fact #24; decision 2026-11-27 (two groups) |
| Itinerary, its place in the opportunity | **Lead** (one per opportunity, "the version that counts"), **Active** ("still in play"), **Inactive** ("set aside by hand, or cancelled") | Facts #11, #12, #136 |
| Itinerary, its booking status | A second, separate word. Today's cards show "Quoted". The full list is unknown (UN-13) | Fact #99 |

An itinerary therefore carries two words at once, for example Lead and Quoted. The wireframes have to keep the two apart.

**2026-12-16, Version A.** The row "its place in the opportunity" is history. What a card can carry now, beside its booking status (map 08, steps 8.15 to 8.21):

| Mark | Which card | Source |
|---|---|---|
| **Favorite**, with a star | The top card of the list, whatever it is: "the itinerary the client sees first". Exactly one | Glossary 2026-12-16; spec 006, 2a |
| **Lead**, with the dark strip | Any one card, chosen with "Make This the Lead". Not tied to a place | Decision 2026-12-16; spec 006, 3a |
| **Proposal**, and "Proposal for [original]" at its foot | A changed copy of a confirmed itinerary that the client has not yet said yes to. Anywhere in the list | Glossary 2026-12-16; spec 006, section 4 |
| A list of its proposals at its foot | An original: a confirmed itinerary a proposal was made from. No tag of its own | Spec 006, section 5 |
| **Replaced by [Booking Reference]** | An original one of whose proposals is now the lead. It stays Confirmed | Decision 2026-12-16 |
| **Inactive** | A state any card but a cancelled one can be in (the eye) | Decisions 2026-12-05, 2026-12-08 |
| The status "Cancelled", faded | A cancelled itinerary. It cannot take the top place | Decision 2026-12-08; spec 006, 1d |

Fixed rules that every map obeys (facts #22 to #25; decision 2026-11-27): every itinerary belongs to a client and an opportunity; an itinerary can't be moved to another opportunity; an opportunity stays active while any of its itineraries is in the future; clients never see opportunities.

## Names, used the same way everywhere

| Name | Used for | Why this word | Not used |
|---|---|---|---|
| Opportunity | One trip the client is planning | The brief's word (fact #7) | "Trip group", "group" (the walkthrough's words, fact #47), "deal" |
| Lead | The one itinerary that counts in an opportunity | The brief's word (fact #11); a word label was decided 2026-11-27 | "Featured" (today's label, fact #98), "live" (walkthrough), "primary" |
| Active, Inactive | The other itineraries | The brief's words (fact #12) | "Archived", "set aside" as a status |
| Current, Past | The two groups of opportunities | Decision 2026-11-27 | "Open and closed", "won and lost" (research 01, suggestion 5) |
| Assigned Agent | The person responsible for an opportunity | Today's label on this page (fact #86). The brief also says "owner" (fact #21); the maps use one name for the one thing | "Owner" as a label. Open to the owner: see UN-05 |
| Booking Agent | The agent shown on an itinerary card today | Today's label (fact #99). A different thing from Assigned Agent | |
| Share Client Portal, Import Booking, Build New Itinerary, Edit Itinerary | Today's actions, kept word for word | Facts #86, #99 | |
| Make this the lead | The action that changes the lead | Decision 2026-11-27 | |

**2026-12-16, Version A.** Names added or changed. Each is used the same way in every revised map:

| Name | Used for | Why this word | Not used |
|---|---|---|---|
| Lead | Unchanged in meaning. No longer "the first card": any card, told by its tag and strip | Decision 2026-12-16 | "The top card" for the lead |
| Favorite | The top card of an opportunity's list: the itinerary the client sees first | Glossary 2026-12-16; the tag on the card | "Featured"; "the lead" for the top card |
| Proposal | A changed copy of a confirmed itinerary that the client has not yet said yes to; a card of its own | Glossary 2026-12-16. The brief's "change proposal" is the same thing | "Branch"; "drawn under" its original |
| Original | The confirmed itinerary a proposal was made from | Glossary 2026-12-16; the button "Go to Original" | "Parent"; "the lead" when the original is meant |
| Option | An itinerary that is not the lead, not a proposal and not an original. The maps' word only; the page shows none (map 08, UN-27) | Maps 08 to 16 | |
| Make This the Lead | The one action that changes the lead: in a card's menu, and on a "Client confirmed" entry in the changelog | Spec 005; spec 006, 3b | "Make this the lead" (the earlier spelling), dragging |
| Mark as Confirmed | The menu action on a proposal that records the client's yes | Decision 2026-12-16; spec 006, section 9 | |
| Move to Top (Favorite), Move Up, Move Down | The menu actions that move a card. Dragging by the handle does the same | Spec 006, section 8 | |
| Go to Original | The button on a proposal that goes to its original's card | Spec 006, 4b | |
| Proposal for, Made from, Replaced by | The words at a proposal's foot (the second when it is the lead), and the tag on a replaced original | Spec 006, 4b, 4c, 5d | "Changes from [name]" (the title row, gone from the card) |
| Open proposal | A proposal that is not cancelled and not the lead; by the lead's judgment, also not inactive | Spec 006, 5a, 5e | |

Labels the maps had to add, because no source gives one, are SAMPLE: New Opportunity, Rename, Make inactive, Make active, Delete, Make Lead, Create, Try Again, Undo, "No itineraries yet", "New copy". So is every example message written in quotes in maps 01 to 07 that has no fact number beside it, and every count in a heading such as "Current (2)". They are wording for the owner to settle, not decisions.

## Navigation

- **Two levels on one page, no more.** Client, then its opportunities, then each opportunity's itineraries. The third level, Edit Itinerary, already exists and is outside this project. The maps add no settings page and no separate "manage opportunities" screen.
- **The two tabs stay:** the list of opportunities, and Client Details (fact #87). Client Details is unchanged and is not redrawn.
- **How an opportunity opens is left to phase 4.** The decision of 2026-11-27 puts opportunities in the main column as a list or table. It does not say how one is opened. The maps work for all three ways, and this is a real difference for the wireframe versions to show:
  - It opens in place: the row unfolds to show its itineraries, and more than one can be open.
  - List and detail side by side: the list stays, and the picked opportunity shows next to it.
  - Its own page: the row is a link, with a way back. This adds a level.
- The meeting's "maybe it's a tab that you just click on" (fact #140) is not followed, because of the decision above. It is recorded in `differences.md`.

## Unknown steps

A step no source describes. Each is written out in full, with directions and a pick, in the map named. The owner chooses; nothing below is settled.

| ID | The question | Map step | Open item | What I would pick, in short |
|---|---|---|---|---|
| UN-01 | Which itineraries, and which date, keep an opportunity in Current | 1.4 | O-21 | The rule as written, counted on the trip's end date |
| UN-02 | Can a designer close an opportunity by hand, and reopen it | 5.21 | O-21 | Not in the first wireframe; ask the client one question that could make closing free |
| UN-03 | Is the Past group open or folded on arrival | 1.7 | O-22 | Folded to one line with a count; open by itself when nothing is current |
| UN-04 | Which facts an opportunity row shows, and whether they follow the lead | 1.5 | O-23, O-24 | Name, lead's dates, lead's status, Assigned Agent, number of itineraries, lead's Sell Price; they follow the lead |
| UN-05 | What the tab, the list and the responsible person are called | 1.3 | new | "Opportunities" and "Assigned Agent" |
| UN-06 | How a client with no opportunities starts the first one | 1.10 | new | Offer both Build New Itinerary and New Opportunity |
| UN-07 | What stays in the client header once Assigned Agent moves | 2.2 | new | Nothing: each opportunity shows its own |
| UN-08 | What Share Client Portal does today, and what it shares from inside one opportunity | 2.14 | new | The same as today, placed in each opportunity |
| UN-09 | What Import Booking opens | 2.13 | new | Kept as today; the import lands in this opportunity |
| UN-10 | Does the first itinerary in an opportunity become the lead by itself | 2.12 | O-24 | Yes |
| UN-11 | Where an itinerary is made inactive or active by hand, and what the action is called | 2.9 | new | On the itinerary's menu here, at once, with Undo |
| UN-12 | The order of itineraries inside an opportunity, and what happens to today's drag order | 2.4 | O-25 | Lead, then active by most recently changed, then inactive folded |
| UN-13 | The list of booking statuses, and what today's status button does | 2.6 | new | Show the status as a word only |
| UN-14 | What the old lead becomes | 3.2 | O-24 | Active |
| UN-15 | What happens when the lead is made inactive or is cancelled; may there be no lead | 3.9, 3.10 | O-24 | By hand: ask for the new lead in the same step. Cancelled: flag it, nothing automatic |
| UN-16 | Can an inactive itinerary be made the lead in one step | 3.8 | new | Yes, and it becomes active |
| UN-17 | What the client sees when the lead changes, and whether the confirmation says so | 3.2 | new | Say only what changes on this page until the client answers |
| UN-18 | The name of a new opportunity before any itinerary exists | 4.2 | O-26 | Pre-filled with the client's name; the designer adds the place |
| UN-19 | Two opportunities with the same name | 4.9 | new | Allowed, with a note under the name |
| UN-20 | Changing the Assigned Agent: at once or confirmed, and is the new agent told | 5.10 | O-27 | At once, with Undo; ask the client about telling the new agent |
| UN-21 | Deleting an opportunity: who, and when | 5.24 | O-27 | Only when it holds no itineraries; at once, with Undo |
| UN-22 | Who may see and change which opportunities | 7.6 | O-27 | Everyone who can open the client can do everything, in the wireframe |
| UN-23 | Is a past opportunity locked | 5.26 | new | No: Past is a grouping, not a lock |
| UN-24 | Copying on the client page: where it starts, the copy's name and state, where the designer lands | 6.1 to 6.4 | new | On the itinerary's menu; the copy is active, not the lead; the designer stays on the page |
| UN-25 | How today's itineraries are grouped into opportunities on day one | 1.21 | new | A question for the client; a one-time tidy-up is needed |
| UN-26 | Does Recent Activity record opportunity events | 1.9 | O-27 | Not in the first wireframe |

O-25's first half (does a paid change proposal use the same control as a manual change of lead) stays open and is not mapped: change proposals are outside this project for now (decision 2026-11-27). Step 3.12 leaves room for it.

**2026-12-16:** that paragraph is history. Change proposals are mapped (maps 08 to 16), and the answer is yes: a proposal becomes the lead with the same "Make This the Lead" as any card (map 03, step 3.18; map 12, step 12.11).

### Unknowns changed or added on 2026-12-16 (Version A)

The table above lists UN-01 to UN-26 as written on 2026-11-27. Maps 08 to 16 hold UN-27 to UN-71, each written out in its own map and not listed in this file. What Version A changed:

| ID | The question | Map | State on 2026-12-16 |
|---|---|---|---|
| UN-12 | The order of itineraries | 02 | Settled: the designer's own order; the top card is the favorite |
| UN-14 | What the old lead becomes | 03 | Settled: it keeps everything but the tag and strip, and stays where it is |
| UN-15 | The lead made inactive, or cancelled | 03 | Half settled (inactive: it fades in place and stays the lead). A cancelled lead is still open; see UN-30 |
| UN-16 | An inactive itinerary made the lead | 03 | Settled, as built: yes |
| UN-17 | What the client sees: the favorite and the lead | 03 | Rewritten. For the client |
| UN-27 | How each card names its kind | 08 | Revised: three more marks exist. For the owner |
| UN-28 | What says "what's around it" before scrolling | 08 | Settled in part by the line above the list; the side menu is still open |
| UN-29 | Which itineraries are "canceled" now | 08 | Revised: a replaced lead is no longer drawn as cancelled. For the client |
| UN-31 | May a canceled itinerary be moved | 08 | Closed 2026-12-08: anywhere but the top |
| UN-37 | Starting a change from something else | 10 | Settled in part: any confirmed itinerary makes a proposal. The other cases for the client |
| UN-40 | Where the three states of a stay are shown | 11 | Revised for the foot row. For the owner |
| UN-44 | How the designer is asked | 12 | Settled: by the "Client confirmed" entry in the changelog |
| UN-45 | The way back to the question | 12 | Settled: the entry keeps its button |
| UN-46 | When the replaced original becomes canceled | 12 | Rewritten. For the client |
| UN-50 | What the new lead keeps | 12 | Settled in part |
| UN-51 | An unconfirmed card made the lead over a confirmed one | 12 | Settled, as built: allowed |
| UN-57 | Where the remaining proposals belong | 14 | Settled in part: with their original. What they are compared with afterwards is still open |
| UN-60 | The order of proposals | 14 | Closed: the designer's order |
| UN-61 | A long run of proposals | 14 | Revised. For the owner |
| UN-70 | What may move between opportunities | 16 | One row revised: a proposal no longer moves with its original |
| **UN-72** | A cancelled card at the top by another route | 03, step 3.30 | New. For the owner |
| **UN-73** | Where a new proposal, or a copy, lands in the list | 10, steps 10.4, 10.16 | New. For the owner |
| **UN-74** | "Mark as Confirmed": what it stands for, where it is offered, taking it back | 12, steps 12.23, 12.28, 12.29, 12.31 | New. For the client, then the owner |
| **UN-75** | A proposal whose original is cancelled or set aside | 14, steps 14.18, 14.19; 11, steps 11.26, 11.27 | New. For the client |
| **UN-76** | "Accepted", "Replaced by" and "Proposal for" where they may not fit | 12, steps 12.25 to 12.27; 14, step 14.21 | New. For the owner |
| **UN-77** | The favorite at launch | 16, step 16.20 | New. For the client |
| **UN-78** | A past opportunity under Version A | 03, steps 3.15, 3.28 | New. For the owner |

## Dead ends

| ID | Where a person gets stuck | Way out | Map step |
|---|---|---|---|
| DE-01 | An itinerary was built or imported in the wrong opportunity. It can't be moved (fixed rule) | **None under the fixed rule.** Workaround only: build it again in the right opportunity and make the wrong one inactive. Open item | 2.25 |
| DE-02 | A designer copies last year's trip to reuse it for a new trip. The copy lands in last year's opportunity and can't be moved | **Partial.** The old opportunity comes back to Current and can be renamed, but the two trips then share one opportunity. Open item | 6.9 |
| DE-03 | The grouping of today's itineraries on day one is wrong, and can't be corrected | **None under the fixed rule.** Depends on UN-25. Open item | 1.21 |
| DE-04 | An opportunity was created by mistake and holds nothing | Delete, if the owner accepts the pick in UN-21. Without it: **none** | 4.14, 5.24 |
| DE-05 | A trip was dropped. Its quotes are dated in the future, so the opportunity stays in Current until the dates pass | **None in the first wireframe** if the pick in UN-02 is accepted. Open item | 5.23 |
| DE-06 | A client has no opportunities, and the buttons that start a trip have moved into opportunities | Given: the empty state carries the way forward (1.10) | 1.10 |
| DE-07 | The lead is cancelled and it is the only itinerary | Given: the opportunity says so and offers Build New Itinerary and Import Booking (2.20) | 2.20 |
| DE-08 | The list of opportunities does not load | Given: Try Again; the header and Client Details still work (1.16) | 1.16 |
| DE-09 | The client can't be found, or the agent may not open it | Given: a message with a way back (1.17) | 1.17 |
| DE-10 | The designer leaves the builder without finishing | Given: nothing is created; the opportunity is as it was (2.12). If it was created empty first, see DE-04 | 2.12 |
| DE-11 | The Assigned Agent no longer works here | Given only if anyone may reassign (UN-22). Otherwise **none** | 5.18 |

**2026-12-16, Version A.** Dead ends DE-12 to DE-23 are in maps 09 to 16 and are not listed in this file. Changed or added:

| ID | Where a person gets stuck | Way out | Map step |
|---|---|---|---|
| DE-17 | The question "make it the lead?" was left and cannot be found again | Given since spec 005: the changelog entry keeps its button until it is used | 12.6 |
| DE-20 | Proposals never close, and now also stay when their original is cancelled | The eye only: an inactive proposal is listed but not counted as open. Open item | 14.14, 14.18 |
| DE-24 | A proposal was marked as confirmed by mistake, and it is found after the notice has gone | **None on this page.** "Mark as Confirmed" has no opposite. Open item (UN-74) | 12.28 |
| DE-25 | The favorite was changed by a slip and found later. Nothing records it | **Partial.** The line above the list and the star show the present favorite, and it can be moved back; nothing says what it was before or when it changed. Open item (O-127 a) | 3.31 |

## Comparable flows drawn on

Found with Mobbin `search_flows` (web) on 2026-11-27. Each preview is a few evenly spaced screens of a demo account, not every step, and none was clicked through.

| Flow | What was taken from it | Used in |
|---|---|---|
| [Salesforce, Changing a lead owner](https://mobbin.com/flows/43963829-1a04-4060-9c95-986746b4e850) | A header button opens a small dialog: the new owner, a "Send notification email" tick box, and a line saying what else moves with the record. A notice then names the new owner | 5.10, 5.17 |
| [Twenty, Adding an account owner](https://mobbin.com/flows/a2ff72f8-d462-498c-a764-cfbb4fb69e40) | The owner is picked in place from a list with a search box, saved at once. The list offers "No Account Owner", so an owner can be empty there | 5.9 to 5.11 |
| [HubSpot, Updating a priority](https://mobbin.com/flows/706a07c3-15b9-49b0-8151-bd85ae9d4d18) | A field changed in place is saved at once, and a notice reads "changes saved" with an Undo link | 5.11, 7.10 |
| [Plain, Renaming a customer](https://mobbin.com/flows/d6233305-5591-4ffd-99d0-3d260efc5944) | A menu item opens a one-field dialog with Save and Cancel; a notice confirms the rename | 5.1 |
| [Twenty, Renaming a file](https://mobbin.com/flows/872adc7a-fbcb-472c-8aa3-46aefc828e69) | The name turns into a field in the row itself; no dialog | 5.1 |
| [Productboard, Archiving an opportunity](https://mobbin.com/flows/e782c6e2-433d-4be0-b6e3-089e0d3efa69) | Duplicate, Archive and Delete are three separate menu items, Delete apart and in red. After archiving, a bar on the item says so and carries "Unarchive" | 5.21, 5.22 |
| [Pipedrive, Archiving a deal](https://mobbin.com/flows/f8b06953-9faa-4fd4-91d6-00fbafdc5925) | The dialog lists what stops working and says it can be undone. Afterwards the deal carries the word ARCHIVED and a bar explains why it can't be edited | 5.21, 5.26 |
| [Upwork, Archiving an activity](https://mobbin.com/flows/466411ed-b314-469f-bee4-b5adef4a6182) | Active and Archived are two groups. After the last active item is archived, the Active group shows an empty state | 1.11 |
| [Clay, Restoring a contact](https://mobbin.com/flows/5dca0a68-2dc1-4b5d-a88e-c49f596e7c45) | Restore is one click on the row in the archive list, followed by a notice | 5.22 |
| [Airtable, Duplicating a base](https://mobbin.com/flows/cf42a4fc-b57b-4e0a-8d80-5d6a683af2a1) | The copy dialog says where the copy will be created, and ends with "Successfully duplicated" and an Open button | 6.4 |
| [Productboard, Duplicating an opportunity](https://mobbin.com/flows/72472dfd-b0ea-43ac-86ef-3ee138b8da87) | The dialog says what is not copied. The person lands on the copy, named with "(duplicate)" | 6.3, 6.4 |
| [folk, Duplicating a group](https://mobbin.com/flows/28848aaa-eb57-4e40-bae7-ff81597bc4fa) | A progress line while copying, a notice when done, and the copy named "… copy" appears in the list | 6.3 |
| [Airbnb, Setting default payment method](https://mobbin.com/flows/1235ff50-45a0-4fe8-9303-3951c716ced2) | "Set Default" on the row's menu; a DEFAULT word tag appears on the row. No confirmation | 3.1, 3.4 |
| [Link, Setting a card as default](https://mobbin.com/flows/271b26e0-c25c-4d50-9710-94c5adaebee2) | After the change the default moves to the top of the list and carries the tag | 3.4 |
| [Blue Apron, Setting an address as default](https://mobbin.com/flows/76c12608-5d9e-4786-9ce6-532c4b506e5f) | With one item, that item is the default | 2.18 |

The research reports (`project/research/01` to `03`) were read in full and their examples are not repeated here.

**2026-12-16:** the Link row above ("the default moves to the top of the list") is history: under Version A the lead stays where it is. The flows drawn on for Version A are cited in maps 03, 11 and 12; research report 04 (`project/research/04-linking-proposals-to-originals.md`) was read for the link between a proposal and its original.

## Behaviour checklist used

The Slop Patterns behaviour list was read (one-line entries; "The Confirm Reflex" was opened in full) and used as a checklist of what a generated flow usually forgets. The entries that changed a step:

| Pattern | What it made the maps add |
|---|---|
| No Undo; The Confirm Reflex | Undo for small changes that can be taken back, in place of an "Are you sure?" on each (7.10). A confirmation is kept only where the owner decided one (3.2) and where something can't be taken back |
| Silent Success; The Optimistic Delete; The Spinner That Never Fails | Nothing is shown as changed until it has changed; every action has a failed state (7.3) |
| Surprise at Checkout; Silent Mutation | A confirmation says what else will change, not only "are you sure" (3.2, UN-17) |
| Blank Page, No Instructions | Every empty state says what it is and carries the next step (1.10, 1.11, 2.17) |
| Toast For Everything | A notice appears only when the change is out of view or can be undone (7.9) |
| Double-Submit Duplicates | Create, copy and confirm ignore a second press (7.2) |
| Edits Lost On Leave; Filters Lost On Back | Typed text survives a failure; coming back restores the open opportunity (7.3, 7.7) |
| Colour-Only Status | Lead, Active, Inactive, Current, Past and every status are words (7.12; fact #57) |
| The Dialog You Can't Tab Into; The Untitled Dialog | Dialog rules in 7.8 |
| Same CRUD, Every Object | Rename, reassign and delete are not given the same dialog by reflex (map 05) |
| Arrangements That Forget | Today's drag order has no successor: asked in UN-12 |
