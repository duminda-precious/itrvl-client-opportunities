# 08. Tell the four kinds apart

Revised 2026-12-16 for Version A (F-74; spec 006)

**Journey:** a travel designer opens a client who has a past opportunity and a current one, and sees at a glance which trip is happening and what is around it: the lead, the other options, an open change proposal and a canceled itinerary. Since Version A there is one more thing to see at a glance: which itinerary the client sees first, the favorite.

**From:** the client's brief of 5 December, "opportunities and changing a confirmed ROW trip" (`project/sources/2026-12-05-brief-row-change/`), use case U01 and "Words to know" (feedback notes F-18, F-25). Decisions of 2026-12-08: "the brief's four kinds stand (lead, itinerary, change proposal, canceled itinerary), and 'Inactive' stays as a state any of them can be in. A canceled itinerary is drawn as the existing cancelled card". Decision 2026-12-16: Version A, "the top card is the favourite (what the client sees first)…; the lead can be any card and is marked by its tag and dark strip, not its place; a proposal … can sit anywhere; a proposal and its original name each other on their cards; a line above the list names the favourite, the lead and the open proposals". Spec 006.

**What Version A changes here, in short.** Place no longer says what a card is, with one exception: the top place is the favorite. The lead is told by its tag and strip (8.5), a proposal by its tag and the row at its foot (8.6), an original by the list at its foot (8.19). A lead that a proposal replaced is no longer drawn as a cancelled card (8.8, 8.20). A line above the list says the three things that matter before the designer scrolls (8.18).

**Reference, not the spec:** the brief. It asks two questions and gives no screen. The design file, board A1.

**How maps 08 to 16 are written.** Written 2026-12-08 by the flow designer, for round 3; maps 03, 08, 10, 11, 12, 14 and 16 were revised on 2026-12-16 for Version A. Nothing in them is approved. They use the legend of `00-overview.md` (Happy, Sad, Dead end, Micro, Unknown, Leaves page). Four things are added:

- The steps table has a column **On the page today**: `Exists` (built in the prototype, as read in `app/src/screens/ClientPage/` on 2026-12-08), `Being built (spec 006)` (Version A, in build on 2026-12-16; read from the spec, not checked in `app/`), `New` (described by a source, not built), or `Needs an answer` (nobody has described it).
- A step that goes to the itinerary builder, Edit Itinerary, the client portal or invoicing is drawn as `LEAVES PAGE` and marked **outside this page**. Nothing is mapped inside it.
- Unknown steps carry on the numbering of maps 01 to 07, from UN-27; the ones added on 2026-12-16 are UN-72 to UN-78. Dead ends carry on from DE-12; the ones added on 2026-12-16 are DE-24 and DE-25. Each unknown says who can answer it: the owner (a design choice) or the client (a fact about their product). The questions for the client are collected, worded to send, in `brief-questions.md` (written 2026-12-08; not yet brought up to date for Version A).
- A step that no longer applies is marked **Replaced** and says by what. Steps are never renumbered. **(LJ)** marks something spec 006 gives as the lead's judgment; the owner can overrule it (open item O-127).

Maps 01 to 07 were written on 2026-11-27 and still describe round 1 in places (open item O-76). Where a map below disagrees with them, the later decision named in the step is the reason.

**One word used here:** the brief calls the second kind "Itinerary: any other option in the opportunity", and its rule 2 calls it "a plain itinerary". The maps call it an **option**, because "itinerary" is also the word for all four kinds. The page shows no word for it, and since 2026-12-14 the changelog does not use the word "option" either. Whether the page should ever show a word for it is part of UN-27.

## The map

