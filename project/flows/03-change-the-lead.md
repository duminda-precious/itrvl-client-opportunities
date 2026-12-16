# 03. Change the lead, and the favorite

Revised 2026-12-16 for Version A (F-74; spec 006)

**Journey:** the designer makes a different itinerary the lead of an opportunity. Since Version A this is a separate thing from moving a card. So the map has two parts: **A, change the lead** (steps 3.1 to 3.19), and **B, move a card, and make it the favorite** (steps 3.20 to 3.34).

**The two words** (glossary, 2026-12-16):

- **Lead:** the itinerary that is happening. It can be any card in the list. It is marked by the tag "Lead" and a dark green strip on its left, not by its place.
- **Favorite:** the top card of the list, the itinerary the client sees first. It changes when another card takes the top place. It is marked with a star and the tag "Favorite".

**From:** brief flow 3 (fact #16); fact #11 ("Each opportunity has one lead itinerary, the version that counts. It takes over from today's 'featured' itinerary"). Decision 2026-12-16: "Version A … is the direction: the top card is the favourite (what the client sees first) and changes when another card takes the top; the lead can be any card and is marked by its tag and dark strip, not its place", and "Any itinerary can be the lead, confirmed or not, as today". Spec 006, sections 1, 2, 3, 6 and 8.

**History, so the step numbers make sense.** This map was written on 2026-11-27 for a menu action with a confirmation dialog. On 2026-12-03 the owner replaced that: the card dragged to the top became the lead, at once, with a notice and Undo. On 2026-12-16 Version A split the two: the top place now makes the favorite, and only "Make This the Lead" changes the lead. Steps that no longer apply are marked **Replaced** and say by what. No step was renumbered.

**Reference, not the spec:** production screen 3, the "Featured Itinerary" label (fact #98); research 02; the design file "Linking proposals to their original itinerary", boards A1, A3 and A4.

**Marked (LJ):** spec 006 marks its own guesses as the lead's judgment. They are mapped here with that label; the owner can overrule any of them (open item O-127).

Read `00-overview.md` first for the legend, the names and the full lists.

## The map

### A. Change the lead

```mermaid
flowchart TD
  s3_1["3.1 On a card that is not the lead:<br/>its menu, Make This the Lead"] --> q0{"Which card is it?"}
  c1["3.16 In the changelog: Make This the Lead<br/>on a Client confirmed entry"] --> s3_3
  q0 -->|"cancelled"| x1(["MICRO The action is not offered"])
  q0 -->|"in a past opportunity"| s3_15(["MICRO 3.15 Not offered<br/>(UNKNOWN in part, UN-78)"])
  q0 -->|"inactive"| s3_8(["MICRO 3.8 Allowed.<br/>It stays inactive"])
  q0 -->|"not confirmed, and the<br/>lead now is confirmed"| s3_17("SAD 3.17 Allowed, at once.<br/>Nothing asks first")
  q0 -->|"a proposal"| s3_18["3.18 Allowed. What changes on<br/>two cards: map 12, step 12.11"]
  q0 -->|"any other card"| s3_3(["MICRO 3.3 Working:<br/>a second press is ignored"])
  s3_8 --> s3_3
  s3_17 --> s3_3
  s3_18 --> s3_3
  s3_3 --> q1{"Did it go through?"}
  q1 -->|"yes"| s3_4["3.4 The Lead tag and the dark strip<br/>are on this card, where it stands.<br/>The favorite does not change"]
  q1 -->|"failed"| s3_6("SAD 3.6 Says the lead was not changed;<br/>Try Again. Nothing changed")
  s3_6 -->|"Try Again"| s3_3
  q1 -->|"someone else changed<br/>this opportunity"| s3_7("SAD 3.7 Says what changed,<br/>shows the opportunity as it is now")
  s3_4 --> s3_19["3.19 The line above the list<br/>names the new lead"]
  s3_4 --> s3_11(["MICRO 3.11 Notice with Undo"])
  s3_11 -->|"Undo"| s3_4b["The old lead is the lead again;<br/>the changelog entry goes"]

  l1["The eye, pressed on the lead"] --> s3_9(["MICRO 3.9 It fades where it stands<br/>and stays the lead"])
  l2["The lead is cancelled<br/>somewhere else"] --> s3_10["UNKNOWN 3.10 A cancelled lead<br/>(UN-15, UN-30)"]
  s3_10 --> s2_20["Go to map 02, step 2.20"]

  classDef unknown stroke-dasharray: 5 5
  class s3_10 unknown
```

Not drawn, because replaced: 3.2 (the confirmation dialog), 3.5 (cancelling it), 3.12 and 3.13 (once "Out", now mapped: see the table).

### B. Move a card, and make it the favorite

```mermaid
flowchart TD
  s3_20["3.20 Move a card: drag its handle,<br/>the arrow keys on the handle, or its menu:<br/>Move to Top (Favorite), Move Up, Move Down"] --> q2{"May this card move?"}
  q2 -->|"it is in a past opportunity"| s3_28(["MICRO 3.28 No handle and<br/>no move items<br/>(UNKNOWN in part, UN-78)"])
  q2 -->|"yes"| q3{"Where does it land?"}
  q3 -->|"back where it was,<br/>or the drag is given up"| s3_29(["MICRO 3.29 Nothing changes,<br/>no notice"])
  q3 -->|"anywhere but the top"| s3_24["3.24 Only the order changes.<br/>The lead, the statuses and<br/>the links stay as they are"]
  q3 -->|"the top, and the card<br/>is cancelled"| s3_25("SAD 3.25 Not possible: a cancelled card<br/>can't take the top place")
  q3 -->|"the top"| s3_21(["MICRO 3.21 Landing line:<br/>Drop here to make it the favorite"])
  s3_21 --> s3_22["3.22 It is the favorite: star and Favorite tag.<br/>Notice: it is now the favorite,<br/>the client sees it first"]
  s3_24 -->|"the card that left<br/>was the top card"| s3_22
  s3_22 -->|"Undo"| s3_23(["MICRO 3.23 The order is<br/>back as it was"])
  s3_22 --> s3_26["3.26 The top card is inactive: allowed (LJ)<br/>(UNKNOWN what the client sees, UN-17)"]
  s3_22 --> s3_27(["MICRO 3.27 Not written in<br/>the changelog (LJ)"])
  s3_27 --> de25{{"DEAD END 3.31 (DE-25) The favorite was changed<br/>by a slip and found later.<br/>Way out: move the right card back,<br/>if the designer remembers which"}}
  s3_24 --> s3_30["UNKNOWN 3.30 A cancelled card ends up<br/>at the top by another route (UN-72)"]
  s3_20 --> s3_32("SAD 3.32 The move fails, or someone else<br/>reordered first: nothing moved; says so")

  classDef unknown stroke-dasharray: 5 5
  class s3_30 unknown
```

## Steps

### A. Change the lead

| # | Step | Kind | What happens | Source |
|---|---|---|---|---|
| 3.1 | Start | Happy | On any card that is not the lead and not cancelled, the three-dot menu (2.8) holds "Make This the Lead". That covers a plain itinerary, a proposal, a card that is confirmed and one that is not. The lead's own menu does not hold it. An opportunity with one itinerary shows the action nowhere (3.14). The second way in is the changelog (3.16). Dragging is no longer a way in (3.13) | Spec 006, 3b, 3c, section 8; decision 2026-12-16 |
| 3.2 | The short confirmation | Replaced | **Replaced by 3.4 and 3.11.** Since the decision of 2026-12-03 the change happens at once, with a notice and Undo and no confirmation window; Version A keeps that (spec 006, 3b). Before: a small dialog named the new lead and the old one. Its two unknowns: UN-14 is settled (the old lead stays as it is); UN-17 is now about the favorite (below) | Decision 2026-12-03; spec 006, 3b |
| 3.3 | Working | Micro | After the press, the control shows it is working and a second press does nothing (7.2). In the changelog a double press counts as one (spec 005, Revision 3). The page does not show the change yet | Spec 005; map 07 |
| 3.4 | It worked | Happy | The tag "Lead" and the dark green strip are on the new lead, **where it stands**. The card does not move, and the favorite does not change. The old lead loses the tag and the strip, and keeps its place, its status and everything else. The line above the list names the new lead (3.19). The side menu's row for the opportunity follows the new lead. The changelog gains "Made the lead", with the old lead and the new one. The opportunity's name and its group do not change. **Changed 2026-12-16:** before, the new lead also moved to the top | Spec 006, 3a, 3b, 3e; spec 005, section 3 |
| 3.5 | Cancel | Replaced | **No longer applies:** there is no dialog to cancel (see 3.2). The way to take the change back is Undo (3.11), or "Make This the Lead" on the old lead | Decision 2026-12-03 |
| 3.6 | It failed | Sad | The lead was not changed. Nothing on the page shows a change before it has happened (7.3), so the tag and the strip are still on the old lead. A message next to the card says so, with Try Again. Before 2026-12-03 this was drawn inside the dialog. The prototype has no server, so this state is not built | Nobody described it |
| 3.7 | Someone else changed it first | Sad | Different agents work on the same client (fact #9). If the lead, or the card being made the lead, changed meanwhile (a colleague made another card the lead; the card was cancelled), the action does not go through blindly: a message says what changed and the opportunity is shown as it is now (7.5). Not built | Fact #9; nobody described it |
| 3.8 | The itinerary is inactive | Micro (was Unknown) | **Settled as built.** An inactive card can be made the lead in one step: "A cancelled itinerary never gets 'Make This the Lead'. An inactive one can" (spec 005); spec 006 leaves out only the lead itself and a cancelled card. Making it the lead changes only the lead: no source says it also becomes active, so it stays faded with the word "Inactive". This closes UN-16 | Spec 005, States; spec 006, 3c |
| 3.9 | The lead is made inactive by hand | Micro (was Unknown) | **Settled 2026-12-05.** The eye on the lead fades the card where it stands, and it stays the lead, with no question asked. Under Version A "where it stands" can be any place. The line above the list still names it as the lead. This closes the first half of UN-15 | Decision 2026-12-05 |
| 3.10 | The lead is cancelled somewhere else | Unknown | The lead's booking is cancelled outside this page. Whether the cancelled card keeps the tag "Lead", and what the line above the list then says: **UN-15** (second half) and **UN-30** (map 08). The state itself is 2.20. Version A does not answer it | O-24; fact #12 |
| 3.11 | Notice with Undo | Micro | "[name] is now the lead." with Undo. Undo makes the old lead the lead again and takes the changelog entry away, with no second question (7.10). **Changed 2026-12-16:** the notice is no longer there because the list reordered itself; the list does not move. It is there because the change can be taken back | Spec 006, 3b; spec 005, States ("Undo puts back the itineraries and the changelog together") |
| 3.12 | A proposal becomes the lead | Happy (was Out) | **Now mapped.** A proposal is made the lead by the same action as any card (3.1). What then shows on the proposal and on its original is map 12, from step 12.11 | Spec 006, 3c; decision 2026-12-16 |
| 3.13 | Dragging | Replaced | **Replaced by part B (3.20 to 3.34).** Dragging was out on 2026-11-27, and changed the lead from 2026-12-03 to 2026-12-16. Under Version A dragging a card changes only the order; the card dragged to the top becomes the favorite, never the lead (spec 006, 1c) | Decision 2026-12-16; glossary, "the handle" |
| 3.14 | One itinerary | Micro | It is the lead and the favorite, with both tags; the line above the list says both. There is nothing to change, so "Make This the Lead" does not appear, and no move item applies | Spec 006, States ("Only one card") |
| 3.15 | The lead of a past opportunity | Micro, with an unknown | **Settled 2026-12-05:** "Make This the Lead" is not offered in a past opportunity. Spec 006's menu table gives a current opportunity as a condition for the three move items only; it does not repeat it for "Make This the Lead" or "Mark as Confirmed". Read here as unchanged; to confirm: **UN-78** | Decision 2026-12-05; spec 005, States; spec 006, section 8 |
| 3.16 | From the changelog | Happy | A "Client confirmed" entry for an itinerary that is not the lead carries the line "The lead is [name]. Make this one the lead instead?" and the button "Make This the Lead". It does the same as the menu action: the same change, notice and Undo, and it ends with the card in view, outlined, with keyboard focus on it. **Changed 2026-12-16:** the line loses "It will move to the top." | Spec 005, sections 2 and 5; spec 006, 3d |
| 3.17 | A card that is not confirmed is made the lead while the lead is confirmed | Sad | Allowed, at once, with the notice and Undo: "Any itinerary can be the lead, confirmed or not, as today" (decision 2026-12-16). Nothing asks first and nothing says what follows for the confirmed trip's invoice or for the client. This settles UN-51 (map 12) as "as built"; what it means for the client stays in **UN-17** | Decision 2026-12-16 |
| 3.18 | A proposal is made the lead | Happy | As 3.12. The proposal stays where it is; it shows "Lead" and not "Proposal"; its original is tagged "Replaced by". Go to map 12, step 12.11 | Spec 006, 4a, 4c, 5d |
| 3.19 | The line above the list | Micro | Between the opportunity's heading row and the first card: "Client sees first **[favorite's name]** · Lead **[lead's name]** · **[N] open proposals**". The lead's name is a button that goes to the lead's card (map 11, step 11.20 describes going to a card). With no lead that part is left out; with no open proposals that part is left out; with no cards there is no line (LJ). When the lead is also the favorite, the line names it twice. This is how a lead far down the list is found | Spec 006, section 6 and States |

### B. Move a card, and make it the favorite

| # | Step | Kind | What happens | Source |
|---|---|---|---|---|
| 3.20 | Move a card | Happy | Every card in a current opportunity has its handle and moves alone, a proposal and an original included. Three ways: drag the handle; the up and down arrow keys while the handle has focus; or the card's menu, which holds "Move to Top (Favorite)", "Move Up" and "Move Down", each only when it applies (not "Move Up" on the top card, not "Move Down" on the last). Moving an original leaves its proposals where they are. Moving a proposal leaves its original and its link as they are | Spec 006, 1b, section 8 |
| 3.21 | The landing line at the top | Micro | While a card is dragged over the top place, the landing line says "Drop here to make it the favorite". **Changed 2026-12-16** from "Drop here to make it the lead" | Spec 006, 2b |
| 3.22 | The new favorite | Happy | When another card takes the top place, by any of the three ways, and also when the top card itself is moved down, the new top card carries the star and the tag "Favorite", and the old one loses them. Exactly one card carries the tag. A notice says "[name] is now the favorite. The client sees it first." with Undo. The lead, every status and every link are as they were. The line above the list follows | Spec 006, 2a, 2c, 1c |
| 3.23 | Undo | Micro | Undo puts the order back as it was, so the old favorite is the favorite again. As today, the notice goes when another change is made, and Undo goes with it | Spec 006, 2c and States |
| 3.24 | A move that does not change the top | Happy | Only the order changes: not the lead, not a status, not a link. The arrows on "Go to Original" and in an original's list of proposals turn to point the right way (map 11, step 11.30). Spec 006 says "Move Up and Move Down give the same notice as dragging". As built before spec 006, a drop anywhere but the top showed no notice on screen, and a screen reader heard the card's new place; so there is no Undo for such a move, and the way back is to move the card again. Which of the two the build does is to confirm (Questions) | Spec 006, 1c, section 8, States; spec 002 ("Dropping a card anywhere else only changes the order… No notice") |
| 3.25 | A cancelled card can't take the top | Sad | As before Version A (decision 2026-12-08): the landing line is not offered at the top for a cancelled card, the arrow keys stop below the top, and its menu has no "Move to Top (Favorite)", and no "Move Up" when that would put it first. It can move anywhere else. The reason is no longer "it can't be the lead" but "the client would see a cancelled trip first" | Spec 006, 1d, section 8; spec 002, row 16b |
| 3.26 | An inactive card at the top | Happy, with an unknown | Allowed, as today (LJ). The top card then carries "Favorite" and "Inactive" together, and the notice still says "The client sees it first". Whether the client sees an inactive itinerary at all is not known (O-70, O-127 b): **UN-17** | Spec 006, 2e |
| 3.27 | The favorite is not in the changelog | Micro | Moving a card to the top writes nothing in the changelog (LJ; spec 006 lists it as out of scope). Once the notice has gone, nothing on the page says who changed what the client sees first, or which card it was before | Spec 006, 2d; O-127 a |
| 3.28 | A past opportunity | Micro, with an unknown | No card has a handle or the move items in its menu, as today. Spec 006, 2a says "the top card is the favorite" without an exception, so the top card of a past opportunity would carry the tag while nothing can change it. Whether it should: **UN-78** | Spec 006, 1e, 2a |
| 3.29 | Dropped back, or given up | Micro | A card dropped where it was, or a drag given up with Esc, changes nothing and shows no notice | Spec 002, States |
| 3.30 | A cancelled card ends up at the top by another route | Unknown | Spec 006 closes three routes (3.25). It does not say what happens when: the top card is moved down, or dragged away, and the card below it is cancelled ("Move Down" has no such condition in the menu table); the top card itself is cancelled somewhere else; or every other card is cancelled. Each leaves a cancelled card first: **UN-72** | Spec 006, 1d, section 8; nobody described it |
| 3.31 | The favorite was changed by a slip, and found later | Dead end with a partial way out (DE-25) | Any drag that ends at the top changes what the client sees first. Undo is there while the notice is. After that the way out is to move the right card back to the top, which works only if the designer knows which card it was: the changelog does not say (3.27). Listed as an open item | Spec 006, 2c, 2d |
| 3.32 | The move fails, or someone else reordered first | Sad | Nothing is drawn as moved until it has moved (7.3). If a colleague changed the order meanwhile, the list is shown as it is now and the designer moves again from there (7.5). Not built: the prototype has no server | Map 07; nobody described it |
| 3.33 | Keyboard and screen reader | Micro | The handle's name for a screen reader is "Move [name]. Drag it, or use the up and down arrow keys." (LJ). The menu's move items are the route that needs neither a drag nor the arrow keys. The tag "Favorite" is a word with its star, and "Lead" a word with its strip, never a mark alone (7.12) | Spec 006, Copy, section 8 |
| 3.34 | The order is kept | Micro | The order is the designer's, and since Version A the top of it is what the client sees first. So it has to be the same after leaving and coming back (7.7), and for a colleague who opens the client. No source says where the order is kept. Whether the prototype keeps it over a reload was not checked | Map 07, step 7.7; nobody described it |

## Unknown steps, with directions

### UN-14. What the old lead becomes (step 3.2). Settled

**Settled as direction A:** the old lead stays as it is, where it is, without the tag and the strip (decision 2026-12-03, kept by spec 006, 3b). One case has more to it: when the new lead is a proposal of the old lead, the old lead is tagged "Replaced by" (map 12, step 12.24).

### UN-15. The lead is made inactive, or is cancelled (steps 3.9, 3.10)

- **Made inactive by hand: settled 2026-12-05.** It fades where it stands and stays the lead; nothing asks for a new lead.
- **Cancelled somewhere else: still unknown,** for the client. Is the cancelled itinerary still the lead? May another card be made the lead? Carried on as UN-30 in map 08. Under Version A one more thing is open here: what the line above the list says when the lead is cancelled.

### UN-16. Can an inactive itinerary be made the lead in one step (step 3.8). Settled

**Settled as built:** yes (spec 005; spec 006, 3c). It does not become active by itself.

### UN-17. What the client sees: the favorite and the lead (steps 3.17, 3.22, 3.26). For the client

Revised 2026-12-16. Three sources now say three things:

- The brief of 5 December: "Lead: the one itinerary in an opportunity that is happening. The client portal opens on it and it is invoiced."
- The client on 2026-12-10: "if it's the lead, it's the favorite itinerary on the client portal" (F-40).
- Version A, picked by the client on 2026-12-16: the top card is the favorite, "the itinerary the client sees first", and the lead can be any card.

Version A lets the two be different cards. The page now tells the designer "The client sees it first" every time the top card changes. The client portal is outside this page, and its ordering and favorites were parked on 2026-12-10 (F-42). Not guessed:

1. When the favorite and the lead are different cards, which one does the client portal open on, and which one is invoiced?
2. When the top card is inactive, what does the client see first (O-127 b)? Is "Inactive" the same as "unpublished" (O-70)?
3. When the favorite is a proposal that is only quoted, and its original is the confirmed lead, does the client see the proposal before the trip they have booked?

Until the client answers, the notice's sentence "The client sees it first" is a promise the page cannot check.

### UN-72. A cancelled card at the top by another route (step 3.30). For the owner

- **A. The top card can't be moved down past a cancelled card.** "Move Down", the arrow keys and a drag skip to the first card below that is not cancelled, or are not offered when there is none. Trade-off: one rule, "a cancelled card is never first", holds everywhere; a designer may not see why the card will not go where it was dropped.
- **B. The first card that is not cancelled is the favorite,** whatever sits above it. Trade-off: nothing is blocked; "the top card is the favorite" stops being true in one case, and the tag is then not on the first card.
- **C. As spec 006 is written:** the cancelled card becomes the top card and carries "Favorite". Trade-off: nothing to build; the client's first card may be a cancelled trip, which rule 1d was written to prevent.

**I would pick A.** The owner decides. The case where the favorite is cancelled outside this page has no answer in A; there B is the only one that needs no action from anyone.

### UN-78. A past opportunity under Version A (steps 3.15, 3.28). For the owner

Spec 006 says a past opportunity has no handles and no move items. It does not say whether: (1) the top card of a past opportunity carries "Favorite"; (2) the line above the list is shown there; (3) "Make This the Lead" stays hidden there, as decided on 2026-12-05; (4) "Mark as Confirmed" is offered on a proposal there (map 12, step 12.31). The map reads (3) as unchanged and marks the rest unknown. Not guessed.

## A note on asking first

The confirmation dialog this map began with is gone. Nothing on the page now asks before the lead or the favorite changes; each change says what it did and offers Undo. That fits a change that can be fully taken back. Two things in this map go beyond the page and cannot be checked by it: a lead changed away from a confirmed trip (3.17), and a new favorite (3.22). Both rest on UN-17.

## Comparable flows drawn on

Found with Mobbin `search_flows` (web) on 2026-12-16. Previews only; none was clicked through.

| Flow | What was taken from it | Used in |
|---|---|---|
| [Obvious, Reordering artifacts](https://mobbin.com/flows/496f8c0b-2c4d-4b1c-b2a1-5d50fdbb1735) | "Move up" and "Move down" sit in the item's own three-dot menu, beside its other actions. The preview shows the list in its new order and no notice | 3.20, 3.24 |
| [Trello, Reordering lists](https://mobbin.com/flows/f3828e40-4a90-4d9a-939a-f05b66c01157) | A row is dragged by a grip to the top of a table. The preview shows the new order and nothing said about it | 3.24 |

Neither product gives the top place a meaning of its own. No shipped example was found of "the first item is what someone else sees first" told at the moment of the move; research 04 (section 9) found only partial evidence for a featured mark beside a current mark on one list.

## Behaviour checklist used

From the Slop Patterns behaviour list, read again on 2026-12-16 for Version A.

| Pattern | What it made this map add |
|---|---|
| Silent Mutation; Surprise at Checkout | A move to the top changes what the client sees, so it says so in the notice (3.22); the same sentence is questioned where the page cannot know it is true (UN-17) |
| No Undo; Broken Undo | Undo on the lead takes the changelog entry away too (3.11); a move that is not to the top has no Undo and is asked about (3.24) |
| Arrangements That Forget | The order has to be kept, now that its top is client-facing (3.34) |
| No Trail Behind the Agent | The favorite leaves no line in the changelog (3.27, DE-25) |
| Colour-Only Status | Favorite and Lead are words with their marks (3.33) |

## What the client's version left out

- The brief's flow is one sentence. It does not say what happens when the lead itself is cancelled (UN-15).
- Nothing covers a failure (3.6), or two agents changing the same opportunity (3.7, 3.32).
- Nothing says that the opportunity's row in the side menu has to follow the new lead (3.4).
- Version A draws the favorite and the lead as two things. It does not draw: a cancelled card reaching the top by a route other than its own move (UN-72); a past opportunity (UN-78); what the client sees when the two differ or the top card is inactive (UN-17); or any record of a change of favorite (3.27).
