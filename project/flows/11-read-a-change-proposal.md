# 11. Read a change proposal

**Journey:** a change proposal sits under the confirmed lead. The designer reads it on the client page to see three things: which stays are carried over and still booked, which are new and only quoted, and which of the lead's bookings will be cancelled, each with its fee.

**From:** the client's brief of 5 December, use case U04 ("In the proposal, how does X read as already booked and Z as new and quoted? What happens if the designer edits X in the proposal? (It becomes a new quoted stay and X's booking will be cancelled.)"), U06 ("How do they see what's carried over (X), what's new (Z), and what will be cancelled (Y) with its fee?"), and the definition "Carried-over stay: a booked stay copied into a change proposal unchanged. It is still confirmed, at its booked price". Feedback notes F-21, F-23. Decisions of 2026-12-08: a proposal is a full itinerary card of its own (F-33), and its changes part is folded by default (F-36).

**Reference, not the spec:** the brief's example, a lead with two confirmed stays X and Y, where the client wants Y upgraded to Z.

**Where this map stops:** the proposal is edited in Edit Itinerary or the builder, and the client reviews it in the portal (U05). Both are **outside this page**. The warning a designer gets at the moment of editing a carried-over stay is inside Edit Itinerary and is not mapped.

Read `08-tell-the-four-kinds-apart.md` for how maps 08 to 16 are written, and `00-overview.md` for the legend.

## The map

```mermaid
flowchart TD
  s11_1["11.1 The proposal's card,<br/>under the lead"] --> s11_2["11.2 Its own facts: dates, stays,<br/>status, Booking Reference, costs"]
  s11_2 --> s11_3["11.3 Open 'Changes from' at its foot<br/>(folded on arrival)"]
  s11_3 --> s11_4["11.4 What changed, old against new:<br/>dates, nights, travelers,<br/>stays added and removed, Sell Price"]
  s11_3 --> s11_5["11.5 Each stay in one of three states<br/>(UNKNOWN where they are shown, UN-40)"]
  s11_5 --> s11_6["11.6 Carried over (X):<br/>still booked, at its booked price"]
  s11_5 --> s11_7["11.7 New (Z): quoted, not booked"]
  s11_5 --> s11_8["11.8 To be cancelled (Y):<br/>the lead's booking, with its fee<br/>(UNKNOWN the fee before cancelling, UN-41)"]
  s11_6 --> s11_9("SAD 11.9 X was edited in the proposal:<br/>it now reads as new and quoted,<br/>and X's booking joins the to-be-cancelled list")
  s11_3 --> s11_10(["MICRO 11.10 Nothing will be cancelled:<br/>that part is not shown"])
  s11_3 --> s11_11(["MICRO 11.11 Nothing differs from the lead:<br/>says so"])
  s11_4 --> s11_12["UNKNOWN 11.12 The lead changed after<br/>the proposal was made (UN-42)"]
  s11_6 --> m14["Go to map 14: a carried-over stay<br/>that is no longer booked"]
  s11_2 --> e1[["LEAVES PAGE 11.13 The pencil: Edit Itinerary,<br/>to change the proposal<br/>(outside this page)"]]
  s11_2 --> e2[["LEAVES PAGE 11.14 The client reviews it<br/>in the portal, U05<br/>(outside this page)"]]
  e2 -->|"the client pays, or the designer<br/>confirms it by hand"| m12["Go to map 12"]
  e2 -->|"the client says no"| s11_15["UNKNOWN 11.15 How a proposal<br/>is closed (UN-43)"]

  classDef unknown stroke-dasharray: 5 5
  class s11_12,s11_15 unknown
```

## Steps