```mermaid
flowchart TD
  s8_1["8.1 Arrive at the client page"] --> s8_2["8.2 Side menu: Current Opportunities,<br/>then Past Opportunities"]
  s8_2 --> s8_3["8.3 Each opportunity's item:<br/>name, the lead's status, a count line<br/>that now counts proposals (LJ)<br/>(UNKNOWN what else it says, UN-28)"]
  s8_3 --> s8_4["8.4 The current opportunity is open:<br/>one list, in the designer's order"]
  s8_4 --> s8_18["8.18 The line above the list:<br/>Client sees first, Lead, open proposals"]
  s8_18 --> s8_17["8.17 The favorite: the top card,<br/>a star and the word Favorite"]
  s8_18 --> s8_5["8.5 The lead: any card,<br/>the word Lead and the dark strip"]
  s8_18 --> s8_6["8.6 A proposal: any place,<br/>the word Proposal,<br/>'Proposal for' at its foot"]
  s8_6 --> s8_19["8.19 An original: its proposals<br/>listed at its foot"]
  s8_19 --> s8_20["8.20 A replaced original:<br/>tagged Replaced by, still Confirmed"]
  s8_4 --> s8_7["8.7 The options: full cards,<br/>no word for their kind<br/>(UNKNOWN, UN-27)"]
  s8_7 --> s8_8["8.8 A cancelled itinerary:<br/>faded, status Cancelled<br/>(UNKNOWN which itineraries are<br/>'canceled' now, UN-29)"]
  s8_5 --> s8_9(["MICRO 8.9 Inactive is a state,<br/>not a kind: any card can be faded<br/>with the word Inactive"])
  s8_8 --> s8_10("SAD 8.10 Faded twice over:<br/>a cancelled itinerary and an inactive one<br/>look alike but for one word")
  s8_5 --> s8_22("SAD 8.22 The lead is far down the list:<br/>the line above names it and goes to it")
  s8_17 --> s8_21(["MICRO 8.21 Several marks<br/>on one card"])
  s8_2 --> s8_12["8.12 Open the past opportunity:<br/>the same cards, no handles"]
  s8_4 --> s8_13(["MICRO 8.13 Seven full cards:<br/>the kinds are not all in view at once"])
  s8_4 --> s8_14["UNKNOWN 8.14 A cancelled trip:<br/>the lead itself is cancelled<br/>and nothing replaced it (UN-30)"]
  s8_6 --> m11["Go to map 11"]
  s8_8 --> m13["Go to map 13: the fee on it"]

  classDef unknown stroke-dasharray: 5 5
  class s8_14 unknown
```

Not drawn: 8.11 (replaced by map 03, step 3.25).

## Steps

