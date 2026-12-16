# 14. Several proposals of one original

Revised 2026-12-16 for Version A (F-74; spec 006)

(File name kept: `14-several-proposals-under-one-lead.md`. "Under one lead" is history: a proposal is no longer drawn under anything, and its original need not be the lead.)

**Journey:** a confirmed itinerary, the original, has two change proposals open. One becomes the lead. The other stays open, but a stay it was carrying over has just been cancelled. The designer has to learn that this stay is no longer booked, and that the proposal needs a new quote before it can be confirmed. Added for Version A: what happens to the proposals when their original is cancelled, set aside or moved.

**From:** the client's brief of 5 December, rule 7 ("A lead can have several change proposals open at once. They stay open after one of them becomes the lead") and use case U08 ("Two proposals were open. One became the lead and cancelled a stay that the other one still carries. How does the designer learn that stay is no longer booked, and that it needs a new quote before the proposal can be confirmed?"). Feedback notes F-22, F-67, F-68, F-74. Decisions of 2026-12-16: Version A ("a proposal can be made from any confirmed itinerary and can sit anywhere; a proposal and its original name each other on their cards"); "When a proposal becomes the lead, its original stays as it is, Confirmed with its invoice, tagged 'Replaced by [booking reference]'"; "When an original is cancelled or made inactive, its proposals stay as they are and keep their link, with the original's state beside its name". Spec 006, sections 1, 5 and 6.

**What Version A changes here, in short.** Proposals are not drawn under their original and do not move with it (14.1, 14.20). When one becomes the lead, the others stay linked to the original they were made from and are still compared with it (14.4; UN-57 is settled in part). The designer sets the order (UN-60 is closed). The brief's own case, U08 (14.5 to 14.11), is not part of Version A and is still not built.

**Reference, not the spec:** the brief; the design file, board A5 (four proposals on one original; two proposals with the same name; a cancelled original).

**Where this map stops:** the new quote is made in Edit Itinerary or the builder, and a client's yes in the portal; both are **outside this page**.

**Marked (LJ):** the lead's judgment in spec 006, mapped with that label (open item O-127).

Read `08-tell-the-four-kinds-apart.md` for how maps 08 to 16 are written, and `00-overview.md` for the legend.

**The example used below.** The original L, which is the lead, has stays X and Y. Proposal P1 swaps Y for Z. Proposal P2 keeps X and Y and adds W. P1 becomes the lead (map 12).

## The map

```mermaid
flowchart TD
  s14_1["14.1 An original with two proposals:<br/>each a card of its own, anywhere in the list;<br/>the original lists both at its foot"] --> s14_2["14.2 Tell them apart: name, status,<br/>Booking Reference, nights, price,<br/>and each one's own summary"]
  s14_2 --> s14_3["14.3 P1 is made the lead<br/>(map 12)"]
  s14_3 --> s14_4["14.4 P2 stays open, where it is,<br/>still 'Proposal for L'.<br/>L is tagged Replaced by"]
  s14_4 --> s14_12("SAD 14.12 P2 is still compared with L,<br/>not with the new lead")
  s14_4 --> s14_5["14.5 NOT BUILT. P2 carried Y. Y is cancelled:<br/>in P2 it is no longer booked"]
  s14_5 --> s14_6["14.6 P2 says so in words: on the stay,<br/>and as its status<br/>(UNKNOWN how, UN-58)"]
  s14_3 -.->|"before it happens"| s14_7["14.7 NOT BUILT. A warning before P1<br/>becomes the lead<br/>(hangs on map 12, step 12.7)"]
  s14_6 --> e1[["LEAVES PAGE 14.8 Re-quote P2<br/>in Edit Itinerary or the builder<br/>(outside this page)"]]
  e1 -->|"quoted again"| s14_10["14.10 Back: Y reads as new and quoted in P2;<br/>the sign is gone"]
  e1 -->|"the stay can no longer be had"| de19{{"DEAD END 14.11 (DE-19) P2 can never be<br/>confirmed as it was.<br/>Way out: change it, or make it inactive"}}
  s14_6 --> s14_9["UNKNOWN 14.9 The client says yes to P2 anyway,<br/>or to both (UN-59)"]
  s14_4 --> s14_21["14.21 Later P2 is made the lead instead:<br/>L reads Replaced by P2, and P1 is<br/>'Proposal for L' again (LJ; UN-76)"]
  s14_1 --> s14_13(["MICRO 14.13 Many proposals: the list on<br/>the original runs in two columns (UN-61)"])
  s14_4 --> de20{{"DEAD END 14.14 (DE-20) Proposals never close:<br/>they pile up on every original.<br/>Way out: the eye only (UN-43)"}}
  s14_1 --> s14_18("SAD 14.18 The original is cancelled:<br/>its proposals stay as they are, still linked,<br/>with 'Cancelled' beside its name<br/>(UNKNOWN what they are worth, UN-75)")
  s14_18 --> de20
  s14_1 --> s14_19(["MICRO 14.19 The original is made inactive:<br/>the same, with 'Inactive'"])
  s14_1 --> s14_20(["MICRO 14.20 The original is moved:<br/>its proposals stay where they are"])

  classDef unknown stroke-dasharray: 5 5
  class s14_9 unknown
```

