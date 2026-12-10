# 08. Tell the four kinds apart

**Journey:** a travel designer opens a client who has a past opportunity and a current one, and sees at a glance which trip is happening and what is around it: the lead, the other options, an open change proposal and a canceled itinerary.

**From:** the client's brief of 5 December, "opportunities and changing a confirmed ROW trip" (`project/sources/2026-12-05-brief-row-change/`), use case U01 and "Words to know" (feedback notes F-18, F-25). Decisions of 2026-12-08: "the brief's four kinds stand (lead, itinerary, change proposal, canceled itinerary), and 'Inactive' stays as a state any of them can be in. A canceled itinerary is drawn as the existing cancelled card"; and the sample content gaining a canceled itinerary in the Japan opportunity.

**Reference, not the spec:** the brief. It asks two questions and gives no screen.

**How maps 08 to 16 are written.** Written 2026-12-08 by the flow designer, for round 3. Nothing in them is approved. They use the legend of `00-overview.md` (Happy, Sad, Dead end, Micro, Unknown, Leaves page). Three things are added:

- The steps table has a column **On the page today**: `Exists` (built in the prototype, as read in `app/src/screens/ClientPage/` on 2026-12-08), `New` (described by a source, not built), or `Needs an answer` (nobody has described it).
- A step that goes to the itinerary builder, Edit Itinerary, the client portal or invoicing is drawn as `LEAVES PAGE` and marked **outside this page**. Nothing is mapped inside it.
- Unknown steps carry on the numbering of maps 01 to 07, from UN-27. Dead ends carry on from DE-12. Each unknown says who can answer it: the owner (a design choice) or the client (a fact about their product). The questions for the client are collected, worded to send, in `brief-questions.md`.

Maps 01 to 07 were written on 2026-11-27 and still describe round 1 in places (open item O-76). Where a map below disagrees with them, the later decision named in the step is the reason.

**One word used here:** the brief calls the second kind "Itinerary: any other option in the opportunity". The maps call it an **option**, as the decisions and the page's changelog do, because "itinerary" is also the word for all four kinds. Whether the page should ever show the word is part of UN-27.

## The map

```mermaid
flowchart TD
  s8_1["8.1 Arrive at the client page"] --> s8_2["8.2 Side menu: Current Opportunities,<br/>then Past Opportunities"]
  s8_2 --> s8_3["8.3 Each opportunity's item:<br/>name, the lead's status, a count line<br/>(UNKNOWN what else it says, UN-28)"]
  s8_3 --> s8_4["8.4 The current opportunity is open"]
  s8_4 --> s8_5["8.5 The lead: top card,<br/>the word Lead, Confirmed"]
  s8_5 --> s8_6["8.6 The change proposal:<br/>under the lead, set in, joined by a line,<br/>the word Proposal"]
  s8_5 --> s8_7["8.7 The options: full cards below,<br/>no word for their kind<br/>(UNKNOWN, UN-27)"]
  s8_7 --> s8_8["8.8 The canceled itinerary:<br/>faded, status Cancelled<br/>(UNKNOWN where it sits and<br/>what it says it was, UN-29)"]
  s8_5 --> s8_9(["MICRO 8.9 Inactive is a state,<br/>not a kind: any card can be faded<br/>with the word Inactive"])
  s8_8 --> s8_10("SAD 8.10 Faded twice over:<br/>a canceled itinerary and an inactive one<br/>look alike but for one word")
  s8_8 --> s8_11("SAD 8.11 A canceled itinerary is dragged<br/>to the top and becomes the lead<br/>(UNKNOWN, UN-31)")
  s8_2 --> s8_12["8.12 Open the past opportunity:<br/>the same cards, no handles"]
  s8_4 --> s8_13(["MICRO 8.13 Five full cards:<br/>the kinds are not all in view at once"])
  s8_4 --> s8_14["UNKNOWN 8.14 A cancelled trip:<br/>the lead itself is cancelled<br/>and nothing replaced it (UN-30)"]
  s8_6 --> m11["Go to map 11"]
  s8_8 --> m13["Go to map 13: the fee on it"]

  classDef unknown stroke-dasharray: 5 5
  class s8_14 unknown
```

## Steps

