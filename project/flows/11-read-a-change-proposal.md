# 11. Read a change proposal

Revised 2026-12-16 for Version A (F-74; spec 006)

**Journey:** a change proposal is a card somewhere in the opportunity's list. The designer reads it on the client page, goes from it to its original and back again, and sees three things: which stays are carried over and still booked, which are new and only quoted, and which of the original's bookings will be cancelled, each with its fee.

**The two words** (glossary, 2026-12-16): a **proposal** is "a changed copy of a confirmed itinerary that the client has not yet said yes to. It is a card of its own that can sit anywhere in the list; it and its original name each other at their foot". Its **original** is "the confirmed itinerary a proposal was made from (earlier called its parent)". The original need not be the lead.

**From:** the client's brief of 5 December, use case U04 ("In the proposal, how does X read as already booked and Z as new and quoted? What happens if the designer edits X in the proposal? (It becomes a new quoted stay and X's booking will be cancelled.)"), U06 ("How do they see what's carried over (X), what's new (Z), and what will be cancelled (Y) with its fee?"), and the definition "Carried-over stay: a booked stay copied into a change proposal unchanged. It is still confirmed, at its booked price". Feedback notes F-21, F-23, F-68, F-74. Decisions: 2026-12-08, a proposal is a full itinerary card of its own (F-33); 2026-12-16, Version A, "a proposal and its original name each other on their cards"; 2026-12-16, "When an original is cancelled or made inactive, its proposals stay as they are and keep their link, with the original's state beside its name". Spec 006, sections 4, 5 and 7.

**What Version A changes here, in short.** The proposal is no longer drawn under the lead and joined by a line (11.1). The folded title "Changes from [name]" has gone from the card; a row at the proposal's foot names the original, goes to it, and sums up what changed (11.3 is replaced by 11.19). The original lists its proposals at its own foot (11.21). Steps 11.5 to 11.10, the three states of a stay and the fees, are not part of Version A and are still not built.

**Reference, not the spec:** the brief's example, a lead with two confirmed stays X and Y, where the client wants Y upgraded to Z; the design file, boards A1, A2 and A5.

**Where this map stops:** the proposal is edited in Edit Itinerary or the builder, and the client reviews it in the portal (U05). Both are **outside this page**. The warning a designer gets at the moment of editing a carried-over stay is inside Edit Itinerary and is not mapped.

**Marked (LJ):** the lead's judgment in spec 006, mapped with that label (open item O-127).

Read `08-tell-the-four-kinds-apart.md` for how maps 08 to 16 are written, and `00-overview.md` for the legend.

## The map

