# 14. Several proposals under one lead

**Journey:** a confirmed lead has two change proposals open. One is paid and becomes the lead. The other stays open, but a stay it was carrying over has just been cancelled. The designer has to learn that this stay is no longer booked, and that the proposal needs a new quote before it can be confirmed.

**From:** the client's brief of 5 December, rule 7 ("A lead can have several change proposals open at once. They stay open after one of them becomes the lead") and use case U08 ("Two proposals were open. One became the lead and cancelled a stay that the other one still carries. How does the designer learn that stay is no longer booked, and that it needs a new quote before the proposal can be confirmed?"). Feedback note F-22. Decision 2026-12-08: the sample gains a current opportunity whose confirmed lead holds two open proposals.

**Reference, not the spec:** the brief. Earlier, walkthrough U03 asked for "more than one proposal for the same trip" (fact #42).

**Where this map stops:** the new quote is made in Edit Itinerary or the builder, and a client's payment in the portal; both are **outside this page**.

Read `08-tell-the-four-kinds-apart.md` for how maps 08 to 16 are written, and `00-overview.md` for the legend.

**The example used below.** The lead L has stays X and Y. Proposal P1 swaps Y for Z. Proposal P2 keeps X and Y and adds W. P1 is paid and becomes the lead; Y is cancelled (map 12).

## The map

```mermaid
flowchart TD
  s14_1["14.1 The lead with two proposals under it,<br/>each a full card joined by the line"] --> s14_2["14.2 Tell them apart: each has its name,<br/>status and its own 'Changes from'<br/>(UNKNOWN their order, UN-60)"]
  s14_2 --> s14_3["14.3 P1 is paid and made the lead<br/>(map 12)"]
  s14_3 --> s14_4["14.4 P2 stays open<br/>(UNKNOWN where it is drawn and<br/>what it is compared with, UN-57)"]
  s14_4 --> s14_5["14.5 P2 carried Y. Y is cancelled:<br/>in P2 it is no longer booked"]
  s14_5 --> s14_6["14.6 P2 says so in words: on the stay,<br/>and as its status<br/>(UNKNOWN how, UN-58)"]
  s14_3 -.->|"before it happens"| s14_7["14.7 The review step of map 12 warns:<br/>this will leave P2 with a stay<br/>that is no longer booked"]
  s14_6 --> e1[["LEAVES PAGE 14.8 Re-quote P2<br/>in Edit Itinerary or the builder<br/>(outside this page)"]]
  e1 -->|"quoted again"| s14_10["14.10 Back: Y reads as new and quoted in P2;<br/>the sign is gone"]
  e1 -->|"the stay can no longer be had"| de19{{"DEAD END 14.11 (DE-19) P2 can never be<br/>confirmed as it was.<br/>Way out: change it, or make it inactive"}}
  s14_6 --> s14_9["UNKNOWN 14.9 The client pays P2 anyway,<br/>or both are paid (UN-59)"]
  s14_4 --> s14_12(["MICRO 14.12 P2's whole list of changes<br/>is different against the new lead"])
  s14_1 --> s14_13(["MICRO 14.13 Many proposals: the options<br/>are pushed far down (UN-61)"])
  s14_4 --> de20{{"DEAD END 14.14 (DE-20) Proposals never close:<br/>they pile up under every lead.<br/>Way out: the eye only (UN-43)"}}

  classDef unknown stroke-dasharray: 5 5
  class s14_9 unknown
```

## Steps

| # | Step | Kind | What happens | On the page today | Source |
|---|---|---|---|---|---|
| 14.1 | The lead with two proposals | Happy | Each proposal is a full card under the lead, set in, with the word "Proposal". The bent line runs on from the first to the second. They have no handles and go wherever the lead goes | Exists in the code; the sample for it is being added | `ItineraryList.tsx`; decision 2026-12-08 |
| 14.2 | Tell them apart | Happy, with an unknown | By name, by status, and by opening each one's "Changes from [lead's name]". Each is compared with the lead only; the page does not compare two proposals with each other. The order they are drawn in is the order they are kept, and no source says what that should be: **UN-60** | Exists; the order needs an answer | Brief rule 7 |
| 14.3 | One is paid and made the lead | Happy | Map 12 in full, for P1. L becomes a canceled itinerary; Y is cancelled | New | Map 12 |
| 14.4 | The other stays open | Happy, with an unknown | Rule 7. But P2 was made from L and is drawn under L. L is no longer the lead and no longer at the top. Where P2 is drawn now, and what its "Changes from" compares it with: **UN-57** | Needs an answer | Brief rule 7 |
| 14.5 | A carried-over stay is no longer booked | Happy (the brief's case) | In P2, Y was "carried over: still confirmed, at its booked price". That is no longer true. P2 as it stands would give the client a stay nobody holds, at a price that may no longer exist | New | Brief U08 |
| 14.6 | P2 says so | Happy, with an unknown | The brief asks how the designer learns two things: that the stay is no longer booked, and that the proposal needs a new quote before it can be confirmed. Both are words on P2's card, not a passing notice, because the designer who needs them may open the page days later. How: **UN-58** | New | Brief U08 |
| 14.7 | The warning before it happens | Happy | The brief's question is asked after the fact. The earlier moment is better: the review step of map 12 (12.7) already lists what making P1 the lead cancels, and can name every other open proposal that carries one of those stays. The designer may then choose to settle P2 first, or go ahead knowing | New | Flow designer's judgment; map 12, step 12.7 |
| 14.8 | Re-quote | Leaves page | Outside this page. From P2's pencil | Exists, as a placeholder | Spec 002 |
| 14.9 | The client pays P2 anyway, or both are paid | Unknown | The client can open any proposal in the portal. They may pay P2 before the designer has re-quoted it, or pay P1 and P2 both: **UN-59** | Needs an answer | Brief rule 7; U05 |
| 14.10 | Back, quoted again | Happy | In P2, Y now reads as new and quoted (map 11, step 11.7), possibly at a different price. The "needs a new quote" sign is gone and P2 can be confirmed like any proposal | New | Brief U08 |
| 14.11 | The stay can no longer be had | Dead end with a way out (DE-19) | Y's room has gone. P2 cannot be made what it was. The ways out are on the card today: the pencil, to change the proposal to something that can be booked, or the eye, to make it inactive | Exists (the two controls) | Nobody described it |
| 14.12 | P2's whole list of changes is different now | Micro | Against L, P2 read "added W". Against the new lead (X and Z), P2 reads "added W, added Y, removed Z", and Z is a live booking that would have to be cancelled, with a fee, if P2 ever became the lead. So the three lists of map 11 change for every open proposal each time the lead changes. This is the strongest reason for the answer to UN-57 to be "compared with the current lead" | New | Flow designer's reading of rules 4 and 7 together |
| 14.13 | Many proposals | Micro | Each proposal is a full card (decision 2026-12-08), so a lead with three proposals is four tall cards before the first option. The client's own estimate is one to five itineraries in an opportunity (F-16); whether that count included proposals is not said: **UN-61** | Exists | Decision 2026-12-08; F-16 |
| 14.14 | Proposals never close | Dead end (DE-20) | "They stay open after one of them becomes the lead." Nothing in any source ends a proposal except becoming the lead. After two or three rounds of changes, a lead carries proposals from earlier rounds that nobody wants. The only tool is the eye. Asked as UN-43 (map 11) | Way out: the eye only | Brief rule 7 |
| 14.15 | The side menu | Micro | The side menu's count leaves proposals out, so an opportunity with a proposal that needs a new quote looks the same from the menu as one with nothing to do. Part of UN-28 (map 08) | Exists | Decision 2026-12-04 |
| 14.16 | A carried-over stay that the new lead edited | Micro | The same thing by another route: P1 kept X but changed its dates, so X's old booking was cancelled. P2 carries X as it was. X in P2 is no longer booked either, and follows 14.5 and 14.6 | New | Brief U04, U08 |
| 14.17 | Out of date while open | Sad | The designer has P2's card on screen when a colleague makes P1 the lead. The page refreshes when the designer comes back to it, and an action on P2 that meets the change says what happened first (7.5) | New | Map 07 |

## Unknown steps, with directions

### UN-57. Where the remaining proposals are drawn, and what they are compared with (steps 14.4, 14.12). For the client, then the owner

The brief says a change proposal is "a new version of the confirmed lead" and that "a lead can have several". It does not say whether a proposal belongs to the itinerary it was made from, or to whichever itinerary is the lead.

- **A. They move to the new lead.** P2 is drawn under P1, now the lead, and its "Changes from" is worked out against P1. Trade-off: the top of the list is always "what is booked, and what is proposed instead"; P2's list of changes is rewritten the moment the lead changes (14.12), which the designer must be told.
- **B. They stay with the itinerary they were made from.** P2 stays under L, which is now a canceled itinerary, and still reads "Changes from L". Trade-off: nothing is rewritten and history is intact; a live proposal hangs under a canceled card away from the lead, and its changes are measured against a trip that no longer exists.
- **C. They stay where they are and are compared with the current lead.** Trade-off: no card moves; position says one thing and the comparison another.

**I would pick A.** It needs the client to say that this is how their product treats a proposal. The owner decides how it is drawn.

### UN-58. How the designer learns the stay is no longer booked (step 14.6). For the owner

The default would be a notice at the moment it happens. That reaches only the designer who made P1 the lead, at the moment they are busy with P1.

- **A. On the card, in two places the page already uses.** The stay carries a flag on P2's line of stays, as a stay that failed to book does today ("Not confirmed"), and P2's status reads as a count, as "1 of 4 stays not confirmed" does. The words for both are SAMPLE until the client names the state. Trade-off: built from what exists, and visible without opening anything; two amber signs on the page now mean two different things (a booking that failed; a booking that was cancelled by another change).
- **B. In the fold only.** The stay moves from "carried over" to its new state inside "Changes from". Trade-off: no new sign on the card; the fold is closed by default (F-36), so the designer learns nothing unless they look.
- **C. A, and the warning of 14.7 before it happens.** Trade-off: the designer who causes it is told first, and everyone else finds it on the card; it is two pieces of work.

**I would pick C.** The owner decides.

Either way the card must also say the second half of the brief's question: that P2 cannot be confirmed until it is quoted again. Where "confirm" is pressed is outside this page, so on this page it is a sentence, not a blocked button.

### UN-59. A payment that arrives at the wrong time (step 14.9). For the client

Three cases, none guessed. The client pays P2 while it carries a stay that is no longer booked: is the payment refused in the portal, or taken, and what does the designer see? The client pays both P1 and P2: is the designer asked twice (map 12), and what happens to the one not chosen? And the plain one: can the client still open and pay an open proposal after another has become the lead, with no word from the designer?

### UN-60. The order of proposals under a lead (step 14.2). For the owner

No handle moves a proposal, so the page sets the order.

- **A. Oldest first.** Trade-off: the order never changes under the designer; the newest, usually the one being worked on, is furthest from the lead.
- **B. Newest first.** Trade-off: current work is next to the lead; every new proposal pushes the others down.
- **C. What needs the designer first:** paid and waiting, then needs a new quote, then the rest by date. Trade-off: the top one is always the one to act on; the order moves by itself, which is hard to follow.

**I would pick B.** The owner decides.

### UN-61. A long run of proposals (step 14.13). For the owner

- **A. As built:** every proposal a full card. Trade-off: one rule for every card (the owner's decision of 2026-12-08); the options sink.
- **B. Inactive proposals fold away** under one line with a count. Trade-off: the pile of old proposals (14.14) stops costing space; it brings back a folded group, which the owner removed for inactive itineraries on 2026-12-05.

**I would pick A** until a real client shows more than two proposals at once, and ask the client how many they expect. The owner decides.

## Where this map departs from the brief

- The brief asks how the designer learns afterwards. The map adds being told beforehand (14.7).
- The brief's case is one stay. The map shows that the whole comparison changes for every open proposal when the lead changes (14.12), which the brief does not mention.
- "They stay open" is mapped with its consequence: nothing closes them (14.14).

## What the brief left out

- Where an open proposal lives once the itinerary it was made from is canceled (UN-57).
- The stay that cannot be quoted again (14.11).
- A payment on a proposal that needs a new quote, and two paid proposals (UN-59).
- A stay the new lead changed, not cancelled, that another proposal still carries (14.16).
- The new lead's own new stay, which every other proposal would now cancel (14.12).
- The order of proposals, and how many to expect (UN-60, UN-61).
