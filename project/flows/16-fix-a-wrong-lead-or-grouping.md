# 16. Fix a wrong lead or a wrong grouping

Revised 2026-12-16 for Version A (F-74; spec 006)

**What Version A changes here, in short.** A wrong lead is fixed with "Make This the Lead" only; dragging the right card to the top no longer does it (16.3). There is now a second thing that can be wrong after launch, the favorite, and the brief's automatic rule does not mention it (16.20). A proposal no longer moves with its original, which changes one row of UN-70. The rest of this map, the move between opportunities, is untouched by Version A.

**Journey:** after launch, a client's existing itineraries have been sorted into opportunities automatically. The designer opens the client for the first time, finds a lead or a grouping that looks wrong, and puts it right, which for a wrong grouping means moving an itinerary to another opportunity.

**From:** the client's brief of 5 December, use case U10: "Existing clients' itineraries have been grouped into opportunities automatically. The lead is the confirmed itinerary, else the newest. How does the designer fix a grouping or a lead that looks wrong?" Feedback note F-28. It answers the old unknown UN-25 ("How today's itineraries are grouped on day one") in part.

**A recorded decision stands against half of this map.** On 2026-11-27 the owner settled: "The brief's fixed rule holds as written: an itinerary can't be moved to another opportunity." The first brief called that a fixed rule (fact #23). The new brief asks how a designer fixes a grouping, which cannot be done without moving an itinerary. The map draws the move so the owner can see what it would take; it does not treat the decision as lifted. Whether it is lifted, and how far, is UN-68. The contradiction is set out in `brief-questions.md`, part b.

**Reference, not the spec:** the brief's two sentences.

**Where this map stops:** how the automatic grouping is worked out is "Eric's spike" and outside the brief's design scope. Fixing a lead and a grouping is all on this page; nothing leaves it.

Read `08-tell-the-four-kinds-apart.md` for how maps 08 to 16 are written, and `00-overview.md` for the legend.

## The map

```mermaid
flowchart TD
  s16_1["16.1 First look after launch:<br/>the client's itineraries are already<br/>in opportunities"] --> s16_2["UNKNOWN 16.2 Is the designer told<br/>the grouping was automatic? (UN-67)"]
  s16_1 --> q1{"What looks wrong?"}
  q1 -->|"the lead"| s16_3["16.3 Make This the Lead,<br/>in the right card's menu"]
  q1 -->|"the favorite: what the<br/>client sees first"| s16_20["16.20 Move the right card to the top<br/>(UNKNOWN what the automatic rule<br/>puts there, UN-77)"]
  s16_3 --> s16_4(["MICRO 16.4 Notice with Undo"])
  q1 -->|"the name"| s16_5["16.5 Rename, in the opportunity's menu"]
  q1 -->|"the grouping"| q2{"May an itinerary be moved?<br/>(UNKNOWN, UN-68)"}
  q2 -->|"no: the fixed rule holds"| de22{{"DEAD END 16.13 (DE-22) A wrong grouping<br/>can't be corrected.<br/>No way out"}}
  q2 -->|"yes"| s16_6["16.6 On the itinerary: move it,<br/>and choose where<br/>(UNKNOWN how, UN-69)"]
  s16_6 -->|"an existing opportunity"| s16_7["16.7 It arrives there as an option<br/>(UNKNOWN what may move<br/>and what follows, UN-70)"]
  s16_6 -->|"a new opportunity"| s16_7b["16.7 A new opportunity is made<br/>and the itinerary is its lead"]
  s16_6 -->|"Cancel, Esc or close"| s16_10(["MICRO 16.10 Nothing changes"])
  s16_7 --> s16_9(["MICRO 16.9 Notice: where it went,<br/>a way to open it, and Undo"])
  s16_7b --> s16_9
  s16_7 --> q3{"What is left behind?"}
  q3 -->|"nothing"| s16_8(["MICRO 16.8 The opportunity is empty:<br/>it says so and offers Delete"])
  q3 -->|"the lead was the one moved"| de23{{"DEAD END 16.12 (DE-23) The opportunity<br/>it left has no lead.<br/>Way out: the next lead is asked for<br/>in the same step"}}
  s16_6 --> s16_11("SAD 16.11 The move failed:<br/>nothing moved; says so; Try Again")
  s16_1 --> s16_14["UNKNOWN 16.14 Two confirmed itineraries<br/>in one opportunity (UN-71)"]

  classDef unknown stroke-dasharray: 5 5
  class s16_2,s16_14 unknown
```

## Steps

| # | Step | Kind | What happens | On the page today | Source |
|---|---|---|---|---|---|
| 16.1 | First look after launch | Happy | The designer opens a client they know. Where there was one flat list there are now opportunities in the side menu, each with a lead that was chosen by a rule: "the confirmed itinerary, else the newest". Names were given automatically; the first brief's rule was "the first itinerary's month and countries" (fact #17) | Exists as a page; the automatic result is the client's | Brief U10; fact #17 |
| 16.2 | Is the designer told | Unknown | Nothing on the page says these groups were made by a rule and not by a person. A designer may take a wrong grouping for a colleague's choice and leave it: **UN-67** | Needs an answer | Nobody described it |
| 16.3 | A wrong lead | Happy | **Changed 2026-12-16.** The designer picks "Make This the Lead" in the right card's menu. The change happens at once; the card stays where it is. Any card that is not cancelled can be made the lead, confirmed or not, so a confirmed lead can be replaced by one that is not (map 03, step 3.17). Before: dragging the right card to the top also did it; dragging now changes only the order and the favorite (16.20) | Exists (the menu action); the rest being built (spec 006) | Spec 006, 3b, 3c; decision 2026-12-16 |
| 16.4 | Notice with Undo | Micro | "[name] is now the lead.", with Undo. Undo takes the changelog's "Made the lead" away too | Exists | Spec 002; spec 005; spec 006, 3b |
| 16.5 | A wrong name | Happy | Rename in the opened opportunity's three-dot menu; the name becomes a field with Save and Cancel | Exists | Map 05, step 5.1 |
| 16.6 | Move an itinerary | Happy, if allowed; with an unknown | The designer says which itinerary and where to. The page has no such control. How it is done: **UN-69** | New; against the decision of 2026-11-27 | Brief U10 |
| 16.7 | It arrives | Happy, with unknowns | In an existing opportunity the itinerary arrives as an option, never as the lead (rule 1: "The lead never changes on its own"). Its place in the designer's order is not given by any source. Before Version A, Duplicate Itinerary put a copy directly after the lead, which was the top card; where a new card lands now is itself open (map 10, UN-73). One place has a consequence: at the top the arriving itinerary would become the favorite by itself. In a new or empty opportunity it is the only itinerary and so the lead, as the page already says of a first itinerary. The opportunity it lands in, and the one it left, may each change between Current and Past by the date rule (fact #24). What may move at all: **UN-70** | New | Brief rule 1; fact #24 |
| 16.8 | The opportunity it left is empty | Micro | It shows the built empty state ("No itineraries yet") and its menu's Delete is now available, since Delete is offered only for an empty opportunity. This is how two opportunities are merged: move everything out of one, delete it. The notice of 16.9 can offer that last step | Exists (the empty state and Delete) | `OpportunityPanel.tsx` |
| 16.9 | Notice | Micro | The itinerary has left the list the designer is looking at, so a notice is needed (7.9): it names the opportunity it went to, offers to open it, and offers Undo. A move can be fully taken back, so it is not preceded by an "are you sure". If either opportunity changed group by the move, the notice says so | New | Map 07, steps 7.9, 7.10 |
| 16.10 | Cancel | Micro | Closing the choice of destination changes nothing and shows no notice | New | Map 07, step 7.8 |
| 16.11 | The move failed | Sad | The itinerary is still where it was and is shown there; nothing is drawn as moved until it has moved (7.3). A message says so, with Try Again. If the destination was deleted or changed by someone else meanwhile, the message says that and the list of destinations is shown as it is now (7.5) | New | Map 07 |
| 16.12 | The lead was the one moved | Dead end with a way out (DE-23) | The opportunity it left still has itineraries and no lead. Rule 1 says the page must not pick one. The way out: when the itinerary being moved is the lead and others stay behind, the same step asks which of them becomes the lead. If the only ones left are canceled or inactive, it says the opportunity will have no lead | New | Brief rule 1; old UN-15 |
| 16.13 | The fixed rule holds | Dead end, no way out (DE-22) | If moving stays ruled out, a wrong grouping is permanent. The workarounds of map 02 (build it again in the right opportunity, make the wrong one inactive) do not work for an itinerary that is confirmed and paid. This is the old DE-01 and DE-03, now with the client asking for the way out themselves | No way out | Decision 2026-11-27; map 02, DE-01 |
| 16.14 | Two confirmed itineraries in one opportunity | Unknown | "The lead is the confirmed itinerary" assumes there is one. Two confirmed itineraries in one automatic group most likely means two trips were merged; the rule does not say which becomes the lead: **UN-71** | Needs an answer | Brief U10 |
| 16.15 | A split | Micro | Two trips were merged into one opportunity. The designer moves the itineraries of one trip to a new opportunity (16.6 with "a new opportunity"), one at a time, or several at once if UN-69 allows | New | Brief U10 |
| 16.16 | A merge | Micro | One trip was split over two opportunities. The designer moves everything from one into the other and deletes the empty one (16.8) | New | Brief U10 |
| 16.17 | Current or Past looks wrong | Micro | Not something the designer fixes by hand: the group follows the dates (fact #24). Closing an opportunity by hand is parked (O-73) | Exists (the rule) | Fact #24; O-73 |
| 16.18 | The changelog | Micro | Each opportunity has a changelog of what happened to its itineraries. A move is an event in both: it left one and arrived in the other. Without it, an itinerary appears in a changelog with no "created" line. The changelog has no such event today | New | `types.ts`, LogEvent |
| 16.19 | Long after launch | Micro | The same move would also be the way out of a wrong landing (map 09, DE-12) and of a reused trip stuck in last year's opportunity (map 06, DE-02). Whether moving is for the launch tidy-up only or for always is part of **UN-68** | New | Maps 06, 09 |
| 16.20 | A wrong favorite | Happy, with an unknown | The card the client sees first is the top card. If it is the wrong one, the designer drags the right card to the top, or picks "Move to Top (Favorite)" in its menu; a notice says "[name] is now the favorite. The client sees it first." with Undo (map 03, part B). What the automatic grouping puts at the top is not known: the brief's rule names only the lead ("the confirmed itinerary, else the newest"), and was written when the client held the lead and the favorite to be one thing (2026-12-10): **UN-77**. Nothing is written in the changelog when the favorite changes (LJ), so a tidy-up of favorites leaves no trace | Being built (spec 006) | Spec 006, 2a to 2d; brief U10 |

## Unknown steps, with directions

### UN-67. Is the designer told the grouping was automatic (step 16.2). For the owner

- **A. Nothing.** The page looks as it always will. Trade-off: no clutter, nothing to switch off later; a wrong automatic lead looks like a decision, and "the client portal opens on it and it is invoiced".
- **B. One line per client, until put away.** The first time a designer opens a client after launch, a line above the opportunities says they were grouped automatically and asks the designer to check the leads and the groups; it can be closed and does not return. Trade-off: said once, where the checking happens; "closed by one designer" hides it from the next, and it cannot tell which clients were ever checked.
- **C. A mark on each automatic opportunity until someone changes it or says it is right.** Trade-off: the unchecked ones stay visible to everyone; it needs a "this is right" action that exists only for the launch, and marks on every opportunity of every client on day one.

**I would pick B.** The owner decides. Whether designers are given a list of clients to check is the client's rollout, outside this page.

### UN-68. May an itinerary be moved, and when (steps 16.6, 16.13, 16.19). For the owner, with the client

The decision of 2026-11-27 says no. The brief of 5 December needs yes for U10. Three readings:

- **A. The rule holds.** Trade-off: the earlier decision stands and nothing is built; U10's second half has no answer, and DE-01, DE-02, DE-03 and DE-12 stay dead ends.
- **B. Moving is allowed for the launch tidy-up only:** for opportunities that were grouped automatically, or until a date. Trade-off: the rule survives for everyday work; a designer who makes the same mistake a month later is stuck again, and the page has to explain why the action is sometimes there.
- **C. Moving is allowed always.** Trade-off: one rule, every dead end above gets its way out, and UN-32 (map 09) gets simpler; "fixed rule" is given up, and the client has to say what moving does to bookings, invoices and Window.

**I would pick C,** and ask the client whether their fixed rule was meant as "nothing moves by itself" or "nobody may move it". The owner decides; it reverses a recorded decision.

### UN-69. How a move is done (step 16.6). For the owner

The default for moving a thing between groups is dragging it onto the group. Here the handle already means something else: the place in the list, and since Version A the favorite (until 2026-12-16, the lead).

- **A. "Move to" in the card's three-dot menu,** opening a small step that lists the client's other opportunities, Current then Past, with the present one marked, and "New opportunity" at the end (labels SAMPLE). Trade-off: findable, works with the keyboard, leaves the handle's meaning alone, and one step covers move, split and merge; one itinerary at a time. Under Version A the same menu already holds "Move to Top (Favorite)", "Move Up" and "Move Down", which move a card inside the list; a fourth "move" that goes to another opportunity would need words that cannot be mixed up with them (label SAMPLE).
- **B. Drag the card onto an opportunity in the side menu.** Trade-off: direct; the same gesture now does two things depending on where it ends (reorder, or move), a slip moves a confirmed trip, and it cannot make a new opportunity.
- **C. A tidy-up mode.** Tick several cards, then choose where they go. Trade-off: the right tool for a client with twenty old itineraries on launch day; a second mode on the page, used heavily for a few weeks and rarely after.

**I would pick A,** and add C only if the client says how many itineraries a long-standing client has. The owner decides. The comparable flows seen on Mobbin all put "Move to" in the item's own menu with a list of destinations: Linear marks the present one with a tick and filters the list as you type; Lovable's step says the rule in one sentence ("A project can only be in one folder at a time") and lets a new destination be made inside it; Riverside and Obvious confirm with a notice naming the destination and a link to it.

### UN-70. What may move, and what follows (steps 16.7, 16.12). For the client, then the owner

For the client, not guessed:

| What is moved | Open |
|---|---|
| An option, never confirmed | Presumably free to move; to confirm |
| A confirmed itinerary with payments | Whether it may move at all, and what follows for invoices and Window |
| An original with proposals | Whether the proposals go with it. **Changed 2026-12-16:** inside one opportunity a proposal no longer moves with its original (spec 006, 1b). Between opportunities that would leave a proposal and its original in two opportunities, with "Go to Original" pointing at a card that is not in the list |
| A proposal by itself | Presumably never, for the same reason; to confirm |
| A cancelled itinerary, or an original tagged "Replaced by" | Whether it stays with the itinerary that replaced it |
| An itinerary flagged for the wrong Window party (map 15) | Whether moving it is the cure, or makes it worse |
| Into, or out of, a past opportunity | Whether a past opportunity can be changed at all (old UN-23) |

For the owner: whether the moved lead's replacement is asked for in the same step (the map's pick, 16.12), and where in the order a moved itinerary arrives (the map's pick: directly after the lead).

### UN-77. The favorite at launch (step 16.20). For the client

"The lead is the confirmed itinerary, else the newest." Version A sets the favorite apart from the lead, so the rule now needs a second half: in an automatically made opportunity, which itinerary is at the top, and so the one the client sees first? Is it the lead, today's "featured" itinerary (fact #136: it "only shows first in the client portal"), or the order the itineraries stand in today? Does a client's portal change on launch day because of it? Not guessed.

### UN-71. The automatic rule's gaps (step 16.14). For the client

"The lead is the confirmed itinerary, else the newest." Which one, when two are confirmed? Newest by creation or by travel date? Does a cancelled or unpublished itinerary count as "the newest"? How are opportunities named? By what rule are itineraries judged to belong to one trip? None of this is design, but each answer decides how often a designer meets a wrong result, and so how heavy the fix has to be.

## Comparable flows drawn on

Found with Mobbin `search_flows` (web) on 2026-12-08. Previews only; none was clicked through.

| Flow | What was taken from it | Used in |
|---|---|---|
| [Linear, Moving a document](https://mobbin.com/flows/e0c1e2b7-5d54-4bb2-a498-103d0b55fa19) | "Move to" sits in the item's own menu and opens a list of destinations with a filter box; the present one carries a tick | UN-69, direction A |
| [Lovable, Moving a project to a folder](https://mobbin.com/flows/3f02ab7d-7d20-47fe-a0a9-64d47314a775) | The step states the rule in a sentence, and a new destination can be created inside it | UN-69, direction A; 16.15 |
| [Riverside, Moving a file](https://mobbin.com/flows/978206f3-8dd0-46fe-8d35-6d98016d7290) | After the move, a notice names the item and where it went, with "View" | 16.9 |
| [Obvious, Moving a folder to a project](https://mobbin.com/flows/821b2e27-23b4-48ec-8c3d-0e877731addc) | "Move to" and "Copy to" are two entries side by side in the menu; the notice after a move carries "Open" | 16.9; map 09, "What the brief left out" |

## Where this map departs from the brief

- **Version A, 2026-12-16:** the brief's U10 knows one thing that can be wrong inside an opportunity, the lead. The page now has two, the lead and the favorite (16.20, UN-77).
- The brief asks one question about two different fixes. A wrong lead is fixed with what is built (16.3). A wrong grouping needs something a recorded decision rules out (UN-68).
- The map adds the moment before fixing: knowing there is something to check (16.2).
- The move is drawn as the general way out of three older dead ends, not only as a launch tool (16.19).

## What the brief left out

- That fixing a grouping contradicts the first brief's fixed rule (UN-68).
- Moving the lead, and what the opportunity left behind does for a lead (16.12).
- What may not be moved (UN-70).
- An opportunity emptied by a move, and merging two (16.8, 16.16).
- Two confirmed itineraries in one automatic group (UN-71).
- Wrong automatic names (16.5 covers the fix; the rule for the names is not given).
- Whether the designer is told any of this happened (UN-67).