## Steps

| # | Step | Kind | What happens | On the page today | Source |
|---|---|---|---|---|---|
| 14.1 | An original with two proposals | Happy | **Changed 2026-12-16.** Each proposal is a full card of its own with the tag "Proposal", wherever the designer has put it; each has its handle. Nothing joins them to the original or to each other. The original lists them at its foot under "2 open proposals", in two columns (map 11, step 11.21). The line above the list counts every open proposal in the opportunity. Before: both were drawn under the lead, set in, on one bent line, with no handles | Being built (spec 006) | Spec 006, 1a, 1b, 5a to 5c, 6c |
| 14.2 | Tell them apart | Happy | On the original, each line gives the proposal's status, Booking Reference, nights and price difference, so two proposals with the same name can still be told apart (map 11, step 11.28). On each proposal's own card, its summary and the rows it opens. Each is compared with the original only; the page does not compare two proposals with each other. **UN-60 (their order) is closed:** each proposal sits where the designer puts it, and the original's list follows the order they stand in the list | Being built (spec 006) | Spec 006, 5b, States; brief rule 7 |
| 14.3 | One is made the lead | Happy | Map 12, for P1. P1 stays where it is and shows "Lead" and "Made from L". L loses the "Lead" tag, stays Confirmed with its invoice, and is tagged "Replaced by [P1's Booking Reference]". **Changed 2026-12-16:** L does not become a canceled itinerary, and Y is not cancelled by this step; cancelling Y is map 12, step 12.12, not built | Being built (spec 006) | Map 12, steps 12.11, 12.24; decision 2026-12-16 |
| 14.4 | The other stays open | Happy | **UN-57 is settled in part by Version A.** P2 stays where it is, still reads "Proposal for L", and its summary still measures it against L ("on" L's Sell Price). L's foot now has two headings: "1 open proposal" with P2, then "1 accepted, now the lead" with P1 (LJ on the order). Nothing moves and nothing is rewritten. What that leaves out is 14.12 | Being built (spec 006) | Spec 006, 4b, 5d; brief rule 7 |
| 14.5 | A carried-over stay is no longer booked | Happy (the brief's case); not built | In P2, Y was "carried over: still confirmed, at its booked price". Once Y is cancelled (map 12, step 12.15) that is no longer true. P2 as it stands would give the client a stay nobody holds, at a price that may no longer exist | New | Brief U08 |
| 14.6 | P2 says so | Happy, with an unknown; not built | The brief asks how the designer learns two things: that the stay is no longer booked, and that the proposal needs a new quote before it can be confirmed. Both are words on P2's card, not a passing notice, because the designer who needs them may open the page days later. How: **UN-58**. Under Version A two more places could carry it: P2's line in L's list, and the count in the line above the list | New | Brief U08 |
| 14.7 | The warning before it happens | Happy; not built | The brief's question is asked after the fact. The earlier moment is better: a step before P1 becomes the lead that names every other open proposal carrying a stay that will be cancelled. It hangs on the review step of map 12 (12.7), which Version A does not have: "Make This the Lead" acts at once | New | Flow designer's judgment; map 12, step 12.7 |
| 14.8 | Re-quote | Leaves page | Outside this page. From P2's pencil | Exists, as a placeholder | Spec 002 |
| 14.9 | The client says yes to P2 anyway, or to both | Unknown | The client can open any proposal in the portal. They may confirm P2 before the designer has re-quoted it, or confirm P1 and P2 both. On this page the changelog covers part of it: each "Client confirmed" entry for an itinerary that is not the lead asks its own question, and the strip says "2 to do"; an entry stops asking once the client has confirmed the present lead after it (spec 005, section 2). What the portal allows, and what happens to the one not chosen: **UN-59** | The changelog exists (spec 005); the rest needs an answer | Brief rule 7; U05; spec 005 |
| 14.10 | Back, quoted again | Happy; not built | In P2, Y now reads as new and quoted (map 11, step 11.7), possibly at a different price. The "needs a new quote" sign is gone and P2 can be confirmed like any proposal | New | Brief U08 |
| 14.11 | The stay can no longer be had | Dead end with a way out (DE-19) | Y's room has gone. P2 cannot be made what it was. The ways out are on the card today: the pencil, to change the proposal to something that can be booked, or the eye, to make it inactive | Exists (the two controls) | Nobody described it |
| 14.12 | P2 is still measured against L | Sad | Against L, P2 reads "added W". Against what is now happening (P1: X and Z), P2 would read "added W, added Y, removed Z", and Z is a live booking that would have to be cancelled, with a fee, if P2 ever became the lead. Version A keeps the first reading: a proposal is compared with its original, for good. So after P1 is the lead, P2's summary no longer says what would change for the client from the trip that is happening. The way out today is for the designer to read P1 and P2 side by side, by going from one to the other through L (map 11, steps 11.20, 11.22). Whether an open proposal should also say how it differs from the lead is part of **UN-57** | Being built (spec 006) | Spec 006, 4b; flow designer's reading of rules 4 and 7 together |
| 14.13 | Many proposals | Micro | Each proposal is a full card, so an opportunity with four proposals is long, and the cards can be far apart. On the original the list keeps them together in two columns: four proposals make two rows of two (board A5). The client's own estimate is one to five itineraries in an opportunity (F-16); whether that count included proposals is not said: **UN-61** | Being built (spec 006) | Spec 006, 5c, States; F-16 |
| 14.14 | Proposals never close | Dead end (DE-20) | "They stay open after one of them becomes the lead." Nothing in any source ends a proposal except becoming the lead. After two or three rounds of changes an original lists proposals from earlier rounds that nobody wants, and the line above the list keeps counting them as open. The only tool is the eye: a proposal made inactive is still listed on its original, with its status in its line, but is not counted as open (LJ). When every proposal of an original is cancelled or inactive, the heading reads "No open proposals" (LJ). Asked as UN-43 (map 11) | Way out: the eye only | Brief rule 7; spec 006, 5e, 5f |
| 14.15 | The side menu | Micro | **Changed 2026-12-16 (LJ).** The number under each opportunity now counts every active itinerary, proposals included, since a proposal is a card of its own; the count of inactive ones does the same. It still does not say that a proposal is open or needs a new quote. Part of UN-28 (map 08) | Being built (spec 006) | Spec 006, section 10; O-127 c |
| 14.16 | A carried-over stay that the new lead edited | Micro; not built | The same thing by another route: P1 kept X but changed its dates, so X's old booking was cancelled. P2 carries X as it was. X in P2 is no longer booked either, and follows 14.5 and 14.6 | New | Brief U04, U08 |
| 14.17 | Out of date while open | Sad | The designer has P2's card on screen when a colleague makes P1 the lead. The page refreshes when the designer comes back to it, and an action on P2 that meets the change says what happened first (7.5) | New | Map 07 |
| 14.18 | The original is cancelled | Sad, with an unknown | Decision 2026-12-16: its proposals "stay as they are and keep their link". L fades as a cancelled card does and its eye is switched off. P1 and P2 are not faded and keep their statuses; each foot reads "Proposal for L", with "Cancelled" after L's Booking Reference, and "Go to Original" still works. Spec 006 makes no exception for a cancelled original, so L's foot still lists them and the line above still counts them as open. No notice or changelog entry is described for the moment it happens. Whether such a proposal can still be confirmed or made the lead, and whether its carried-over stays are still booked: **UN-75**. With nothing that closes a proposal, they stay until someone uses the eye (DE-20) | Being built (spec 006) | Decision 2026-12-16; spec 006, 4b, section 5, States |
| 14.19 | The original is made inactive | Micro, with an unknown | The same, with "Inactive" after the reference: the eye on L fades L only. Its proposals are not faded and stay open. When L is made active again the word goes. **Changed:** until 2026-12-08 a proposal faded with its parent. Whether the client still sees the proposals of an itinerary set aside: **UN-75** | Being built (spec 006) | Decision 2026-12-16; spec 006, States |
| 14.20 | The original is moved | Micro | Moving L leaves P1 and P2 where they are, and moving a proposal leaves L where it is. Only the arrows on the links change, to point the right way (map 11, step 11.30). **Changed:** before, proposals had no handles and went wherever the lead went | Being built (spec 006) | Spec 006, 1b, States |
| 14.21 | The lead moves from one proposal to another | Micro, with an unknown | P1 is the lead; later P2 is made the lead. L's tag becomes "Replaced by [P2's Booking Reference]" and "1 accepted, now the lead" now holds P2. P1 turns back into "Proposal for L", shows "Proposal" again and is counted as open again, even if the client had confirmed it (LJ). What P1 should keep of having been the lead: **UN-76** (map 12) | Being built (spec 006) | Spec 006, 5d |
| 14.22 | Two originals, each with proposals | Micro | Since a proposal can be made from any confirmed itinerary, one opportunity can hold several originals, each with its own list, and their cards can be mixed in any order. Each proposal names its own original at its foot. The line above the list gives one number for the whole opportunity. This is the case the joining line could not draw (F-68) | Being built (spec 006) | Spec 006, 6c, section 11 (the sample); decision 2026-12-16 |

## Unknown steps, with directions

### UN-57. Where the remaining proposals belong, and what they are compared with (steps 14.4, 14.12). Settled in part; the rest for the client, then the owner

**Settled by Version A (2026-12-16):** a proposal belongs to the itinerary it was made from. It stays where the designer put it, keeps naming that original, and is compared with it. This is direction B of the three offered here on 2026-12-08, with one difference: the original it hangs on is not a canceled card but a Confirmed one tagged "Replaced by".

**Still open:** B's trade-off stands. P2's changes are measured against a trip that has been replaced (14.12).

- **A. As Version A is.** Trade-off: nothing is rewritten and each proposal keeps its history; an open proposal does not say what would change from the trip that is now happening.
- **B. An open proposal also says how it differs from the lead,** when the lead is not its original. Trade-off: the designer sees the real change; two comparisons on one card, and the second is rewritten each time the lead changes.

**I would pick A until the client says whether a proposal made before another one became the lead can still be confirmed as it stands** (UN-59). The owner decides how it is drawn.

### UN-58. How the designer learns the stay is no longer booked (step 14.6). For the owner

The default would be a notice at the moment it happens. That reaches only the designer who made P1 the lead, at the moment they are busy with P1.

- **A. On the card, in two places the page already uses.** The stay carries a mark on P2's line of stays, as a stay that failed to book does today, and P2's status reads as a count, as "1 of 4 stays not confirmed" does. The words for both are SAMPLE until the client names the state. Trade-off: built from what exists, and visible without opening anything; two amber signs on the page now mean two different things (a booking that failed; a booking that was cancelled by another change).
- **B. In the opened part only.** The stay moves from "carried over" to its new state inside the rows the summary opens. Trade-off: no new sign on the card; the rows start closed, so the designer learns nothing unless they look.
- **C. A, and the warning of 14.7 before it happens.** Trade-off: the designer who causes it is told first, and everyone else finds it on the card; it is two pieces of work, and 14.7 needs a step Version A does not have.

**I would pick C.** The owner decides.

Either way the card must also say the second half of the brief's question: that P2 cannot be confirmed until it is quoted again. Under Version A "Mark as Confirmed" is on this page (map 12, step 12.23), so this is no longer only a sentence: the menu item would have to be unavailable, with its reason, while the proposal needs a new quote.

### UN-59. A yes that arrives at the wrong time (step 14.9). For the client

Three cases, none guessed. The client confirms P2 while it carries a stay that is no longer booked: is that refused in the portal, or taken, and what does the designer see? The client confirms both P1 and P2: the changelog asks twice; what happens to the one not chosen? And the plain one: can the client still open and confirm an open proposal after another has become the lead, with no word from the designer?

### UN-60. The order of proposals (step 14.2). Closed

**Closed by Version A:** every proposal has a handle and sits where the designer puts it (spec 006, 1b). The page sets no order. On the original, the list follows the order the proposals stand in the list (5b).

### UN-61. A long run of proposals (step 14.13). For the owner

- **A. As Version A is:** every proposal a full card, anywhere, and a two-column list on the original. Trade-off: one rule for every card; a long opportunity, with the cards that belong together possibly far apart.
- **B. Inactive proposals fold away** on the original's list under one line with a count. Trade-off: the pile of old proposals (14.14) stops costing space on the original; their own cards are still in the list.

**I would pick A** until a real client shows more than two proposals at once, and ask the client how many they expect. The owner decides.

### UN-75. A proposal whose original is cancelled or set aside (steps 14.18, 14.19; map 11, steps 11.26, 11.27). For the client

The owner decided what the cards show: the proposals stay as they are, still linked, with the original's state beside its name. What that means in the product is not known. Not guessed:

1. Can a proposal of a cancelled original still be confirmed by the client, paid, or made the lead? On this page nothing stops "Mark as Confirmed" or "Make This the Lead" on it.
2. Its carried-over stays were the original's bookings. When the original is cancelled, are they still booked? This is U08's question for every carried-over stay at once.
3. If such a proposal is made the lead, the original would read "Cancelled" and "Replaced by" together. Is that right?
4. Is the designer told when an original with open proposals is cancelled somewhere else?
5. When an original is made inactive, does the client still see its proposals? (Whether "Inactive" hides an itinerary from the client at all is O-70.)

For the owner, once the client has answered: whether the proposals of a cancelled original still count in "[N] open proposals".

## Where this map departs from the brief

- **Version A, 2026-12-16:** "a lead can have several change proposals" becomes "an original can have several", and the original may be any confirmed itinerary (`differences.md`, V2).
- **Version A:** when one proposal becomes the lead, the original is not a canceled itinerary; it stays Confirmed, tagged "Replaced by" (`differences.md`, V4). The other proposals stay linked to it.
- The brief asks how the designer learns afterwards. The map adds being told beforehand (14.7).
- The brief's case is one stay. The map shows that the whole comparison goes out of date for every open proposal when the lead changes (14.12), which the brief does not mention.
- "They stay open" is mapped with its consequence: nothing closes them (14.14).

## What the brief left out

- What an open proposal is compared with once another proposal is the lead (UN-57).
- The stay that cannot be quoted again (14.11).
- A yes on a proposal that needs a new quote, and two confirmed proposals (UN-59).
- A stay the new lead changed, not cancelled, that another proposal still carries (14.16).
- The new lead's own new stay, which every other proposal would now cancel (14.12).
- How many proposals to expect (UN-61).
- An original that is cancelled or set aside while its proposals are open (UN-75).
- The lead passing from one proposal to another (14.21).
