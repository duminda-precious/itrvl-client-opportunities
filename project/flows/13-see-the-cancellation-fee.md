# 13. See the cancellation fee, on both sides

**Journey:** a replaced stay was cancelled and the supplier charged a fee. The designer sees that fee in two places on the client page, on the canceled itinerary and as a line on the new lead, and goes from the line to charge the client.

**From:** the client's brief of 5 December, rule 5 ("A cancellation fee shows on both sides: on the canceled itinerary, and as a line on the new lead that the designer can charge the client") and use case U07 ("Y had a fee. Where does the designer see that fee on the new lead, and how do they charge it?"). Feedback note F-21. Earlier: walkthrough U07, "The cancellation fee on the trip" (fact #46: "Fee appears as its own line - Designer sets what the client pays… Start from: Edit Itinerary costs and Payments"), and the 24 November meeting (facts #144, #145: the fee shown "on edit itinerary as supplier cost on the new booking", as "a new line").

**Reference, not the spec:** the brief gives the rule and asks where and how.

**Where this map stops:** every earlier source puts the fee line's price and the charging in Edit Itinerary's costs and Payments. Charging is therefore drawn as an exit, **outside this page**. This page covers seeing the fee, and the way to the place where it is charged.

Read `08-tell-the-four-kinds-apart.md` for how maps 08 to 16 are written, and `00-overview.md` for the legend.

## The map

```mermaid
flowchart TD
  s13_1["13.1 A replaced stay was cancelled<br/>with a fee (map 12, step 12.15)"] --> s13_2["13.2 On the canceled itinerary's card:<br/>the fee, for the stay it was charged on<br/>(UNKNOWN how it is shown, UN-52)"]
  s13_1 --> s13_3["13.3 On the new lead's card:<br/>the fee as a line of its own<br/>(UNKNOWN its place in the costs, UN-53)"]
  s13_3 --> q1{"Has the designer<br/>charged it?"}
  q1 -->|"not yet"| s13_4["13.4 The line says it has not<br/>been charged to the client"]
  s13_4 --> s13_5["13.5 From the line, go to charge it<br/>(UNKNOWN how far this page goes, UN-54)"]
  s13_5 --> e1[["LEAVES PAGE 13.6 Edit Itinerary,<br/>costs and Payments: set what the client pays<br/>(outside this page)"]]
  e1 -->|"charged"| s13_7["13.7 Back: the line shows what was charged;<br/>Sell Price and Invoiced follow"]
  e1 -->|"left without charging"| s13_4
  q1 -->|"charged"| s13_7
  s13_4 --> s13_8("SAD 13.8 Nobody ever charges it:<br/>the line stays as it is, for good")
  s13_2 --> s13_9(["MICRO 13.9 Several stays cancelled:<br/>one fee each, and a total"])
  s13_2 --> s13_10(["MICRO 13.10 A stay cancelled with no fee"])
  s13_1 --> s13_11(["MICRO 13.11 The fee is not known yet"])
  n1["13.12 A cancelled trip, or one stay dropped<br/>with no proposal: only one side exists"] --> de18{{"DEAD END 13.13 (DE-18) A fee with no new lead<br/>to carry its line.<br/>Way out unknown (UN-55)"}}
  s13_3 --> s13_14["UNKNOWN 13.14 The new lead is itself replaced,<br/>or copied: does the line follow? (UN-56)"]

  classDef unknown stroke-dasharray: 5 5
  class s13_14 unknown
```

## Steps

