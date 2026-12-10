# 00. Overview of the flow maps

Phase 3 Flows, written 2026-11-27 by the flow designer. Nothing here is approved: the owner approves the maps and the MVP cut together at the Flow gate.

**What is mapped:** the opportunities layer on the client details page of the itrvl agent app (client, then opportunities, then itineraries). Desktop web, 1440 px wide, English only.

**What is not mapped:** the trip builder, Edit Itinerary, the room modal, and the client portal. Where a journey leaves the client page, the map stops at the click and says so (`LEAVES PAGE`).

## The maps

| File | Journey | Where it comes from |
|---|---|---|
| `01-see-a-clients-trips.md` | Open a client and see their opportunities, current and past | Brief flow 1 (fact #14); walkthrough U01 (fact #39) |
| `02-work-inside-an-opportunity.md` | See the lead and the other versions; use the four actions that move here | Brief flow 2 (facts #15, #125, #151) |
| `03-change-the-lead.md` | Make a different itinerary the lead | Brief flow 3 (fact #16); decision 2026-11-27 |
| `04-start-a-new-opportunity.md` | Create an opportunity from the client page | Brief flow 4 (fact #17); decision 2026-11-27 |
| `05-edit-and-close-an-opportunity.md` | Rename it, change its Assigned Agent, and how it becomes past, closes or is deleted | Brief "Open for you to decide" 1, 3 and 4 (fact #21); fact #131; walkthrough U01 "Renaming a group" |
| `06-copy-a-trip.md` | See where a copy went, as far as it shows on the client page | Brief flow 6 (facts #19, #139) |
| `07-shared-states.md` | The small flows every journey shares: loading, failing, out-of-date pages, permissions, coming back | Nobody described these; added by the map |
| `differences.md` | Where the maps depart from what the client supplied, and why | |
| `mvp-cut.md` | Each step in or out of the first working wireframe, with the reason | |

**Added 2026-12-08, round 3, not approved:** maps `08-` to `16-` and `brief-questions.md` cover the client's brief of 5 December ("opportunities and changing a confirmed ROW trip"). They are not listed above, and nothing else in this file was changed for them. Start at `08-tell-the-four-kinds-apart.md`.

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