| # | Step | Kind | What happens | On the page today | Source |
|---|---|---|---|---|---|
| 11.1 | The proposal's card | Happy | Directly under the lead, set in by the width of the handle strip, joined by a bent line, with the word "Proposal". No handle | Exists | Decisions 2026-12-05, 2026-12-08 |
| 11.2 | Its own facts | Happy | A full itinerary card: its picture, name, dates, the line of stays, its status, Booking Reference, Travelers, Nights, Booking Team and the Cost Summary (Supplier Cost, My Margin, Sell Price, Invoiced). Each value is the proposal's own. Its eye makes only the proposal inactive | Exists | Decision 2026-12-08 (F-33) |
| 11.3 | Open "Changes from [lead's name]" | Happy | The heading at the foot of the card is a button with a small arrow. It is folded on every arrival; pressing it shows the table | Exists | Decision 2026-12-08 (F-36) |
| 11.4 | What changed, old against new | Happy | One row per thing that differs from the lead: Travelers, Nights, Dates, Stays ("added [name]" or "removed [name]"), and Sell Price with the difference set heavier after the new price. Only what changed has a row. The rows are worked out from the two itineraries | Exists | Decision 2026-12-05 (the table); `changelog.ts` |
| 11.5 | Each stay in one of three states | Happy, with an unknown | The brief asks for more than "added" and "removed": every stay of the proposal is either carried over or new, and every booking of the lead that the proposal does not keep is to be cancelled. The page holds none of this: a stay is only a name, with one possible flag ("Not confirmed"). Where the three states are shown: **UN-40** | New | Brief U04, U06; F-23 |
| 11.6 | Carried over | Happy | A stay copied from the lead unchanged. It "is still confirmed, at its booked price". It must read as booked, so the designer and the client can see that agreeing to the proposal does not put it at risk | New | Brief, Words to know; fact #143 |
| 11.7 | New | Happy | A stay that is not in the lead, or that replaces one. It is quoted, not booked, and its price is a new price | New | Brief U04; fact #143 ("Only the changed one is quoted") |
| 11.8 | To be cancelled, with its fee | Happy, with an unknown | A booking the lead holds that the proposal does not keep. It is not one of the proposal's stays, so the stays line cannot carry it: it needs a place of its own. Each has its own fee, because "replaced stays are cancelled one at a time" (rule 4). What figure can be shown before anything is cancelled: **UN-41** | New | Brief rules 4, 5; U06 |
| 11.9 | A carried-over stay was edited | Sad | The designer changes X in the proposal (new dates, a different room). Back on this page, X no longer reads as carried over: it reads as new and quoted, and X's booking has joined the to-be-cancelled list with its fee. The same hotel name can therefore appear twice in one proposal's changes, once as new and once as to be cancelled. The two must be told apart by what differs (dates or room), not by the name alone | New | Brief U04 |
| 11.10 | Nothing will be cancelled | Micro | A proposal that only adds a stay in the middle of the trip cancels nothing. The to-be-cancelled part is not shown; no empty heading and no "$0" line | New | Fact #51 ("If a value is missing, hide the section") |
| 11.11 | Nothing differs from the lead | Micro | A proposal just started, or one whose change was taken back. The fold has no rows. It should say that nothing differs yet, so an empty fold is not read as broken. What the page shows today in this case was not checked | Needs an answer; not checked | Nobody described it |
| 11.12 | The lead changed after the proposal was made | Unknown | A night is added straight on the lead (map 10, step 10.6) while a proposal is open. The table is worked out from the two itineraries, so the proposal would now read as "removing" that night, and making it the lead would drop a stay the client has since agreed to: **UN-42** | Needs an answer | Brief rule 3 against rule 7; nobody described it |
| 11.13 | Edit the proposal | Leaves page | Outside this page. The pencil on the proposal's card | Exists, as a placeholder | Spec 002 |
| 11.14 | The client reviews it | Leaves page | Outside this page: U05, in the client portal, "while the original trip is still the lead". Nothing on this page says whether the proposal has been shared or opened. Recent Activity lists events such as "Client viewed [itinerary]" for the client as a whole | Not on this page | Brief U05; F-27 |
| 11.15 | The client says no | Unknown | Nothing in any source closes a proposal. The only tool on the card is the eye: **UN-43** | Needs an answer | Open item O-70 |
| 11.16 | The proposal's status | Micro, with an unknown | It shows "Quoted" in the sample. What it reads once paid, and whether "paid" and "confirmed" are two words, is not given: the list of statuses is still open (old UN-13, O-70). Map 12 depends on it | Needs an answer | O-70 |
| 11.17 | Money in one view | Micro | The card's Sell Price is the proposal's whole price. The fold's Sell Price row gives old, new and the difference. Whether the difference includes the fees of 11.8 is part of **UN-41** | Exists for the price; new for the fees | Decision 2026-12-05 |
| 11.18 | Words, not colour | Micro | Carried over, new and to be cancelled are words. A tint may go with each, never in place of it (7.12) | New | Fact #57 |

## Unknown steps, with directions

### UN-40. Where the three states of a stay are shown (steps 11.5 to 11.8). For the owner

The default would be to put everything into the existing changes table. The owner has said that table is "collapsible… if we need that information, we can expand and see" (F-36), and the brief's point is that the designer must not lose track of "what's booked, what's new and what it costs to cancel".