| # | Step | Kind | What happens | On the page today | Source |
|---|---|---|---|---|---|
| 13.1 | A replaced stay was cancelled with a fee | Happy | The end of map 12, step 12.15. The fee is fixed from this moment: it is what the supplier charged, no longer an estimate (map 11, UN-41) | New | Brief rule 4 |
| 13.2 | On the canceled itinerary | Happy, with an unknown | The old lead's card says what cancelling cost, tied to the stay it was charged on. Today the card has a line of stay names and a Cost Summary of four lines (Supplier Cost, My Margin, Sell Price, Invoiced); neither has a place for a fee. How it is shown: **UN-52** | New | Brief rule 5 |
| 13.3 | On the new lead | Happy, with an unknown | "A line on the new lead that the designer can charge the client." On this page the lead's money is the Cost Summary. Whether the fee is a fifth line there, whether it is inside the Supplier Cost and Sell Price totals or beside them, and what the line is called: **UN-53** | New | Brief rule 5; facts #144, #145 |
| 13.4 | Not yet charged | Happy | "Can charge" means the designer decides. Until they do, the line has to say in words that the client has not been charged, so it is not read as money already in the Sell Price. A fee the designer chose not to pass on is a third state, different from "not yet": whether it exists is part of **UN-53** | New | Brief rule 5 |
| 13.5 | From the line, go to charge it | Happy, with an unknown | How far this page goes: **UN-54** | Needs an answer | Brief U07 |
| 13.6 | Charging | Leaves page | Outside this page. "Designer sets what the client pays"; "editing its price"; "Start from: Edit Itinerary costs and Payments" (fact #46). Invoicing is outside the brief's design scope ("Finance reports are Eric's spike") | Not on this page | Fact #46; brief, Out of scope |
| 13.7 | Back, charged | Happy | The line shows what the client was charged. That can differ from what the supplier charged, since the designer sets the price: the canceled itinerary shows the supplier's fee, the new lead shows both or only the charge (part of UN-53). The lead's Sell Price and, once paid, Invoiced follow | New | Fact #46 |
| 13.8 | Nobody ever charges it | Sad | The line stays "not charged". Nothing in the brief says this should be chased, and a sign on a confirmed, travelling trip that never clears would teach designers to ignore signs. The map adds no reminder. If the client wants one, it belongs with the signs of UN-28 | New | Flow designer's judgment |
| 13.9 | Several stays cancelled | Micro | One fee per stay (rule 4, "one at a time"), on both sides, with a total when there is more than one. Two replacements in a row (map 14) add to the same list on the current lead only if fees follow the lead: **UN-56** | New | Brief rule 4 |
| 13.10 | A stay cancelled with no fee | Micro | The canceled itinerary still shows that the stay was cancelled. No fee line appears on the new lead: there is nothing to charge. Whether the canceled card says "no fee" in words or says nothing is part of **UN-52**; the comparable flows say it ("The property won't charge you", Expedia) | New | Fact #51 |
| 13.11 | The fee is not known yet | Micro | If a supplier confirms the cancellation before it confirms the amount, both sides say the fee is awaited, and the line cannot be charged yet. Whether this can happen is asked with UN-41 | Needs an answer | Nobody described it |
| 13.12 | Only one side exists | Happy up to here | Rule 5 assumes a canceled itinerary and a new lead. Two cases have one side only. A cancelled trip: there is a canceled itinerary and no new lead. One stay dropped from the lead with no proposal (the walkthrough's "Cancelling one stay… no copy and no proposal", fact #45): there is a lead and no canceled itinerary; the fee line sits on the same card as the cancelled stay | New | Brief, Words to know; fact #45 |
| 13.13 | A fee with no new lead to carry it | Dead end (DE-18) | A whole trip is cancelled with fees. "A canceled itinerary can't be paid" (rule 6), and there is no new lead for the line. Where the designer charges those fees is not said anywhere: **UN-55** | No way out known | Brief rules 5, 6 |
| 13.14 | The new lead is replaced, or copied | Unknown | The walkthrough asks for "the fee showing on a later copy of the trip" (fact #46). The brief does not repeat it: **UN-56** | Needs an answer | Fact #46 |
| 13.15 | Who sees it | Micro | The fee is a supplier cost. Whoever sees Supplier Cost and My Margin on the card today sees the fee; no narrower rule is known (old UN-22) | Follows the Cost Summary | Old UN-22 |
| 13.16 | The same number in two places | Micro | The fee on the canceled itinerary and on the new lead come from one record. If they could ever differ, the page would be showing two truths; the designer-set charge is a separate figure with its own name (13.7) | New | Flow designer's judgment |

## Unknown steps, with directions

### UN-52. How the fee shows on the canceled itinerary (steps 13.2, 13.10). For the owner

- **A. In its Cost Summary.** One more line under the four, giving the total of the fees (label SAMPLE), on a card that otherwise "still shows what was booked". Trade-off: money stays with money, and the card's shape does not change; it does not say which stay cost what.
- **B. On the line of stays.** Each cancelled stay carries its fee beside its name, the way a stay that failed to book carries a flag today. Trade-off: each fee is tied to its stay, which is how rule 4 treats them; the line of stays becomes a line of names, flags and amounts on a faded card.
- **C. A short list at the foot of the card,** folded like the proposal's "Changes from": each cancelled stay, when it was cancelled, its fee, and the total; the folded heading carries the total. Trade-off: complete, and uses a pattern the page already has; one more folded part.

**I would pick C** if the owner accepts the folded heading that says what is inside (map 11, UN-40, direction C), and A otherwise. The owner decides.

### UN-53. The fee line on the new lead (steps 13.3, 13.4, 13.7). For the client, then the owner

For the client, not guessed: Is the fee part of the new lead's Supplier Cost, as the meeting put it ("as supplier cost on the new booking"), or a line beside it? Is it part of the Sell Price before the designer charges it? May the designer charge more or less than the fee, or nothing, and is "decided not to charge" recorded? What is the line called in Edit Itinerary, so this page uses the same name?

For the owner, once those are known: the line sits in the Cost Summary (the only place the card has for money), is shown only when a fee exists, and says in words which of its states it is in.

### UN-54. How far charging goes on this page (step 13.5). For the owner

- **A. See only.** The line is text. The designer opens Edit Itinerary with the pencil, as for anything else. Trade-off: nothing new to build or keep in step; "how do they charge it" is answered by "somewhere else", and the page gives no hint where.
- **B. The line leads there.** The fee line carries one action that opens the new lead's costs in Edit Itinerary (a placeholder in the prototype, like the other exits). Trade-off: the brief's question has an answer on the page, at the cost of one link; it needs the client to confirm the place it opens.
- **C. Charge here.** The amount is set and charged in a small step on this page. Trade-off: no leaving; it moves pricing and invoicing onto the client page, which the lead's filter of the brief and the brief's own scope leave out.

**I would pick B.** The owner decides.

### UN-55. A fee with no new lead (steps 13.12, 13.13). For the client

When a whole trip is cancelled and suppliers charge fees, where does the designer charge the client, given that a canceled itinerary can't be paid? And when one stay is dropped from a confirmed trip with no proposal, is the fee line on the same lead?

### UN-56. Does the fee follow the trip (step 13.14). For the client

When the lead that carries a fee line is later replaced by another proposal, does the line move to the newest lead, stay on the one it was first put on, or show on both? Does it appear on proposals that are still open, and on a copy made with Duplicate Itinerary or Copy to Builder?

## Comparable flows drawn on

Found with Mobbin `search_flows` (web) on 2026-12-08. Previews only; none was clicked through.

| Flow | What was taken from it | Used in |
|---|---|---|
| [Expedia, Canceling a reservation](https://mobbin.com/flows/1edc7509-d3cc-42da-8066-8a3f9ee70392) | A cancellation that costs nothing says so in words, and the cancelled reservation keeps a "Pricing" part with its total and a link to the receipt | 13.10, UN-52 |
| [Turo, Cancelling a trip](https://mobbin.com/flows/5cd0ca91-8653-456e-8784-5c04d207897d) | The cancelled trip's page keeps "Total cost" and "View detailed receipt" | UN-52 |

## Where this map departs from the brief

- U07 asks "how do they charge it". The map stops at the way to the place where it is charged, because every earlier source puts the charging in Edit Itinerary and the brief puts Finance out of scope.
- The brief has one fee. The map has one per cancelled stay, a total, a fee of nothing, and a fee not yet known.
- "Both sides" is mapped as a rule with two exceptions (13.12).

## What the brief left out

- Whether the fee is inside the totals the card already shows (UN-53).
- The difference between what the supplier charged and what the client is charged (13.7).
- A fee that is never charged (13.8).
- A fee when there is no new lead: a cancelled trip, or a single dropped stay (UN-55).
- Whether the fee follows the trip through a second change, or onto copies (UN-56).