| # | Step | Kind | What happens | On the page today | Source |
|---|---|---|---|---|---|
| 8.1 | Arrive at the client page | Happy | As step 1.1. Loading, a failed load and a lost connection are map 07 | Exists | Map 01 |
| 8.2 | The side menu | Happy | Two groups, "Current Opportunities" and "Past Opportunities", each with a count. The page opens on the first current opportunity | Exists | Decision 2026-11-28; spec 002 |
| 8.3 | Each opportunity's item | Happy, with an unknown | The name, a dot for the lead's status (the word is read out to a screen reader), and one line such as "3 itineraries · 1 inactive". The item follows the lead, wherever the lead sits. **Changed 2026-12-16 (LJ):** the line now counts every active itinerary, proposals included, since a proposal is a card of its own; the count of inactive ones does the same; cancelled ones are counted as before. So from the side menu the designer can tell which trip is confirmed, but still not that a proposal is open or that an itinerary was cancelled: **UN-28** | Being built (spec 006) for the count | Decisions 2026-12-04, 2026-12-08; spec 006, 3e, section 10 |
| 8.4 | The current opportunity is open | Happy | Its name, the label "Current", and its cards in one list in the designer's order, proposals included. No joining line, no indent, and no gap that groups a proposal with its original | Being built (spec 006) | Spec 002; spec 006, 1a |
| 8.5 | The lead | Happy | **Changed 2026-12-16.** Any card in the list. It carries the tag "Lead" after its name and the dark green strip on its left, wherever it sits. This answers "which trip is happening". Before: the lead was the top card, and the top place alone made a lead. The top card is now the favorite (8.17) | Being built (spec 006) | Spec 006, 3a; decision 2026-12-16 |
| 8.6 | The change proposal | Happy | **Changed 2026-12-16.** A full card anywhere in the list, with its own handle. It carries the tag "Proposal", its own status, picture, dates, stays, Booking Reference and costs. At its foot one row names its original ("Proposal for", the original's photo, name and Booking Reference, "Go to Original") and sums up what changed. Reading it is map 11. Before: directly under the lead, set in, joined to it by a bent line, with no handle | Being built (spec 006) | Spec 006, 1b, section 4; decision 2026-12-16 |
| 8.7 | The options | Happy, with an unknown | Full cards anywhere in the list, each with a lighter handle strip. Nothing on an option names its kind: it is an option because it carries no "Lead", no "Proposal" and no list of proposals. **Changed 2026-12-16:** it is no longer told by "not being at the top"; an option can be at the top, and then it is the favorite. Whether carrying no word is enough: **UN-27** | Exists; naming needs an answer | Decision 2026-12-05 (one list, the headings removed); spec 006, 1a |
| 8.8 | The cancelled itinerary | Happy, with unknowns | Drawn as the cancelled card the page already has: faded, a red dot with the status "Cancelled", its eye unavailable, and no "Make This the Lead" in its menu. It still shows its dates, stays and costs, which is the brief's "still shows what was booked". It can sit anywhere but the top (map 03, step 3.25). **Changed 2026-12-16:** the brief gives a canceled itinerary two origins, "a former lead that a change proposal replaced, or a cancelled trip". Under Version A the first origin no longer makes a cancelled card: a replaced original stays Confirmed and is tagged "Replaced by" (8.20). Only an itinerary whose status is Cancelled is drawn this way. Whether a replaced original ever becomes one: **UN-29** and UN-46 (map 12). Its fee is map 13 | Exists as a card | Decisions 2026-12-08, 2026-12-16; brief rule 6 |
| 8.9 | Inactive is a state | Micro | The eye on a card fades it where it stands and adds the word "Inactive" after its name. A lead, an option, a proposal, an original or the favorite can be inactive. A cancelled itinerary cannot be switched: its eye is unavailable and says why to a screen reader. When an original is inactive, its proposals are not faded; their foot says "Inactive" after the original's reference (map 14, step 14.19) | Exists; the foot being built (spec 006) | Decisions 2026-12-05, 2026-12-08, 2026-12-16 |
| 8.10 | Faded twice over | Sad | A cancelled itinerary and an inactive option are both faded. They differ by one word each: the status "Cancelled", or "Inactive" after the name. In a list with one of each, the designer has to read to tell "set aside" from "was booked and is gone". No way out is needed, but the difference is thin: it is part of **UN-27** | Exists | Decision 2026-12-05 |
| 8.11 | A canceled itinerary is dragged to the top | Replaced | **Replaced by map 03, step 3.25. UN-31 is closed.** Settled 2026-12-08 as direction B: a cancelled card keeps its handle but cannot take the top place, by dragging or by the arrow keys. Under Version A the top place makes the favorite, not the lead, and the rule stays: a cancelled card cannot be the favorite by its own move. The routes the rule does not close are UN-72 (map 03). Before: dropped at the top, it became the lead | Replaced | Decision 2026-12-08; spec 006, 1d |
| 8.12 | The past opportunity | Happy, with an unknown | Opened from the side menu. The same cards and words, the label "Past", no handles, no move items and no "Make This the Lead". A cancelled itinerary in it looks the same as in a current one. Whether its top card carries "Favorite", and whether the line above the list shows: UN-78 (map 03) | Exists; the rest needs an answer | Decision 2026-12-04; spec 006, 1e |
| 8.13 | Seven full cards | Micro | The sample opportunity now holds seven cards: the favorite, the lead, a second original, three proposals and a cancelled itinerary (SAMPLE). Each is a full card, so on a 1440 px window one or two are in view at a time. "At a glance" rests on the line above the list (8.18) and on what each card says of itself. Part of **UN-28**. Before: five cards, read from their order | Being built (spec 006) | Spec 006, section 11; decision 2026-12-03 (every itinerary a full card); F-16 |
| 8.14 | A cancelled trip | Unknown | The brief's second origin of a canceled itinerary: a cancelled trip, where nothing replaced the lead. What is the lead then, what does the line above the list say, and where does the opportunity go: **UN-30** | Needs an answer | Brief, Words to know; old UN-15 |
| 8.15 | Words, not colour | Micro | Favorite (with its star), Lead (with its strip), Proposal, Replaced by, Inactive and every status are words; the fade, the star, the strip and the dots only go with them (7.12). An option is the one kind with no word | Exists; Favorite and Replaced by being built (spec 006) | Fact #57; spec 006, 2a, 3a, 5d |
| 8.16 | An opportunity with only one kind | Micro | One itinerary: it is the lead and the favorite, with both tags, and the line above the list says both. No proposal, option or cancelled card is drawn and no empty place is kept for them | Being built (spec 006) | Map 02, step 2.18; spec 006, States |
| 8.17 | The favorite | Happy | The top card of the list, whatever kind it is. It carries the tag "Favorite" with a star. Exactly one card carries it, unless the list is empty. This answers a question the brief did not ask: what the client sees first. Making a card the favorite is map 03, part B | Being built (spec 006) | Spec 006, 2a; glossary 2026-12-16 |
| 8.18 | The line above the list | Happy | Between the opportunity's heading row and the first card: "Client sees first **[favorite's name]** · Lead **[lead's name]** · **[N] open proposals**". The lead's name is a button that goes to the lead's card. A part with nothing to say is left out (no lead; no open proposals); with no cards there is no line (LJ). "Open" means not cancelled and not the lead. It answers "which trip is happening and what is around it" in one line, before scrolling; it does not mention cancelled or inactive itineraries | Being built (spec 006) | Spec 006, section 6 |
| 8.19 | An original | Happy | An itinerary that has at least one proposal lists them at its foot under "1 open proposal" or "2 open proposals", each as a button that goes to that proposal (map 11, step 11.21). An original has no tag for being one; it is told by this list. The lead can be an original, and so can any other confirmed itinerary | Being built (spec 006) | Spec 006, section 5; decision 2026-12-16 |
| 8.20 | A replaced original | Happy, with an unknown | An original one of whose proposals has become the lead. It carries the tag "Replaced by [that proposal's Booking Reference]", keeps its status "Confirmed" and its invoice, and its list says "1 accepted, now the lead". It is not faded and can sit anywhere. This is the card the brief would call a canceled itinerary of the first kind (8.8). When, if ever, it becomes cancelled: UN-46 (map 12) | Being built (spec 006) | Spec 006, 5d; decision 2026-12-16 |
| 8.21 | Several marks on one card | Micro | The marks combine. The lead that is also the favorite carries both tags. A proposal at the top carries "Favorite" and "Proposal". A proposal that is the lead shows "Lead" and not "Proposal". An inactive card keeps its tags and adds "Inactive". A replaced original that is the favorite carries "Favorite" and "Replaced by". So one name can be followed by up to three words before its status. Spec 006 gives each tag's look; the order they stand in was not checked against the design file | Being built (spec 006) | Spec 006, 4a, States |
| 8.22 | The lead is far down the list | Sad | Since the lead no longer has a fixed place, it can be out of view when the opportunity opens. The way out is the line above the list: it names the lead, and pressing the name goes to the card (map 11, step 11.20). The side menu's item also shows the lead's status | Being built (spec 006) | Spec 006, 6a |

## Unknown steps, with directions

### UN-27. How each card names its kind (steps 8.7, 8.10). For the owner

Revised 2026-12-16. Under Version A these carry a word or a mark: the favorite (star and "Favorite"), the lead ("Lead" and the strip), a proposal ("Proposal", and "Proposal for" at its foot), a replaced original ("Replaced by"), a cancelled itinerary (the status "Cancelled"). An original is told by the list at its foot. An option is still known by carrying nothing.

- **A. As Version A is.** Trade-off: no word is added to the most common card; an option is told by absence, and an inactive option and a cancelled itinerary differ by one small word.
- **B. Every card names its kind in the same place** (the word for an option is SAMPLE). Trade-off: one column of words to read; with "Favorite" and "Inactive" also in that place, a card could carry four words.
- **C. Only the cancelled itinerary gains something:** one line saying what it was (wording SAMPLE). Trade-off: fixes the weakest pair (8.10); under Version A a replaced lead is no longer a cancelled card, so there is less for the line to say.

**I would pick A,** since Version A has already added three marks and the weak pair is now rarer. The owner decides.

### UN-28. What says "what's around it" before the designer scrolls (steps 8.3, 8.13). Settled in part; the rest for the owner

**Settled by Version A:** the opened opportunity has the line above the list (8.18). It is close to direction B of 2026-12-08, without a count of cancelled itineraries.

**Still open: the side menu.** Its count line now includes proposals (LJ) but does not name them, and it carries no sign when something needs the designer. A mark in the side menu for an opportunity with something to do was left out of spec 005.

- **A. As spec 006 has it:** one count, proposals included. Trade-off: nothing new; "3 itineraries" can now mean one trip and two proposals.
- **B. The count line names proposals apart** (wording SAMPLE). Trade-off: says the same thing as the line above the list, from any opportunity; the line was cut down on purpose on 2026-12-04 and grows again.
- **C. A sign only when something needs the designer:** a confirmed itinerary waiting in the changelog (map 12), a proposal that needs a new quote (map 14), a flagged itinerary (map 15). Trade-off: quiet until it matters; does not help a designer who simply wants to see what exists.

**I would pick C.** The owner decides.

### UN-29. Which itineraries are "canceled" now, and where they sit (steps 8.8, 8.20). For the client

Revised 2026-12-16. The question of 2026-12-08 was where a former lead goes once a proposal has taken the top. Version A answers it another way: the former lead does not move, is not faded, and says "Replaced by" (8.20). So:

- **Settled:** where it sits (where the designer leaves it; a cancelled card anywhere but the top) and what it says it was ("Replaced by [reference]").
- **For the client:** the brief defines a canceled itinerary as "a former lead that a change proposal replaced, or a cancelled trip". Version A shows the first as Confirmed. Is that what the product does, or does a replaced lead become cancelled at some point (UN-46, map 12)? And the older question stands: does a replaced lead show the same status word as a cancelled trip, or a word of its own? The page writes the status "Cancelled"; the brief writes the kind "Canceled itinerary".

### UN-30. A cancelled trip (step 8.14). For the client

No source says what the opportunity looks like when the lead is cancelled and nothing replaces it. Four things are open: whether the cancelled itinerary is still the lead (old UN-15 picked "flag it, promote nothing"); whether another card may then be made the lead (by spec 006 any card that is not cancelled can be); what the line above the list says about a cancelled lead; and whether the opportunity stays in Current until its dates pass. Closing an opportunity by hand is parked (O-73). Not guessed.

### UN-31. May a canceled itinerary be moved (step 8.11). Closed

**Closed 2026-12-08 as direction B,** and kept by Version A: it keeps its handle and can move anywhere but the top place (spec 006, 1d). What is left is in UN-72 (map 03).

## Where this map departs from the brief

- **Version A, 2026-12-16:** the brief's lead is "the one itinerary … that is happening. The client portal opens on it". The page now has two marks: the lead, and the favorite that "the client sees first" (`differences.md`, V1, V5).
- **Version A:** a former lead that a proposal replaced is not drawn as a canceled itinerary (8.20; `differences.md`, V4).
- The brief counts four kinds. The page has those kinds and a state: "Inactive" can lie over any card but a cancelled one (decision 2026-12-08). The brief does not mention inactive at all.
- The brief asks how the kinds are "told apart" as if each needed a mark. The page marks most and leaves the option plain (UN-27).
- The brief's two origins of a canceled itinerary are mapped as two cases (8.20 and 8.14); the second is unknown.

## What the brief left out

- What the designer sees before opening the opportunity (8.3, UN-28).
- A cancelled trip with nothing replacing it (UN-30).
- A client with two current opportunities has two leads, and now two favorites. The brief says "the client portal opens on" the lead: on which one? Asked in `brief-questions.md`; the favorite adds to it (map 03, UN-17).
- A lead that is not in view when the opportunity opens (8.22).