| # | Step | Kind | What happens | On the page today | Source |
|---|---|---|---|---|---|
| 8.1 | Arrive at the client page | Happy | As step 1.1. Loading, a failed load and a lost connection are map 07 | Exists | Map 01 |
| 8.2 | The side menu | Happy | Two groups, "Current Opportunities" and "Past Opportunities", each with a count. The page opens on the first current opportunity | Exists | Decision 2026-11-28; spec 002 |
| 8.3 | Each opportunity's item | Happy, with an unknown | The name, a dot for the lead's status (the word is read out to a screen reader), and one line: "3 itineraries · 1 inactive". The line counts the lead and the options only; proposals and canceled itineraries are not counted. So from the side menu the designer can tell which trip is confirmed, but not that a proposal is open or that an itinerary was canceled: **UN-28** | Exists; what else it says needs an answer | Decisions 2026-12-04, 2026-12-08 |
| 8.4 | The current opportunity is open | Happy | Its name, the label "Current", and its cards in one list in the designer's order | Exists | Spec 002 |
| 8.5 | The lead | Happy | The top card. It carries the word "Lead" after its name and a dark handle strip. Its status reads "Confirmed". This answers "which trip is happening" | Exists | Decisions 2026-12-03, 2026-12-05 |
| 8.6 | The change proposal | Happy | A full card directly under the lead, set in a little and joined to it by a bent line. It carries the word "Proposal", its own status, its own picture, dates, stays, Booking Reference and costs, and a folded part "Changes from [lead's name]". It has no handle. Reading it is map 11 | Exists | Decisions 2026-12-05, 2026-12-08 |
| 8.7 | The options | Happy, with an unknown | Full cards below the lead and its proposals, each with a lighter handle strip. Nothing on an option names its kind: it is an option because it is not at the top and carries no word. Whether that is enough to tell four kinds apart: **UN-27** | Exists; naming needs an answer | Decision 2026-12-05 (one list, the headings removed) |
| 8.8 | The canceled itinerary | Happy, with unknowns | Drawn as the cancelled card the page already has: faded, a red dot with the status "Cancelled", its eye unavailable, and no "Make This the Lead" in its menu. It still shows its dates, stays, facts and costs, which is the brief's "still shows what was booked". Where it sits in the list once a new lead has taken the top, and whether it says what replaced it: **UN-29**. Its fee is map 13 | Exists as a card; place and wording need an answer | Decision 2026-12-08; brief rule 6 |
| 8.9 | Inactive is a state | Micro | The eye on a card fades it where it stands and adds the word "Inactive" after its name. A lead, an option or a proposal can be inactive. A canceled itinerary cannot be switched: its eye is unavailable and says why to a screen reader | Exists | Decisions 2026-12-05, 2026-12-08 |
| 8.10 | Faded twice over | Sad | A canceled itinerary and an inactive option are both faded. They differ by one word each: the status "Cancelled", or "Inactive" after the name. In a list with one of each, the designer has to read to tell "set aside" from "was booked and is gone". No way out is needed, but the difference is thin: it is part of **UN-27** | Exists | Decision 2026-12-05 |
| 8.11 | A canceled itinerary is dragged to the top | Sad | The menu action is not offered on a cancelled card, but its handle still moves it (the code says moving by the handle "is not changed"). Dropped at the top, it becomes the lead: the opportunity's lead would then be an itinerary that "can't be paid" (brief rule 6). The notice's Undo is the way out today. Whether the drop should be possible at all: **UN-31** | Exists, as a gap | `ItineraryList.tsx`; brief rule 6 |
| 8.12 | The past opportunity | Happy | Opened from the side menu. The same cards and words, the label "Past", no handles and no "Make This the Lead". A canceled itinerary in it looks the same as in a current one | Exists | Decision 2026-12-04 |
| 8.13 | Five full cards | Micro | The brief's example holds a lead, a proposal, two options and a canceled itinerary. Each is a full card with its picture, facts and costs, so on a 1440 px window one or two are in view at a time. "At a glance" then rests on the order and on what the top of the list says. Part of **UN-28** | Exists | Decision 2026-12-03 (every itinerary a full card); F-16 |
| 8.14 | A cancelled trip | Unknown | The brief gives a canceled itinerary two origins: "a former lead that a change proposal replaced, or a cancelled trip". In the second, nothing replaced the lead. What is the lead then, and where does the opportunity go: **UN-30** | Needs an answer | Brief, Words to know; old UN-15 |
| 8.15 | Words, not colour | Micro | Lead, Proposal, Inactive and every status are words; the fade and the dots only go with them (7.12). An option is the one kind with no word | Exists | Fact #57 |
| 8.16 | An opportunity with only one kind | Micro | One itinerary: it is the lead, with the word. No proposal, option or canceled card is drawn and no empty place is kept for them | Exists | Map 02, step 2.18 |

## Unknown steps, with directions

### UN-27. How each card names its kind (steps 8.7, 8.10). For the owner

Today three kinds carry a word (Lead, Proposal, and Cancelled as a status) and the fourth, an option, is known by carrying none.