- **A. All of it inside the fold.** The table gains a part for stays: one row per stay with its state in words, and the to-be-cancelled bookings with their fees. Trade-off: the card stays as calm as the owner asked; a proposal that will cost a cancellation fee looks, folded, exactly like one that costs nothing.
- **B. States on the stays line, fees in the fold.** On the card's line of stays each name carries a small word, the way "Not confirmed" is flagged today. The to-be-cancelled bookings and fees are in the fold. Trade-off: booked against new is read without a click; the line of stays gets longer on every proposal, and the booking that will be cancelled is still out of sight.
- **C. All of it inside the fold, and the folded heading says what is in it.** As A, and the heading line names what matters while folded: for example the number of stays to cancel and the fee total (wording SAMPLE). Trade-off: keeps the fold, hides no cost; one line of the card now changes from proposal to proposal.

**I would pick C.** The owner decides.

Whatever the choice, old against new with the difference stays as built. Two shipped products seen on Mobbin show the same three figures before a change is agreed: Airbnb's change request ("Original price", "New price", "Price difference", and "Original: Jul 4 – 6" under the new dates) and Tripadvisor's date change ("Paid Price", "New Price", then the amount and a sentence saying what will happen to it).

### UN-41. The fee before anything is cancelled (steps 11.8, 11.17). For the client

Rule 4 says the designer "sees each cancellation fee first", and U06 asks to see the fee on the proposal. Cancellation terms usually change with the date (the cancellation policies of Airbnb and Navan seen on Mobbin are both drawn as dated steps). So four things are open and not guessed: where the fee comes from; whether the figure on a proposal is what cancelling would cost today or on some other date; whether it can be unknown, and what is shown then; and whether the proposal's price difference includes the fees or leaves them to the separate line of rule 5 (map 13). If the figure can go out of date, the page has to say as of when it was worked out.

### UN-42. The lead changed after the proposal was made (step 11.12). For the client

Rule 3 lets a stay go "straight on the lead" at any time; rule 7 lets proposals stay open. Together they allow a proposal that no longer matches the trip it changes. Is an open proposal updated when the lead changes, flagged as out of date, or left as it is? Not guessed. The same question comes back, harder, in map 14.

### UN-43. How a proposal is closed (step 11.15). For the client

The client declines, or the designer withdraws it. Rule 7 says proposals "stay open". Does a proposal ever stop being open, other than by becoming the lead? Is the eye ("Inactive") the way, and does an inactive proposal disappear from the client's portal? The earlier question of whether "unpublish" is the page's Inactive is still unanswered (O-70).

## Comparable flows drawn on

Found with Mobbin `search_flows` (web) on 2026-12-08. Previews only; none was clicked through.

| Flow | What was taken from it | Used in |
|---|---|---|
| [Airbnb, Requesting reservation changes](https://mobbin.com/flows/e4edf58a-4f82-43ed-b7d0-9bd00b3c0de4) | A fixed panel with the original price, the new price and the difference; the original value written under each changed field | UN-40 |
| [Tripadvisor, Changing a booking date](https://mobbin.com/flows/c889e5a7-6f4e-4ffb-9cc6-a823f2301605) | Paid price, new price and the resulting amount, with one sentence saying what happens to the money, before the button | UN-40, UN-41 |
| [Airbnb, Cancelation policy](https://mobbin.com/flows/e88386e1-0572-42d0-b617-a18d1abe1822) | A fee that depends on the date, shown as dated steps | UN-41 |
| [Navan, Canceling booking](https://mobbin.com/flows/79d1f5ba-dfbf-4e3e-855c-c72249c20f8a) | The hotel's "Change, cancellation, and refund policy" as two dated steps: free until a date, a partial or full charge after it | UN-41 |

## Where this map departs from the brief

- The brief speaks of reading the proposal as if it were one view. On this page it is a full card plus a part that is folded by default (decisions of 2026-12-08), so the map asks what may stay out of sight (UN-40).
- The brief's "edits X" case is mapped as what the designer sees afterwards on this page (11.9). The moment of editing is outside it.

## What the brief left out

- That the booking to be cancelled is not part of the proposal and needs its own place (11.8).
- A fee that is not yet known, or that changes with the date (UN-41).
- A proposal with nothing to cancel, and one with no changes (11.10, 11.11).
- The lead changing under an open proposal (UN-42).
- The client saying no (UN-43), and any sign on this page that the client has seen the proposal (11.14).
- What a paid proposal's status reads (11.16).