```mermaid
flowchart TD
  s11_1["11.1 The proposal's card,<br/>anywhere in the list"] --> s11_2["11.2 Its own facts: dates, stays,<br/>status, Booking Reference, costs"]
  s11_2 --> s11_19["11.19 Its foot: Proposal for [original],<br/>Go to Original, and the summary<br/>of what changed"]
  s11_19 -->|"press the summary"| s11_4["11.4 What changed, old against new:<br/>Stays, Nights, Sell Price"]
  s11_19 -->|"Go to Original"| s11_20["11.20 The page moves to the original,<br/>outlines it, and focus goes to it"]
  s11_20 --> s11_21["11.21 On the original: its proposals,<br/>listed under '2 open proposals'"]
  s11_21 -->|"press a proposal"| s11_22["11.22 The page moves to that proposal,<br/>outlines it and opens its changes"]
  s11_22 --> s11_19
  s11_20 --> s11_29("SAD 11.29 The two cards are far apart:<br/>one press each way to compare")
  s11_21 --> s11_28("SAD 11.28 Two proposals with one name:<br/>told apart by reference, nights and price")
  s11_19 --> s11_26("SAD 11.26 The original is cancelled:<br/>'Cancelled' after its reference; the link still works<br/>(UNKNOWN what the proposal is worth, UN-75)")
  s11_19 --> s11_27(["MICRO 11.27 The original is inactive:<br/>'Inactive' after its reference"])
  s11_26 --> m14b["Go to map 14, step 14.18"]
  s11_4 --> s11_5["11.5 NOT BUILT. Each stay in one of three states<br/>(UNKNOWN where they are shown, UN-40)"]
  s11_5 --> s11_6["11.6 Carried over (X):<br/>still booked, at its booked price"]
  s11_5 --> s11_7["11.7 New (Z): quoted, not booked"]
  s11_5 --> s11_8["11.8 To be cancelled (Y):<br/>the original's booking, with its fee<br/>(UNKNOWN the fee before cancelling, UN-41)"]
  s11_6 --> s11_9("SAD 11.9 X was edited in the proposal:<br/>it now reads as new and quoted,<br/>and X's booking joins the to-be-cancelled list")
  s11_4 --> s11_10(["MICRO 11.10 Nothing will be cancelled:<br/>that part is not shown"])
  s11_19 --> s11_11(["MICRO 11.11 Nothing differs from the original:<br/>'Same nights, Same price' (LJ)"])
  s11_4 --> s11_12["UNKNOWN 11.12 The original changed after<br/>the proposal was made (UN-42)"]
  s11_6 --> m14["Go to map 14: a carried-over stay<br/>that is no longer booked"]
  s11_2 --> e1[["LEAVES PAGE 11.13 The pencil: Edit Itinerary,<br/>to change the proposal<br/>(outside this page)"]]
  s11_2 --> e2[["LEAVES PAGE 11.14 The client reviews it<br/>in the portal, U05<br/>(outside this page)"]]
  e2 -->|"the client says yes"| m12["Go to map 12"]
  e2 -->|"the client says no"| s11_15["UNKNOWN 11.15 How a proposal<br/>is closed (UN-43)"]

  classDef unknown stroke-dasharray: 5 5
  class s11_12,s11_15 unknown
```

Not drawn: 11.3 (replaced by 11.19 and 11.4).

## Steps

