Status: built
Flow step: Map 12 step 12.4 (The designer is asked) and map 11 step 11.4 (What changed, old against new)
Wireframe: v4/01-client-opportunities.html (nearest; as spec 005, this departs from it)

# Spec 008: the changelog as cards, with summaries, filters and two key buttons

From ledger F-82 to F-87 (the owner's checklist of 2026-12-22 and the answers of the same day). It changes spec 005; what it does not name stays as spec 005 has it.

**Whose choice.** (O) is the owner's. (LJ) is the lead's judgment, open to change.

## What to build

Only the changelog panel, its folded strip, the sample events it needs, and the one button name in section 5.

### 1. Each entry is a card (O, F-83)

- **1a.** Every entry stands in its own card inside its day: Paper fill, 1 px line, rounded.
- **1b.** An entry with something to do has the pale amber fill and amber edge, as the banner above the list (LJ on the colour). It is the only tinted card.
- **1c.** Day headings stay. No vertical line (decision 2026-11-28 stands).
- **1d.** "Made the lead", "Made inactive" and "Made active" are quieter: the same card, with the title in the muted text colour and no "Next" line (O that they stay and are quieter; LJ on how).

### 2. What a card says (O, F-82)

From the top: the round icon, what happened, and the time, as now. Then:

- **2a. One plain sentence** in conversational language: who did what, to which itinerary. The itinerary's name is in the sentence, in the heavier weight, and no longer on a line of its own.
- **2b. What changed**, on a quiet line, when something did: the plain-words line of spec 005 section 4.
- **2c. "Next:"** and one short step. Only while it still applies: on the newest entry about that itinerary, in a current opportunity, while the itinerary is active and not cancelled (LJ). Old entries do not nag.
- **2d.** The buttons.

**Who.** What the person using the prototype does reads "You". Sample entries are by "You" or "Sarah Lee", SAMPLE. The client is called by first name. The names on the cards' Booking Teams ("Test agent Three") are not touched.

### 3. The kinds of entry (O, F-84)

| What happened | Icon | Sentence | What changed | Next | Buttons |
|---|---|---|---|---|---|
| Itinerary created | plus | You created **[name]**. | dates · nights · Sell Price | Share it with Claire when it's ready. | Go to Itinerary |
| Itinerary edited (new) | pencil | Sarah Lee made some changes to **[name]**. | plain-words line | Let Claire know what changed. | See Changes, Go to |
| Proposal created | branch, orange | You made **[name]** as a proposal from **[original]**. | plain-words line | Send it to Claire for a yes. | See Changes, Go to Proposal |
| Client confirmed | check | Claire said yes to **[name]**. | none | section 4; when there is nothing to do, none | section 4, Go to |
| Client made payment (new) | card | Claire paid $12,690.00 for **[name]**. | $38,070.00 left to pay | none | Go to |
| Made the lead | chevron up | You made **[name]** the lead. The lead before was **[old lead]**. | none | none | Go to |
| Made inactive | eye off | You made **[name]** inactive. | none | none | Go to |
| Made active | eye | You made **[name]** active again. | none | none | Go to |

- When the designer uses Mark as Confirmed, the title is "Marked as confirmed" and the sentence "You marked **[name]** as confirmed for Claire." It behaves as "Client confirmed" (LJ).
- When everything is paid, the payment's quiet line reads "Paid in full" (LJ).
- Editing in the builder is a placeholder, so "Itinerary edited" and "Client made payment" come only from the sample data.

### 4. Something to do (O, F-85; the owner, 2026-12-22)

**The rule, from the owner:** when the client accepts a proposal, the proposal becomes Confirmed and the old itinerary stays Confirmed too. The travel agent chooses which one they are moving with.

**4a. The client confirmed an itinerary that is not the lead** (as spec 005 section 2; any such itinerary, not only a proposal). Next: "Make it the lead if this is the one you're going with." Dark button: **Promote to Lead**.

**4b. A double booking: two confirmed itineraries whose dates overlap.** It may be on purpose or a mistake, so the card first shows plainly **what is confirmed and whether it clashes**, then offers the choice (O, 2026-12-22). One card carries it (LJ).

**The confirmed list.** Under the sentence, whenever the opportunity has two or more confirmed itineraries:

- The clash first, with a warning icon and the words "Same dates: Dec 18 – Dec 30, 2027" (the days that overlap). Under it one row for each itinerary in the clash: its full name, never cut; its own dates and nights; its Booking Reference; the tag "Lead" on the lead.
- Then any other confirmed itinerary, quieter, under "Also confirmed, no clash", with the same facts. So the designer sees every confirmed itinerary, and that these are fine.
- Each row is a button that goes to that itinerary's card, with a small arrow. These rows take the place of the "Go to" buttons on this card.
- In 4a, with two or more confirmed and no overlap, the list is the "Also confirmed, no clash" part only.

| Step | Title | Sentence | The clash line | Next | Buttons |
|---|---|---|---|---|---|
| 1. The one just confirmed is not the lead | 2 confirmed for the same dates | Claire said yes to **[proposal]**. **[original]** is still confirmed too. | Same dates: [days] | Pick the one you're going with, or keep both if that's the plan. | **Promote to Lead** (dark), Keep Both (outlined) |
| 2. It is the lead | 2 confirmed for the same dates | Claire said yes to **[proposal]**. It's the lead, but **[original]** is still confirmed. | Same dates: [days] | Cancel what you don't need on the original, or keep both if that's the plan. | **Go to Original** (dark), Keep Both (outlined) |
| Settled with Keep Both | Client confirmed | Claire said yes to **[proposal]**. You kept both on purpose. | Same dates: [days], kept on purpose | none | none; the rows |
| Settled with Go to Original | Client confirmed | Claire said yes to **[proposal]**. It's now the lead. | Same dates: [days], in muted words, while both are still confirmed | none | none; the rows |

- **4c.** It is one thing to do, counted once, from step 1 until it is settled. Keep Both settles it at either step. Go to Original settles it at step 2. A settled card loses the amber fill and keeps the list, so the clash can still be seen (LJ).
- **4d.** Keep Both changes no status and no lead. A notice says "Both stay confirmed." with Undo (LJ).
- **4e.** Go to Original goes to the original's card, as everywhere. Cancelling the booked stay itself happens in the builder, a placeholder.
- **4f.** If the lead moves back to another itinerary after step 2, the card goes back to step 1, unless Keep Both was pressed (LJ).
- **4g.** A past opportunity has nothing to do, as now.
- **4h.** The data has no dates per stay. "The same dates" means the two itineraries' travel dates overlap (LJ).
- **4i.** Two confirmed itineraries that overlap clash also when neither is a proposal of the other; the button at step 2 then reads "Go to Itinerary" (LJ). With three in the clash the title says "3 confirmed for the same dates". The words for both cases are in 11b.

### 5. "Make This the Lead" becomes "Promote to Lead"

- **5a.** In the changelog (O).
- **5b.** In a card's three-dot menu too (O, 2026-12-22: "basically the same thing, just the label change"). Only the label changes, not what it does. The entry "Made the lead", the "Lead" tag and the notice "[name] is now the lead." stay.

### 6. Filter chips (O, F-87)

- **6a.** A row of chips under the "Changelog" heading: **All · To Do · Created · Edited · Proposals · Confirmed · Payments · Other**. "Other" is Made the lead, Made inactive and Made active (LJ on the set and names).
- **6b.** One chip is on at a time; All at the start. Pressing a chip shows only those entries; pressing it again goes back to All (LJ).
- **6c.** Only To Do carries a number. A chip with no entries in this opportunity is not shown (LJ).
- **6d.** The chips stand on **one line that scrolls sideways** (O, 2026-12-22, F-88; before it they wrapped onto a second line, LJ). They hold still while the history scrolls. So that chips out of sight are not missed (LJ on how): no scroll bar; the row runs to the panel's right edge, and an end with more chips beyond it fades out; it moves by touch, trackpad, mouse wheel over the row, and keyboard; a chip that is pressed or takes keyboard focus comes wholly into view; another opportunity starts at All, at the row's start.
- **6e.** Days with nothing to show go. The count beside "Changelog" stays the full count.
- **6f.** Another opportunity starts at All. When the last thing under To Do is settled, the filter goes back to All and keyboard focus goes to that chip (LJ).

### 7. The folded strip (O, F-86)

The dark green "1 to do" pill stays as it is. A double booking counts in it. The panel still opens by itself as spec 005 section 1 says, so on arrival at an opportunity with something to do the pill shows once the panel is folded.

### 8. Sample content, all SAMPLE

The owner: "these entries don't have to be accurate… you can add placeholders or fake data."

- **Japan** gets the double booking: "Japan for Christmas, with Naoshima" becomes Confirmed (its card's status goes from Quoted to Confirmed, booking reference 881221), with "Client confirmed" on 2026-12-21 at 4:10 PM. "Japan for Christmas" stays Confirmed and the lead. "Tokyo and Kyoto in Spring", also Confirmed and on other dates, shows under "Also confirmed, no clash". This opportunity now has something to do on arrival, so the panel opens there.
- **Japan:** "Client made payment" of $12,690.00 on Japan for Christmas, 2026-11-20 at 2:40 PM (its card's invoiced amount). "Itinerary edited" on South Korea in Winter, 2026-12-08 at 11:02 AM: 1 night longer, $1,800.00 more.
- **Botswana** keeps its plain to-do (4a). Italy and Rwanda each get a payment of their card's invoiced amount.

### 9. The data

- New events `edited` (with what it was before) and `payment` (with the amount).
- Every event may say who did it.
- A `confirmed` event remembers that Keep Both or Go to Original settled its double booking.

### 10. A yellow edge on the itineraries in conflict (O, 2026-12-23, F-89)

The owner: "When two itineraries are showing as confirmed, then we need to add a border around those itinerary items so the travel agents can visually identify those easily. Only when there's a conflict. Probably a yellow border."

- **10a.** In the middle column, the card of each itinerary that is confirmed for the same dates as another confirmed one has a yellow edge. "The same dates" is the rule of 4h and 4i, one rule for the changelog and the cards. A confirmed itinerary that clashes with none has no yellow edge (O).
- **10b.** The yellow is the kit's amber, `--color-flag-amber-edge`, as the changelog's card for the same thing; 2 px, where the other edges are 1 (LJ), so it is not mistaken for the favorite's orange.
- **10c.** On a favorite in conflict the yellow edge takes the orange one's place; the "Favorite" tag still says it is the favorite (LJ).
- **10d.** The edge stays while the conflict does: through Promote to Lead and Go to Original, until one of the two is no longer Confirmed or their dates no longer overlap. Keep Both takes it away, as the agent has said it is on purpose; Undo brings it back (LJ).
- **10e.** Only in a current opportunity (4g). A faded card's yellow is faded with it. The edge moves nothing in the card or beside it (LJ).
- **10f.** Colour is not the only sign: the card's own words for a screen reader say "Confirmed for the same dates as [name]" (LJ, words not seen on screen).
- **10g.** The same cards have a very light yellow background, almost white, in place of white (O, 2026-12-23, F-92). A quarter of the kit's amber flag fill on white, about #FFFCF6 (LJ on the value; lighter since F-93, was half, #FFF9EC). It comes and goes with the edge, on every variant, and is faded on a faded card. The strip, the picture, the chips and the Cost Summary panel keep their own colours.
- **In the sample:** Japan for Christmas and Japan for Christmas, with Naoshima have it. Tokyo and Kyoto in Spring is confirmed on other dates and does not.

### 11. The owner's five decisions after the first check (O, 2026-12-23: "all five", on the lead's picks)

- **11a. Sentences with long names.** Short sentences, and every itinerary name in a sentence is in the heavier weight, the original and the old lead too. Sections 3 and 4b have the new sentences. When the designer marked it: "You marked **[name]** as confirmed for Claire." in place of "Claire said yes to **[name]**.", the rest the same.
- **11b. Three in a clash, or no original.**
  - Three or more: step 1 "Claire said yes to **[name]**. 2 others are still confirmed too." Next: "Pick the one you're going with, or keep all 3 if that's the plan." Step 2 "Claire said yes to **[name]**. It's the lead, but 2 others are still confirmed." Next: "Cancel what you don't need on the others, or keep all 3 if that's the plan." Button "Keep All 3", notice "All 3 stay confirmed.", settled "You kept all 3 on purpose." The numbers follow the count.
  - Two, and the other is not the original: step 2's Next is "Cancel what you don't need on the other one, or keep both if that's the plan."
- **11c. Duplicate Itinerary** of a Confirmed itinerary makes a copy that is Quoted, so it is no double booking. With it, so that the copy is truly a new quote: nothing invoiced, and no stay marked as failed to book (LJ). A copy of any other itinerary is as before.
- **11d. Open proposals.** A Confirmed proposal is no longer counted as open, in the banner and at its original's foot. It stays in the original's list, where its line says "Confirmed", as an inactive one does today (LJ).
- **11e. The notice** stands clear of the changelog panel, to its left, while the panel is open over the cards (windows under 1440 px). Elsewhere it stays where it is. With larger text it may reach left over the side menu to have the room it needs, so that it never spills onto the panel (LJ, 2026-12-23, after the second check). When its words and buttons do not fit side by side, the buttons drop below the words, on every notice (O, 2026-12-23).

## Components used

Button (primary medium, outline, text medium), Icon (the warning icon included), Tag, ChangeRows, Notice. The confirmed list is one of the panel's own parts, made in `app/` from tokens as the entries are; ItineraryCard/ProposalList does not fit, because it cuts long names and these two names start with the same words.

**Missing, for the system keeper before the build. Approving this spec agrees to them:**

- **A filter chip** with an "on" look. SegmentedControl is made for two to four choices in one pill, and Button has no "on" look. On: dark green with white words, as the segmented control's current choice; off: white with the kit's chip edge (LJ).
- **Two icons** in the set the round marks use: a pencil and a payment card (LJ).

## Copy

As in sections 3 to 6. Buttons and chips in Title Case, messages in sentence case (spec 007). With a client whose first name is not known, "the client" stands in.

## States and edge cases

- Long itinerary names wrap inside the sentence; nothing is cut.
- An exact copy, or an edit with nothing to compare, has no "What changed" line and no See Changes.
- A press in the changelog still counts once when pressed twice (spec 005, R13).
- A press on a chip never moves the page behind the panel; a screen reader is told which chip is on and how many entries show.
- 200% text: buttons wrap, the chips stay on their one line; nothing overlaps.
- An opportunity with one kind of entry only: All and that one chip.

## Out of scope

- F-77's other small buttons (Put Back, Make Active, Edit Itinerary): decided 2026-12-16, not built, still open.
- The panel's name, its width, and how it opens and folds.
- Cancelling a stay, fees, and the builder.
- The itinerary cards, except the one menu label (5b), the one sample status (8), the yellow edge (10) and the count of open proposals (11d).

## Replaces

- Spec 005: section 2 (4a to 4i here), section 3's name line and details, "Client confirmed" having no detail, and the "Made the lead" before → after lines; the Out of scope line on payments.
- Decision 2026-12-16 (F-77) only in "no new kinds of entry".
- Spec 006, 5a and 6c: a Confirmed proposal is not an open one (11d). What Duplicate Itinerary copies, for a Confirmed itinerary only (11c).
- Spec 006, 3b to 3d and section 8: only the words "Make This the Lead" and the changelog's question.

## Done looks like

- Someone glancing at the panel can tell where one entry ends and the next begins, and which one needs them.
- On Japan, a designer can say which itineraries are confirmed, which two clash, on which days, and which one is the lead, without opening a card.
- Read aloud, each card sounds like a colleague's note.
- Japan: both steps of the double booking work, by Promote to Lead then Go to Original, and by Keep Both; Undo takes each back.
- Each chip shows its own entries and nothing else.
- Holds at 1280, 1440 and 1920 px, by mouse and by keyboard. No raw colour or size; type check and lint clean.

## Proof sheet

**Second check, 2026-12-23, by the verifier: 23 pass, 1 fail, 1 as decided (O-215), 2 findings only, 1 pattern standing (cards inside cards, O-216), 1 not checked.** Not a pass yet: the fail goes back to the builder.

- **Fail (row 14):** at 150% to 200% text, or in a window about 850 px wide, the notice beside the open panel is squeezed to 50 to 113 px and spills over the panel's buttons.
- **Pass:** the four faults of the first check at normal text size; Japan's whole path by both routes with Undo; double presses; sentences for two and three in a clash; the yellow border in every state, moving nothing; the one-line chips at 1024 to 1920; duplicating; open proposals; the notice at normal text, 1024 to 1920; past opportunities; layout; words' contrast; design-system drift; type check and lint; scope.
- **Not checked:** a real phone, motion, a real screen reader, real browser zoom, other browsers, touch, dragging with a real mouse; four in a clash, a chain of clashes and a clash with no original were run on made-up data only.
- Steps 1 and 2 of 4b were checked as built. Spec 009, if approved, replaces them.
- **Third check, 2026-12-23** (rows 10g and 11e, with spec 009): the failed row now passes at 1280 and 1440 with text from 100% to 200%, open and folded. It still breaks at 853 and 1000 px with text at 150% or more (low; O-246). The yellow tint passes.