- **A. As built.** Trade-off: the calmest list, and it follows the simplification of 2026-12-05 that removed the "Options" heading. An option is told by absence, and an inactive option and a canceled itinerary differ by one small word.
- **B. Every card names its kind in the same place.** The word after the name is always there: Lead, Option, Proposal, Canceled (the last two words are SAMPLE as labels). Trade-off: four kinds read in one column of words; the most common card gains a word it has done without, and "Canceled" as a kind then sits beside "Cancelled" as a status on the same card.
- **C. Only the canceled itinerary gains something.** It keeps the cancelled look and adds one line saying what it was, for example that it was the lead until a named itinerary replaced it (wording SAMPLE). Trade-off: fixes the weakest pair (8.10) without adding a word to every option; the kinds are still told three different ways.

**I would pick C**, because the option-by-absence reading has held since 2026-12-05 and the brief's new kind is the one that is hard to read. The owner decides.

### UN-28. What says "what's around it" before the designer scrolls (steps 8.3, 8.13). For the owner

- **A. As built.** The side menu line counts the lead and options; the cards say the rest. Trade-off: nothing new; an open proposal or a canceled itinerary can only be found by scrolling the opened opportunity.
- **B. The count line names the kinds that are there.** In the side menu, and under the opened opportunity's name: the number of itineraries, then proposals open, then canceled, each only when there is one (wording SAMPLE). Trade-off: the brief's "what's around it" is answered in one line, from any opportunity; the line was cut down on purpose on 2026-12-04 and grows again.
- **C. A sign only when something needs the designer.** The side menu item is marked when a proposal is paid and waiting (map 12), a proposal needs a new quote (map 14), or an itinerary is flagged (map 15). Trade-off: the menu stays quiet until it matters; it does not help a designer who simply wants to see what exists.

**I would pick B for the opened opportunity and C for the side menu.** The owner decides.

### UN-29. Where a canceled itinerary sits, and what it says it was (step 8.8). For the owner; one part for the client

When a proposal becomes the lead it takes the top place (map 12). The former lead has to go somewhere.

- **A. Directly under the new lead,** where the proposal used to be, as the lead's own history. Trade-off: "this replaced that" is read from position; it pushes the options further down, and a second replacement stacks two canceled cards under the lead.
- **B. At the foot of the list,** after the options. Trade-off: what is in play stays together at the top; the link between the new lead and what it replaced is lost unless the card says it (UN-27, direction C).
- **C. Where the designer leaves it.** It becomes the second card when it is replaced and can be dragged like any other. Trade-off: no new rule; a canceled card can end up anywhere, including the top (8.11).

**I would pick B with the line of UN-27 C.** The owner decides.

For the client: a former lead that a proposal replaced is not a cancelled trip. Does it show the same status word as a cancelled trip, or a word of its own? The page writes the status "Cancelled"; the brief writes the kind "Canceled itinerary".

### UN-30. A cancelled trip (step 8.14). For the client

No source says what the opportunity looks like when the lead is cancelled and nothing replaces it. Three things are open: whether the cancelled itinerary is still the lead (old UN-15 picked "flag it, promote nothing"); whether an option may then be made the lead; and whether the opportunity stays in Current until its dates pass. Closing an opportunity by hand is parked (O-73). Not guessed.

### UN-31. May a canceled itinerary be moved (step 8.11). For the owner

- **A. It has no handle.** It cannot be dragged, and it is skipped when other cards move past it. Trade-off: the gap closes; its place is then set only by UN-29.
- **B. It keeps its handle but cannot land at the top.** The landing line is not offered there. Trade-off: the designer can still order history; one place in the list behaves differently and has to explain itself.
- **C. As built,** with Undo as the way out. Trade-off: nothing to build; a single slip makes an unpayable itinerary the lead.

**I would pick A.** The owner decides.

## Where this map departs from the brief

- The brief counts four kinds. The page has four kinds and a state: "Inactive" can lie over a lead, an option or a proposal (decision 2026-12-08). The brief does not mention inactive at all.
- The brief asks how the kinds are "told apart" as if each needed a mark. The page marks three and leaves the option plain (UN-27).
- The brief's two origins of a canceled itinerary are mapped as two cases (8.8 and 8.14); the second is unknown.

## What the brief left out

- What the designer sees before opening the opportunity (8.3, UN-28).
- Where a canceled itinerary goes in the list, and that it must not become the lead again by a drag (UN-29, UN-31).
- A cancelled trip with nothing replacing it (UN-30).
- A client with two current opportunities has two leads. The brief says "the client portal opens on" the lead: on which one? Asked in `brief-questions.md`.
