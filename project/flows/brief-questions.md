# Questions on the client's brief

Written 2026-12-08 by the flow designer, with maps 08 to 16. The brief is "Design brief: opportunities and changing a confirmed ROW trip", received 2026-12-05 (`project/sources/2026-12-05-brief-row-change/`). It ends: "What we'd like back: Your ideas for these flows, and any use case or question we've missed."

This file has three parts:

- **(a)** every question for the client, grouped by the brief's use cases, worded so it can be sent;
- **(b)** every place the brief disagrees with a recorded decision, with both quoted and dated;
- **(c)** the use cases and sad paths the brief misses.

Nothing here is decided. The owner chooses what is sent.

**A trap in the numbering.** The brief's U01 to U10 are not the U-numbers of the client's earlier walkthrough ("ROW Design Map", facts #35 to #46). There, U03 is "Proposing a change" and U06 is "Cancelling one stay"; in the brief, U03 is adding a night and U06 is the change being paid. The decision of 2026-11-27 that put "U09, U08, U03, U04, U05, U06, U07" outside the project uses the walkthrough's numbers. In this file and in maps 08 to 16, a U-number is always the brief's unless it says "walkthrough".

## (a) Questions for the client

Each question stands by itself. The number in the last table of this part says which map step it comes from.

**If only a few can be asked first,** these decide the most design: 3, 15, 26, 28, 39, 46 and 51.

### The words and the rules

1. The brief calls the second kind "Itinerary: any other option in the opportunity". "Itinerary" is also the word for all four kinds. May the page call the second kind an "option", as your message of 1 December did ("which itinerary is the lead and which are options")?
2. The brief writes "Canceled itinerary" and also "cancelled trip". Which spelling does the product use for the status?
3. Rule 2 says a change proposal "only starts from the confirmed lead". In the 1 December sync you said a proposal can come from "a lead or an option", as long as it is confirmed. Which holds? If only the lead: what do Edit Itinerary and Copy to Builder make when they are used on a confirmed itinerary that is not the lead?
4. The brief says of the lead: "The client portal opens on it and it is invoiced." A client with two current opportunities has two leads. Which one does the portal open on? Does the client still see the other options, as with today's featured itinerary?
5. On 1 December you showed that a designer can unpublish an itinerary so the client no longer sees it. The prototype has an eye on each card that makes an itinerary "Inactive". Are these the same thing? What should it mean to unpublish a confirmed lead, or a change proposal?
6. Rule 1 says "The lead never changes on its own." When the first itinerary is built in an empty opportunity, is it the lead by itself? Is the automatic lead at launch (U10) the only other exception?
7. What is the full list of booking statuses for a Rest of World itinerary? What does a change proposal's status read once the client has paid for it? Are "paid" and "confirmed" two different states?

### U01. See a client's trips

8. A canceled itinerary is "a former lead that a change proposal replaced, or a cancelled trip". Do the two show the same status word, or does a replaced lead have a word of its own?
9. When a whole trip is cancelled and nothing replaces it: is the cancelled itinerary still the lead? May the designer make another option the lead? Does the opportunity stay with the current ones until its dates pass?
10. Should it ever be possible to make a canceled itinerary the lead again?

### U02. Start a new itinerary for a returning client

11. When a designer builds a new itinerary inside a past opportunity, does that opportunity become current again? Is that what you want, or should a returning trip always be a new opportunity?
12. When the designer arrives in the builder from an opportunity, will the builder show which opportunity the new itinerary is going into, and let them change it before the quote is generated?
13. A designer copies last year's trip as the start of a new one. Can Copy to Builder or Duplicate put the copy into a new opportunity, so the old trip and the new one do not share one?

### U03 and U04. Changing a confirmed trip: the start

14. When does a designer use Edit Itinerary and when Copy to Builder to change a confirmed trip? On 24 November you called swapping a room or an accommodation "atomic change flows" that happen within the itinerary, and said a new start date or moved accommodations mean going "back to the builder with everything preloaded". Is that still the split, and does "within the itinerary" mean Edit Itinerary?
15. At what moment does the change proposal come to exist: at the click, at the first change to a booked stay, or when the new quote is generated? If the designer gives up halfway, is an unfinished proposal left on the client page?
16. What do Edit Itinerary and Copy to Builder make when they are used on: a change proposal; a canceled itinerary; a lead with a stay that failed to book; a confirmed lead that has been unpublished; a trip that has already ended?
17. Duplicate Itinerary on a confirmed lead: does it make a plain itinerary, as rule 2 implies? Can a plain itinerary ever be turned into a change proposal afterwards?
18. U03: after a night is added straight on the lead, and before that night is paid for and booked, what does the lead's status read?
19. "Changing a confirmed Africa trip isn't part of this." What do Edit Itinerary and Copy to Builder do on a confirmed Africa lead? The same as today?

### U04 and U06. Reading the proposal

20. The designer is to see each cancellation fee before cancelling. Where does the figure come from? Is the fee shown on a proposal what cancelling would cost today? Can it be unknown? Does the proposal's price difference include the fees?
21. A night is added straight on the lead (U03) while a change proposal is open. Is the open proposal updated, marked as out of date, or left as it is?
22. How does a change proposal stop being open when the client says no, or the designer withdraws it? Does it then leave the client portal?
23. Should the client page show whether a proposal has been sent to the client, or opened by them?

### U06. The change is paid

24. The client pays, but one of the proposal's new stays fails to book. Is the designer still asked to make the proposal the lead? May a replaced stay be cancelled before its replacement is booked?
25. Is the designer told about the payment anywhere besides the client page, for example by email?
26. Where does the designer cancel the replaced stays: on the client page, as the last part of making the proposal the lead, or in Edit Itinerary from each stay's own menu?
27. Your earlier walkthrough said the designer "cancels or keeps each old booking". Can a replaced booking be kept? If so, where does it live once its itinerary is canceled?
28. From which moment is the old lead a canceled itinerary: when the proposal replaces it, or when its last replaced stay has been cancelled? What does it read in between? On the old lead, how does a carried-over stay read, given that it is still booked for the new lead?
29. Can making a proposal the lead be undone? Until when?
30. Which Booking Reference does the new lead carry: its own, or the old lead's? Does the money the client already paid on the old lead move to the new lead?
31. May the designer make a proposal the lead when it is neither paid nor confirmed?
32. Today, dragging any option to the top makes it the lead at once. If the lead it displaces is confirmed and part-paid, should that still happen without a question? What happens to its invoices and to what the client sees?

### U07. Charge the client the cancellation fee

33. On the new lead, is the cancellation fee part of the Supplier Cost and the Sell Price, or a line beside them? What is the line called in Edit Itinerary?
34. May the designer charge the client more or less than the fee, or nothing? Is "not charged" recorded?
35. Is the fee charged in Edit Itinerary's costs and Payments, as your earlier walkthrough had it?
36. A whole trip is cancelled with fees. Where does the designer charge them, since a canceled itinerary can't be paid? And when one stay is dropped from a confirmed trip with no proposal, is the fee line on the same lead?
37. If the lead that carries a fee line is later replaced by another proposal, does the line move to the new lead? Does it show on proposals that are still open, and on copies?
38. Can a cancellation be confirmed before its fee is known?

### U08. A second proposal is paid later

39. After one proposal becomes the lead, do the other open proposals belong to the new lead (shown under it, compared with it), or do they stay with the itinerary they were made from, which is now canceled?
40. If they are compared with the new lead: the new lead's own new stay is not in the other proposals, so each of them would now cancel it, with a fee, if it became the lead. Is that what you expect the designer to see?
41. The client pays a proposal that carries a stay which is no longer booked. Is the payment refused, or taken? What if the client pays two proposals?
42. Can the client still open and pay the other proposals after one has become the lead?
43. How many open proposals do you expect under one lead? Did "1 to 5 itineraries" on 1 December include proposals?
44. What do you call the state of a proposal that needs a new quote because a stay it carried is no longer booked?

### U09. An itinerary lands on the wrong Window party

45. What is a party in Window, in words a travel designer would use? Why would Window put an itinerary on a different one, and what goes wrong while it is so?
46. Can the designer put it right? Where? If not, who does, and does the designer need to do anything?
47. "To whom": who needs to be told when this happens, besides whoever opens the client page, and how are they told?
48. While an itinerary is flagged, can it still be made the lead, shared, paid, invoiced, or changed by a proposal?
49. Does the flag clear by itself once Window is corrected? May the flag name the other party? Does the itinerary also show on the other party's client page?
50. A change proposal has its own Booking Reference. Can it land on a different party than its lead?

### U10. First look after launch

51. The first brief (25 November) had a fixed rule: "An itinerary can't be moved to another opportunity." U10 asks how a designer fixes a grouping. May an itinerary now be moved between opportunities: always, only for the tidy-up after launch, or not when it is confirmed or paid?
52. If itineraries can be moved: does a lead take its proposals with it? Can a canceled itinerary be moved away from the lead that replaced it? Can a past opportunity be changed? What does a move do in Window and in Finance?
53. "The lead is the confirmed itinerary, else the newest." Which one, when two itineraries in a group are confirmed? Newest by creation or by travel date? How are the automatic opportunities named? By what rule are itineraries judged to be one trip?
54. Will designers be told that the opportunities were made automatically, and given a list of clients to check?

### Where each question comes from

| Questions | Map | Steps and unknowns |
|---|---|---|
| 1, 2, 8, 9, 10 | 08 | UN-27, UN-29, UN-30, UN-31 |
| 4, 5 | 08, 11 | "What the brief left out"; UN-43 |
| 6, 11, 12, 13 | 09 | UN-32, UN-33, UN-34; 9.16 |
| 3, 14 to 19 | 10 | UN-35 to UN-39; 10.4, 10.5 |
| 7, 20 to 23 | 11 | UN-41, UN-42, UN-43; 11.14, 11.16 |
| 24 to 32 | 12 | UN-44 to UN-51 |
| 33 to 38 | 13 | UN-53 to UN-56; 13.6, 13.11 |
| 39 to 44 | 14 | UN-57, UN-58, UN-59, UN-61 |
| 45 to 50 | 15 | UN-62, UN-64, UN-65, UN-66 |
| 51 to 54 | 16 | UN-67, UN-68, UN-70, UN-71 |

## (b) Where the brief disagrees with a recorded decision

"Open" means the owner has not settled it. Nothing below has been acted on.

### Open

| # | The brief (2026-12-05) | The recorded decision or note | What it touches |
|---|---|---|---|
| B1 | Rule 2: "A change proposal only starts from the confirmed lead (Copy to Builder or Edit Itinerary). A trip built from scratch is a plain itinerary." (F-19) | The client, 1 December meeting, logged 2026-12-03 as F-14: "a proposal only happens if it's coming from a confirmed itinerary"; "within any itinerary, so it could be a lead or an option". Decision 2026-12-03: "A proposal exists only under a confirmed itinerary" | Whether a confirmed option can have a proposal; what the two actions make on anything that is not the lead. Map 10, UN-37. Question 3 |
| B2 | U10: "How does the designer fix a grouping or a lead that looks wrong?" (F-28) | Decision 2026-11-27: "The brief's fixed rule holds as written: an itinerary can't be moved to another opportunity" (owner: "Rule holds"), from the first brief's fixed rule (fact #23) | A wrong grouping cannot be fixed without a move. Map 16, UN-68. Question 51 |
| B3 | U06: the proposal becomes the lead. Rule 7: proposals "stay open after one of them becomes the lead" | Decision 2026-12-03: a proposal "has no handle of its own and cannot become an option". Decision 2026-12-08: "It still has no handle and moves with its parent, until the owner decides how a proposal becomes the lead." Glossary, 2026-12-03: a proposal "belongs to that itinerary (its parent) and is drawn under it" | (1) Once the question of 2026-12-08 is put away, the page has no way to make a proposal the lead: map 12, UN-45. (2) A proposal's parent becomes a canceled itinerary while the proposal stays open: map 14, UN-57 |
| B4 | "Lead: the one itinerary in an opportunity that is happening. The client portal opens on it and it is invoiced." | Decision 2026-12-03: the lead changes when a card is dragged to the top; "the change happens at once with a notice and Undo, no confirmation window" (the lead's judgment). Decision 2026-12-05: "the lead made inactive fades in place and stays on top with no question asked". The client, 1 December: "a lead itinerary and the options are the same level of value. It just kind of depends on what the travel designer wants to show first" (fact #200) | The lead now carries the portal's opening page and the invoice, where on 1 December it was only what is shown first. An instant change of lead, and an inactive lead, mean more than they did. Map 12, UN-51. Questions 4, 5, 32 |
| B5 | Rule 6: "A canceled itinerary can't be paid" | Decision 2026-12-05: "a faded card keeps its handle"; "a cancelled itinerary stays in the list, faded". As built, a cancelled card has no "Make This the Lead" but can still be dragged to the top | A canceled itinerary can become the lead by a drag. Map 08, UN-31. Question 10 |
| B6 | Goal: the designer changes a confirmed trip "without losing track of what's booked, what's new and what it costs to cancel" | Decision 2026-12-08 (F-36): the "Changes from [parent]" part "starts folded on every load" | Not a contradiction, a tension: the cost of cancelling would be behind a fold. Map 11, UN-40 |
| B7 | U01: "How does the designer tell at a glance which trip is happening and what's around it?" | Decisions 2026-12-04 and 2026-12-08: the side menu's line counts "the lead plus the options only… leaving out proposals and inactive itineraries"; "a cancelled itinerary is not counted as inactive" | Proposals and canceled itineraries are invisible until the opportunity is scrolled. Map 08, UN-28 |
| B8 | Rule 1: "The lead never changes on its own. The designer always chooses it." | Spec 002, the empty opportunity's line: "Add the first one with Build New Itinerary or Import Booking. It becomes the lead." | The first itinerary is made the lead without a choice. Small; map 09, UN-33. Question 6 |
| B9 | The brief is silent on a proposal's Booking Reference | The client, 1 December (F-15): "a proposal is linked to that main booking reference number as a child". Decision 2026-12-03: a proposal "shares its parent's Booking Reference". Replaced by decision 2026-12-08 (F-33, the owner): "two different itineraries with unique booking references" | The prototype now shows what the client was designing away from on 1 December, on the owner's decision. It matters when the proposal becomes the lead. Map 12, UN-50. Question 30 |

### Settled since the brief arrived

| # | The brief | What it disagreed with | Settled |
|---|---|---|---|
| B10 | U06: "How is the designer asked to make the proposal the lead?" (F-24) | Decision 2026-12-03: "There is no 'make this the lead?' prompt when an itinerary is confirmed or paid"; F-04 declined | Decision 2026-12-08: "When a proposal is paid, the designer is asked whether to make it the lead. This replaces 'no prompt, dragging only' (2026-12-03) for a paid proposal; dragging and the menu action stay. How the prompt looks waits for the flow map." The look is map 12, UN-44 |
| B11 | Four kinds: lead, itinerary, change proposal, canceled itinerary (F-18) | The page's "Options" and its "Inactive" state (decisions 2026-12-03, 2026-12-05) | Decision 2026-12-08: "the brief's four kinds stand… and 'Inactive' stays as a state any of them can be in. A canceled itinerary is drawn as the existing cancelled card." Left over: the word for the second kind and the spelling of the status (questions 1, 2), and how a canceled itinerary differs from an inactive one at a glance (map 08, UN-27) |
| B12 | The brief asks for ideas on changing a confirmed trip (its U03 to U07) | Decision 2026-11-27: "Seven walkthrough pieces are outside this project for now: U09, U08, U03, U04, U05, U06, U07" | Decision 2026-12-05, "Plan for the client's brief": the use cases are mapped as flows, and the page is then extended. The parts inside Edit Itinerary, the builder, the portal and invoicing stay outside the maps |

### Where the brief disagrees with itself

| # | One place | Another place | Asked in |
|---|---|---|---|
| S1 | Rule 1: "The lead never changes on its own." | U10: "The lead is the confirmed itinerary, else the newest", set automatically | Question 6 |
| S2 | "Change proposal: a new version of the confirmed lead" | Rule 7: proposals "stay open after one of them becomes the lead". After that, the itinerary they are a version of is no longer the lead | Question 39 |
| S3 | Rule 5: the fee shows "on the canceled itinerary, and as a line on the new lead" | "Canceled itinerary: a former lead that a change proposal replaced, or a cancelled trip". A cancelled trip has no new lead | Question 36 |
| S4 | Rule 3: a stay added at the start or end "goes straight on the lead" | Rule 7: proposals stay open. An open proposal is then out of step with the lead | Question 21 |
| S5 | "Canceled itinerary" | "a cancelled trip"; "cancelled one at a time" | Question 2 |

## (c) Use cases and sad paths the brief misses

Each is drawn in the map named.

**Before anything is changed**

- A wrong landing: the designer builds in the opportunity that happened to be open (map 09, 9.12, 9.13).
- A returning client whose only matching opportunity is past (9.14).
- A copy of an old trip as the start of a new one lands in the old opportunity (9.16; map 06, DE-02).
- A client with two current opportunities has two leads: which does the portal open on (map 08).

**Starting a change**

- Duplicate Itinerary on a confirmed lead makes a plain copy that cannot become a proposal and cannot be deleted (map 10, 10.4, 10.5).
- Giving up halfway (10.8).
- A change started from a confirmed option, a proposal, a canceled itinerary, an unpublished lead, a lead with a failed stay, or a trip that has ended (10.10).
- A confirmed Africa lead looks the same on the page and cannot be changed this way (10.12).
- A night added straight on the lead while a proposal is open (map 11, 11.12).

**The proposal**

- The booking to be cancelled is not part of the proposal and has no place on its card (11.8).
- The same hotel appearing twice in one proposal, as new and as to be cancelled, after a carried-over stay is edited (11.9).
- A fee that is unknown or that changes with the date (11.8, UN-41).
- The client says no: nothing closes a proposal (11.15; map 14, 14.14).
- No sign on the client page that the client has seen the proposal (11.14).

**The change is paid**

- The designer answers "not now", and has no way back to the question (map 12, 12.5, 12.6).
- Paid, but a new stay failed to book; the old stay is then cancelled and the client has neither (12.3, 12.18).
- The designer makes the proposal the lead and leaves with the replaced stay still booked (12.17).
- A cancellation that fails; a fee that differs from the one quoted (12.13, 12.14).
- Keeping a replaced booking instead of cancelling it (UN-47; from the client's own walkthrough).
- Undo, and the point after which there is none (12.19).
- The old lead between "replaced" and "cleared", and how a carried-over stay reads on it (UN-46).
- Money already paid on the old lead (UN-50).
- A colleague makes it the lead first (12.10).
- A quoted option dragged above a confirmed lead (12.21).
- A proposal with no payment made the lead by hand (12.20).

**The fee**

- A stay cancelled with no fee; a fee not yet known; several fees (map 13, 13.9 to 13.11).
- What the supplier charged against what the client is charged (13.7).
- A fee nobody ever charges (13.8).
- A cancelled trip with fees and no new lead to carry them; one stay dropped with no proposal (13.12, 13.13).
- The fee after a second change, and on copies (13.14).

**Several proposals**

- Where an open proposal lives once the itinerary it was made from is canceled (map 14, 14.4).
- Every open proposal's list of changes shifts when the lead changes: the new lead's new stay is now something the others would cancel (14.12).
- The stay cannot be quoted again (14.11).
- The client pays a proposal that needs a new quote, or pays two (14.9).
- A stay the new lead edited, not cancelled, that another proposal still carries (14.16).
- Proposals from earlier rounds pile up under the lead (14.14).

**The wrong party**

- A flag the designer can do nothing about (map 15, 15.6).
- What is blocked while flagged (15.9).
- How the flag goes away (15.8).
- Many flags at once after launch (15.11).
- Naming another client on the flag (15.13).

**After launch**

- Nothing tells the designer the grouping was automatic (map 16, 16.2).
- Two confirmed itineraries in one automatic group (16.14).
- Moving the lead out of an opportunity leaves it without one (16.12).
- An opportunity emptied by a move; merging two (16.8, 16.16).
- What must not be moved (UN-70).

**Everywhere**

- The brief shows only pages that loaded and actions that worked. Loading, a failed action, a lost connection, two designers on one client and coming back to the page are in map 07 and apply to every map above.
- A canceled itinerary dragged to the top becomes the lead today (map 08, 8.11).
- The second kind has no word on the page (map 08, UN-27).

## What was not compared

- The PDF of the brief could not be rendered here. The text copy beside it was read in full. A search of the PDF's raw data found no embedded pictures, but that is not the same as looking at the pages.
- The source reader has not yet pulled this brief into `project/facts.md`, so the brief is quoted by its own section names, not by fact numbers.