| # | Step | Kind | What happens | On the page today | Source |
|---|---|---|---|---|---|
| 11.1 | The proposal's card | Happy | **Changed 2026-12-16.** A card like any other, wherever the designer has put it: above its original, below it, far from it, or at the top as the favorite. It has its handle and moves alone (map 03, step 3.20). It carries the tag "Proposal". There is no indent, no joining line and no gap that groups it with its original. Before: directly under the lead, set in, joined by a bent line | Being built (spec 006) | Spec 006, 1a, 1b, 4a; decision 2026-12-16 |
| 11.2 | Its own facts | Happy | A full itinerary card: its picture, name, dates, the line of stays, its status, Booking Reference, Travelers, Nights, Booking Team and the Cost Summary (Supplier Cost, My Margin, Sell Price, Invoiced). Each value is the proposal's own. Its eye makes only the proposal inactive. (Not revised for Version A; the card's layout changed on 2026-12-10, spec 004) | Exists | Decision 2026-12-08 (F-33) |
| 11.3 | Open "Changes from [lead's name]" | Replaced | **Replaced by 11.19 and 11.4.** The title row "Changes from [name]", with its branch icon, is no longer drawn on the card; the foot row takes its place, and its summary button opens the rows (spec 006, 4e). Before: a folded heading at the foot of the card that named the lead | Replaced | Spec 006, 4e |
| 11.4 | What changed, old against new | Happy | Pressing the summary (11.19) opens the before-and-after rows under the foot row; pressing it again closes them. They start closed, and each card keeps its own open or closed state. The rows are the ones the card had before ("the same ChangeRows as today"): what changed, the old value, an arrow, the new value, with the price difference after the new price. Spec 006 names Stays, Nights and Sell Price. The comparison is with the **original**, not with the lead. **Changed 2026-12-16:** before, the comparison was always with the lead, because a proposal could only come from the lead | Exists for the rows; the button being built (spec 006) | Spec 006, 4b; decision 2026-12-05 (the table) |
| 11.5 | Each stay in one of three states | Happy, with an unknown; not built | Not part of Version A. The brief asks for more than "added" and "removed": every stay of the proposal is either carried over or new, and every booking of the original that the proposal does not keep is to be cancelled. The page holds none of this: a stay is only a name, with one possible mark (not confirmed). Where the three states are shown: **UN-40** | New | Brief U04, U06; F-23 |
| 11.6 | Carried over | Happy; not built | A stay copied from the original unchanged. It "is still confirmed, at its booked price". It must read as booked, so the designer and the client can see that agreeing to the proposal does not put it at risk | New | Brief, Words to know; fact #143 |
| 11.7 | New | Happy; not built | A stay that is not in the original, or that replaces one. It is quoted, not booked, and its price is a new price | New | Brief U04; fact #143 ("Only the changed one is quoted") |
| 11.8 | To be cancelled, with its fee | Happy, with an unknown; not built | A booking the original holds that the proposal does not keep. It is not one of the proposal's stays, so the stays line cannot carry it: it needs a place of its own. Each has its own fee, because "replaced stays are cancelled one at a time" (rule 4). What figure can be shown before anything is cancelled: **UN-41** | New | Brief rules 4, 5; U06 |
| 11.9 | A carried-over stay was edited | Sad; not built | The designer changes X in the proposal (new dates, a different room). Back on this page, X no longer reads as carried over: it reads as new and quoted, and X's booking has joined the to-be-cancelled list with its fee. The same hotel name can therefore appear twice in one proposal's changes, once as new and once as to be cancelled. The two must be told apart by what differs (dates or room), not by the name alone | New | Brief U04 |
| 11.10 | Nothing will be cancelled | Micro; not built | A proposal that only adds a stay in the middle of the trip cancels nothing. The to-be-cancelled part is not shown; no empty heading and no "$0" line | New | Fact #51 ("If a value is missing, hide the section") |
| 11.11 | Nothing differs from the original | Micro | A proposal just started, or one whose change was taken back. The summary reads "Same nights", a comma, "Same price", then "on" and the original's Sell Price (LJ; open item O-127 d). What the opened part shows when no row differs is not said in spec 006 and was not checked | Being built (spec 006) for the summary; the opened part needs an answer | Spec 006, 4d |
| 11.12 | The original changed after the proposal was made | Unknown | A night is added straight on the original (map 10, step 10.6) while a proposal is open. The rows are worked out from the two itineraries, so the proposal would now read as "removing" that night. Spec 006 lists "an original edited after its proposal was made" as out of scope: **UN-42** | Needs an answer | Brief rule 3 against rule 7; spec 006, Out of scope |
| 11.13 | Edit the proposal | Leaves page | Outside this page. The pencil on the proposal's card | Exists, as a placeholder | Spec 002 |
| 11.14 | The client reviews it | Leaves page | Outside this page: U05, in the client portal, "while the original trip is still the lead". Nothing on this page says whether the proposal has been shared or opened. Under Version A the proposal can be the favorite, "the itinerary the client sees first" (map 03, UN-17) | Not on this page | Brief U05; F-27 |
| 11.15 | The client says no | Unknown | Nothing in any source closes a proposal. The only tool on the card is the eye: **UN-43**. Version A adds one thing: a proposal that is cancelled or inactive is still listed on its original, with its status in its line, but is not counted as open (LJ) | Needs an answer | Open item O-70; spec 006, 5e |
| 11.16 | The proposal's status | Micro, with an unknown | It shows "Quoted" in the sample. "Mark as Confirmed" in its menu sets it to "Confirmed" (map 12, step 12.23). What it reads once paid, and whether "paid" and "confirmed" are two words, is not given: the list of statuses is still open (old UN-13, O-70) | Being built (spec 006) for Confirmed; the rest needs an answer | O-70; spec 006, section 9 |
| 11.17 | Money in one view | Micro | The card's Sell Price is the proposal's whole price. The summary gives the difference and, after "on", the original's Sell Price. The opened Sell Price row gives old, new and the difference. Whether the difference includes the fees of 11.8 is part of **UN-41** | Exists for the price; new for the fees | Decision 2026-12-05; spec 006, 4b |
| 11.18 | Words, not colour | Micro | Carried over, new and to be cancelled are words. A tint may go with each, never in place of it (7.12). The arrows on the links are named in words for a screen reader (11.32) | New | Fact #57 |
| 11.19 | The proposal's foot row | Happy | Under the Cost Summary, behind a thin line, one row with two buttons. **Left:** a small link icon, "Proposal for", the original's small photo, its name (underlined), its Booking Reference (muted), then "Go to Original" with an arrow that points up or down, to where the original is in the list. **Right:** the summary of what changed, for example "2 more nights, +$7,080.00" and then, muted, "on $50,760.00", with a chevron (amounts SAMPLE). The nights read "1 more night", "2 more nights", "1 fewer night", "3 fewer nights"; the price reads "+$7,080.00" or "−$9,360.00". **This step replaces 11.3** | Being built (spec 006) | Spec 006, 4b, 4d |
| 11.20 | Go to Original | Happy | The page scrolls the original into view, outlines it, and moves keyboard focus to it, "as the changelog's 'Go to' does today": the middle column scrolls until the card is at the top, or as near as the end of the list allows; the outline stays for as long as the card holds keyboard focus. (Spec 006, 7a says the card is outlined "for a moment" and also says to reuse the changelog's way; spec 005 keeps the outline while the card holds focus. The map follows spec 005; which is meant is a question for the owner.) The lead's name in the line above the list goes to the lead's card the same way (map 03, step 3.19) | Being built (spec 006); the going exists (spec 005) | Spec 006, 7a; spec 005, section 5 |
| 11.21 | On the original: its list of proposals | Happy | An itinerary with at least one proposal lists them at its foot, under the Cost Summary, behind a thin line. A heading: "1 open proposal", "2 open proposals"; open means not cancelled and not the lead. Then one button per proposal, in the order the proposals stand in the list: its small photo, its name on one line (cut with "…" if too long), and under it "[status] · [Booking Reference] · [nights] · [price]", for example "Quoted · 881221 · 2 more nights · +$7,080.00" (SAMPLE), then an arrow up or down. One proposal: one column. Two or more: two columns, and one column when the card is too narrow (LJ) | Being built (spec 006) | Spec 006, 5a to 5c |
| 11.22 | Go to a proposal from its original | Happy | As 11.20, and the proposal's changes open as it arrives (11.4) | Being built (spec 006) | Spec 006, 7b |
| 11.23 | The way back | Micro | Version A draws no "back" control. The way back from the original is its list (11.22); the way back from the proposal is "Go to Original" (11.20). No source says the page returns to where the designer was before the first press. With several proposals on one original, coming back means finding the right one in the list (11.28) | Being built (spec 006) | Spec 006, section 7; nobody described a return |
| 11.24 | Less motion | Micro | When the device asks for less motion there is no smooth scroll; the outline still shows | Being built (spec 006) | Spec 006, 7c |
| 11.25 | Under the open changelog | Micro | Below a 1440 px window the open changelog lies over the cards. It folds when focus moves to a control it covers (decision 2026-12-08), and after its own "Go to" buttons (spec 005, section 5). Going from one card to another moves focus to the card, so the same folding should follow; spec 006 says to reuse the changelog's way and not build a second one. Not checked in the build | Being built (spec 006) | Spec 005, section 5; spec 006, 7a; decision 2026-12-08 |
| 11.26 | The original is cancelled | Sad, with an unknown | The original fades as a cancelled card does. The proposal keeps its foot, with "Cancelled" written after the original's Booking Reference; the link still works and lands on the faded card. The proposal itself is not faded, keeps its status, and is still counted as open. Nothing else tells the designer: no notice and no entry is described for the moment an original is cancelled. What the proposal is worth now: **UN-75** (map 14, step 14.18) | Being built (spec 006) | Decision 2026-12-16; spec 006, 4b, States |
| 11.27 | The original is inactive | Micro | The same, with "Inactive" after the reference. When the original is made active again the word goes. The design file did not draw this case; the owner decided it with the cancelled one | Being built (spec 006) | Decision 2026-12-16; spec 006, States |
| 11.28 | Two proposals with the same name | Sad | In the original's list they are told apart by Booking Reference, nights and price; on their own cards, by Booking Reference and their facts. A proposal with no Booking Reference has one thing fewer to be told by; spec 006 does not say what its line in the list then shows (for the tag "Replaced by" it falls back to the name). A press on the wrong one is cheap here (it only moves the page), and costly for "Mark as Confirmed" (map 12, step 12.28) | Being built (spec 006) | Spec 006, 5b, 5d, States |
| 11.29 | The two cards are far apart | Sad | Version A's known cost: "the two cards can be far apart, so the designer has to press a link to compare them. Cards are also taller." The way out that needs no jump is on the proposal itself: the summary, and the old-against-new rows it opens (11.4) | Being built (spec 006) | `linking-proposals-versions.md`, "Good and less good" |
| 11.30 | The arrows after a move | Micro | An arrow points up when the other card is above and down when it is below. It is worked out again after every move of either card (map 03, step 3.24) | Being built (spec 006) | Spec 006, States |
| 11.31 | Large text | Micro | At 200% text the foot row wraps: the summary goes under the link. The original's list goes to one column | Being built (spec 006) | Spec 006, States |
| 11.32 | Names for a screen reader | Micro | (LJ.) "Go to Original" is named "Go to the original, [name], [above / below]"; a proposal in the list, "Go to [name], [above / below]"; the summary, "Show what changed" and "Hide what changed" | Being built (spec 006) | Spec 006, Copy |
| 11.33 | The proposal is the lead | Micro | "Proposal for" reads "Made from", and the card shows "Lead" and not "Proposal". The link and the summary stay. See map 12, step 12.11 | Being built (spec 006) | Spec 006, 4a, 4c |
| 11.34 | The other card is already in view | Micro | A press still shows: the outline settles in again at each press (spec 005, Revision 1), so pressing "Go to Original" when the original is the next card does not look like nothing happened. Not with less motion | Exists (spec 005); reused by spec 006 | Spec 005, section 5 |

## Unknown steps, with directions

### UN-40. Where the three states of a stay are shown (steps 11.5 to 11.8). For the owner

Revised 2026-12-16: the folded title "Changes from" has gone; the summary button at the proposal's foot is what shows while the rows are closed (11.19). The question stands. The brief's point is that the designer must not lose track of "what's booked, what's new and what it costs to cancel".

- **A. All of it in the opened part.** The rows gain a part for stays: one row per stay with its state in words, and the to-be-cancelled bookings with their fees. Trade-off: the card stays as calm as it is; a proposal that will cost a cancellation fee looks, closed, exactly like one that costs nothing.
- **B. States on the stays line, fees in the opened part.** On the card's line of stays each name carries a small word. Trade-off: booked against new is read without a press; the line of stays gets longer on every proposal, and the booking that will be cancelled is still out of sight.
- **C. All of it in the opened part, and the summary says what is in it.** As A, and the summary names what matters while closed: beside the nights and the price, the number of stays to cancel and the fee total (wording SAMPLE). Trade-off: hides no cost, and Version A already gives the summary this job for nights and price; the summary gets longer and has to wrap sooner.

**I would pick C.** The owner decides.

Whatever the choice, old against new with the difference stays as built. Two shipped products seen on Mobbin show the same three figures before a change is agreed: Airbnb's change request ("Original price", "New price", "Price difference", and "Original: Jul 4 – 6" under the new dates) and Tripadvisor's date change ("Paid Price", "New Price", then the amount and a sentence saying what will happen to it).

### UN-41. The fee before anything is cancelled (steps 11.8, 11.17). For the client

Rule 4 says the designer "sees each cancellation fee first", and U06 asks to see the fee on the proposal. Cancellation terms usually change with the date (the cancellation policies of Airbnb and Navan seen on Mobbin are both drawn as dated steps). So four things are open and not guessed: where the fee comes from; whether the figure on a proposal is what cancelling would cost today or on some other date; whether it can be unknown, and what is shown then; and whether the proposal's price difference includes the fees or leaves them to the separate line of rule 5 (map 13). If the figure can go out of date, the page has to say as of when it was worked out.

### UN-42. The original changed after the proposal was made (step 11.12). For the client

Rule 3 lets a stay go "straight on the lead" at any time; rule 7 lets proposals stay open. Together they allow a proposal that no longer matches the trip it changes. Is an open proposal updated when its original changes, flagged as out of date, or left as it is? Not guessed. Spec 006 leaves it out of scope. The same question comes back, harder, in map 14.

### UN-43. How a proposal is closed (step 11.15). For the client

The client declines, or the designer withdraws it. Rule 7 says proposals "stay open". Does a proposal ever stop being open, other than by becoming the lead? Is the eye ("Inactive") the way, and does an inactive proposal disappear from the client's portal? The earlier question of whether "unpublish" is the page's Inactive is still unanswered (O-70). Version A counts a proposal as open until it is cancelled, inactive or the lead (spec 006, 5a, 5e, the second by the lead's judgment).

## Comparable flows drawn on

Found with Mobbin `search_flows` (web) on 2026-12-08. Previews only; none was clicked through.

| Flow | What was taken from it | Used in |
|---|---|---|
| [Airbnb, Requesting reservation changes](https://mobbin.com/flows/e4edf58a-4f82-43ed-b7d0-9bd00b3c0de4) | A fixed panel with the original price, the new price and the difference; the original value written under each changed field | UN-40 |
| [Tripadvisor, Changing a booking date](https://mobbin.com/flows/c889e5a7-6f4e-4ffb-9cc6-a823f2301605) | Paid price, new price and the resulting amount, with one sentence saying what happens to the money, before the button | UN-40, UN-41 |
| [Airbnb, Cancelation policy](https://mobbin.com/flows/e88386e1-0572-42d0-b617-a18d1abe1822) | A fee that depends on the date, shown as dated steps | UN-41 |
| [Navan, Canceling booking](https://mobbin.com/flows/79d1f5ba-dfbf-4e3e-855c-c72249c20f8a) | The hotel's "Change, cancellation, and refund policy" as two dated steps: free until a date, a partial or full charge after it | UN-41 |

For the link between a proposal and its original, this map draws on research report 04 (`project/research/04-linking-proposals-to-originals.md`), not on a new search: Jira's clone ("clones" on one item, "is cloned by" with a list on the other, each with its status) and Linear's child that names its parent, with a count on the parent. A search on 2026-12-16 for "jump from an item to its linked original item" returned nothing closer (Zoho CRM, 1Password, GitBook: copying a link or duplicating, not going to a linked item), so no new flow is cited.

## Where this map departs from the brief

- **Version A, 2026-12-16:** the proposal is compared with its original, which may be a confirmed itinerary that is not the lead. The brief's rule 2 knows only proposals of the confirmed lead (`differences.md`, V2).
- **Version A:** the proposal can sit anywhere, and can be the favorite. The client asked on 2026-12-10 to keep it drawn under its parent (`differences.md`, V3).
- The brief speaks of reading the proposal as if it were one view. On this page it is a full card plus a part that starts closed, so the map asks what may stay out of sight (UN-40).
- The brief's "edits X" case is mapped as what the designer sees afterwards on this page (11.9). The moment of editing is outside it.

## What the brief left out

- That the booking to be cancelled is not part of the proposal and needs its own place (11.8).
- A fee that is not yet known, or that changes with the date (UN-41).
- A proposal with nothing to cancel, and one with no changes (11.10, 11.11).
- The original changing under an open proposal (UN-42).
- The client saying no (UN-43), and any sign on this page that the client has seen the proposal (11.14).
- What a paid proposal's status reads (11.16).
- Under Version A: an original that is cancelled or set aside while its proposals are open (11.26, 11.27; UN-75), and the way back after going to the other card (11.23).
