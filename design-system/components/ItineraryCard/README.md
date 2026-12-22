## Component: ItineraryCard

### Description

One itinerary in full, as a card. Since 2026-12-03 it is the one card for every itinerary in an opened opportunity: the lead, an option, a proposal, and an inactive one. Every card shows everything: nothing is behind a "Show Details". In the look of the kit's stay card: white, a 1 px line, 14 corners, 14 padding, no shadow. A proposal and an inactive card are on the page colour, not white.

Changed on 2026-12-05 for the owner's decisions of that day (the eye that makes an itinerary inactive; the simpler page): any card can be **faded** where it stands, a proposal has a **slim** form, the picture tile is drawn only when asked for, and a Lead or Option card always has its strip. The list is under "Changed on 2026-12-05" below. The `Inactive` variant is kept in the code but the page no longer uses it.

Changed again on 2026-12-05, for what the owner said on seeing the proposal card ("The changes need to be more clear ... a generic layout to show the changes more prominently inside the card"; "reduce the gap on the left side and move the edge of the child card more towards the left"): what a proposal changes is a small table, **`ChangeList`**, a new part of this card; a proposal is set in by the width of its parent's handle strip only, so its words start where its parent's do; and on a faded card the actions stay at full strength. The list is under "Changed on 2026-12-05, second pass" below.

Changed a third time on 2026-12-05, after the second audit of the client page (decision of that day: "money and its name never wrap mid-amount… the changes table keeps each value on one line, puts the difference right after the new price… an inactive card fades by colour, not see-through, so every word still passes 4.5:1, and carries the small word 'Inactive' after its name"). The list is under "Changed on 2026-12-05, third pass" below.

Changed on 2026-12-04 after the first audit of the round 2 page (decision of that day); the list is under "Changed on 2026-12-04" below.

Changed on 2026-12-08 (spec 002, "UX round 1 of 2026-12-08", row 5; decision of that day: "a cancelled card keeps its red status dot when faded"): on a faded card the status dot keeps the colour of its own tone. The line is under "Changed on 2026-12-08" below.

Changed on 2026-12-08, second pass, for two decisions of the owner that day (ledger F-32 and F-33; spec 002, "Thumbnails and the full proposal card", rows 10a to 11d): "every itinerary needs an image thumbnail, just like the existing UIs", and "the proposal is also considered as an independent itinerary, but connected to the lead itinerary". A card that is given a picture draws it as a wide **thumbnail** before the name, on every variant; and a proposal is a **full itinerary card**, with what it changes at the **foot**, under its facts and costs. These reverse two points of 2026-12-05 (no picture; the slim proposal). The list is under "Changed on 2026-12-08, second pass" below.

Changed on 2026-12-08, third pass, for the owner's decision of that day (ledger F-36; spec 002, "Proposal colours and folding changes", rows 13a to 13c): "Should be the same color as a normal itinerary. No need to swap colors. The changes part can be collapsible, like an accordion ... the default state is collapsed." **A proposal has an option's colours** (a white card, its two panels in the page colour), plain and faded; the rule that swapped them was removed, not overridden. Its outline, its indent, its tail, the missing handle and its "Proposal" tag are as they were. **The title of a ChangeList is a `FoldToggle`** (the whole title row is a button, a small arrow at its right end) that shows and hides the rows; **it starts folded**, every time, and each one folds by itself. No prop was added, removed or renamed and the page needs no change: `ChangeList` holds the state. No new token. Wherever this page still says a proposal is "on the page colour" with white panels, that describes it before this pass; the older Inactive variant is still drawn that way. Figures and gaps for this pass are under "Accessibility" and "Known gaps".

Changed on 2026-12-08, fourth pass, for the owner's decision of that day (spec 002, row 14b): **the action buttons (the eye, the pencil, the three dots) are 12 px apart** (`--space-3`); they were 4 (`--space-1`). A round button is drawn 32 px and answers a press over 44, 6 px beyond each side, so at 4 px two neighbours' press areas overlapped by 8 and a press on the right edge of the eye opened Edit; at 12 they meet and do not overlap (by calculation from the token values, not looked at on screen). No prop, no markup and no token changed. The group is 8 px wider for each gap, so 16 px wider with three buttons: every card width on this page for where the thumbnail gets smaller and where the status and actions drop was measured with the 4 px gap and is older; none was measured again.

Changed on 2026-12-10, for the owner's decision of that day ("Yes, go ahead", open item O-105; spec 004, rows 1b, 1d, 1f, section 3b and section 4). Five things, all by adding optional props, so a page that passes none of them sees only the polish: a **Travelers line** under the dates (`travelers`); a **Cost Summary that folds** (`costFolds`), with one figure in its heading row (`costFigure`); an **icon before a ChangeList's title** (`icon`); a **place for a chip on the top right corner of the picture** (`photoChip`, `photoChipLabel`), which is **PROVISIONAL** until the client's screenshot arrives (open item O-99); and a **polish pass** of two alignment changes. No token was added or changed. The list is under "Changed on 2026-12-10" below, the figures under "Accessibility", and what was picked without the owner under "Known gaps".

Changed on 2026-12-10, second pass, for the owner's decision of that day ("A, remove it"; ledger F-58; spec 004, section 5): "The itinerary card loses its facts box and its Assigned Agent… Booking Team moves to a new line under the places, with the dates and travelers lines." One optional prop was added, **`bookingTeam`**: a **Booking Team line** under the stays line, set as the dates and travelers lines are. Nothing was removed or renamed and no token was added or changed. `facts` still works for a page that passes it; a card that is passed none **draws no facts box at all**, with no room kept for it, and its Cost Summary stands alone at the full width. That part needed no new code: it is how the card has treated an empty `facts` since 2026-12-05; it is now written down, shown on the components page and measured. The list is under "Changed on 2026-12-10, second pass" below, the figures under "Accessibility", and what was picked without the owner under "Known gaps".

Changed on 2026-12-10, sixth pass, for the owner's decision of that day (ledger F-65; spec 004, section 8): "This should be one row. And date, number of travelers, stays, and booking team should be a vertical stack of rows below this." **The name with its tags and the status with the eye, Edit and More are one row (row 1), and the dates, the travelers, the stays and the Booking Team are stacked under it.** The status and actions moved into the name's column, so they can no longer drop under the stays. On a wide card nothing moved. On a narrow card the name wraps first and then the status and actions go under the name, above the dates: that part is the keeper's pick, for the owner to confirm. The picture still follows the height of the column, and is a tall strip in one band of width only (a card 461 to 372 px wide). No prop, no token; the page needs no change. The list is under "Changed on 2026-12-10, sixth pass" below, the figures under "Row 1 and the picture on a narrowing card", the open points under "Known gaps".

Changed on 2026-12-10, fifth pass, for two decisions of the owner that day (ledger F-63 and F-64): "The card's picture grows to the height of the text beside it (name, dates, travelers, places, Booking Team), keeping its width", and for the folded Cost Summary's figure, "don't make it prominent when collapsed". **The picture is as tall as the name's column beside it,** still 180 px wide, never shorter than its 9 : 5 shape, the photo cropped to fit and never stretched. **The one figure in a folded Cost Summary's heading row is set exactly as the title "Cost Summary":** the same size, weight and muted colour, its amount no heavier and no darker. The opened summary is unchanged. No prop, no markup and no token of the card changed; both show on the client page with nothing for the builder to do. **One knock-on is reported and not touched:** on a narrowing card the picture can become a tall narrow strip; the figures and the ways out are under "The thumbnail on a narrowing card" and "Known gaps". The list is under "Changed on 2026-12-10, fifth pass" below.

Changed on 2026-12-10, fourth pass, for the owner's decision of that day (ledger F-60): "Make the icon orange, like in the top plan details." **The icon before a ChangeList's title (the `branch` icon on a proposal's "Changes from …" heading) is drawn in the kit's orange**, `--color-orange` #FF6E00, the colour of the top bar's Client Details block, on a live card and on a faded one. It was in the icon colour, #928272. Only that icon changed colour; no token, no prop and no markup was added or changed. **Orange measures 2.81 : 1 on the white card, under the 3 : 1 a mark needs: an exception the owner accepted** (decision of 2026-12-10), because the icon is decoration beside words that say the same. The list is under "Changed on 2026-12-10, fourth pass" below, the figures under "Accessibility".

Changed on 2026-12-10, third pass, for two decisions of the owner that day (ledger F-59; spec 004, section 6): "An unconfirmed stay on the itinerary card loses its 'Not confirmed' chip: its name is drawn in a lighter colour (not see-through) with a yellow warning-triangle icon after it; screen readers still hear 'not confirmed'", and for the icon's colour, "B, darker amber". **A stay can be marked as not confirmed** by one new optional field on a stay, `notConfirmed`. The card draws the lighter name and the icon itself; the page passes no Flag. One new token, the owner's: `--color-icon-warning` (#B78415, not a kit value). One new icon, `warning`. Nothing was removed or renamed: a stay's older `flag` is still drawn when passed. The list is under "Changed on 2026-12-10, third pass" below.

Changed on 2026-12-14, for the owner's decision of that day (ledger F-71; spec 005, Revision 2): **the rows of a ChangeList can be used on their own**, as `ChangeRows`, without the title and the fold, and have a form for a narrow column. ChangeList draws its rows with it, so the card and the changelog share one table. The card looks and works as it did. The list is under "Changed on 2026-12-14" below.

Changed on 2026-12-17, for the owner's decision of that day (ledger F-75; spec 006, Revision 2, row R8): "All favorite itineraries should have an orange border"; asked how wide, "1 px". **A card passed `favorite` has its 1 px edge in the kit's orange** in place of the grey line, at rest, under the pointer and with the focus inside it. One prop was added; nothing else on the card changed, and a card that does not pass it is exactly as it was. No new token. See "The favorite's orange edge" below.

Changed on 2026-12-23, for the owner's words of that day (ledger F-89; spec 008, section 10): "When two itineraries are showing as confirmed, then we need to add a border around those itinerary items so the travel agents can visually identify those easily. Only when there's a conflict. Probably a yellow border." **A card passed `conflict` has a 2 px edge in the kit's amber** in place of its 1 px line, and the words passed in it are read out after the card's name. By adding only: a card not passed `conflict` is exactly as it was. See "In conflict" below.

Changed on 2026-12-23, second change of that day, for the owner's words (ledger F-94, with a picture of six chips; spec 010): "Can we update the chips component to this color and this design?" **The chips on a card (the status in its pill and the tags) have new colours, the status has no dot, and on a faded card the chips are no longer faded.** The colours are Status's and Tag's own and are on their pages. On the card itself two things changed: the card's own "Inactive" tag is the new grey chip, Tag/Grey, and the rules that muted the chips on a faded card are gone. No prop was added, removed or renamed. The list is under "The chips on a card" below. **Every older entry on this page that speaks of a status dot in the pill, a white tag, a tag's muted word on a faded card or "Lead" turning white there describes the card before this change.**

Files: `ItineraryCard.tsx` (`ItineraryCard`, `ItineraryCardHandle`, `ItineraryCards`), `ChangeList.tsx` (`ChangeList`), `ChangeRows.tsx` (`ChangeRows`, since 2026-12-14), `ItineraryCard.css` (the styles of all three). It uses Icon, Facts and, since 2026-12-10, FoldToggle; ChangeList uses FoldToggle and, since 2026-12-10, Icon. The page passes in Tag, Status, Button, Menu and, on a proposal, a ChangeList. (Until 2026-12-10 it also passed a Flag after a stay that is not confirmed.)

What a card holds, from the top:

1. **The handle strip,** on the left, the full height of the card. Lead and Option only, and always: with a `handle` it is a button with a grip, which sits at the top, level with the name; with none it is the same strip in the same colour, empty, and not a control.
2. **The thumbnail,** when the page gives a `photo` (since 2026-12-10 it can carry a chip on its top right corner, `photoChip`; see "The chip on the picture" below): the itinerary's picture, at the left of the top part, before the name. 180 px wide where the card has room (`--size-thumbnail`; owner, 2026-12-08), with 10 corners (`--radius-tile`). **Since 2026-12-10, fifth pass (owner; ledger F-63), it is as tall as the name's column beside it** (the name, the dates, the travelers, the stays, the Booking Team): its top is level with the name's row and its foot with the foot of the last line, 180 × 118.4 px on a card with those four lines. It is never shorter than its 9 : 5 shape (`--ratio-thumbnail`), which is 100 px at its full width, so a card with fewer lines keeps the 180 × 100 picture it had. The picture fills it and is cropped to that shape, never stretched. On a narrower card it gets narrower and stays as tall as the column; see "The thumbnail on a narrowing card" below. With no `photo` nothing is drawn and the name starts at the card's content edge. (The older square tile, 52 px with a picture icon, is still drawn when the page sets `tile` and gives no picture.)
3. **Row 1** (since 2026-12-10, sixth pass; owner, ledger F-65): **the name,** in the serif at 18 / 400, and after it the **tags,** at the left; **the status and the actions** (the eye, Edit, More) at the right, level with the name's row. One row. Under it, stacked, each starting where the name starts and 4 px from the one above:
4. **The dates line,** with a calendar icon, when `dates` is given. Since spec 004 the page writes the nights on the same line.
5. **The travelers line,** with the people icon, when `travelers` is given (since 2026-12-10). Set as the dates line is.
6. **The stays line,** with a place icon. A stay that is not confirmed (`notConfirmed`, since 2026-12-10) has its name in the muted text colour and the small amber warning icon after it; see "A stay that is not confirmed" below. (Until then a stay carried a Flag; `flag` is still drawn when passed.)
7. **The Booking Team line,** with the people icon, when `bookingTeam` is given (since 2026-12-10, second pass). The label "Booking Team" in the muted text colour, then the names; with no names, the page's words for that ("None yet"), muted; then an optional action ("Edit"). See "The Booking Team line" below.
8. (Until 2026-12-10, sixth pass, the status and the actions were a group of their own at the right of the top line, beside the name's column, and went under the stays on a narrow card. They are in row 1 now: item 3.)
9. **Under a line,** when there are facts or costs: the facts on the left and the Cost Summary on the right, each on its own panel. **With no facts there is no facts panel and no room for one:** the Cost Summary is alone under the line and takes the full width (the client page since 2026-12-10, second pass). The Cost Summary is 464 px wide and the facts take the rest. On a card narrower than 804 px the two stack. A Cost Summary narrower than 464 px (a card under about 526 px) falls to one column. No cost name or amount ever wraps. With `costFolds` (since 2026-12-10) the Cost Summary's heading row is a button that folds it, and it starts folded; see "The Cost Summary that folds" below.
10. **What a proposal changes** from its parent (`changes`), at the foot of the card since 2026-12-08: under the facts and the Cost Summary, under a 1 px line of its own (Sand 80, the same line as the one above the facts) with 10 px between the line and the table. It holds a `ChangeList`, the table described below; the place still takes one line of words. It is drawn in the same place on any variant that is given it.

On the slim proposal (a proposal given no picture, dates, travelers, stays, Booking Team, facts or costs) there is nothing between the top line and what it changes (10), so that is drawn directly under the top line, with no line above it, as before.

**A stay that is not confirmed** (`notConfirmed` on a stay; since 2026-12-10, third pass; spec 004, section 6). The page gives the stay the words a screen reader should hear, for example `{ name: 'Benesse House Naoshima', notConfirmed: 'not confirmed' }`. The card then draws:

- **its name in the muted text colour,** `--color-text-secondary` #76695C, where the other names are in the text colour #070606. Lighter by colour, never see-through, so it can be measured: 5.32 : 1 on the card;
- **the small `warning` icon** (15 px) 6 px after the name, the room a Flag had, in `--color-icon-warning` #B78415: 3.32 : 1 on the card, where a mark needs 3. The amber is the owner's choice of 2026-12-10 and is not the kit's: the kit's amber #D59918 measures 2.50 : 1;
- **the comma** after the stay follows the icon, in the text colour;
- **no words that are seen.** The words are in the markup for a screen reader, after the name: "Benesse House Naoshima, not confirmed". The card's Status still says in words how many stays are not confirmed; that is the page's doing.

**On a faded card** every name is already in the muted colour, so the name no longer stands apart and the icon alone marks the stay. The icon keeps its amber there, as the status keeps its own colour: 3.22 : 1 on the faded fill. That it keeps its amber is the keeper's pick, not the owner's; see "Known gaps".

**The Booking Team line** (`bookingTeam`; since 2026-12-10, second pass; spec 004, section 5). The fourth line under the name, after the dates, the travelers and the stays, and built as they are: a small icon in the icon colour, 6 px, then the words at 14 / 400. The words run as one sentence, so a long team wraps like text:

- **the label,** from the page ("Booking Team"), in the muted text colour #76695C, then 6 px;
- **the names,** already written out by the page ("Test agent Three, Test agent Two, Test ops One"), in the text colour, at weight 400 as the words of the other lines (in the facts box they were at 500);
- **with no names, the page's words for that** (`noneWords`: "None yet"), in the names' place and in the muted text colour, so they do not read as a name;
- **an action,** when the page passes one (`action`: a Button/Text, "Edit"), 4 px after the last word. The button is drawn 32 px tall and adds nothing to the height of the line.

The line is drawn when there is something to put after the label: names, `noneWords` or an action. A label alone is not drawn. Every line of the card is 19.6 px tall, this one with a button or without (measured). With it the name's column is 118.4 px tall beside the 100 px picture (it was 94.8 with three lines), so the top part of a card is 18.4 px taller than the picture. (Since the fifth pass of 2026-12-10 the picture is as tall as the column, 118.4 px, and ends level with this line.)

**Keeper's picks, not the owner's choice.** (1) **The icon is `people`.** The lead's brief said "the `people` icon or none, say which". With it the line is built as the three above it and its words start where theirs do. Against it: `people` is the Travelers line's icon too, two lines up, so one icon stands for two things on the same card, and only the words "Booking Team" tell them apart. With none, the words of this line start 21 px to the left of the words above, where the other lines have their icons. To see it with none, set `BOOKING_TEAM_ICON` to `null` at the top of `ItineraryCard.tsx`; nothing else changes. (2) **The label is muted,** as the name of a fact and the name of the Cost Summary's figure are. (3) **6 px after the label,** the room between an icon and its words.

**The Cost Summary that folds** (`costFolds`; since 2026-12-10, spec 004 row 1f). The panel is the same panel. Its heading ("Cost Summary", in the kit's label style, 12 / 500, muted) holds a `FoldToggle`, the same piece a ChangeList's title holds: the whole heading row is a button, with a small arrow at its right end that points down when folded and up when open. It starts folded every time the card is drawn, and each card keeps its own state; there is no prop for the state and the page holds nothing. Folded, the four cost lines are not drawn and the panel is as tall as its heading row and its padding (about 40 px); it does not stretch to the height of the facts beside it. Open, the lines are under the row, 6 px below it, as they always were, and the two panels are the same height again.

While it is folded the row can carry **one figure** at its right, before the arrow (`costFigure`): a name and an amount, for example "Sell Price $57,840.00" or "Invoiced $12,690.00". The page picks which (spec 004: Sell Price until there is an invoiced amount, then Invoiced) and passes none when there is no figure to show. **Since 2026-12-10, fifth pass (owner: "don't make it prominent when collapsed"; ledger F-64), it is set exactly as the title beside it:** its name and its amount are both in the kit's label style, 12 / 500, in the muted text colour #76695C, with the title's line height and letter spacing. The amount is no heavier and no darker than its name or the words "Cost Summary". It keeps figures of one width and never wraps. (Until then it was set as a cost line: 14 px, its name muted at weight 400, its amount in the text colour at 500.) The opened summary is unchanged. On a panel too narrow for the title and the figure side by side, the figure goes under the title, at the right. **LEAD'S JUDGMENT, not the owner's choice:** the figure is drawn while folded only; when the summary is open the same line is among the four under it. To keep the figure in the row when open too, set `COST_FIGURE_WHEN_OPEN` to `true` at the top of `ItineraryCard.tsx`; nothing else changes. The heading row is one line of body text tall (19.6 px) with the figure or without, so the title does not move when the figure comes and goes (measured, 2026-12-10).

**The chip on the picture** (`photoChip`; since 2026-12-10, spec 004 row 1b). **PROVISIONAL: open item O-99.** A place on the top right corner of the thumbnail, 6 px in from its top and its right (`--space-1-5`). The page passes what goes there: for now the existing `Tag/Outline` holding the Booking Reference, which since 2026-12-23 is the Sand chip (owner: "All sand"; spec 010; white until then). The client's screenshot of the builder's card has still not come. It is drawn only on a card that has a `photo`. It is never wider than the picture less 6 px on each side, and the thumbnail clips anything longer. On a thumbnail that a narrow card has made smaller it keeps its own size and its 6 px. **On a faded card it is not see-through:** only the picture is at 60%; the chip is a Tag, and since 2026-12-23 it is not faded at all: it keeps its full colours, as every chip on a faded card does (until then its word turned to the muted text colour). This replaces the page's stand-in, which passed a Tag inside `photo` and placed it with the page's own CSS; that stand-in still draws exactly as it did until the builder takes it out (it is inside the picture's box, so it still fades with the picture).

**Row 1 and the picture on a narrowing card** (since 2026-12-10, sixth pass; measured that day in a headless browser on the components page, in 1 px steps of card width). Two things share the top line now, the thumbnail and the name's column; the status and actions are inside the column, in row 1. As the card narrows:

1. **The name gives way first.** It wraps beside the status and actions, its tags after its last word, down to 156 px of width (`--ds-itinerary-card-name-min`). The lines under row 1 have the whole column all the while. The thumbnail is 180 wide.
2. **Then the status and actions go under the name,** at the right, 4 px under the name's row, above the dates. The name has the whole column again. Still inside row 1: they are never under the stays.
3. **Where the column is narrower than the group itself** (213 to 333 px, by status) **the actions go under the status,** both at the right.
4. **On a card from 461 down to 372 px the thumbnail narrows,** from 179 to 90 px, beside a column at its least width, 208 px. It stays as tall as the column: the tall strip, now only here.
5. **Under 372 px the column goes under the thumbnail,** which is then 180 × 100.

Steps 2 and 3 are the **keeper's pick**; see "Known gaps". Where step 2 begins depends on how wide the status is. The narrowest card that keeps one row, measured on the Lead sample with each status the client page shows (and one the samples show):

| Status | The status and actions | One row down to a card | With the stand-in fonts |
|---|---|---|---|
| Quoted | 213.3 px | 636 px | 633 px |
| Cancelled | 229.3 px | 652 px | 648 px |
| Confirmed | 233.2 px | 656 px | 651 px |
| Provisional hold (samples only) | 265 px | 687 px | 683 px |
| 1 of 4 stays not confirmed | 332.5 px | 755 px | 743 px |

The sum behind it: the card's line, strip and padding (62 px), the picture and its gap (192), the name's least (156), the gap (12), and the group. A Proposal in the card's own Proposal form has no strip: with "Quoted" it keeps one row down to 604 px of its own width.

The picture's size at each step, on the three samples (four lines under the name, the round Edit button):

| Card | One row | Status and actions under the name | Picture narrowing | Column under the picture |
|---|---|---|---|---|
| Option, "Provisional hold", four stays | 180 × 118.4 down to a card 839 px wide; 180 × 140.1 to 161.7 from 838 to 692, the name on two lines; 180 × 183.5 from 691 to 687, the name on three | from 686: 180 × 172, up to 180 × 288.5 at 462 | card 461 down to 372: 179 down to 90 wide, 288.5 tall | under 372: 180 × 100 |
| Lead, "Confirmed", three stays | 180 × 118.4 down to 713; 180 × 162 from 711 to 656, the tag on a second line | from 655: 180 × 170, up to 180 × 310.3 at 462 | card 461 down to 372: 179 down to 90 wide, 310.3 tall | under 372: 180 × 100 |
| Proposal, "Quoted", four stays (its own width, 32 less than its list) | 180 × 118.4 down to 809; 180 × 142.4 to 183.6 from 808 to 645, the name on two lines; up to 180 × 227.1 at 604, the name on four | from 603: 180 × 191.6, up to 180 × 331.9 at 430 | card 429 down to 340: 179 down to 90 wide, 331.9 tall | under 340: 180 × 100 |

In words: on a wide card the picture is 180 × 118 and ends with the last line. It keeps its full width on every card 462 px wide or wider (430 for a Proposal in its own form). It is a tall narrow strip in one band only, a card from 461 down to 372 px wide. Until this pass it was also a strip on a wider card, somewhere between 806 and 598 px by status (measured on the page as it was), because the status and actions stood beside the column and squeezed it to 208 px.

**Before the sixth pass of 2026-12-10: kept as a record, no longer how the card behaves.** The thumbnail on a narrowing card (measured on the components page, 2026-12-08). The thumbnail, the name's column and the status and actions share the top line. As the card narrows:

1. The name's column gives way first, down to its smallest, 208 px (as it did before there was a picture).
2. Then the thumbnail gets smaller, keeping 9 : 5, down to half its width: 90 × 50 px. The status and actions stay on the top line all the while.
3. Only then do the status and actions drop under the name and the stays, at the right. The thumbnail is back at 180 × 100.
4. On a card under 372 px the name, dates and stays go under the thumbnail.

Where steps 2 and 3 begin depends on how wide the status is. Measured: a Lead with "Confirmed" has the full thumbnail from a card 791 px wide and drops its status and actions under 701; an Option with "Provisional hold", 823 and 733; a Proposal with its eye and "Quoted", 739 and 649 of its own width (its parent 32 wider). **These widths are older:** they were measured with the action buttons 4 px apart. Since the fourth pass of 2026-12-08 the buttons are 12 px apart, so the group is up to 16 px wider and each of these begins on a wider card. Not measured again.

**Since 2026-12-10, fifth pass: how tall the picture is on a narrowing card.** The four steps above still happen in that order. What changed is the picture's height at each: it is as tall as the name's column, and that column gets taller as it gets narrower, because its lines wrap. So in step 2 the thumbnail no longer keeps 9 : 5: it gets narrower and stays tall. Measured in a headless browser that day, in 10 px steps of card width, on the card as the client page passes it (four lines under the name, the round Edit button, the buttons 12 px apart, the stand-in fonts):

| Card | Status on the top line, picture at 180 wide | Picture narrowing, status still on the top line | Status and actions dropped, picture 180 wide | Picture narrowing again | Name under the picture |
|---|---|---|---|---|---|
| Option, "Provisional hold", four stays | 180 × 118.4 at 1150; 180 × 140 at 1000; 180 × 222.5 at 760 to 740 | card 730 down to 650: 171 down to 91 wide, 222.5 tall | from 640: 180 × 140, up to 180 × 222.5 at 470 | card 460 down to 380: 178 down to 98 wide, 222.5 tall | under 372: 180 × 100 |
| Lead, "Confirmed", three stays | 180 × 118.4 down to 960; 180 × 159.6 at 860 to 760; 180 × 244.3 at 710 | card 700 down to 620: 173 down to 93 wide, 244.3 tall | from 610: 180 × 159.6, up to 180 × 220.3 at 470 | card 460 down to 380: 178 down to 98 wide, 244.3 tall | under 372: 180 × 100 |
| Proposal, "Quoted", four stays (its own width, 32 less than its list) | 180 × 118.4 at 1118; 180 × 140 at 968; 180 × 265.9 at 678 to 658 | card 648 down to 568: 173 down to 93 wide, 265.9 tall | from 558: 180 × 183.6, up to 180 × 265.9 at 448 | card 428 down to 348: 178 down to 98 wide, 265.9 tall | under about 340: 180 × 100 |

In words: on a wide card the picture is 180 × 118 and ends with the last line. On a narrower card it is taller than it is wide, up to 180 × 266 on these samples. In two bands of card width it is a tall narrow strip, as narrow as 91 px. Alone on its line, with no column beside it, it is 9 : 5 again. **The strip is a knock-on of the narrowing rule the keeper picked on 2026-12-08; it was not changed in this pass and is the owner's choice.** See "Known gaps".

### Linked proposals: the `foot` place, ProposalFoot and ProposalList (2026-12-16)

Added for spec 006 ("linked proposals", Version A of the design file the client picked), on the owner's go-ahead of that day: "Can we integrate those [flows] and those designs into our itinerary interactions and change the design and the flows accordingly?" Everything here was added; nothing that was on the card before looks or works differently, and a card that passes no `foot` has the same markup as before.

#### Why they were added

- **The problem.** Since Version A a proposal is a card of its own that can sit anywhere in the list, above or below its original, so the tail that joined a proposal to the card above it no longer says which card it belongs to. A proposal has to name its original, an original has to name its proposals, and each has to take the agent to the other.
- **What almost fits.**
  - `changes` with a `ChangeList`: it shows what a proposal changes and folds. Its title is words only: it cannot hold the original's picture, name and booking reference, and it is one button, so it cannot also go to the original. An original's list of proposals is not "what changed" at all.
  - `ChangeRows`: the before-and-after rows. It fits and is used, unchanged, inside ProposalFoot.
  - `Button/Outline`: the right edge for one proposal in the list, but one line of words only; no picture and no second line.
  - `FoldToggle`: a heading that folds. It sets its words in its heading's type; the summary here has two parts in two colours.
- **The proposal.** One place on the card and two parts to put in it:
  - **`foot`**, a place at the very end of the card, on any variant.
  - **`ItineraryCard/ProposalFoot`**, for a proposal: who its original is and a way to it, and what changed.
  - **`ItineraryCard/ProposalList`**, for an original: its proposals, each a way to that card.

**Two things were decided by the keeper, as the brief left them open:**

- **A place of its own, not `changes`.** `changes` means "what a proposal changes", which an original's list is not; and a ProposalFoot needs other room than a ChangeList (its buttons are 44 px tall, so it stands 4 px under the line, not 10, and reaches 8 px into the card's bottom room). `changes` is untouched; a page can still pass it, and `foot` is then drawn under it.
- **The outline on a card that was gone to stays in the page; it was not added here.** The client page already draws it (`[data-cp-gone]` in `app/src/screens/ClientPage/ClientPage.css`): the system's focus ring, from tokens, held and then let go over `--duration-slow`, and switched off for less motion. Spec 006, row 7a, says to reuse it. A second copy here would be a component nobody asked for. The design file draws a different outline (3 px, a lighter green, #5F7F83); that is a question for the owner, not a change made.

#### `foot`

The last thing on the card: under the Cost Summary, and under `changes` if a page passes both. Behind the same thin line as the Cost Summary (Sand 80, `--color-border-inner`) with 10 px under the line. Empty, nothing is drawn and no room is kept. It is drawn on every variant and is not faded as a block: what is inside follows the faded card's rules itself.

#### ItineraryCard/ProposalFoot

**Use it** in the `foot` of a proposal, or of a lead that was made from another itinerary. **Do not use it** on an original (that is ProposalList) or anywhere outside a card.

One row, two buttons. The page passes every word.

| Part | Drawn |
|---|---|
| The link to the original (left; one button) | The link icon (`tabler-link`, 16 px) in the kit's orange; the page's word ("Proposal for", "Made from"), muted; the original's small picture, 44 × 28 with 4 corners; its name, underlined, in the text colour; its booking reference, muted; its state when there is one ("Cancelled", "Inactive", or a Status holding the word), muted; then the action's words ("Go to Original") in dark green at 500 with an arrow, up or down, 4 px after them. 8 px between parts. The button is as wide as its words and 44 px tall. Every word is 12 px at the caption's line height (`--font-size-caption`, `--line-height-caption`) since 2026-12-17; 14 px until then. The icon and the arrow are still 16 px, the picture still 44 × 28. |
| The summary (right; one button) | The summary in dark green at 500 ("2 more nights, +$7,080.00"); the muted words after it at 400 ("on $50,760.00"); the system's small `chevron-down`, which turns to point up while the rows are open. 6 px between parts. 44 px tall. Both parts of the words are 12 px since 2026-12-17, as the link's; the arrow is still Icon/Small, 15 px. |
| The rows | `ChangeRows`, unchanged, under the row: 2 px under it, 12 px under them, starting as far in as the page's word (24 px). Hidden until the summary is pressed. They set their own type, 14 px, and did not become smaller with the row on 2026-12-17. |

| State | Visual | Behaviour |
|---|---|---|
| Closed (the start) | The row only; the small arrow points down. | Press the summary, or Enter or Space on it, to open. |
| Open | The rows under the row; the arrow points up. | Press again to close. The part keeps this state itself; each card has its own. |
| Opened from outside | As open. | Each new value of `openRequest` opens it (spec 006, row 7b: a press on an item of the original's list opens the proposal's rows). A value present when the part is first drawn opens it too. It never closes from outside. |
| Hover | The link: "Go to Original" and its arrow turn to the kit's hover green. The summary: its green words turn to the hover green. | |
| Focus | The system's focus ring round the button's own box, 2 px dark green, 2 px off. | |
| No rows | The summary is plain words in the text colour, with no arrow. | It is a paragraph, not a button: there is nothing to open. |
| The original cancelled or inactive | Its state follows its booking reference. | The link still works. |
| On a faded card (the proposal made inactive) | The original's name and the summary are muted and no heavier than regular; so are the values in the rows. "Go to Original" stays dark green, as the card's other actions do. The link icon keeps its orange. | Everything still works. |
| Narrow, or larger text | The summary goes under the link, at the left; then the link's parts go on to a second and a third line, 4 px apart. In the summary, the muted part goes under the first, whole; where one part alone is still wider than the card it wraps between its words, and the small arrow stays at the right end, in the middle (since 2026-12-16, spec 006, Revision 1, row R2: until then a part never broke and ran out of a narrow card). | With the sample words the two buttons needed 813 px side by side, so a card under 875 px wide had two rows; with the text twice as large on a card 347 px wide the summary was inside the card, on five lines. **Both were measured while the words were 14 px. At 12 px the two buttons need less room and stay on one row on narrower cards; how much less has not been measured.** |
| Loading, error, empty | None of its own. | The card's own loading is Skeleton. |

#### ItineraryCard/ProposalList

**Use it** in the `foot` of an original. **Do not use it** as a menu, or for anything but going to another card of the same list.

One or more groups. Each group is a heading and one button per proposal.

| Part | Drawn |
|---|---|
| The heading | The kit's label, 12 / 500, muted, as the Cost Summary's title: "2 open proposals", "1 accepted, now the lead", "No open proposals". 8 px under it. It was this size before 2026-12-17 and is as it was. |
| One proposal (a button) | White, with the outlined button's Sand 40 edge and 8 corners. The small picture, 54 × 36 with 4 corners; the name on one line at 12 / 500 (14 / 500 until 2026-12-17), cut with "…" where it is too long; under it a muted line at 12 that wraps and is never cut; a dark green arrow, up or down, still 16 px. 50 px tall with two lines of words; never under 44. Since 2026-12-17 the picture sets the 50 (36, the padding and the edge) and the two lines of words, 33.6 px together, stand in the middle beside it: by reckoning from the tokens, not seen. |
| The columns | One proposal: one column, the full width. Two or more: two columns of the same width, 8 px apart. Where each of two would be narrower than 268 px (`--size-card-facts-min`), one column. |
| Two groups | 10 px between them. |

| State | Visual | Behaviour |
|---|---|---|
| Default | As above. | Press, or Enter or Space, calls `onGoTo` with the item's `id`. The page does the going: it scrolls to the card, puts the focus on it and draws its outline. |
| Hover and pressed | The fill turns to Sand 80. | |
| Focus | The system's focus ring. | |
| On a faded card (the original cancelled or inactive) | Not faded. The heading is muted, as on every card. | Each button is a control, and the proposal it goes to is a card of its own. |
| A long name | Cut with "…". | The whole name is the button's hover tip (`title`), and in its name for a screen reader. |
| Empty | A group with a heading and no items draws its heading alone ("No open proposals"). With no groups the part draws nothing, but the card would still draw the `foot` place's line: for an itinerary with no proposals, pass no `foot` at all. | |

#### Accessibility of the two parts

- **Role:** every pressable thing is a real `button`. The list is a `ul` named by its heading, so a screen reader says the count.
- **Keyboard:** Tab reaches the link, then the summary; or each proposal in turn. Enter and Space press. In the tab order they come last on the card, after the Cost Summary's row, which is the order they are seen in.
- **Touch target:** every button is at least 44 px tall (`--target-min`).
- **State in words:** the summary has `aria-expanded` and names the rows it opens (`aria-controls`). The rows are named by the summary's words, or by `rowsLabel`.
- **Names:** `goToLabel` and an item's `label` replace what is read for that button; `showLabel` and `hideLabel` are unseen words read before the summary, so it is heard as "See Changes: 2 more nights, +$7,080.00 on $50,760.00" (the words until 2026-12-17 were "Show what changed"; spec 007, row C13). Left out, each button is read by the words that are seen.
- **Not by a mark alone:** the link icon, the arrows and the pictures are hidden from a screen reader; the words beside them say the same. The page gives each `img` an empty `alt`. An arrow's direction is in the words only if the page puts it in the name ("above", "below").
- **Less motion:** the colour changes and the small arrow's turn happen at once (`prefers-reduced-motion`).
- **Contrast, by calculation from the token values:**

| Pair | On the white card | On a faded card (#FDFBFB) | Needs |
|---|---|---|---|
| Names, text #070606 | 20.24 : 1 | 19.63 : 1 | 4.5 |
| Muted words #76695C (the page's word, the reference, the state, the note, the heading, an item's second line) | 5.32 : 1 | 5.16 : 1 | 4.5 |
| Dark green #123438 ("Go to Original", the summary, the arrows, the focus ring) | 13.34 : 1 | 12.94 : 1 | 4.5 for words, 3 for marks |
| The same on hover, #1C454B | 10.49 : 1 | 10.17 : 1 | 4.5 |
| **The orange link icon #FF6E00** | **2.81 : 1** | **2.72 : 1** | **3: below** |
| **The Sand 40 edge of an item #D3C7BC** | **1.66 : 1** | **1.61 : 1** | **3: below** |

  On an item's hover fill, Sand 80: the name 17.23 : 1, the muted line 4.53 : 1, the arrow 11.36 : 1. Sand 80 against the white it replaces is 1.17 : 1: the hover is not told by the fill alone to everyone; the pointer also changes.

  The two figures below the minimum. **The orange link icon:** the same exception the owner accepted for the orange branch icon before a ChangeList's title (2026-12-10, ledger F-60), and the design file draws this mark in orange; the words beside it say the same, so nothing is lost if it is not seen. The other colours it could take: the icon colour #928272, 3.71 : 1, or dark green, 13.34 : 1. **The item's edge:** the same edge as Button/Outline; the item is also told by its picture, its words and its arrow.

#### The keeper's picks

Spec 006 and the design file leave these open, or the system has no value for what the file draws. Each is a pick the owner can overrule; none is a choice the owner made.

| What | Picked | The other ways |
|---|---|---|
| Where the list falls to one column | A column under 268 px (`--size-card-facts-min`): two columns in a list 546 px wide or wider. Measured: two columns of 324 px on the client page's narrowest card, where "Japan for Christmas, with Naoshima" was cut to "Japan for Christmas, with N…" while a name was 14 px. At 12 px (since 2026-12-17) more of a name fits; whether that one is still cut has not been looked at. | A wider least column, so that such a card shows one column and whole names. The design file always draws two columns, even for one proposal. |
| One proposal | One column, the full width (spec 006, row 5c). | Half the width, as the design file draws it. |
| The link button's width | As wide as its words. | Stretched across the row, as the design file draws it: a press on the empty room would then go to the original. |
| The link icon's colour | The kit's orange, as the file draws it and as the branch icon has been since F-60. 2.81 : 1. | The icon colour (3.71 : 1) or dark green (13.34 : 1). |
| The underline's distance | 2 px (`--space-0-5`). | The file draws 3; the system has no step of 3. |
| An item's hover | Sand 80, Button/Outline's hover. The file draws none. | The page colour, the kit's row hover. |
| Between two groups | 10 px. No board draws two groups on one card. | |
| The faded foot and the list on a faded card | As described under "States". No board draws either. | |
| The original's state "Inactive" | Muted words, as the reference. Board A5 draws "Cancelled" as a Status pill, which the page can pass in the same place. | A Tag, as the card's own "Inactive" (a Tag/Outline then; a Tag/Grey since 2026-12-23). |
| The small arrow on the summary | The system's `chevron-down`, as every fold on the card. | |
| What a screen reader hears on the summary | The unseen words, then the summary. | An `aria-label` that replaces the summary: the amounts would then not be heard. |
| A cut name | The whole name as the hover tip. | |

#### Known gaps of the two parts

- **Seen on the components page only, as hand-shaped markup.** The two React parts were type-checked and linted; they were not drawn by React in a browser by their maker. The page's markup was written to match them, class for class.
- **"Go to Original" does not wrap** (found 2026-12-16, not changed: Revision 1 names the summary only). With the text twice as large on a card 347 px wide the words and their arrow are 237 px and the foot has 225: they reach 11 px into the card's own padding. They stay inside the card's edge, by 18 px. Letting them wrap is one line. These figures are from while the words were 14 px; at 12 px the words are narrower, and it has not been measured whether they still reach out.
- **The sign can part from its amount.** In an item's muted line, "−$9,360.00" broke after the "−" on a narrow column. The part cannot prevent it: the line is one string. The page can, by putting a word joiner (U+2060) between the sign and the "$".
- **Names that differ only at their end are cut alike** in two columns on a narrow card. The muted line, with the booking reference, still tells them apart.
- **Two proposals with the same name** (board A5) have the same screen-reader name if the page names them by name and direction only. A name that includes the booking reference tells them apart.
- **A name that replaces the seen words** (`goToLabel`, an item's `label`) should still contain them: a person who speaks to their computer says what they see ("Go to Original").
- **The Tabler link icon and arrows sit beside the system's own chevron** in one row: two lines of 2 beside one of 1.8. See Icon's page.
- **Four new tokens hold figures taken from the design file,** not from the kit: `--size-thumbnail-link` (44), `--ratio-thumbnail-link` (11 / 7), `--size-thumbnail-item` (54), `--ratio-thumbnail-item` (3 / 2). No existing size fits: the kit's tile is 52 and square, the card's own picture 180. The owner has not looked at them one by one.
- **The foot's arrows do not move by themselves.** `direction` is the page's: when a card is dragged past its original, the page passes the other direction.
- **Not seen:** on a phone, at 200% text in a browser's zoom, in a screen reader, with real pictures.
- **TEMPORARY values used:** the stand-in body font; `--duration-standard`, `--duration-quick` and `--easing-standard` (the colour changes and the small arrow's turn). The four new tokens are not tagged: their figures are the design file's, which the owner asked to bring in.

#### Changed on 2026-12-17: the words of the foot row and of the list at 12 px

For the owner's words of that day, with a proposal's foot selected (ledger F-78): "Can we make the font sizes smaller, match the cost summary, sale price, and collapsible, so we can put more information in this row?" Asked, the owner chose "Same sizes as that row" and "Also the original's list" (decisions.md, 2026-12-17; spec 006, Revision 3, rows R12 and R13).

| Row | Where | What | From | To |
|---|---|---|---|---|
| R12 | ProposalFoot, the row (`.ds-proposal-foot`) | The size of every word in the two buttons: the page's word, the name, the booking reference, the state, "Go to Original", the summary and its note | 14 px (`--font-size-body`) | 12 px (`--font-size-caption`), the size of the Cost Summary's title row |
| R12 | the same | Their line height | `--line-height-body` (1.4: a line 19.6 px tall) | `--line-height-caption` (1.4: a line 16.8 px tall) |
| R12 | ProposalFoot, a Status passed as the original's state (`.ds-proposal-foot__state .ds-status`) | Its word's size | Status's own: 12 px in its pill, 12.5 px with no pill | the row's, 12 px. A new rule; for a Status in its pill nothing changes. |
| R13 | ProposalList (`.ds-proposal-list`) | The list's own size, which a proposal's name takes | 14 px (`--font-size-body`) | 12 px (`--font-size-caption`) |
| R13 | the same | Its line height | `--line-height-body` (1.4) | `--line-height-caption` (1.4) |

- **As they were:** every weight and every colour; the heading and the muted line of the list, which were 12 px already; the opened list of changes under the foot (ChangeRows sets its own 14 px); the two small pictures; the link icon and the arrows (16 px); the summary's small arrow (Icon/Small, 15 px); every gap and padding; the 44 px of each button; how the summary wraps. No token was added and none moved. No prop was added, removed or changed.
- **Letter spacing was not changed.** The Cost Summary's title is spaced at +0.04em (`--letter-spacing-control`), the kit's label. The foot row and the list keep +0.02em (`--letter-spacing-body`): the request was for the size. At 12 px the foot's words are therefore the same size as "Cost Summary" but a little tighter, and at their own weights and colours.
- **Nothing was tied to the old size.** The row and its two buttons are 44 px tall by `--target-min`, not by the words, so the row is as tall as before and the smaller words stand in the middle of it. An item of the list was 50.4 px by its words (19.6 and 16.8 in a box with 6 px of room and a 1 px edge) and is now 50 by its picture: no odd room, and nothing else was touched to keep it tidy. All by reckoning from the tokens.
- **In the list a name and the line under it are now the same size.** They are told apart by weight (500 against 400) and colour (the text colour against the muted one) alone. This is what the owner's choice gives; it is noted, not changed.
- **The 16 px icons now stand beside 12 px words.** The link icon and the arrow after "Go to Original" are a third taller than the words' size (they were a seventh taller). The brief left the icons as they are.
- **Contrast: no figure changed,** as no colour did, and 12 px text needs the same 4.5 : 1 as 14 px. By calculation from the token values, as in the table above: names 20.24 : 1 on the white card; muted words 5.32 : 1, and 5.16 : 1 on a faded card; dark green words 13.34 : 1, on hover 10.49 : 1; on an item's Sand 80 hover fill the name 17.23 : 1 and the muted line 4.53 : 1. All pass at 12 px.
- **Not seen.** The page was not opened for this change: no browser was started. Not looked at: the row and the list at 12 px anywhere; the widths at which the foot goes from one row to two, and the link to a second line (the figures on this page and on the components page are from 14 px); whether a name of the list is still cut in a 324 px column; text at 200%.
- **What uses these files today:** one screen, the client page (`app/src/screens/ClientPage/ItineraryList.tsx`), which draws a ProposalFoot on every proposal and a ProposalList on every original. It restyles neither, so both become smaller there with no change in `app/`. It passes the original's state as a word, which takes the row's size.

### The favorite's orange edge: `favorite` (2026-12-17)

Added for the owner's words of 2026-12-16, with the favorite card selected (ledger F-75): "All favorite itineraries should have an orange border, and the favorite chip needs to have orange icons and be more prominent than other chips." Asked on 2026-12-17, the owner chose "1 px" for the edge (decisions.md, 2026-12-17; spec 006, Revision 2, row R8). The tag's half of that sentence is Tag/Favorite, on Tag's page.

#### Why it was added

- **The problem.** The favorite, the top card of an opportunity's list, was told from the other cards only by its place and by the small tag after its name. The owner wants the whole card marked.
- **What almost fits.**
  - The card's own edge, `--color-border`: the right line in the right place, in grey, and it turns green under the pointer.
  - The Lead's dark green strip: a mark on the card's side, but it means the lead, which since 2026-12-16 is not the same card as the favorite.
  - The system's focus ring, which the client page draws round a card that was gone to: it is 2 px, outside the card, and it means "you are here".
- **The proposal.** One optional prop, `favorite`. The card's own edge takes the kit's orange, `--color-orange` #FF6E00. Nothing is drawn that was not there: the same line, in another colour.

#### What it draws

| When | The edge |
|---|---|
| `favorite`, at rest | 1 px, the kit's orange. The same width as the grey line, so the card is no larger and nothing moves. |
| `favorite`, under the pointer or with the focus inside | Still orange. It does not turn to the hover green (green at 30%). |
| `favorite` and `inactive` (faded) | The orange faded the way the grey edge of a faded card is: drawn at 60% strength (`--opacity-inactive`), so the faded card's fill shows through it. As painted, #FEA664. The same at rest, under the pointer and with the focus inside. |
| `favorite` on the copy that follows the pointer (`state="lifted"`) | **Not changed:** the hover green and the raised shadow, as on any lifted card. See "Known gaps". |

It works on every variant. The card draws no word and no star for it: the page passes the Tag/Favorite in `tags`, and sets `favorite` on the same card.

#### Tokens used

- Colour: `--color-orange` (the kit's Vivid orange). On a faded card, mixed by `--opacity-inactive` (`TEMPORARY`), as the grey edge is.
- Size: `--border-width` (1), unchanged.
- Motion: the edge's colour change already runs over `--duration-standard` and `--easing-standard` (both `TEMPORARY`); a favorite's edge has nothing to change to under the pointer, so nothing moves there.

#### Three things that are the lead's judgment, not the owner's words

The owner said "orange border" and "1 px". The spec (Revision 2, "Lead's judgments") adds: the edge stays orange under the pointer; an inactive favorite fades its orange edge as any edge fades. And one thing follows from how the card is built, picked by the keeper: the kit's hover and "focus inside" are one rule, so the edge stays orange with the focus inside the card too. The owner can overrule each.

#### Accessibility

- **Not colour alone.** The orange edge is never the only sign of the favorite: the page passes the Tag/Favorite, whose word "Favorite" is seen and read out. The edge itself is not announced; a screen reader hears the word in the tag.
- **Nothing a keyboard meets changed.** The prop adds no control, no focus stop and no markup: one class on the card.
- **Contrast, measured from the token values (2026-12-17).** A mark or a part needs 3 : 1.
  - The orange edge against the white card inside it: **2.81 : 1**. Against the page colour outside it: **2.61 : 1**. Both under 3. It is the same orange, with the same figure, as the branch mark and the link icon on this card, which the owner accepted on 2026-12-10 (ledger F-60) because words beside them carry the meaning. The owner has not been asked about the edge by its figure.
  - For comparison: the grey edge it replaces is 1.25 : 1 against the white card, and the hover green 1.82 : 1. The orange edge is the strongest edge a card has.
  - Faded: the orange edge as painted on a faded white card (#FEA664 on #FDFBFB) **1.88 : 1**; against the page colour 1.80 : 1. The faded grey edge it replaces is 1.14 : 1.

#### Known gaps

- **The copy that follows the pointer while dragging is not orange.** Its rule ("While dragging") sets the hover green on every lifted card and was not named in the brief, so it was left. If the page passes `favorite` to the lifted copy of the favorite, the copy still has the green edge. Whether a favorite being dragged should keep its orange edge is the owner's.
- **A faded card that is not the favorite still turns its edge to the hover green under the pointer,** as before. A faded favorite does not: its edge stays the faded orange. The two now differ; nothing was changed for the first.
- **The orange edge is under 3 : 1** against the card and the page (figures above).
- **Two orange things can now be on one card:** the edge, and the branch mark or link icon of a proposal that is the favorite. Not looked at together.
- **Not seen in a browser.** The rules were read and the figures calculated from the token values; the page with the samples was not opened.

### In conflict: a 2 px amber edge, `conflict` (2026-12-23)

Added for the owner's words of 2026-12-23 (ledger F-89), quoted above, and spec 008, section 10, which the lead wrote from them. The colour, the width and what happens beside the favorite are the lead's judgment in that spec (10b, 10c, 10e, 10f), not the owner's words: the owner said "a border", "only when there's a conflict" and "probably a yellow border".

#### Why it was added

- **The problem.** Two itineraries of one opportunity can both be confirmed for the same dates (the glossary's "double booking"). The changelog says so on a card of its own; in the list of itineraries nothing marked the two cards, and the owner wants the agent to find them at a glance.
- **What almost fits:**
  - `favorite`: an edge in another colour, on any variant. But it is 1 px and orange, it means the favorite, and a favorite can be in conflict too.
  - The Status in its pill: it says "Confirmed" on both cards, which is the reason for the conflict, not the sign of it.
  - A Tag in `tags` or a Flag: a word after the name. Not what was asked for ("a border"), and the page can still add one.
  - The Banner above the list: says something about the list, not which cards.
- **The proposal.** One optional prop, `conflict`, a string. Given, the card's edge is 2 px in the kit's amber, `--color-flag-amber-edge` #D59918, the edge of the changelog's card for the same thing; and the string is read out, unseen, after the card's name and tags.

#### One prop for the edge and the words

`conflict` is the words a screen reader hears: "Confirmed for the same dates as Japan for Christmas". Words given means in conflict; left out or empty means not. The keeper chose one prop over two (`conflict` and a label) so that the edge can never be drawn without words: colour would then be the only sign. The words are the page's; the card writes none, only a comma and a space before them so they do not run into the tag before.

#### What it draws

| | The edge |
|---|---|
| `conflict`, at rest | 2 px, the kit's amber, on any variant (lead, option, proposal). |
| `conflict`, under the pointer or with the focus inside | Still amber. It does not turn to the hover green. |
| `conflict` and `favorite` | Amber: it takes the orange's place (spec 008, 10c). The Tag/Favorite the page passes still says "Favorite". |
| `conflict` and `inactive` (faded) | Both px of the amber faded as the favorite's orange is: drawn at 60% strength (`--opacity-inactive`). As painted, #E5C070 on the faded card (since the tint was made lighter; #E5BF6E on the first tint, #E5C073 on the white card before it) and #E3BE70 outside it. The same at rest, under the pointer and with the focus inside. |
| `conflict` on the copy that follows the pointer (`state="lifted"`) | **Not changed:** the hover green and the raised shadow, as on any lifted card and as the favorite. The card dimmed where it was (`state="dragging"`) keeps its amber, dimmed with it. |

**How it is 2 px and moves nothing.** The card's own 1 px line takes the amber. The second px is a line drawn round the outside of the card, which takes no room. So the card is no larger; nothing in it moves, and nothing beside it; the strip and the picture sit inside the edge exactly as they did, and the card's corners are the same 14. The outer px lies over 1 px of the gap round the card (10 px between two cards). Measured on the components page in a headless Chrome: 462 boxes in and round five cards, with and without the edge, none moved or resized; on a Proposal variant card, 113 boxes, none. On the client page in the preview: 2,704 boxes in the list, none.

That outer line is written as a `box-shadow` with no blur and no offset. It is a line, not a shadow: nothing is lifted. Tag draws its edge the same way.

#### Its fill: a very light yellow (later on 2026-12-23)

Added for the owner's words of 2026-12-23 (ledger F-92): "Can we add a slight yellow tint for the conflicting cards? Very light yellow tint that's almost white." Spec 008, row 10g. The first value was halfway between white and the kit's amber flag fill, #FFF9EC. **Made lighter the same day:** the owner looked at the built card and asked "Can you make the background color lighter?" (ledger F-93). It is now three parts white to one part the amber flag fill: #FFFCF6 by the sum (its blue comes to 245.5 of 255; Chrome paints #FFFCF5). **The share is the lead's figure, not the owner's pick;** the owner has not seen this one. Only the token's value changed: no rule, no prop, nothing beside it.

- **What changed:** a card passed `conflict` is filled with `--color-surface-conflict` where it was white. **No prop was added:** the fill comes and goes with the edge.
- **How:** the card already took its fill from one name of its own (`--ds-itinerary-card-fill`). The rule for a card in conflict now gives that name the tint, and nothing else was written, so the tint goes wherever the fill went: every variant (lead, option, proposal, the slim one, the older Inactive one), a favorite in conflict, at rest, under the pointer and with the focus inside, and the copy that follows the pointer while dragging. On a faded card the rule that fades the white fill fades this one the same way: 60% of it over the page colour, #FDFAF5.
- **What keeps its own colour:** the strip and its grip, the picture, the two page-colour panels (the facts and the Cost Summary), the status pill, the tags, and the buttons to a proposal at an original's foot (white, with their Sand 40 edge). A white proposal button shows as white on the tint; on a white card it is told by its edge alone. (Until the chips changed, later that day, the tags were white too; see "The chips on a card".)
- **Nothing moves:** it is a colour. Checked on the components page: 8,556 boxes with the tint and with white forced back, none moved or resized.
- **A card not in conflict does not change.** Checked on the components page: the other 45 white cards are still `rgb(255, 255, 255)` and the 9 faded ones still #FDFBFB. On the client page: of 19 cards, the two Christmas cards of Japan are the tint, 14 are white and 3 are faded as before. Both checked again with the lighter value: the same counts, and the same 8,598 boxes in the same places as with the first value.

**Can it be told from what is round it?** Less than the first value could, which is what was asked. In light and dark: against a white card it is **1.02 : 1** (the first value 1.05), and against the page colour #F9F6F4 round the card **1.05 : 1** (the first value 1.03; a white card is 1.08). So it now sits between white and the page colour, nearer white. As a measure of difference in colour (CIEDE2000, where about 2 is what a careful eye just sees side by side): the tint against a white card **3.3** (the first value 6.1), against the page colour **2.5** (the first value 5.0); for comparison a white card against the page colour is 2.3, and the full amber flag fill against the page colour 9.6. In plain words: beside a white card it is a faint warm difference, a little over what a careful eye just sees; against the page it stands out about as much as a white card does. The amber edge is what marks the card; the tint supports it. Faded, it is weaker: the faded tint #FDFAF5 against a faded white card 2.0 and 1.01 : 1, against the page colour 1.6 and 1.03 : 1, which is at the limit of what is seen. Seen on the components page and in the preview (Chrome): the two cards in conflict read as a faint warm off-white beside the white card under them; on the faded card I could not tell the tint by eye. On a screen with a warm night setting, or a poor one, a difference that is only yellow can go; not tried.

**Measured on the tint, from the token values** (the same pair on a white card in brackets). Text needs 4.5 : 1, a mark or a part 3 : 1.

| On the tint #FFFCF6 | Figure | |
|---|---|---|
| Text #070606 (names, values) | 19.76 : 1 (20.24) | |
| Muted text #76695C | 5.20 : 1 (5.32) | |
| Dark green #123438 (a button's words, the lead's strip, the focus ring) | 13.02 : 1 (13.34) | |
| An icon, #928272 | 3.62 : 1 (3.71) | |
| The warning icon, `--color-icon-warning` #B78415 | **3.24 : 1** (3.32) | passes by 0.24 |
| The amber edge, its inner px, #D59918 | **2.44 : 1** (2.50) | **under 3**, as before |
| The amber edge, its outer px, against the page colour outside it | **2.32 : 1** | **under 3**, not changed |
| The orange of a proposal's mark and of the favorite's star, #FF6E00 | 2.74 : 1 (2.81) | under 3; the owner's accepted exception of 2026-12-10, a little lower |
| The page-colour panels (facts, Cost Summary) | **1.05 : 1** (1.08) | they have no edge: see known gaps |
| An option's Sand 40 strip; a proposal button's Sand 40 edge | 1.62 : 1 (1.66) | a tag's edge was Sand 40 too until the chips changed |
| The Sand chip's fill, Sand 80 ("Quoted", "Proposal") | 1.15 : 1 (1.17) | the other chips on the tint are under "The chips on a card" |
| An unavailable icon, Sand 20 | 1.95 : 1 (1.99) | exempt |
| Faded: muted text on the faded tint #FDFAF5 | 5.10 : 1 (5.17 on a faded white card) | |
| Faded: an icon #928272; the warning icon | 3.55 : 1; 3.18 : 1 | |
| Faded: the inner px of the edge, #E5C070, against the faded tint | 1.67 : 1 (1.68) | |
| Faded: the outer px, #E3BE70, against the page colour | 1.64 : 1 | not changed |

Every word still passes. Nothing that passed now fails. The two things that were under 3 are a little lower than on white, and a little higher than on the first, stronger tint (the figures then: text 19.29, muted text 5.07, an icon 3.54, the warning icon 3.16, the edge's inner px 2.38).

#### Tokens used

- `--color-flag-amber-edge`: the edge. Existing; the kit's amber, also the amber Flag's edge and the edge of the changelog's "something to do" card.
- `--border-width-strong`, 2, and `--border-width`, 1: the outer line is the one less the other.
- `--opacity-inactive` (`TEMPORARY`): how much the edge is faded on a faded card, as the favorite's.
- `--color-surface-conflict`: the fill, since later on 2026-12-23. **New.** Made in `tokens.css` from two kit colours, three parts Paper to one part the amber flag fill (half each at first; made lighter the same day, ledger F-93); no new colour is written. The share is the lead's figure.
- No other new token. No motion of its own: the inner line's colour changes over the card's `--duration-standard` (`TEMPORARY`), as any edge; the outer line comes and goes at once.

#### Accessibility

- **Not colour alone.** The edge is twice as wide as every other edge of a card, and the page's words are read out after the card's name and tags: "Japan for Christmas, Lead, Confirmed for the same dates as Japan for Christmas, with Naoshima". The words are not seen. The card's own name for a screen reader (`aria-label`, the itinerary's name) is not changed.
- **The focus ring round a card gone to** (the client page draws it, 2 px dark green, 2 px out from the card's box) starts 1 px beyond the amber where it starts 2 px beyond a 1 px edge. Dark green against amber is 5.34 : 1. Seen in the preview: plain.
- **Measured, from the token values.** A part of a control or a mark needs 3 : 1.

  | The amber edge #D59918 against | Figure | |
  |---|---|---|
  | the page colour #F9F6F4, which is round the card | **2.32 : 1** | **under 3** |
  | the card inside it: the tint #FFFCF6, since later that day (the white card until then: 2.50 : 1; the first, stronger tint: 2.38 : 1) | **2.44 : 1** | **under 3** |
  | the grey line it replaces (#E6E6E6 as painted) | 1.99 : 1 | |
  | the favorite's orange #FF6E00 | **1.12 : 1** | the two differ by hue and by width, hardly by lightness |
  | the hover green (#B8C2C3 as painted) | 1.38 : 1 | |
  | an option's Sand 40 strip, which it runs beside | 1.51 : 1 | |
  | a lead's dark green strip; the focus ring | 5.34 : 1 | |
  | Faded: the inner px, #E5C070 on the faded tint, against that faded card inside it | 1.67 : 1 | |
  | Faded: the outer px, #E3BE70, against the page colour outside it | 1.64 : 1 | |

  **A correction (2026-12-23, with the tint).** The two faded rows as first written gave four figures, and two of them were on the wrong row: on the faded white card the inner px #E5C073 was 1.68 : 1 against the card and 1.61 : 1 against the page colour, and the outer px #E3BE70 was 1.71 : 1 against the card and 1.64 : 1 against the page colour. Each line only meets one of the two: the inner the card, the outer the page.

  **The edge is under 3 : 1 against what is round it,** as the favorite's orange is (2.61 and 2.81). Ways out, the owner's to choose; no token was swapped:
  - Leave it: the kit's amber, the same as the changelog's card, which is what spec 008, 10b asks for. This is what is built.
  - `--color-icon-warning` #B78415, the darker amber the owner picked on 2026-12-10 for the warning icon: 3.09 : 1 on the page colour and 3.24 : 1 on the tinted card (3.32 on a white one), so it passes. It is 1.33 : 1 from the kit's amber, so the card's edge and the changelog card's edge would no longer be one colour unless that one moved too.
  - A visible word as well, which the page can pass today with no change here: a Tag after the name.

#### Known gaps

- **The edge is under 3 : 1,** above.
- **Amber and orange are close.** 1.12 : 1 in lightness. A favorite and a card in conflict next to each other are told apart by hue (orange, mustard yellow) and by width (1 px, 2 px). Not tried with a colour-blindness filter.
- **No word is seen.** The words are for a screen reader only (spec 008, 10f). A sighted agent has the edge, and the changelog's card.
- **The copy that follows the pointer while dragging is not amber,** as the favorite's is not orange.
- **The outer px is outside the card's box.** Anything that cuts off what is outside a card at exactly its edge would cut that px off. The client page's list has room beside the cards (it keeps room for the focus ring).
- **The two px are not painted over the same thing** on a faded card: the inner on the faded card, the outer on the page colour. As painted they are #E5C070 and #E3BE70: not told apart by eye.
- **The tint's share is the lead's figure** (spec 008, row 10g; ledger F-92 and F-93): three parts white to one part the amber flag fill. The owner asked for "very light", "almost white", saw the first value (half and half) and asked for it lighter; the owner has not seen this one. Only `--color-surface-conflict` would change: the share of amber in it. Less amber still, and it can no longer be told from a white card: at one part in eight (#FFFEFA) it is 1.7 from white on the scale above, under what a careful eye sees. More amber reads more plainly yellow and takes more from the figures above; the full flag fill #FFF3D9 would put the warning icon at 3.02 : 1 and the muted text at 4.83 : 1.
- **Beside a white card the tint is a faint difference** (1.02 : 1 in light and dark; 3.3 on the scale above, where about 2 is just seen). The amber edge is what marks the card. Against the page colour it is 1.05 : 1. Figures above.
- **The page-colour panels are closer to the tint than to white** in light and dark (1.05 : 1, where they are 1.08 : 1 on white; 1.03 on the first, stronger tint, where they nearly merged). They have no edge. They are still told by colour (cream on faint yellow), and nothing in them is harder to read: their words are on the panel's own colour. Whether the panels should take a colour of their own on a card in conflict is the owner's; spec 008, row 10g says they keep theirs.
- **White things show a little on the card:** a tag and the buttons to a proposal at an original's foot are white and stand on the tint (white against it is 1.02 : 1; on the first tint 1.05, where they showed plainly). Row 10g names the chips as keeping their colour. Seen in the preview on Japan for Christmas, which lists two proposals at its foot.
- **On a faded card the tint is at the limit of what is seen** (2.0 from a faded white card and 1.6 from the page colour on the scale above, where the live one is 3.3 and 2.5). There the edge alone marks the card. A faded card in conflict is not on the client page: spec 008, 10e keeps the edge to a current opportunity; it is on the components page.
- **The fill changes at once** when a conflict comes or goes; the card has no transition on its fill. The inner px of the edge changes over 220 ms. One for the motion phase.
- **The outer line comes and goes at once** while the inner line's colour changes over 220 ms. One for the motion phase.
- **What it was looked at in** (2026-12-23): the components page in a headless Chrome, and the client page in the preview the owner had running (Chrome, 125%), where the class was added to three cards in that tab only, since the builder has not passed the prop yet. Not looked at: Firefox, Safari, a phone, a screen reader, a card being dragged.
- **What uses the card:** the client page, `app/src/screens/ClientPage/ItineraryList.tsx` (two places). When the edge was added neither passed `conflict`, so nothing on a built screen changed. By the time of the tint, later that day, the first passes it (line 686), so the tint did change a built screen, as it was asked to: the two Christmas cards of Claire Whitman Japan. No other card on the page takes the class.

### The chips on a card (2026-12-23)

For the owner's words of 2026-12-23 (ledger F-94), with a picture of six chips: "Can we update the chips component to this color and this design? Ask me questions to clarify." The owner then answered eight questions; the answers are in `project/decisions.md` of that day and in spec 010 (`project/specs/010-chip-colours.md`). "Chips" is the glossary's word: the status in its pill and the tags on a card, not the changelog's filter buttons.

#### What changed on the card

| Chip on the card | Until 2026-12-23 | Now | Whose |
|---|---|---|---|
| The status, "Quoted" | Sand 80 pill, no edge, a sand dot | The Sand chip, no dot | owner |
| The status, "Confirmed" | Sand 80 pill, a green dot | The Green chip, no dot | owner |
| The status, "1 of 4 stays not confirmed" | Sand 80 pill, an amber dot | The Yellow chip, no dot | owner |
| The status, "Cancelled" | Sand 80 pill, a red dot | The Red chip, no dot | owner |
| "Lead" (Tag/Solid) | Dark green, white words | The Dark chip: dark green, words in Green soft | owner |
| "Proposal", "Replaced by ..." (Tag/Outline) | White, Sand 40 edge, dark green words | The Sand chip | owner: "All sand" |
| The booking reference on the picture (`photoChip`, a Tag/Outline) | White, Sand 40 edge, dark green words | The Sand chip | owner: "All sand" |
| "Inactive" (`inactiveLabel`, drawn by the card) | A Tag/Outline | **A Tag/Grey, the Grey chip** | owner: "Inactive, darker words" |
| "Favorite" (Tag/Favorite) | #FFF1E6, edge and star in the kit's orange, dark green words | The Orange chip: #FFE2CC, edge #CC5800, words #331600; the star keeps the kit's orange | owner: "Same recipe: #FFE2CC" |
| The region (Tag/Label) | Small capitals, muted, no pill | The same: it is not a chip | |

- **In the card's own files, three things:** `ItineraryCard.tsx` draws `inactiveLabel` as `<Tag variant="grey">` where it was `variant="outline"`. In `ItineraryCard.css`, under "Faded", the rule that turns words to the muted colour no longer names a Status in its pill or a Tag, and the rule that gave Tag/Solid a white pill on a faded card was removed. Everything else is in `Status/`, `Tag/` and `tokens.css`.
- **No size changed** (owner: "No need to change sizes. Keep the size in the current system."). Every chip is 24 px tall. The edge is drawn inside the pill, so no chip is taller or wider for it. **One width did change, as spec 010 says:** the status is narrower by its dot (7 px) and the gap after it (8 px), 15 px in all, so the name beside it in row 1 has 15 px more room.
- **No prop was added, removed or renamed,** and no word changed. A page that passes what it passed before gets the new look with no edit.
- **The card reads no chip colour itself.** The 21 new names (`--color-chip-*`) are read by `Status.css` and `Tag.css` only.

#### On a faded card

The owner: "Chips keep full colour" (spec 010, section 4). On a card passed `inactive` the status in its pill and every tag keep their fill, their edge and their words, "Lead" among them. Until then each chip's word turned to the muted colour and "Lead" turned to a white pill with a thin edge.

- **Why the muted words could not stay:** measured on the new fills, the muted colour #76695C is 4.39 : 1 on the green chip, 4.02 on the red, 3.53 on the grey, 4.31 on the orange and 2.51 on the dark one. Small text needs 4.5. (On sand it is 4.53 and on yellow 4.83.)
- **What is still faded on that card, as before:** the fill and the edge of the card, every other word (the name, the lines, the Cost Summary, a ChangeList, a Flag), the strip and its grip, the picture and a proposal's tail. The region, a Tag/Label, is in the muted colour on every card, faded or not.
- **A Status with no pill** (the dot and the word) on a faded card is faded as before: its word muted, its dot in its own tone without its ring. The page puts none on a card today; the rule is kept for one that might.
- **The chip on the picture** keeps its full colours too. The picture under it is still at 60%.

#### Accessibility

- **Not colour alone.** The word is in every chip. With the dot gone this still holds: "Confirmed", "Quoted", "Cancelled" and "1 of 4 stays not confirmed" are read where they stand, and the colour only helps the eye.
- **Measured, from the token values** (small text needs 4.5 : 1; a part needs 3 : 1). The word on its fill does not depend on the card. The edge and the fill are given against what is round the chip.

| Chip | Word on its fill | Edge on its fill | Edge: white card / faded card #FDFBFB / card in conflict #FFFCF6 | Fill: white card / faded card / card in conflict |
|---|---|---|---|---|
| Sand | 17.23 : 1 | **1.25 : 1** | **1.47** / **1.43** / **1.44** | 1.17 / 1.14 / 1.15 |
| Green | 13.75 : 1 | 3.58 : 1 | 4.34 / 4.21 / 4.24 | 1.21 / 1.18 / 1.18 |
| Yellow | 10.92 : 1 | **2.27 : 1** | **2.50** / **2.43** / **2.44** | 1.10 / 1.07 / 1.08 |
| Red | 7.42 : 1 | 5.18 : 1 | 6.87 / 6.66 / 6.71 | 1.32 / 1.28 / 1.29 |
| Grey | 5.65 : 1 | **1.26 : 1** | **1.89** / **1.84** / **1.85** | 1.51 / 1.46 / 1.47 |
| Dark | 9.07 : 1 | none: the edge is the fill's colour | 13.34 / 12.94 / 13.03 | 13.34 / 12.94 / 13.03 |
| Orange | 13.54 : 1 | 3.43 : 1 | 4.23 / 4.10 / 4.13 | 1.24 / 1.20 / 1.21 |

- **Under 3 : 1, in bold above:** the edges of the Sand, Yellow and Grey chips. Each is the owner's settled look. No edge is the only sign of anything: the word is in the chip, and the Grey chip's fill is the strongest of the pale ones against the card.
- **The orange star in "Favorite"** keeps the kit's orange, #FF6E00: **2.27 : 1** on its new fill, under 3 (it was 2.54 on the old one). The owner settled it; the word carries the meaning.
- **The chip on the picture:** its word 17.23 : 1 on its sand fill. The pill against the picture cannot be given: it depends on the picture. Against the Sand 80 seen while a picture loads, or when it does not load, the fill is the same colour, 1.00 : 1, and only the edge (1.25 : 1) tells the chip from it.

#### Known gaps

- **Not seen on the client page.** No preview was started for this change. The colours and the sizes were read from a scratch page with only the stylesheets, in a headless Chrome: each chip's fill, edge and words came out as the table in spec 010 says, live and inside a faded card; every chip was 24 px tall; and a status in its pill was exactly 15 px narrower than the same pill with a dot.
- **Every card width measured on this page for where the name wraps, where the thumbnail gets smaller and where the status and actions drop was measured with the dot in the pill.** The status is now 15 px narrower, so each of those happens on a card about 15 px narrower than written. None was measured again.
- **"Quoted" and "Proposal" are the same chip** apart from the word, its size (12 and 11.5) and the room at its sides (12 and 10). The owner was told and chose it (spec 010, "States and edge cases").
- **The Yellow chip is the kit's amber flag, colour for colour,** and is a fully round pill as a Flag is. A status that says "1 of 4 stays not confirmed" now looks as a Flag/Amber would, apart from its size. The client page draws no Flag today.
- **On a faded card the chips are as strong as on a live one.** The fade is now carried by the card's fill, its other words, its picture and the grey "Inactive" chip. The owner chose it.
- **The booking reference on the picture is still PROVISIONAL** (open item O-99): the client's screenshot has not come. Sand on the Sand 80 of a picture that has not loaded is told by its edge alone, as written above.

### Variants

| Variant | Drawn | Use when |
|---|---|---|
| `ItineraryCard/Lead` | White card. The handle strip is solid dark green (#123438) with a white grip. With no `handle` the strip is still there, dark green, with no grip. The page adds a Tag/Solid "Lead" after the name. | The lead itinerary of the opportunity. |
| `ItineraryCard/Option` | White card. The handle strip is Sand 40 with a muted grip. With no `handle` the strip is still there, Sand 40, with no grip. | An itinerary that is not the lead. The default. |
| `ItineraryCard/Proposal`, slim | As the Proposal below, but it draws only the name with its tags, what it changes under it (a ChangeList), and the status and actions on the right. 10 px of room above and below (a full card has 14); no dividing line and no panels. The card takes this form by itself when it is given no `photo`, no `dates`, no `stays`, no `facts` and no `costs`. | **Kept, not for new work.** The client page used it from 2026-12-05 to 2026-12-08, when a proposal did not repeat its parent's dates, stays, team or costs. |
| `ItineraryCard/Proposal` | **A full itinerary card since 2026-12-08:** it draws everything an Option draws when given it (the thumbnail, dates, stays, status, actions with an eye of its own, facts, costs, the faded look and `inactiveLabel`), each with its own values, and what it changes at the foot. No handle. Since 2026-12-08, third pass, it has an Option's colours: white inside its 1 px line, its two panels in the page colour (until then the two were swapped). Set in 32 px from the left, the width of its parent's handle strip (`--size-proposal-indent`, which now follows `--size-handle`): its left edge is the inner edge of that strip, and its words start exactly where its parent's words start, on the slim form and the full one. It sits 6 px under the card above, not the list's 10, and is joined to it by a "tail": a 2 px line in #928272 that comes straight down from under the middle of its parent's handle strip, rounds one corner (10 px) and runs right into the proposal's left edge, level with the middle of its name. The gap after it is the list's 10. | A proposal, directly under its parent. It moves with its parent. |
| `ItineraryCard/ChangeList` | A part, passed as a proposal's `changes` and drawn at the foot of the card. A title in the kit's label style (12 / 500) in the text colour; since 2026-12-08, third pass, the title row is a FoldToggle with its arrow at the right end, and the rows start folded away. Since 2026-12-10 the title can have an icon before it (`icon`): the small icon (15 px), 6 px before the words, in the kit's orange (`--color-orange`) since the fourth pass of 2026-12-10 (it was in the icon colour); a proposal passes `branch`. Under it, when open, one row per thing that changed: the name of what changed, in the muted text colour, 136 px wide (the name column of Facts) and 16 after it, so every old value starts at the same place; then the change, as one piece: the old value in the muted text colour, an arrow in the icon colour, the new value in the text colour at weight 500, and directly after it, 8 px on, the difference at weight 600. Every value is on one line. A row with no old value shows its name and its new value. When a row does not fit on one line, it stacks: its name, and under it the whole change. Since 2026-12-05 the rows are not one table of columns, so the arrows of two rows do not line up. 6 px between the title and the rows, 4 px between rows. No fill of its own, no lines between rows. | What a proposal changes from its parent. |
| `ItineraryCard/ChangeRows` | The rows of a ChangeList alone: no title, no fold. Same markup, colours and weights. | Where the page has its own words and its own button above the rows. On a card, use ChangeList. |
| `ItineraryCard/ChangeRows/Narrow` (`narrow`) | Everything in the caption size (12), not 14. The names in a column 60 px wide, 8 before the change, so the values line up; a name longer than that makes its own room. When a change does not fit beside its name on one line, the old value has the first line, and the arrow, the new value and the difference follow on the second. The arrow never leaves its new value. A date or an amount never breaks. A stay added or removed wraps when its name is wider than the column. 8 px between the parts of a change and 4 px between rows, as on a card. | A column about 230 to 400 px wide: the changelog panel, where the rows have 298 px. |
| `ItineraryCard/ProposalFoot` | A part, passed as a proposal's `foot` (since 2026-12-16). One row: at the left a button that names the original and goes to it; at the right a button with the summary of what changed, which opens the ChangeRows under the row. See "Linked proposals" above. | A proposal, or a lead that was made from another itinerary. |
| `ItineraryCard/ProposalList` | A part, passed as an original's `foot` (since 2026-12-16). One or more groups, each a muted heading and one outlined button per proposal: small picture, name, a muted line, an arrow. Two columns where there is room for two or more. See "Linked proposals" above. | An original: a confirmed itinerary that has, or had, proposals. |
| `ItineraryCard/Inactive` | **No longer used by the page since 2026-12-05;** kept so nothing that names it breaks. No handle, but an empty strip of the handle's width on the left, in the page colour, so the words line up with the active cards above. The card is the page colour, its two panels are white, and its name is in the muted text colour. | Before 2026-12-05: an itinerary made inactive, inside the Inactive group. Now: pass `inactive` to the card in its own variant; see "Faded" below. |

Faded, set by the page on any variant:

| Look | Drawn | Set with |
|---|---|---|
| Faded | Since the second audit of 2026-12-05 it fades **by colour**, not opacity. The card stays where it is, with its layout, its strip and its handle. Its fill is its own fill mixed 60% with the page colour, solid (`--opacity-inactive`); its edge is fainter. **Every word** is in the muted text colour #76695C, and values are at weight 400, not 500 or 600 (the name, dates, stays, facts, costs, the ChangeList, a Flag's words). **Not the chips, since 2026-12-23** (owner: "Chips keep full colour"; spec 010): the status in its pill and the tags keep their fill, their edge and their words; until then their words were muted too. The warning icon after a stay that is not confirmed keeps its amber (2026-12-10). Quiet colours: the Lead's strip goes from dark green to Green soft (#D0D6D7), an Option's from Sand 40 to Sand 80; the grip on both is #76695C. A Tag/Solid "Lead" stays dark green (until 2026-12-23 it turned into a white pill with a thin edge). **The status keeps the colour of its tone:** since 2026-12-23 the whole chip (red for Cancelled, green, yellow, sand), so a cancelled card still reads as cancelled; from 2026-12-08 until then, only its dot, without its ring. The thumbnail (and the older tile) and a proposal's tail fade by opacity, to 60% (`--opacity-inactive`): a picture and a line, not words. The picture is the only thing on the card that is see-through; the card's faded fill shows through it. **The actions are not faded:** the eye, Edit Itinerary and More are as strong as on any card, and so is a fact's action (Edit after the Booking Team) and the action on the Booking Team line. Every control can still be pressed. | `inactive` |
| "Inactive" tag | With `inactive`, the card draws `inactiveLabel` as a Tag/Grey, the grey chip (a Tag/Outline until 2026-12-23), after the page's own tags: "Japan for Christmas [Lead] [Inactive]". Ignored on a card that is not inactive. | `inactiveLabel` |

Looks while dragging, set by the page:

| Look | Drawn | Set with |
|---|---|---|
| Dragged | The card left in its place, dimmed to 50%. | `state="dragging"` |
| Lifted | The copy that follows the pointer: a green edge at 30% and the raised shadow, because it floats. | `state="lifted"` |
| Landing place | A 2 px dark green line in the gap above or below a card. It can carry a few words in a small dark green pill. It takes no room, so nothing moves when it appears. | `landing="before"` or `"after"`, `landingLabel` |

### Props

`ItineraryCard`

| Property | Type | Default | Description |
|---|---|---|---|
| `variant` | `'lead' \| 'option' \| 'proposal' \| 'inactive'` | `'option'` | Which card. |
| `level` | `3 \| 4` | required | The level of the name in the page outline. The cost heading is one level down. |
| `name` | string | required | The itinerary's name. |
| `tags` | node | none | The Tags after the name: a Tag/Solid "Lead", a Tag/Label for the region, a Tag/Outline "Proposal" or "Replaced by ...", a Tag/Favorite "Favorite". |
| `photo` | node | none | The picture: an `img` with an empty `alt`, for example `<img src={url} alt="" />`. Given, the card draws the thumbnail before the name, on every variant. The card sizes, rounds and crops it; the page adds no CSS. Since 2026-12-10, fifth pass, the thumbnail is as tall as the name's column, so the picture is cropped to whatever shape that makes. Left out, there is no thumbnail. Until 2026-12-08 it was drawn in the 52 px tile. |
| `tile` | boolean | `false` | Older: draws the 52 px square tile with the picture icon. Ignored when `photo` is given. New work passes `photo`. |
| `photoChip` | node | none | **PROVISIONAL (O-99).** The chip on the top right corner of the picture: a `Tag/Outline` holding the Booking Reference (the Sand chip since 2026-12-23). Drawn only with a `photo`. Not faded on a faded card. New on 2026-12-10. |
| `photoChipLabel` | string | none | With `photoChip`: the words a screen reader hears before the chip, for example "Booking Reference". Not seen. New on 2026-12-10. |
| `dates` | string | none | The travel dates, already written out. Left out, there is no dates line. Optional since 2026-12-05. Since spec 004 the page adds the nights to the same string. |
| `travelers` | string | none | The travelers, already written out, for example "2 Adults, 2 Children". Drawn on a line of its own under the dates, with the people icon. Left out, there is no travelers line. New on 2026-12-10. |
| `stays` | `string \| { name: string; notConfirmed?: string; flag?: node }[]` | none | The stays. In a list, a stay given `notConfirmed` is drawn as not confirmed: its name muted, then the small amber warning icon; the string is what a screen reader hears after the name ("not confirmed") and is not seen. New on 2026-12-10, third pass. `flag` is older: a Flag after the name, still drawn when passed, not for new work. The card puts the commas between stays. A string is shown as one line. |
| `bookingTeam` | `BookingTeam`: `{ label: string; names?: string; noneWords?: string; action?: node }` | none | The Booking Team line, under the stays line. `label`: the words before the names ("Booking Team"). `names`: the names, already written out. `noneWords`: with no names, the words drawn in their place, muted ("None yet"); ignored when there are names. `action`: a Button/Text drawn last ("Edit"). Left out, or given with no names, no `noneWords` and no action, there is no line. New on 2026-12-10, second pass. |
| `status` | node | none | A Status in its pill: since 2026-12-23 a chip in the colour of its tone, with no dot. At the right of row 1, on the name's row (since 2026-12-10, sixth pass); on a narrow card, under the name, never under the lines. |
| `actions` | node | none | The Edit Itinerary button and the More menu. After the status, in row 1. |
| `handle` | node | none | An `ItineraryCardHandle`. Shown on Lead and Option only; left out, a Lead or Option card still has its strip, empty. |
| `inactive` | boolean | `false` | The itinerary was made inactive: the card is faded where it stands, by colour, and its picture to 60%. Works on every variant, a proposal included. New on 2026-12-05. |
| `inactiveLabel` | string | none | With `inactive`: the word drawn after the name as a Tag/Grey (a Tag/Outline until 2026-12-23), for example "Inactive". The page passes the word. Ignored without `inactive`. New on 2026-12-05, third pass. |
| `favorite` | boolean | `false` | The card is the favorite, the top card of its list: its 1 px edge is the kit's orange in place of the grey line, at rest, under the pointer and with the focus inside it. No wider, so nothing moves. With `inactive`, the orange edge is faded as the grey one is. On any variant. The card draws no word for it: pass the Tag/Favorite in `tags`. Left out, the card is exactly as before. New on 2026-12-17 (ledger F-75). |
| `conflict` | string | none | The itinerary is in conflict: confirmed for the same dates as another confirmed one. The value is the words a screen reader hears, written by the page: "Confirmed for the same dates as Japan for Christmas". Given, the card has a 2 px amber edge (`--color-flag-amber-edge`) in place of its 1 px line, at rest, under the pointer and with the focus inside, and the words are read out, unseen, after the name and tags. The card is no larger and nothing moves. With `favorite` the amber takes the orange's place; with `inactive` it is faded as the orange is. On any variant. Left out or empty, the card is as it was. Since 2026-12-23 (owner, ledger F-89; spec 008, section 10). |
| `changes` | node | none | What a proposal changes: a `ChangeList`, or one line of words. Since 2026-12-08 it is drawn at the foot of the card, under the facts and costs and under a line, on any variant (it was directly under the name). On the slim proposal it is directly under the top line, as before. |
| `foot` | node | none | The last thing on the card, under the Cost Summary (and under `changes`, if both are passed), behind a thin line: a `ProposalFoot` on a proposal, a `ProposalList` on an original. On any variant. Left out, nothing is drawn and the card is as before. New on 2026-12-16. |
| `facts` | `Fact[]` | none | The facts, on a panel at the left under the line. A fact can carry an `action`. **Left out or empty, no facts box is drawn and no room is kept for it:** the Cost Summary is alone and takes the full width. Since the decision of 2026-12-10 ("A, remove it") the client page passes none: the Booking Team has its own line (`bookingTeam`) and the Assigned Agent is not on the card. Optional since 2026-12-05. |
| `costTitle` | string | none | "Cost Summary". |
| `costs` | `Fact[]` | none | The cost lines, in two columns. Left out or empty, there is no cost block. |
| `costFolds` | boolean | `false` | The Cost Summary folds: its heading row is a FoldToggle and the cost lines start folded away. Each card keeps its own state. It needs `costTitle`: with none there is no row to press, and the summary is drawn open as before. New on 2026-12-10. |
| `costFigure` | `CostFigure`: `{ label: string; value: node }` | none | With `costFolds`: the one figure in the heading row, for example `{ label: 'Sell Price', value: '$57,840.00' }`. Drawn while folded only (lead's judgment; see above), set exactly as the title since 2026-12-10, fifth pass. Left out, the row holds the title and the arrow. Ignored without `costFolds`. New on 2026-12-10. |
| `state` | `'dragging' \| 'lifted'` | none | The looks while dragging. |
| `landing` | `'before' \| 'after'` | none | Draws the landing-place line. |
| `landingLabel` | string | none | The words on the landing-place line. |
| `tailContinues` | boolean | `false` | On a proposal: another proposal of the same parent follows, so the tail runs on down. |
| `ref` | ref to the outer `div` | none | For the page to measure while dragging. |
| `label` | node | none | Older: something before the name. New work uses `tags`. |
| `className` | string | none | Goes on the outer box. |

`ItineraryCardHandle`: `label` (required: its name for a screen reader, what it moves and how), `ref`, and any button handler (`onPointerDown`, `onKeyDown` and so on). The page does the moving.

`ItineraryCards`: `label` (the list's name), `children` (one `li` per card), `ref`, `className`. It sets the gap between cards, which the tail and the landing line are measured from.

`ChangeList`, from `@ds/components/ItineraryCard/ChangeList.tsx`

| Property | Type | Default | Description |
|---|---|---|---|
| `title` | string | required | The line above the rows, for example "Changes from Japan for Christmas". |
| `icon` | `IconName` | none | An icon before the title, by its name in the Icon set: `branch` on a proposal. The card draws it small, in the kit's orange (`--color-orange`; owner, 2026-12-10, ledger F-60; until then the icon colour). A screen reader does not meet it. Left out, the title is as it was. New on 2026-12-10. |
| `rows` | `ChangeListRow[]`: `{ label: string; from?: string; to: string; difference?: string }[]` | required | One row per thing that changed, and only those. `label`: what changed. `from`: the old value; left out for a stay added or removed. `to`: the new value, or with no `from` the whole of the change ("added Benesse House Naoshima"). `difference`: how far apart the two are ("+$14,200.00"). With no rows, nothing is drawn, the title included. |
| `wasWord` | string | required | The word a screen reader hears before an old value ("was"). Not seen. |
| `nowWord` | string | required | The word a screen reader hears before a new value ("now"). Not seen. |
| `className` | string | none | Goes on the outer box. |

Since 2026-12-08, third pass, it has two states, folded and open, and keeps them itself: there is no prop for it, and it starts folded each time it is drawn. It also exports the type `ChangeListRow`.

`ChangeRows`, from `@ds/components/ItineraryCard/ChangeRows.tsx` (since 2026-12-14)

| Property | Type | Default | Description |
|---|---|---|---|
| `rows` | `ChangeListRow[]` | required | As on ChangeList. With no rows, nothing is drawn. |
| `wasWord` | string | required | As on ChangeList. |
| `nowWord` | string | required | As on ChangeList. |
| `narrow` | boolean | `false` | The form for a narrow column (see "Variants"). Left out, the rows are as on a card. |
| `id` | string | none | Goes on the list. Not for showing and hiding: that id goes on the box round it. |
| `aria-label` | string | none | The list's name for a screen reader, when no words on the page name it. |
| `aria-labelledby` | string | none | The id of the words on the page that name it. |
| `className` | string | none | Goes on the list. |

It is a list only: no title, no fold, no state. The caller shows and hides it, by putting it in a plain box with `hidden`; the list has a layout of its own and would not obey `hidden` itself. The type `ChangeListRow` is here now, and `ChangeList.tsx` still exports it, so nothing that takes it from there has to change.

`ProposalFoot`, from `@ds/components/ItineraryCard/ProposalFoot.tsx` (since 2026-12-16)

| Property | Type | Default | Description |
|---|---|---|---|
| `relation` | string | required | The page's word before the original: "Proposal for", or "Made from" on a proposal that is now the lead. |
| `originalPhoto` | node | none | The original's picture: an `img` with an empty `alt`. The part sizes, rounds and crops it. Left out, there is no picture. |
| `originalName` | string | required | The original's name. Drawn underlined. |
| `originalReference` | string | none | The original's booking reference. |
| `originalState` | node | none | The original's state when it is cancelled or inactive: the word, or a Status holding it. |
| `goToWords` | string | required | The action's words: "Go to Original". |
| `direction` | `'up' \| 'down'` | required | Where the original is in the list from this card; sets the arrow. The page works it out, and passes it again when the order changes. |
| `onGoTo` | `() => void` | required | Called when the link is pressed. The page scrolls to the original, puts the focus on it and draws its outline. |
| `goToLabel` | string | none | The link's name for a screen reader, in place of the words that are seen. |
| `summary` | string | required | What changed, in a few words: "2 more nights, +$7,080.00". |
| `summaryNote` | string | none | The muted words after it: "on $50,760.00". |
| `showLabel` | string | none | Unseen words read before the summary while the rows are closed: "See Changes" (the client page's words since 2026-12-17, spec 007, row C13; "Show what changed" until then). The part adds ": ". |
| `hideLabel` | string | none | The same while the rows are open: "Hide Changes" ("Hide what changed" until 2026-12-17). |
| `rows` | `ChangeListRow[]` | required | The before-and-after rows, as on ChangeList. With none, the summary is plain words and nothing opens. |
| `wasWord` | string | required | As on ChangeList ("was"). |
| `nowWord` | string | required | As on ChangeList ("now"). |
| `rowsLabel` | string | none | The rows' name for a screen reader. Left out, the summary's words name them. |
| `openRequest` | number or string | none | Opens the rows from outside: each new value opens them. A value present at the first draw opens them too. Left out, the rows start closed. |
| `className` | string | none | Goes on the outer box. |

It keeps its open state itself, as ChangeList does.

`ProposalList`, from `@ds/components/ItineraryCard/ProposalList.tsx` (since 2026-12-16)

| Property | Type | Default | Description |
|---|---|---|---|
| `groups` | `ProposalListGroup[]`: `{ heading: string; items: ProposalListItem[] }[]` | required | The groups, in the order to draw them. With none, nothing is drawn. |
| `onGoTo` | `(id: string) => void` | required | Called with the item's `id` when its button is pressed. The page does the going. |
| `className` | string | none | Goes on the outer box. |

A `ProposalListItem` is `{ id: string; photo?: node; name: string; detail?: string; direction: 'up' \| 'down'; label?: string }`. `id`: what `onGoTo` is called with. `photo`: an `img` with an empty `alt`. `name`: the proposal's name, on one line. `detail`: the muted line under it, already written out ("Quoted · 881221 · 2 more nights · +$7,080.00"). `direction`: where the proposal is from this card. `label`: the button's name for a screen reader, in place of the name and the line. The file also exports the types `ProposalListItem`, `ProposalListGroup` and `ProposalListProps`.

Changed on 2026-12-23, second change of that day (owner; ledger F-94; spec 010). No prop was added, removed, renamed or changed. `inactiveLabel` is drawn as a Tag/Grey where it was a Tag/Outline. Tag has one more value for `variant`, `'grey'`; the values that were there (`outline`, `solid`, `label`, `favorite`) and Status's `tone` and `pill` work as before, with the new colours. The type check passes with no change in `app/` (`npx tsc -p tsconfig.app.json --noEmit`, from `app/`).

Changed on 2026-12-17 (owner; ledger F-78; spec 006, Revision 3, rows R12 and R13). No prop of ProposalFoot or ProposalList was added, removed, renamed or changed: only the size of their words, in the style file. See "Changed on 2026-12-17: the words of the foot row and of the list at 12 px" above.

Changed on 2026-12-17 (owner; ledger F-75; spec 006, Revision 2, row R8). One prop was added, `favorite`. No prop was removed, renamed or changed, and no token was added for the card (Tag/Favorite, on Tag's page, has one). ProposalFoot, ProposalList, ChangeList and ChangeRows were not touched. `npx tsc -b` and `npm run lint`, from `app/`, are both clean. What uses these files today: one screen, the client page; it does not pass `favorite` yet, so it draws as before.

Changed on 2026-12-23 (owner; ledger F-89; spec 008, section 10). One prop was added, `conflict`. No prop was removed, renamed or changed, and no token was added.

Changed on 2026-12-16 (owner; spec 006). Added: the card's `foot` prop, and the two parts above. No prop of the card, of ChangeList or of ChangeRows was removed, renamed or changed, and ChangeList and ChangeRows were not touched. Four tokens were added (the two small pictures' widths and shapes). `npx tsc -b` and `oxlint`, from `app/`, are both clean. What uses these files today: one screen, the client page; it passes no `foot` yet, so it draws as before.

Changed on 2026-12-14 (owner; ledger F-71; spec 005, Revision 2). One part was added, `ChangeRows`. No prop of the card or of ChangeList was added, removed or renamed. One token was added, `--size-change-label-narrow` (60). `npx tsc -b` and `oxlint`, from `app/`, are both clean. What uses these files: one screen, the client page (`ItineraryList.tsx` draws the card and the ChangeList; `changelog.ts` and `Changelog.tsx` take the type `ChangeListRow`).

- **One table.** ChangeList draws its rows through ChangeRows. Two holders were added to a row's markup, round the arrow with the new value and round those two with the difference. On a card they take no part in the layout (`display: contents`); only the narrow form uses them.
- **The card, measured before and after** on the client page: the Japan proposal, at windows of 1280, 1440 and 1920 px, with its changes folded, open, faded and folded again, and with the list narrowed to 620, 480, 360 and 300 px. The card's size and fill, and the place, size, colour and type of every part of its table, are the same. At 1440 px the card is 246 px tall folded and 342.4 open.

Changed on 2026-12-10, sixth pass (owner; ledger F-65; spec 004, section 8). No prop and no token was added, removed or changed; the page passes what it passed. Checked without running the app: `tsc -b` and `oxlint`, from `app/`, both clean. What uses this file: one screen, the client page (`app/src/screens/ClientPage/ItineraryList.tsx`), and the samples on the components page. The page's own CSS names none of the classes that changed, and it finds a card's controls by id, not by their order: **the page needs no change.**

- **The markup.** The status and actions (`.ds-itinerary-card__aside`) moved from beside the name's column into it. A new box, `.ds-itinerary-card__top` (row 1), holds the name with its tags and, after it, the status and actions. The four lines follow it in the column, as before.
- **The styles.** Row 1 is a row that can wrap; the name takes the room the group leaves and keeps at least `--ds-itinerary-card-name-min` (156 px, three tiles; the keeper's pick, see "Known gaps"). The group is still 32 px tall and centred on the name's row; with lines under row 1 the 4 px it stands below that row is taken back, so the dates start 4 px under the name's row, where they did.
- **What the client page will see on a wide card: nothing moved.** Compared on the components page with the page as it was, at a card 1150 px wide: every sample has the same height and every part the same place, to a tenth of a pixel, but the two with the long amber status, which are 21.6 px shorter (their stays now fit on one line). Measured: the middle of the name's row, of the status and of the buttons are all 27 px from the card's top; the grip is level with them (0 px off); a proposal's tail still comes in level with the name (0 px off); the lines are 23.6 px apart, top to top (19.6 of line and 4 of room), and start where the name starts (0 px off).
- **What it will see on its narrowest cards** (718 px by its stylesheet, at 1440 with the changelog open; reckoned): one row with "Quoted", "Confirmed" and "Cancelled"; a card 209 px tall with a picture 180 × 118.4, where it was 289 to 311 px tall with a picture up to 180 × 220 (the lines were squeezed into 208 to 239 px beside the group). With the long amber status the group is under the name and the card is 241 to 263 px tall; before, the picture was a strip there, 91.5 × 244.3.
- **Keyboard and reading order changed with the markup:** the eye, Edit and More now come before the Booking Team's Edit; the status is read after the name. See "Accessibility".
- **Not changed, and measured the same before and after:** the handle and its strip; the chip on the picture (6 px from the top and the right); the Cost Summary's fold and the ChangeList's; the slim proposal (70.8 px tall); the tail and its run-on; the landing line; the dragged bar as the page builds it (four cases, to a tenth of a pixel); a card with no picture and one with the older tile; the faded looks.
- **Checked with the Slop Patterns tool** (the changed rules, without their notes): nothing flagged.

Changed on 2026-12-10, fifth pass (owner; ledger F-63 and F-64). No prop, no markup and no token of the card was added, removed or changed. In `ItineraryCard.css` one declaration was added to one rule, one rule lost four declarations, and one rule and two faded lines were taken out. Checked without running the app: `npx tsc -b` and `oxlint`, from `app/`, both clean. What uses this file: one screen, the client page (`app/src/screens/ClientPage/ItineraryList.tsx`), and the samples on the components page. The page's own CSS names none of the classes that changed.

- **The picture's height (F-63).** `.ds-itinerary-card__thumbnail` is now stretched to the height of the line it shares with the name's column (`align-self: stretch`). Its width rules and its 9 : 5 ratio are as they were; the ratio is now its least height, not its height.
- **What the client page will see:** on a card with the four lines, the picture is 18.4 px taller (118.4, was 100) and ends level with the Booking Team line (measured: 0 px apart at the top and at the foot). The card is no taller: 209 px with a folded summary, as before. Where the stays take two lines the picture is 140. On a narrower card it is taller still, and in two bands of width a narrow strip: see "The thumbnail on a narrowing card".
- **The proposal:** as an Option: 180 × 118.4 at its full width. Its tail still comes in level with the middle of its name (measured: 0 px off).
- **Not changed:** the chip on the picture (still 6 px from its top and right, measured on a taller and a narrowed picture), a faded picture (60%), the older tile, a card with no picture, the slim proposal, and the older samples with three lines, whose words are shorter than the picture: there it is still 180 × 100.
- **The folded figure (F-64).** `.ds-itinerary-card__cost-figure` no longer sets a size, a weight, a line height or a letter spacing, and the rule that gave the amount the text colour and weight 500 (`.ds-itinerary-card__cost-figure-value`) is gone, with the two lines that named it among the faded rules. The figure now takes all of these from the heading it sits in. The two spans are still in the markup.
- **What the client page will see:** in every folded Cost Summary, "Sell Price $…" or "Invoiced $…" is smaller (12 px, was 14), its name a step heavier (500, was 400), and its amount lighter in colour (muted, was the text colour): all the same as the words "Cost Summary". Measured: the title, the name and the amount have one size, weight, line height, letter spacing and colour and stand on one line; the row is 19.6 px tall and the folded panel 39.6, as before; the title does not move when the summary opens. The opened summary is unchanged.
- **Faded:** the figure is as the title there too, so its amount is at 500 (it was 400). The rule "no value is heavier than regular" no longer names it: it is part of the heading now.

Changed on 2026-12-10, fourth pass (owner: "Make the icon orange, like in the top plan details."; ledger F-60). One colour changed, in one rule of `ItineraryCard.css` (`.ds-change-list__title-words > .ds-icon`): the icon before a ChangeList's title went from `--color-icon` (#928272) to `--color-orange` (#FF6E00). No prop, no markup and no token was added, removed or changed. Checked without running anything: `npx tsc -b` and `oxlint`, from `app/`. What uses this rule: one screen, the client page (`app/src/screens/ClientPage/ItineraryList.tsx`, one place: the proposal card's ChangeList, which passes `icon="branch"`), and the samples on the components page. What else uses `--color-orange`: TopBar's Client Details block, as a fill; it is not changed.

- **What the client page will see:** the branch icon on every proposal's "Changes from …" heading turns orange, on a live card and on a faded one, with nothing for the builder to do. Its size, its place and the 6 px after it are as they were.
- **The colour belongs to the place, not to the drawing.** Any icon passed as a ChangeList's `icon` is drawn orange; only `branch` is passed today. The `branch` icon drawn anywhere else is in the colour of the words around it, as every icon is.
- **Faded:** no rule was added. No faded rule names this icon, so it keeps the orange, as the warning icon keeps its amber and a status dot its tone.
- **Hover:** unchanged. The title row's hover changes the words and the arrow, not this icon.
- **No other icon changed:** the calendar, the place pin, the people icon and the arrow between two values are still in the icon colour; the warning icon is still amber.

Changed on 2026-12-10, third pass (owner: "Yes, go ahead" and "B, darker amber"; ledger F-59; spec 004, section 6). One optional field was added to the type `Stay`: `notConfirmed`. Nothing was removed or renamed. One token was added, `--color-icon-warning`; no existing token was changed. One icon was added, `warning`. The app compiles unchanged (`npx tsc -b`, and `oxlint` on the two folders, both clean). What uses this file: one screen, the client page (`app/src/screens/ClientPage/ItineraryList.tsx`), which passes a `flag` on a stay that is not confirmed today.

- **`notConfirmed` on a stay:** described under "A stay that is not confirmed" above. New markup on every stay in a list: the name's `span` has a class of its own (`ds-itinerary-card__stay-name`); it looks as it did. On a stay that is not confirmed, the `li` has one more class, and after the name come the unseen words and the icon.
- **`flag` on a stay:** unchanged, and still drawn after the name (and after the icon, if a page passed both). Kept so that the client page, which passes it today, is not broken.
- **Faded:** no rule was added. The name is muted with every other; the icon keeps its amber.

**What the client page will see before the builder changes it:** nothing. It still passes its Flag, and the card still draws it.

**What the builder passes to finish spec 004, section 6:** `{ name, notConfirmed: 'not confirmed' }` in place of `{ name, flag: <Flag tone="amber">Not confirmed</Flag> }`. The page then no longer uses Flag. No page CSS is needed.

Changed on 2026-12-10, second pass (owner: "A, remove it"; ledger F-58; spec 004, section 5). One prop was added, optional: `bookingTeam`. The card also exports the type `BookingTeam`. Nothing was removed or renamed, no token was added or changed, and the app compiles unchanged (`npx tsc -b` and `oxlint`, both clean; run from `app/`). What uses this file: one screen, the client page (`app/src/screens/ClientPage/ItineraryList.tsx`, three places: a lead or option card, a proposal card, and the bar that follows the pointer while dragging; `changelog.ts` takes only a type from `ChangeList.tsx`).

- **`bookingTeam`:** described under "The Booking Team line" above. New markup when it is given: one more `div.ds-itinerary-card__line` after the stays line. Without it the markup is exactly as it was.
- **No facts, no facts box:** nothing was changed in the code for this. A card passed no `facts` (or an empty list) has drawn no facts panel since 2026-12-05; the Cost Summary then fills the line. Measured on the components page at a card 1150 px wide: the line and its room start 10 px under the top part; the Cost Summary is the only thing under it, 1088 px wide (the full width inside the card), 39.6 px tall folded and 96.8 open, in its two columns. There is no empty box and no gap where the facts were.
- **Slim proposal:** a proposal that is given `bookingTeam` is no longer slim.
- **Faded:** nothing was added. The names take the card's muted colour with every other word; the label and "None yet" are already in it; the action is untouched.

**What the client page will see before the builder changes it:** nothing. It passes no `bookingTeam`, and still passes its two facts, so it still draws the facts box.

**What the builder passes to finish spec 004, section 5** (the card does the rest; no page CSS is needed, and the page's own `cp-none` rule can go):

- no `facts` at all;
- `bookingTeam={{ label: 'Booking Team', names: team.join(', ') }}` when there are names;
- `bookingTeam={{ label: 'Booking Team', noneWords: 'None yet', action: <Button variant="text" aria-label="Edit booking team for …">Edit</Button> }}` when there are none.

Changed on 2026-12-10 (owner: "Yes, go ahead"; spec 004). Six props were added, all optional: on the card `travelers`, `costFolds`, `costFigure`, `photoChip`, `photoChipLabel`; on `ChangeList`, `icon`. The card also exports the type `CostFigure`. Nothing was removed or renamed, no token was added or changed, and the app compiles unchanged (`npx tsc -b` and `oxlint`, both clean). What uses these two files: one screen, the client page (`app/src/screens/ClientPage/ItineraryList.tsx`, three places: a lead or option card, a proposal card, and the bar that follows the pointer while dragging; `changelog.ts` takes only the type `ChangeListRow`).

- **`travelers`:** a new line between the dates and the stays, built as those two are: the people icon (small, in the icon colour), 6 px, the words at 14 / 400 in the text colour. With one line of stays the name's column is 94.8 px tall beside the 100 px picture (measured).
- **`costFolds`, `costFigure`:** described under "The Cost Summary that folds" above. The card now holds a little state of its own (open or folded), as a ChangeList does. New markup when `costFolds` is set: the heading holds the FoldToggle, and the cost lines sit in a plain box that `hidden` hides. Without `costFolds` the markup is exactly as it was. Measured: folded, the panel is 39.6 px tall beside facts of 65.2 (two facts); open, both are 96.8. A card with two facts and a folded summary is 216 px tall; with the four facts and the open summary of before it was 269.
- **`icon` on ChangeList:** with it, the title's words are wrapped with the icon in one box inside the FoldToggle; without it the markup is exactly as it was.
- **`photoChip`, `photoChipLabel`:** described under "The chip on the picture" above. New markup on every card with a `photo`: the picture now sits in a box of its own (`div.ds-itinerary-card__picture`) inside the thumbnail, so the picture can fade and the chip not. The thumbnail looks exactly as it did: the Sand 80 seen before a picture loads moved to that box with the picture.
- **Faded:** the opacity is on the picture's box, not on the whole thumbnail. The figure's amount turns muted and to weight 400 with every other value.
- **Slim proposal:** a proposal that is given `travelers` is no longer slim.

**The polish pass (spec 004, section 4), inside existing tokens. Every change:**

1. **The first line of a name is always as tall as a tag (24 px),** whether or not a tag is on it. Until now a name with no tag had a row about 3 px shorter (this page's own earlier figure; not measured again before the change), so on a card with no tag the dates line started about 3 px higher than on its neighbours and the grip sat about 1.5 px low of the name. On the client page the options carry no tag since 2026-12-05, so every option card is affected: its dates, travelers and stays lines start about 3 px lower. A second line of a long name is not changed. Measured after: the name's row is 24 px on cards with a tag and without.
2. **The status and the actions are centred on the name's row,** as the grip is. The group is now always 32 px tall (the height of an action button) and starts 4 px above the row; until now it started level with the row's top, so the status and the icons sat 4 px lower than the name. Measured after, from the card's top edge: the centre of the name's row, of the status, of the first action and of the grip are all at 27 px. The round buttons now begin 4 px above the picture's top; they have no fill at rest, and on hover their Sand 80 circle shows there. Where a narrow card drops the group under the name and the stays, it is 4 px closer to them (4 px between, was 8).

Nothing else was changed: not the gaps between the lines (4), not the room above and below the panels (10), not the card's padding (14), not the type of any existing part.

**What the client page will see before the builder changes it:** the two polish changes, on every card; and nothing else. Its stand-in chip (a Tag inside `photo`) is drawn where it was and still fades with the picture.

**What the builder passes to finish spec 004** (the card does the rest; no page CSS is needed for any of it):

- `travelers={itinerary.travelers}`, and Travelers out of `facts`.
- `costFolds`, and `costFigure={{ label, value }}` with the name and the amount the spec picks, or no `costFigure` when there is no figure.
- `photo={<img src={url} alt="" />}` alone, `photoChip={<Tag variant="outline">{reference}</Tag>}` and `photoChipLabel` with the words "Booking Reference". The page's `cp-card-ref` wrapper and its CSS can then go.
- `icon="branch"` on the proposal's `ChangeList`.

Changed on 2026-12-08, second pass (the thumbnail and the full proposal). No prop was added, removed or renamed, and the app compiles unchanged (`npx tsc -b`, run from `app/`). Two new tokens, both the owner's: `--size-thumbnail` (180) and `--ratio-thumbnail` (9 / 5). What the same props draw changed:

- **`photo`:** from the 52 px square tile to the wide thumbnail, 180 × 100 where the card has room. New markup: `div.ds-itinerary-card__thumbnail` holding the page's `img`. It works on every variant and both forms of a card with facts or without.
- **`tile`:** now only the older tile with its icon; ignored when a `photo` is given. Before, `photo` alone drew the tile.
- **`changes`:** from directly under the name to the foot of the card, under the facts and costs, under a line. In the markup it is now the last thing in the card, so a screen reader meets it last. The 4 px that a ChangeList had above it when it sat under the name are gone; under its line it has the 10 px the facts have under theirs.
- **Slim:** a proposal that is given a `photo` is no longer slim, whatever else it is given: it has the full card's room (14) and its changes under a line.
- **Faded:** the thumbnail fades to 60%, as the tile did.
- **Everything else a proposal draws was already there:** dates, stays, status, actions, facts, costs, `inactive` and `inactiveLabel` all worked on the `proposal` variant before this pass and were not changed. Its indent, its tail and its lack of a handle are as they were.
- **What the client page will see before the builder changes it:** nothing. It passes no `photo`, and its proposals pass no dates, stays, facts or costs, so they stay slim, with their ChangeList where it was. Seen on the components page (the slim sample measures the same); the client page itself was not looked at.
- **What the client page will see once it passes `photo`:** every name, dates line and stays line starts 192 px further right (the thumbnail's 180 and the 12 gap); each card's top part is at least 100 px tall (it was about 71), so a card is about 29 px taller. On a narrower card the thumbnail and the top line behave as in "The thumbnail on a narrowing card" above; what that means at the page's own widths is under "Known gaps".

Changed on 2026-12-08. No prop was added, removed or renamed, and the app compiles unchanged (`npx tsc -b` and `npm run lint`, run from `app/`). One thing a faded card draws changed:

- **The status dot keeps its own tone.** Until now a faded card turned every status dot to the neutral sand with no ring. It now leaves the dot's colour alone: red for Cancelled, green, amber, and sand for a neutral status as on any card. The ring is still taken off: the change list names the dot's colour only, and whether the ring should come back is a question for the owner (known gaps). Nothing else about the fade changed. On the client page this shows on every faded card whose status is not neutral: the cancelled itinerary in Claire Whitman Cape Town (red), and any Confirmed or not-confirmed card the eye makes inactive (green, amber).

Changed on 2026-12-05, third pass (second audit). One prop was added (`inactiveLabel`); nothing was removed or renamed, and the app compiles unchanged (`npx tsc -b`):

- **Cost Summary:** `--size-card-cost` from 420 to 464, measured (see tokens.css). Names and amounts never wrap; the block falls to one column when narrower than 464 (Facts, `--ds-facts-column-min`, which the card sets). The facts and the Cost Summary now stack on a card under 804 px (was 760). Measured on the client page: at 1280 × 800 and 1440 × 900 with the changelog open they stack (cards 612 and 772 wide); at 1280 and 1440 folded and at 1920 either way they stand side by side, the Cost Summary at 464. No name or amount wraps at any of the six.
- **ChangeList:** from one grid of five columns to rows that wrap (a new inner `span.ds-change-list__change`). No value wraps; the difference follows the new value; a row too narrow stacks. Japan's Dates row is one line at all six page sizes; tried by narrowing the list, it stacks cleanly from a card about 560 wide down to 300, with no value broken.
- **Slim proposal:** the ChangeList moved from beside the status and actions to under the whole top line (in the markup it is now after the top line, not inside it). The table is the card's width less its padding (818 px at 1280, was 545). It starts 12 px under the name's row (was 8), because the actions, 32 tall, now sit above it.
- **Faded:** by colour, not opacity, as in the table above. The rules that brought a focused part back to full strength are gone: nothing with focus is faded now. The rule that gave a lifted faded card a solid fill is gone: the fill is always solid.

Changed on 2026-12-05, second pass. One thing was added (`ChangeList`); no prop of the card was added, removed or renamed, and the app compiles unchanged:

- **New part: `ChangeList`**, with its styles in `ItineraryCard.css` (class names start `ds-change-list`).
- **The `changes` place:** from a `p` to a `div`, so it can hold the table. A line of words passed to it is drawn as before.
- **Proposal, how far it is set in:** `--size-proposal-indent` from 70 to 32, the width of the handle strip. The token's value changed; only this card reads it. Every proposal on the page moves 38 px to the left and is 38 px wider.
- **Proposal, the gap above it:** from 4 to 6 (`--space-1-5`), so the tail is seen leaving its parent before it bends. Picked by the keeper as the lead's brief asked ("pick the step"); 4 and 8 are the steps on either side.
- **The tail:** it still starts under the middle of the handle strip. Its level part is now 16 px long (it was 54), it rounds the same 10 px corner, and it comes in level with the middle of the proposal's name (24 px under the top of a slim proposal, 28 on the full form), not 40 px down.
- **Faded:** the actions (the eye, Edit Itinerary, More) are no longer faded. Everything else is, as before.
- **New class on the outer box of a slim proposal:** `ds-itinerary-card-wrap--slim`, so the tail knows where the name is.

Changed on 2026-12-05, all by adding; no prop was removed or renamed, and the app compiles unchanged:

- New props: `inactive` (boolean) and `tile` (boolean). `dates` and `facts` went from required to optional.
- Faded: `inactive` on any variant. New token `--opacity-inactive` (0.6, TEMPORARY).
- The picture tile: from always drawn to drawn only with `tile` or a `photo`. A page that passes neither loses the tile, and the name moves 64 px to the left (the tile's 52 and the 12 gap).
- Lead and Option with no `handle`: from no strip at all to the strip in its own colour, empty. The card's content moves 32 px to the right, to where it is on a card with a handle.
- Proposal: the slim form, taken when there are no dates, stays, facts or costs.
- `Inactive` variant: unchanged, and no longer used by the page.

Changed on 2026-12-04: no prop was added, removed or renamed. What changed is what the same props draw:

- Lead: the strip from Green soft to solid dark green, the grip from dark green to white; the focus ring on that strip is white.
- Option: the strip from Sand 80 to Sand 40, its hover from Sand 40 to Sand 20.
- The grip: from the middle of the card's height to the top, on the centre line of the name's row.
- Proposal: the gap above it from 10 to 4; set in 70, not 40; the tail from Sand 40 to #928272; the card from white to the page colour, its panels from the page colour to white; the "changes" line moved from under the top line to directly under the name.
- Inactive: an empty strip on the left; the card on the page colour with white panels; the name in the muted text colour.
- The facts and the Cost Summary: side by side down to a card about 760 wide (was about 1,048); the Cost Summary 420 wide wherever they are side by side.
- New names the card reads: `--color-on-handle-lead`, `--size-card-cost`, `--size-card-facts-min`, and, through Facts, `--size-facts-label`.

Changed on 2026-12-03, all by adding: `variant`, `tags`, `photo`, `status`, `handle`, `changes`, `state`, `landing`, `landingLabel`, `tailContinues`, `ref`; `stays` now also takes a list. Nothing was removed, so the app compiles unchanged. Two things a screen will notice: the outermost element is now a `div` around the `article` (a `className` lands on the `div`), and the status is no longer one of the facts but has its own place.

### States

| State | Visual | Behavior |
|---|---|---|
| Default | Lead and Option: white, 1 px line, no shadow. Proposal (full or slim), since 2026-12-08, third pass: the same as an Option. Inactive: the page colour, 1 px line, no shadow. | |
| Hover, or focus inside | The edge turns green at 30%. No shadow. | |
| Favorite (`favorite`; since 2026-12-17) | The 1 px edge in the kit's orange, in place of the grey line. Everything else as the variant draws it. | Not a control. Set by the page on the top card of a list. |
| Favorite, hover or focus inside | The edge stays orange; it does not turn green. | |
| In conflict (`conflict`; since 2026-12-23) | A 2 px edge in the kit's amber, in place of the 1 px line: the card's own line and 1 px round the outside of it. Everything else as the variant draws it; nothing moves. | Not a control. Set by the page on each of the cards confirmed for the same dates. Its words are read out after the name and tags. |
| In conflict, hover or focus inside | The edge stays amber; it does not turn green. | |
| In conflict and favorite | Amber, not orange. | |
| Handle hover | Option: the strip turns Sand 20 and the grip to the text colour. Lead: the strip turns to the kit's Green hover (#1C454B); the grip stays white. | The pointer shows a grabbing hand. |
| Handle focus | Option: a 2 px dark green outline at the inside edge of the strip. Lead: a 2 px white outline, 2 px inside the strip's edge so the green shows all round it. | Keyboard focus only. |
| No handle (Lead, Option) | The strip in its own colour, with no grip. | Not a control: it cannot be pressed or reached, and a screen reader does not meet it. |
| Faded (`inactive`) | By colour: every word muted, values at 400, quiet strip and grip. The chips are not faded since 2026-12-23: the status in its pill and the tags keep their full colours. The actions at full strength. | Every control still answers a press. Nothing is taken out of the tab order. |
| Faded, with `inactiveLabel` | A Tag/Grey, the grey chip, after the name's tags, at full colour. | |
| Faded and favorite | The orange edge faded by the same figure as a faded card's grey edge (60%); as painted, #FEA664. It stays so under the pointer and with the focus inside. A Tag/Favorite on it keeps its fill, its edge, its orange star and, since 2026-12-23, its words, as every chip does. | |
| Faded and in conflict | Both px of the amber edge faded by the same figure (60%); as painted, #E5C070 and #E3BE70. The fill is the faded tint, #FDFAF5. It stays so under the pointer and with the focus inside. | |
| Faded, handle hover | Lead: the strip turns the kit's hover of Green soft (#A0AEAF), the grip the text colour. Option: Sand 20, the grip the text colour. | |
| Faded, handle focus | Lead and Option alike: a 2 px dark green ring at the strip's inside edge (the white ring of an active Lead would not show on Green soft). | Keyboard focus only. |
| Faded, hover or focus on an action | As on a card that is not faded: the action was never faded. | |
| Faded, menu open | The More action and its open menu are at full strength, as they are when it is closed. | |
| Faded and dragged | The card left in its place is dimmed to 50%, on top of its quiet colours. | Set by the page, as for any card. |
| Slim proposal | Name, tags, what it changes (a ChangeList), status, actions. | Takes the form by itself when given no picture, dates, stays, facts or costs; there is no prop for it. Kept, not for new work. |
| With a picture (`photo`) | The thumbnail before the name, 180 px wide and as tall as the name's column beside it (180 × 118.4 with the four lines; since 2026-12-10, fifth pass), never shorter than 9 : 5 (180 × 100); 10 corners; the picture cropped to fill it. | Not a control: it cannot be pressed or reached. |
| With a picture, narrower card | Since 2026-12-10, sixth pass: the name wraps beside the status and actions, down to 156 px; then the status and actions go under the name, at the right, above the dates. The thumbnail stays 180 wide and is as tall as the column all the while. On a card from 461 down to 372 px it narrows, down to 90 px, still as tall as the column (a tall strip); under 372 px the column goes under the thumbnail, which is then 180 × 100. | Follows the card's own width, how wide its status and actions are, and how many lines the words take. |
| With a picture, faded | The picture at 60%. A chip on it (`photoChip`) is not see-through and, since 2026-12-23, not faded: it keeps its sand fill, its edge and its words. | |
| With a chip (`photoChip`), PROVISIONAL | The page's Tag/Outline on the top right corner of the picture, 6 px in. | Not a control: it cannot be pressed or reached. Not drawn on a card with no `photo`. |
| With `travelers` | A line under the dates: the people icon, then the words. | Not a control. |
| A stay that is not confirmed (`notConfirmed`) | Its name in the muted text colour; 6 px on, the small warning icon in amber; then the comma. | Not a control: it cannot be pressed or reached, and nothing shows on hover. A screen reader hears the page's words after the name. |
| A stay that is not confirmed, faded card | The name muted as every name is; the icon in its amber. | The icon is the only thing that marks the stay to the eye. |
| A stay that is not confirmed, narrow card | The stays wrap between stays as before. On a line too narrow for the name and the icon, the icon goes under the name. | |
| A stay with the older `flag` | The Flag after the name, as before 2026-12-10. | Not for new work. |
| With `bookingTeam`, names | A line under the stays: the people icon, the label muted, 6 px, the names in the text colour. | Not a control. Wraps as a sentence when it does not fit. |
| With `bookingTeam`, names and an action | The same, and the page's Button/Text 4 px after the last word. The line stays 19.6 px tall. | The button is the page's: its hover (a Sand 80 fill), its 2 px dark green focus ring and its press are Button's own. |
| With `bookingTeam`, no one on it | The label, then the page's `noneWords` ("None yet") in the muted text colour, then the action if there is one. | |
| With `bookingTeam`, a label and nothing else | No line. | A label alone is not drawn. |
| With `bookingTeam`, faded card | Label, names and "None yet" all in the muted colour; only the 6 px sets the label apart. The action at full strength. | The action still answers a press. |
| No facts | No facts panel and no room for one. The Cost Summary is alone under the line, the full width of the card. Folded it is one row, 39.6 px tall; open, 96.8, in two columns. | Nothing stacks at any width: there is nothing beside it. |
| No facts and no costs | Nothing under the top part: no line, no room. | |
| Cost Summary, folded (`costFolds`) | The panel holds only its heading row: "Cost Summary", the one figure if the page gave one, and the arrow pointing down. The panel is about 40 px tall, at the top of the row it shares with the facts. | How it starts, every time. The cost lines are `hidden`: not seen, not read out, not reachable. Pressing the heading row opens it. |
| Cost Summary, folded, with a figure | Since 2026-12-10, fifth pass: the figure's name and its amount are set as the title, 12 / 500 in the muted text colour. Nothing in the row is heavier or darker than the words "Cost Summary". | Part of the heading row's button; not a control of its own. |
| Cost Summary, open | The four lines under the heading row, in their two columns. The arrow points up. The figure is not in the row (lead's judgment). | Pressing the heading row folds it. The state is the card's own and is lost when the card is taken off the page. |
| Cost Summary, heading row hover | The title, the figure (its name and, since 2026-12-10, fifth pass, its amount) and the arrow turn to the text colour (FoldToggle's own hover). | The pointer shows a hand. |
| Cost Summary, heading row focus | A 2 px dark green ring, 2 px out from the row; it stays inside the panel's padding. | Keyboard focus only. |
| Cost Summary, no figure | The row holds the title and the arrow. | |
| Cost Summary, folded, narrow panel | The figure goes under the title, at the right; the row is two lines tall. | Since 2026-12-10, fifth pass, on a card about 352 px wide or less (measured); at 360, where it went under before, the smaller figure fits beside the title. |
| Cost Summary, folded, faded card | Title, figure and arrow in the muted colour; the figure's name and amount at the title's weight, 500 (since 2026-12-10, fifth pass; until then the amount was at 400). | Still opens and folds. |
| `costFolds` with no `costTitle` | Drawn open, with no heading, as before. | There is nothing to press, so it does not fold. |
| ChangeList, with `icon` | The small icon before the title's words, in the kit's orange (`--color-orange`, #FF6E00) since the fourth pass of 2026-12-10. It keeps that colour on hover and on a faded card. | Part of the title row's button; not a control of its own. |
| Picture not loaded yet, or failed | The thumbnail's shape in Sand 80, empty. | The browser's own; nothing is retried. |
| With `changes`, folded | At the foot, under the facts and costs, under a 1 px line: only the ChangeList's title row, its arrow pointing down. 10 px above the row, the card's own 14 under it. | How every ChangeList starts. The rows are `hidden`: not seen, not read out, not reachable. Pressing the title row opens it. |
| With `changes`, open | The rows under the title, 6 px below it. The arrow points up. | Pressing the title row folds it. The state is the ChangeList's own and is lost when the card is taken off the page. A line of words passed as `changes` does not fold. |
| ChangeList, a row with no old value | The name, then the new value across the columns after it. No arrow. | |
| ChangeList, no rows | Nothing is drawn. | |
| ChangeRows, narrow, in 254 px or more | Every change stands beside its name, on one line or two. | In the stand-in font, which is narrower, from about 235 px. |
| ChangeRows, narrow, down to 230 px | A row whose longest unbroken part no longer fits beside the name goes under it, as on a card: "Dates", the old dates, then the arrow and the new dates. The other rows stay beside their names. At 230 the price difference has a line of its own. | Tried down to 200 px: nothing is cut off or runs out of the column. |
| ChangeList on a narrow card | A row that does not fit on one line stacks: its name, then the whole change under it. On a card too narrow even for that, the change breaks between its parts (after the arrow, before the difference), never inside a value. | |
| Inactive variant (older) | The empty strip is not a control: it cannot be pressed or reached. | |
| Dragged, lifted, landing place | See above. | Set by the page. |
| No stays | The stays line is left out. | |
| No picture | Nothing is drawn before the name. The default. | |
| Older tile (`tile`, no `photo`) | The 52 px square with the picture icon. | |
| No costs | The facts take the full width. | |
| Narrow (a card under 804 px), with facts | The Cost Summary drops under the facts and each takes the full width. | Follows the card's own width, not the window's. |
| Very narrow (a card under about 526 px) | The Cost Summary falls to one column. | |
| Loading | Use Skeleton in its place. | |

### Accessibility

- **Role:** an `article` named by the itinerary's name, so a screen reader can jump from card to card. The name is a real heading. `ItineraryCards` is a list, so the count of cards is read.
- **Keyboard:** Tab reaches the handle, then the actions in the order the page passes them (the eye, Edit, More), then the action on the Booking Team line when there is one, then any action on a fact, then the Cost Summary's heading row. **Since 2026-12-10, sixth pass, that is the order they are seen in:** the status and actions are in row 1, before the lines, in the markup too (until then Tab went to the Booking Team's action first). A faded card is the same: nothing leaves the tab order. A strip with no handle is not reached. The handle is a button; the page gives it the arrow keys that move the card, and the handle's `label` must say so ("Move Botswana Adventure. Drag it, or use the up and down arrow keys.").
- **The picture is decoration.** The itinerary's name is beside it, so the page gives the `img` an empty `alt` and a screen reader passes over it. The card does not hide the thumbnail itself: a picture given real `alt` words would be read, before the name. Nothing about an itinerary is told by its picture alone.
- **Reading order:** the chip on the picture when there is one (since 2026-12-10; the picture comes first in the card), the name and tags, the status, the actions, the dates, the travelers, the stays, the Booking Team, the facts, the costs, and last what a proposal changes. Since 2026-12-10, sixth pass, the status and actions are read straight after the name (until then, after the Booking Team). Until 2026-12-08 the changes came straight after the name.
- **The Cost Summary's fold (2026-12-10):** the heading is a real heading, one level under the name, and inside it the row is a real `button` (FoldToggle) with `aria-expanded` and `aria-controls`; the id it names is made per card (`useId`). Tab reaches it after the facts; Enter or Space opens and folds. Folded, the cost lines are `hidden`. The button's name is the title and, while folded, the figure: "Cost Summary: Invoiced $12,690.00" (the colon is in the markup and is not seen); open, it is "Cost Summary". So the figure is part of the heading's words while folded. It answers a press over 44 px of height: the row is 19.6 px, so about 12 px above and below it, which is the panel's own 10 px of padding and 2 px beyond; nothing else that can be pressed is there, side by side or stacked (by calculation). Open, it reaches about 12 px over the first cost lines, which are not controls.
- **The fifth pass of 2026-12-10 changed nothing a screen reader or a keyboard meets.** The taller picture is still decoration with an empty `alt`. The folded figure is still read with the title, "Cost Summary: Sell Price $39,950.00"; only its look changed. Its amount is now the smallest and lightest amount on the card, 12 px at 4.95 : 1 on its panel: over the 4.5 that text needs, by 0.45.
- **The travelers line (2026-12-10):** the people icon is hidden from a screen reader, as the calendar and the pin are; the line is read as its words alone ("2 Adults, 2 Children"). The word "Travelers" is not read, as "Dates" is not.
- **A stay that is not confirmed (2026-12-10, third pass):** the warning icon is hidden from a screen reader; the words the page passes (`notConfirmed`) are in the markup after the name and are not seen, so the stay is read as "Benesse House Naoshima, not confirmed". **Not colour alone:** the stay is marked by the icon's shape, a triangle with an exclamation mark, as well as by the name's lighter colour and the icon's amber; the card's Status says the count in words. What the eye does not get is the word: nothing seen says "not confirmed", by the owner's decision ("No words needed: the status chip at the top says how many"). There is no hover tip.
- **Contrast of a stay that is not confirmed, by calculation from the token values.** Text needs 4.5 : 1; a mark needs 3 : 1.
  - **On the white card:** the lighter name, #76695C, 5.32 : 1; the names beside it, #070606, 20.24 : 1; the lighter name against a normal one, 3.80 : 1 (how far apart the two read; not a figure any rule asks for). The warning icon, #B78415, 3.32 : 1.
  - **On a faded card** (fill #FDFBFB): every name, this one included, #76695C, 5.16 : 1; the warning icon 3.22 : 1.
  - **For comparison, not used:** the kit's amber #D59918 as the icon would be 2.50 : 1 on the card and 2.43 : 1 faded; the kit's Text muted #928272 as the name would be 3.71 : 1 and 3.60 : 1. Both fail, which is why neither is used.
- **The Booking Team line (2026-12-10, second pass):** the people icon is hidden from a screen reader. The line is read as "Booking Team: Test agent Three, Test agent Two"; with no one, "Booking Team: None yet". The colon is in the markup and is not seen. Unlike the dates and the travelers, this line says its own name, because nothing else would tell its names from the travelers. The action is the page's button and must carry its own full name ("Edit booking team for Japan for Christmas"): "Edit" alone, on a card that has another Edit, says nothing. The label is told from the names by coming first and, to the eye, by its muted colour and the 6 px after it; on a faded card by the 6 px alone.
- **The Booking Team's action, touch target, measured (2026-12-10):** the button is drawn 32 px tall (41 px wide for "Edit") and answers a press over 44 × 44. On a card that keeps its status and actions on the top line (the samples 700 px wide and wider; at 612 px, the one with "Quoted") its press area ends about 5 px above the press area of the Cost Summary's heading row, and nothing else that can be pressed is near it. **Where the status and actions have dropped under the lines it is too close to them:** see "Known gaps".
- **Contrast of the Booking Team line, by calculation from the token values.** Text needs 4.5 : 1; a mark needs 3 : 1.
  - **On the white card:** the names, #070606, 20.24 : 1; the label and "None yet", #76695C, 5.32 : 1; the people icon, #928272, 3.71 : 1; the words of the action, dark green #123438, 13.34 : 1, and 11.36 : 1 on the button's Sand 80 hover fill; its dark green focus ring against the card 13.34 : 1.
  - **On a faded card** (fill #FDFBFB): the label, the names and "None yet", all #76695C, 5.16 : 1; the people icon 3.60 : 1; the action's words 12.94 : 1.
- **The chip on the picture (2026-12-10):** it holds only the reference. `photoChipLabel` puts the words "Booking Reference" before it for a screen reader; they are not seen. Without it a screen reader hears a bare number before the itinerary's name. The chip is not a control.
- **The icon before a ChangeList's title (2026-12-10):** hidden from a screen reader. It adds nothing a word does not say: the title already reads "Changes from [parent]".
- **The orange of that icon is under the contrast a mark needs: an accepted exception (owner, 2026-12-10; ledger F-60).** `--color-orange` #FF6E00, by calculation from the token values: **2.81 : 1 on the white card** and **2.72 : 1 on a faded card** (fill #FDFBFB), where a mark needs 3 : 1. The owner accepted the figure on the white card with the colour: the icon is decoration, and the words beside it ("Changes from [parent]", 20.24 : 1; 5.16 : 1 on a faded card) carry the meaning, as does the "Proposal" tag. Someone who cannot make the icon out loses nothing. The icon must never be the only sign of anything. On the page colour (the Inactive variant, which no page uses) it would be 2.61 : 1. Until this pass it was #928272: 3.71 : 1 on the white card, 3.60 : 1 on a faded one.
- **Touch targets after the polish of 2026-12-10, by calculation:** the round action buttons are drawn 32 px and answer over 44; moved 4 px up, their press areas begin 5 px under the card's top edge, still inside the card.
- **Contrast of what is new on 2026-12-10, by calculation from the token values.** Text needs 4.5 : 1; a mark or a part needs 3 : 1.
  - **The folding Cost Summary, on its panel (the page colour #F9F6F4):** the title and the figure, its name and its amount, #76695C, 4.95 : 1 (text needs 4.5; since the fifth pass of 2026-12-10 the amount is in this colour too, at 12 / 500; until then it was #070606, 18.81 : 1, at 14 / 500); the arrow, #76695C, 4.95 : 1; on hover all of them #070606, 18.81 : 1; the dark green focus ring 12.40 : 1.
  - **The travelers line:** its words on the white card 20.24 : 1; the people icon, #928272, 3.71 : 1.
  - **The chip (Tag/Outline; the Sand chip since 2026-12-23):** its word on its sand pill, 17.23 : 1. Its edge against the pill, 1.25 : 1, decoration. The pill against the picture cannot be given: it depends on the picture. (Until 2026-12-23: dark green on a white pill, 13.34 : 1, with a Sand 40 edge, 1.66 : 1.)
  - **The branch mark,** #928272 on the white card: 3.71 : 1. (Until the fourth pass of that day. It is now orange, 2.81 : 1: the accepted exception above.)
  - **On a faded card** (fill #FDFBFB, panels #F9F6F4): the travelers words, #76695C, 5.16 : 1; the people icon, #928272, 3.60 : 1 (the branch mark was the same until the fourth pass of that day; it is now orange, 2.72 : 1: the accepted exception above); the title, the figure (name and amount) and the arrow on the panel 4.95 : 1; the chip's word, #070606 on its sand pill #F0ECE9, 17.23 : 1 (since 2026-12-23 the chip is the Sand chip and keeps its full colours on a faded card; until then #76695C on its white pill, 5.32 : 1); the focus ring on the panel 12.40 : 1.
- **Screen reader:** the grip, the calendar, the place pin, the people icon, the warning icon and the picture icon are hidden. The landing-place line is hidden too: the page must say where the card will land, or has landed, in words (a live message).
- **ChangeList, the fold (2026-12-08, third pass):** the title row is a real `button` (FoldToggle) with `aria-expanded` and `aria-controls`; the id it names is made per ChangeList (`useId`), so two cards never share one. Tab reaches it; Enter or Space opens and folds. Folded, the rows are `hidden`. It answers a press over 44 px of height: about 14 px above and below the 17 px row, which stays inside the card when folded and reaches about 8 px over the first row (not a control) when open. The title is a `p`, as it was, not a heading.
- **Contrast of a proposal since 2026-12-08, third pass, by calculation from the token values.** They are an Option's figures. On the white card: the text colour #070606 (the name, the ChangeList's title and its arrow, new values) 20.24 : 1; the muted #76695C (names, old values) 5.32 : 1; the icon colour #928272 (the arrow between two values) 3.71 : 1; the dark green focus ring around the title row 13.34 : 1. On its panels, the page colour: text 18.81 : 1, fact names 4.95 : 1. Faded, on #FDFBFB: every word #76695C 5.16 : 1, the focus ring 12.94 : 1. (Since 2026-12-23 the chips' words are excepted: the status in its pill and the tags keep their own colours on a faded card; their figures are under "The chips on a card".) The line above the title, Sand 80 on white, 1.17 : 1, and the panels against the card 1.08 : 1, as decoration. The figures further down "on a proposal's page colour" and "on a faded proposal" are from before this pass.
- **ChangeList:** a list named by its title, so a screen reader says the title and the count of changes. Nothing in it takes focus but its title row. The arrow is hidden from a screen reader. Each row is read as one sentence: "Sell Price: was $50,760.00, now $57,840.00, +$7,080.00"; a row with no old value as "Stays: added Benesse House Naoshima". The words "was" and "now" come from the page (`wasWord`, `nowWord`); they and the colon and commas are in the markup and are not seen. An old and a new value are told apart by their place and by those words, not by colour or weight alone.
- **Not colour alone:** the lead is told by where it is (first) and by the "Lead" tag the page puts after its name, not only by its green strip. A proposal is told by its "Proposal" tag and its place, not only by the indent or its fill. A status is always a word.
- **Faded is not the only sign of inactive.** With `inactiveLabel` the card shows and reads the word after the name. Without it the card does not say "inactive" to a screen reader, and a fade cannot be heard. Either way, the page must say it on the control that switches it: the eye's name ("Make Botswana Adventure active"), or `aria-pressed` on a button with a name that does not change. Use one of the two, not both: a name that changes and a pressed state together read as "Make … active, pressed".
- **Touch target:** the handle is drawn 32 px wide and the full height of the card; it answers a press over 44 px of width, the extra reaching out to the left of the card. Edit Itinerary and the More button are drawn 32 px and answer over 44 px of height.
- **Contrast of what is new on 2026-12-08, second pass, by calculation from the token values** (nothing new is text). The line above what a proposal changes, Sand 80: 1.09 : 1 on a proposal's page colour, 1.17 : 1 on a white card, 1.14 : 1 on a faded white card. It is the same line, at the same figures, as the one above the facts; it is decoration, and the table's title under it (18.81 : 1) says what the block is. The empty thumbnail's Sand 80 against the card: 1.17 : 1 on white, 1.09 : 1 on a proposal; faded, 1.08 and 1.05. The words of the ChangeList at the foot are on the same fills as before, so their figures below stand. A real picture's contrast against the card cannot be given: it depends on the picture.
- **ChangeRows (2026-12-14):** a list, read out row by row as a ChangeList's is: "Nights: was 12 Nights, now 14 Nights". Nothing in it takes focus, so it has no keyboard behaviour, focus state or touch target of its own; the button that opens it belongs to the caller, which gives that button `aria-expanded` and `aria-controls`. Give the list a name with `aria-label` or `aria-labelledby`. Contrast, by calculation from the token values (the text is 12 px, so it needs 4.5; the arrow is a mark and needs 3): on the white panel, new value and difference 20.24 : 1, name and old value 5.32 : 1, arrow 3.71 : 1; on a To Do card, the page colour, 18.81, 4.95 and 3.45.
- **Contrast of a ChangeList, measured (2026-12-05),** on a proposal's page colour: the title and the new value, and the difference, 18.81 : 1. The name of what changed and the old value, #76695C, 4.95 : 1 (needs 4.5). The arrow, #928272, 3.45 : 1 (a mark, needs 3). On a white card they would be 20.24, 5.32 and 3.71.
- **Contrast of the actions on a faded card, measured (2026-12-05, second pass).** They are at full strength; what is behind them is the faded card. The eye and the three dots, #928272: 3.61 : 1 on a faded white card, 3.45 : 1 on a faded proposal, 3.16 : 1 on their own hover fill (a part needs 3; faded they were 2.01). The words "Edit Itinerary", dark green on Green soft: 9.07 : 1, and 5.82 : 1 on hover (faded they were 3.12). The focus ring, dark green: 12.96 : 1 against a faded white card, 12.40 : 1 against a faded proposal. As decoration: the fill of Edit Itinerary against the faded card 1.43 : 1.
- **Contrast of a faded card, measured on screen (2026-12-05, third pass), by colour.** Read from the rendered page and the components page; no opacity on any word. The faded white card's fill is #FDFBFB (white mixed 60% with the page colour); a faded proposal's is the page colour #F9F6F4.
  - **Every word, #76695C:** on a faded Lead or Option card (the name, the region label, the dates, the stays) 5.17 : 1; on its facts and Cost Summary panel (fact names, values, the Cost Summary heading) 4.95 : 1; on a faded proposal (the name, the ChangeList's title, names, old values, new values and differences) 4.95 : 1. All pass 4.5. Since 2026-12-23 the chips' words are not among them: they keep their own colours (figures under "The chips on a card"). Until then: in a tag's white pill ("Lead", "Proposal", "Inactive") 5.32 : 1, and the status word in its Sand 80 pill 4.53 : 1, the lowest. A Flag's words on the amber fill 4.83 : 1, by calculation (no flag on a faded card was on screen).
  - **Parts (need 3):** the grip on the Lead's Green soft strip 3.62 : 1, on an Option's Sand 80 strip 4.53 : 1; on hover the text colour on #A0AEAF 8.83 : 1. The dark green focus ring on Green soft 9.07 : 1, on its hover 5.82 : 1, against the faded card 12.96 : 1. The dates and stays icons, #928272 on the faded card, 3.61 : 1. The ChangeList's arrow 3.45 : 1. The eye and the three dots 3.61 : 1 (white card), 3.45 : 1 (proposal), as before.
  - **Below 3, as decoration:** the Lead's quiet strip against the card 1.43 : 1, an Option's 1.14 : 1; the pale chips' fills against the faded card, 1.07 to 1.46 : 1 (figures under "The chips on a card"; until 2026-12-23, white tag pills at 1.03 and a neutral status dot at 1.70 in its pill). The tail is still faded by opacity, 1.97 : 1, as before.
  - **Until 2026-12-23, when the dot left the pill** (the status is now a chip in its tone's colour; see "The chips on a card"). **The status dot in its own tone (2026-12-08), by calculation, against its Sand 80 pill:** red 4.15 : 1, green 2.47 : 1, amber 2.13 : 1, neutral 1.70 : 1. These are the figures of the same dots on a card that is not faded: the pill is not faded. The pill against the faded white card is 1.14 : 1. Green, amber and neutral are below 3; the dot is never the only sign, the word beside it says the status (4.53 : 1).
  - The fact's "Edit" action stays dark green, 12.40 : 1.
- **The favorite's orange edge (2026-12-17):** not announced, and never the only sign: the Tag/Favorite the page passes says "Favorite". Measured from the token values: 2.81 : 1 against the white card, 2.61 : 1 against the page colour, both under the 3 : 1 a part needs; faded, 1.88 : 1 and 1.80 : 1. See "The favorite's orange edge" above.
- **The amber edge of a card in conflict (2026-12-23):** never the only sign: it is twice as wide as any other edge, and the page's words are read out after the card's name and tags. Measured from the token values: 2.32 : 1 against the page colour, 2.44 : 1 against the card's own fill, which since later that day is a very light yellow (2.50 : 1 against the white card before it), both under the 3 : 1 a mark needs; 1.12 : 1 against the favorite's orange. On that fill text is 19.76 : 1 and muted text 5.20 : 1. The full tables and the ways out are under "In conflict" above.
- **A strip with no handle, measured:** the same fills as with a handle. Lead 13.34 : 1 against the card, 12.40 : 1 against the page. Option 1.66 : 1 and 1.54 : 1, decoration as before.
- **Contrast, measured (2026-12-04):**
  - Lead and Option, on Paper: name and values 20.24 : 1; on the page-coloured panel 18.81 : 1. Fact names and the Cost Summary heading, #76695C on the panel 4.95 : 1. The dates and stays icons, #928272 on Paper 3.71 : 1.
  - Proposal and Inactive, on the page colour: text 18.81 : 1; on the white panel 20.24 : 1. Fact names, #76695C on the white panel 5.32 : 1. The Inactive name, #76695C on Page 4.95 : 1 (it is 18 px at weight 400, so it needs 4.5). The dates and stays icons, #928272 on Page 3.45 : 1.
  - The Lead strip, dark green: 13.34 : 1 against the card, 12.40 : 1 against the page, 8.05 : 1 against an Option's strip. Its white grip 13.34 : 1; on hover 10.49 : 1. Its white focus ring 13.34 : 1, on hover 10.49 : 1.
  - The Option grip, #76695C on Sand 40 3.21 : 1 (a grip is not text and needs 3); on hover, the text colour on Sand 20 10.14 : 1. Its dark green focus ring on Sand 40 8.05 : 1, on Sand 20 6.69 : 1.
  - The tail, #928272 on Page 3.45 : 1 (a line needs 3).
  - The picture icon, #928272 on Sand 80 3.16 : 1. White on the landing pill 13.34 : 1.
- **Below the minimum, as decoration:** the Option strip against the card 1.66 : 1 and against the page 1.54 : 1 (it was 1.17 and 1.09); the hover of a strip against the strip at rest, 1.27 : 1 for the Lead and 1.20 : 1 for an Option, where the pointer also turns to a grabbing hand; the card's 1 px line against the page colour 1.26 : 1, which is all that marks the edge of a Proposal or an Inactive card; the hover edge (green at 30%) 1.82 : 1 on Paper, 1.80 : 1 on Page; a panel against its card 1.08 : 1 either way round; the picture tile (Sand 80) against the page colour 1.09 : 1; and the status pill's fill against the page colour, which since 2026-12-23 depends on the status: "Quoted" (Sand 80) 1.09 : 1, "Confirmed" 1.13 : 1, "1 of 4 stays not confirmed" 1.02 : 1, "Cancelled" 1.23 : 1. None of these is the only sign of anything, as the line above says.

### Do and don't

| Do | Don't |
|---|---|
| Put every card of one opportunity in `ItineraryCards`, one `li` each. | Give a proposal a handle: the card will not draw it. |
| Pass `inactive` to an itinerary that was made inactive. Keep its variant, its handle and its place. Since 2026-12-08 a proposal has an eye of its own (spec 002, row 11c): pass it `inactive` for itself, not for its parent. | Use `variant="inactive"` in new work, or move a faded card somewhere else. |
| Pass the Booking Reference as `photoChip`, a Tag/Outline, with `photoChipLabel="Booking Reference"`. PROVISIONAL until O-99 is answered. | Put the chip inside `photo`, or place it with the page's CSS: on a faded card it would go see-through with the picture. Or count on the chip on a card with no picture: it is not drawn there. |
| Pass the travelers as `travelers`. | Leave Travelers among the facts as well: it would be on the card twice. |
| Pass the Booking Team as `bookingTeam`, with its label and its names written out; with no one on it, pass `noneWords` and no `names`. Pass no `facts` (the client page, since 2026-12-10). | Leave Booking Team among the facts as well. Or write "None yet" into `names`: it would be drawn as a name, in the text colour. Or mute it with the page's CSS: the card does that. |
| Give the Booking Team's action its full name for a screen reader ("Edit booking team for Japan for Christmas"). | Pass anything taller than a Button/Text as the action: it is pulled in for a button 32 px tall and would sit over the lines above and below. |
| Set `costFolds` on every card of a list, and pass the one figure as `costFigure={{ label, value }}`. | Write the name and the amount into one string, or pass a figure that is not one of the four cost lines: folded and open must agree. Or hold the fold's state in the page: the card keeps it. |
| Pass a proposal's ChangeList `icon="branch"`. | Leave the icon as the only sign of a proposal: the "Proposal" tag and the title's words say it. |
| Pass every card its picture as `photo={<img src={url} alt="" />}`. | Size, round, crop or fade the picture in the page's CSS: the card does all four. Or give one card of a list a picture and another none: their names would start 192 px apart. |
| Pass a proposal everything an option gets, each with the proposal's own value, and its `changes`. | Copy the parent's values into a proposal, or leave the Sell Price in its costs different from the new Sell Price in its ChangeList. |
| Give the control that switches a card on and off a name that says which way it goes. | Leave the fade as the only sign that an itinerary is inactive. |
| Pass a proposal's changes as a `ChangeList`: one row per thing that changed, and only those. Leave `from` off a stay that was added or removed. | Write "was" or an arrow into a value, or pass a row for something that did not change. |
| Use `ChangeRows` with `narrow` where a page shows the same changes in a narrow column, and pass it the same rows. | Draw the rows again in the page's CSS, or restyle `ds-change-list` there. Or use `ChangeRows` on a card: that is a ChangeList. |
| Put the Sell Price's difference in `difference`, with its sign. | Rely on the heavier weight to say it is a difference: write the sign. |
| Pass only the lists that have something in them. | Pass an empty `facts` list and expect a panel: the block is left out. Or count on the slim form in new work. |
| Put a Tag/Solid "Lead" in the lead's `tags`. | Leave the dark green strip as the only sign of the lead. |
| Set `favorite` on the top card of a list, and put a Tag/Favorite ("Favorite", with the star) in its `tags`. | Leave the orange edge as the only sign of the favorite, or set `favorite` on more than one card of a list. Or draw the orange edge in the page's CSS. |
| Pass `conflict`, with words that name the other itinerary, to every card that is confirmed for the same dates as another confirmed one, and only to those. | Draw the amber edge in the page's own styles, pass `conflict` with words that do not say what the conflict is, or use the amber edge for anything else that needs attention. |
| Put a proposal straight after its parent, and set `tailContinues` on all but the last proposal of that parent. | Show a proposal without its parent above it: the tail would join it to the wrong card. |
| Pass only facts that have a value. | Show an empty fact, or put the status among the facts. |
| Mark a stay that is not confirmed with `notConfirmed`, and give it the words a screen reader should hear ("not confirmed"). Say the count in the card's Status too ("1 of 4 stays not confirmed"). | Pass a Flag on a stay in new work, or both a Flag and `notConfirmed`. Or colour the name or draw the icon in the page: the card does both. Or leave the icon as the only place the count can be learned. |
| Say in words where a dragged card lands. | Rely on the landing line or the dimmed card alone. |
| Pass a proposal a `ProposalFoot` as its `foot`, and its original a `ProposalList` as its `foot`. | Pass a ProposalFoot as `changes`, or pass a proposal both a ChangeList and a ProposalFoot: what changed would be on the card twice. |
| Work out `direction` from where the two cards are in the list, and pass it again when the order changes. | Leave an arrow pointing the wrong way after a drag. |
| Pass `openRequest` a value that changes each time the page goes to that proposal from its original's list (a count will do). | Hold the foot's open state in the page, or try to close it from outside: it has no way to. |
| Give the two buttons names that hold the words that are seen and the booking reference. | Name two proposals with the same name alike. |
| Pass no `foot` to an itinerary with no proposals and no original. | Pass a ProposalList with no groups: the place's line would still be drawn. |
| Draw the outline of the card that was gone to in the page, as the client page does (`data-cp-gone`). | Add a second outline in the page's CSS for these parts, or restyle `ds-proposal-foot` or `ds-proposal-list` there. |

### Code example

```tsx
import { ItineraryCard, ItineraryCardHandle, ItineraryCards } from '@ds/components/ItineraryCard/ItineraryCard.tsx'
import { ChangeList } from '@ds/components/ItineraryCard/ChangeList.tsx'

// SAMPLE content, from spec 002.
<ItineraryCards label="Itineraries">
  <li>
    <ItineraryCard
      variant="lead"
      level={4}
      name="Botswana Adventure"
      tags={<><Tag variant="solid">Lead</Tag><Tag variant="label">Africa</Tag></>}
      photo={<img src={pictureUrl} alt="" />}
      // Since 2026-12-10 (spec 004). PROVISIONAL, open item O-99: the chip's look.
      photoChip={<Tag variant="outline">274567</Tag>}
      photoChipLabel="Booking Reference"
      dates="Mar 12 – Mar 22, 2027 · 10 nights"
      travelers="2 Adults"
      // Since 2026-12-10, second pass (spec 004, section 5): the Booking Team on its own line, and no `facts`.
      bookingTeam={{ label: 'Booking Team', names: 'Test agent Two, Test agent One' }}
      // With no one on the team:
      // bookingTeam={{ label: 'Booking Team', noneWords: 'None yet', action: <Button variant="text" aria-label="Edit booking team for Botswana Adventure">Edit</Button> }}
      costFolds
      costFigure={{ label: 'Invoiced', value: '$7,612.50' }}
      // A stay that is not confirmed (since 2026-12-10, third pass): { name: 'Abu', notConfirmed: 'not confirmed' }.
      // The card draws the lighter name and the amber warning icon; the string is for a screen reader.
      stays={[{ name: 'Abu' }, { name: "Wilderness King's Pool" }, { name: 'Wilderness Little Mombo' }]}
      status={<Status tone="green" pill>Confirmed</Status>}
      handle={<ItineraryCardHandle label="Move Botswana Adventure. Drag it, or use the up and down arrow keys." onPointerDown={startDrag} onKeyDown={moveByKey} />}
      actions={<><Button variant="soft" icon={<Icon name="edit" />} href={editUrl}>Edit Itinerary</Button><Menu ... /></>}
      // No `facts`: no facts box is drawn, and the Cost Summary stands alone at the full width.
      // (`facts` still works: the proposal below passes the four of before 2026-12-10.)
      costTitle="Cost Summary"
      costs={[
        { label: 'Supplier Cost', value: '$24,300.00' },
        { label: 'My Margin', value: '$6,150.00' },
        { label: 'Sell Price', value: '$30,450.00' },
        { label: 'Invoiced', value: '$7,612.50' },
      ]}
    />
  </li>
  <li>
    {/* A proposal: a full itinerary card, each value its own. What it changes is a ChangeList, drawn at the foot. */}
    <ItineraryCard
      variant="proposal"
      level={4}
      name="Botswana Adventure, 4 travelers"
      tags={<Tag variant="outline">Proposal</Tag>}
      photo={<img src={proposalPictureUrl} alt="" />}
      dates="Mar 12 – Mar 22, 2027"
      stays={[{ name: 'Abu' }, { name: "Wilderness King's Pool" }, { name: 'Wilderness Little Mombo' }]}
      status={<Status tone="neutral" pill>Quoted</Status>}
      inactive={proposalIsInactive}
      inactiveLabel="Inactive"
      facts={[
        { label: 'Booking Reference', value: '274568' },
        { label: 'Travelers', value: '4 Adults' },
        { label: 'Nights', value: '10 Nights' },
        { label: 'Booking Team', value: 'Test agent Two, Test agent One' },
      ]}
      costTitle="Cost Summary"
      costs={[
        { label: 'Supplier Cost', value: '$35,632.00' },
        { label: 'My Margin', value: '$9,018.00' },
        { label: 'Sell Price', value: '$44,650.00' },
        { label: 'Invoiced', value: '$0.00' },
      ]}
      changes={
        <ChangeList
          title="Changes from Botswana Adventure"
          icon="branch"
          wasWord="was"
          nowWord="now"
          rows={[
            { label: 'Travelers', from: '2 Adults', to: '4 Adults' },
            // A stay added or removed has no `from`: { label: 'Stays', to: 'added Benesse House Naoshima' }
            { label: 'Sell Price', from: '$30,450.00', to: '$44,650.00', difference: '+$14,200.00' },
          ]}
        />
      }
      actions={<><Button variant="icon" aria-label="Make Botswana Adventure, 4 travelers inactive" onClick={makeInactive}><Icon name="view" /></Button><Button variant="soft" icon={<Icon name="edit" />} href={editUrl}>Edit Itinerary</Button><Menu ... /></>}
    />
  </li>
  <li>
    {/* An option made inactive: faded where it stands. It keeps its handle. */}
    <ItineraryCard
      variant="option"
      inactive
      level={4}
      name="Botswana Adventure, shorter stay"
      photo={<img src={shorterPictureUrl} alt="" />}
      handle={<ItineraryCardHandle label="Move Botswana Adventure, shorter stay. Drag it, or use the up and down arrow keys." />}
      actions={<><Button variant="icon" aria-label="Make Botswana Adventure, shorter stay active" onClick={makeActive}><Icon name="view-off" /></Button>...</>}
      ...
    />
  </li>
</ItineraryCards>
```

The rows on their own, in a narrow column, shown and hidden by a button of the page:

```tsx
import { ChangeRows } from '@ds/components/ItineraryCard/ChangeRows.tsx'

<Button variant="outline" aria-expanded={open} aria-controls={rowsId} onClick={() => setOpen(!open)}>
  {open ? 'Hide Changes' : 'See Changes'}
</Button>
{/* The plain box carries the id and `hidden`. */}
<div id={rowsId} hidden={!open}>
  <ChangeRows narrow rows={rows} wasWord="was" nowWord="now" aria-label="Changes from Japan for Christmas" />
</div>
```

A proposal and its original, each naming the other at its foot (since 2026-12-16). SAMPLE wording, from spec 006:

```tsx
import { ProposalFoot } from '@ds/components/ItineraryCard/ProposalFoot.tsx'
import { ProposalList } from '@ds/components/ItineraryCard/ProposalList.tsx'

// The proposal. It is above its original here, so the arrow points down.
<ItineraryCard
  variant="option"
  level={3}
  name="Japan for Christmas, with Naoshima"
  tags={<Tag>Proposal</Tag>}
  foot={
    <ProposalFoot
      relation="Proposal for"
      originalPhoto={<img src={originalPictureUrl} alt="" />}
      originalName="Japan for Christmas"
      originalReference="881204"
      goToWords="Go to Original"
      direction="down"
      onGoTo={() => goTo(originalId)}
      summary="2 more nights, +$7,080.00"
      summaryNote="on $50,760.00"
      showLabel="See Changes"
      hideLabel="Hide Changes"
      rows={rows}
      wasWord="was"
      nowWord="now"
      openRequest={timesGoneToFromItsOriginal || undefined}
    />
  }
  ...
/>

// The original. Its proposals can be anywhere in the list.
<ItineraryCard
  variant="lead"
  level={3}
  name="Japan for Christmas"
  tags={<Tag variant="solid">Lead</Tag>}
  foot={
    <ProposalList
      groups={[
        {
          heading: '2 open proposals',
          items: [
            { id: 'nao', photo: <img src={naoPictureUrl} alt="" />, name: 'Japan for Christmas, with Naoshima', detail: 'Quoted · 881221 · 2 more nights · +$7,080.00', direction: 'up' },
            { id: 'niseko', photo: <img src={nisekoPictureUrl} alt="" />, name: 'Japan for Christmas, without Niseko', detail: 'Quoted · 881229 · 3 fewer nights · −$9,360.00', direction: 'down' },
          ],
        },
      ]}
      onGoTo={(id) => goTo(id)}
    />
  }
  ...
/>

// The favorite (since 2026-12-17): the orange edge (`favorite`) and the Tag/Favorite with its star.
<ItineraryCard favorite name="South Korea in Winter" tags={<Tag variant="favorite" icon="tabler-star">Favorite</Tag>} ... />

// In conflict (since 2026-12-23): the 2 px amber edge, and the words a screen reader hears.
// SAMPLE wording: the page writes it.
<ItineraryCard conflict="Confirmed for the same dates as Japan for Christmas, with Naoshima" variant="lead" name="Japan for Christmas" ... />
```

### Known gaps

Added on 2026-12-23 (the chips' colours, no dot, unfaded chips): see "Known gaps" under "The chips on a card" above.

Added on 2026-12-17 (`favorite`): see "Known gaps" under "The favorite's orange edge" above.

Added on 2026-12-23 (`conflict`): see "Known gaps" under "In conflict" above.

Added on 2026-12-16 (`foot`, `ProposalFoot`, `ProposalList`): see "Known gaps of the two parts" under "Linked proposals" above.

Added on 2026-12-14 (`ChangeRows`):

- **Picked by the keeper, because neither the brief nor the owner gave it:** in the narrow form, 4 px between rows and 8 px on each side of the arrow (both as on the card); the difference goes to the second line with the new value, not alone; and under about 254 px the Dates row goes under its name, because the new dates with their arrow (186 px in Atyp Display) are wider than what is left beside it.
- **In a row with an old and a new value, neither value ever breaks, as on a card.** One wider than the whole column would run out of it. The longest in the sample, the dates, needs 186 px. Only a stay added or removed wraps.
- **Not heard in a screen reader.** The words are in the markup. Seen in one browser only.

Added on 2026-12-10, sixth pass (row 1: the status and actions on the name's row):

- **What a narrow card does is the keeper's pick, not the owner's choice.** The owner's words settle the wide card: one row, and the four lines stacked under it. For a card too narrow for one row the lead's brief left two ways open (the name wraps, or the status sits under the name inside row 1) and asked for a proposal. Built: both, in that order. The name wraps first, down to 156 px of width; only then do the status and actions go under the name, at the right, above the dates. The ways to change it, each one line in `ItineraryCard.css`:
  - **A. As built.** One row holds down to a card 636 to 755 px wide, by status (the table under "Row 1 and the picture on a narrowing card").
  - **B. The older least width, 208 px (four tiles),** in place of 156 (`--ds-itinerary-card-name-min`). A name never takes more than two lines or so, but one row then needs a card 52 px wider: 708 px with "Confirmed", 704 with "Cancelled", 688 with "Quoted", 807 with the long amber status (measured for the first three in 2 px steps; the same sum gives all four). By the client page's stylesheet its cards are 718 px wide in a 1440 window with the changelog open, less a scrollbar, so "Confirmed" and "Cancelled" would sit on the edge of breaking there. That is why the keeper did not keep 208.
  - **C. The group never goes under the name;** the name wraps as far as its longest word. One row on every card the client page draws, at the cost of names several lines tall beside a long status: the long amber status at 718 px leaves the name about 120 px. Not built and not measured; the 120 is a sum.
  - **D. Under the name, the status at the left and the actions at the right,** in place of both at the right. Not built.
- **156 px is a figure nobody chose.** It is three of the kit's 52 px tiles, written as that sum; the 208 it stands beside (the least width of the name's column beside the picture, unchanged) is four. No token was added; the figure is one line on the card (`--ds-itinerary-card-name-min`).
- **With a wrapped name the status and actions stay level with its first line,** as the grip does, not with the middle of the whole name. The owner's words describe a name on one line, where the two are the same. Keeper's pick.
- **A tag can stand alone on the name's second line.** Seen on the "Confirmed" sample from 711 down to 656 px of card: "Japan for Christmas" on the first line, "Lead" under it. The name runs as text with its tags after its last word, as it always has; not changed.
- **A card whose name wraps is taller than its neighbours:** 252.6 px against 209 on the "Confirmed" sample (two lines), up to 274.1 on the "Provisional hold" sample at 690 px (three lines). A list at one width can so hold cards of different heights, by the length of their names and statuses.
- **The remaining tall strip.** The picture still gives up width before the name's column goes under it, as picked on 2026-12-08, and still keeps the column's height: 179 down to 90 px wide and 288.5 to 357.5 px tall on the samples, on a card from 461 down to 372 px wide. By the client page's stylesheet that is a window under about 915 px wide. It no longer happens at any wider card. The ways out are the same as in the gap of the fifth pass below (A leave it, B the picture never narrows, C a greatest height); B would now only move where the column goes under the picture (to a card about 462 px wide, from 372).
- **Just above that the picture is tall, at its full width:** 180 wide and up to 357.5 px tall on a card 462 to about 500 px wide, because the column beside it is narrow and holds the status and actions as well as the lines. It follows the owner's decision that the picture is as tall as the words (F-63); a greatest height would be a new value.
- **The foot of an action button is level with the top of the dates line** (measured: 0 px), and the status pill ends 3 px above it (4 px since 2026-12-17, by calculation: the pill is 24 px tall, not 26, centred in the same 32 px group; spec 007, row C6). The button's 44 px press area reaches 6 px into the dates line; the dates are not a control, so nothing is pressed by mistake. The room between row 1 and the dates was not changed (4 px under the name's row).
- **The dragged bar of an itinerary with a short name draws its status under the name.** Measured as the page builds the bar (a box as wide as its content): "Japan for New Year" with "Quoted" is 307.3 × 90 px, the status under the name. **It was the same before this pass** (the same figures on the page as it was): the bar is only as wide as the name and the status, which leaves the name less than the least width it asks for. Not changed: it is outside this task. Longer names were measured too and keep one row, the same before and after.
- **Gaps of earlier passes that this pass closes.** "Where the status and actions have dropped under the lines, the Booking Team's action is too close to them" and "Focus goes to the Booking Team's action before the eye, Edit and More" (second pass): the group is no longer under the lines, and it now comes before the lines in the markup. "On a card between about 700 and 823 px wide the dates line can break before nights" (first pass): the lines have the whole column now; on the samples the dates line stays whole down to a card 508 px wide (measured). The first gap of the fifth pass (the tall strip) is narrowed to the one band above.
- **Figures further down this page for where the thumbnail narrows and where the status and actions drop describe the card before this pass.**
- **Measured on this computer, which has the licensed fonts installed** (Athelas and Atyp Display; the page drew with them, not with the stand-ins). The figures for where row 1 breaks were measured a second time with the stand-in fonts forced; both are given. Earlier figures on this page that say "the stand-in fonts" may have been measured the same way; that was not looked into.
- **Seen in a headless browser on the components page only** (Chrome, 1440 wide, the drawn stand-in picture, 2026-12-10), and compared there with the page as it was before this pass. Not seen: the client page, a real photo, a phone, a screen reader, another browser. The client page's card widths are reckoned from its stylesheet; the page was not opened, and the width of its scrollbar is not known.
- **TEMPORARY values this part reads:** the two stand-in fonts (they set every width above on a computer without the licensed ones). No new token.


Added on 2026-12-10, fifth pass (the taller picture, the quieter figure):

- **On a narrowing card the picture becomes a tall narrow strip. A knock-on; not changed; the owner's choice.** Since 2026-12-08 the thumbnail gives up width, down to half (90 px), before the status and actions leave the top line: the keeper's pick of that day, never the owner's. While it kept 9 : 5 that made a small picture (90 × 50). Now it stays as tall as the name's column, which is at its tallest just there, so it is a strip: 171 down to 91 px wide and 222 to 266 px tall, on a card from about 730 to 650 px wide (an Option with a long status), 700 to 620 (a Lead, "Confirmed"), 648 to 568 of its own width (a Proposal); and again from about 460 to 380 after the status has dropped. A sample at 690 px is on the components page. Three ways, none built:
  - **A. Leave it,** as built. The picture always follows the column; the strip shows in those bands of width.
  - **B. The picture never narrows beside the name.** It stays 180 wide, and the status and actions drop about 90 px of card width sooner (near 730, 700 and 648 on the three samples, not 640, 610 and 558). One number in one rule; the second band goes the same way, so the name goes under the picture from about 460, not 372. These widths are by reckoning from where the picture starts to narrow today; B was not built or measured. The picture is then always 180 wide: 180 × 118 on a wide card, up to 180 × 266 on a narrow one, 180 × 100 alone.
  - **C. A greatest height for the picture.** It follows the column up to a height the owner names and stops there, at the top; the words run on under its foot. Needs that value from the owner, and a token for it.
  - **The keeper would pick B:** it is what "keeping its width" says, it takes no new value, and it ends the strip. It moves where the status drops, which the page will show; so it waits for the owner.
- **Which of these widths the client page's cards have was not looked at.** The page was not opened. By reckoning only, from this page's older figures (cards 612 and 772 px wide at 1280 and 1440 with the changelog open, measured 2026-12-05) less the 64 px that two wider column gaps take (16 to 48 each): about 548 and 708. At 708 a Lead is 180 × 244 and a Proposal 180 × 266, at the edge of the strip; at 548 the status has dropped and the picture is 180 × 160 to 205 (all four measured on the components page at those widths). The page's layout has changed since 2026-12-05, so these two widths may be wrong.
- **On a narrower card the picture is taller than it is wide,** even at its full width: up to 180 × 266 on the samples. A wide photo is then cropped to a band from its middle. Where the crop is taken from (the centre, the browser's own) was not chosen, and no real photo was looked at.
- **Pictures in one list can have different heights,** because a card whose stays take two lines has a taller column: 118.4 and 140 on the samples at 1150 px.
- **The least height is the 9 : 5 shape at whatever width the picture has:** 100 px at its full 180, as the lead's brief asks. Where a narrow card has made it narrower the least is lower (50 at 90 wide); that would only show on a card whose words are shorter than that, and no sample is.
- **The figure on a faded card is at weight 500,** as the title is, where every other value on a faded card is at 400. It follows the owner's words ("set like the title: same size, weight"); a faded look for it was not named.
- **The figure keeps figures of one width** (`tabular-nums`), carried over from before; the title has no figures to compare. Not chosen.
- **The heading row's least height still reads the body type** (19.6 px), though both things in it are now 12 px type (16.8 px lines). Kept so the panel's height and the title's place do not change; making the row shorter would be a new choice.
- **Lines further down this page that describe the figure as heavier and in the text colour** (the gaps of the first pass of 2026-12-10) describe it before this pass.
- **Seen in a headless browser only** (Chrome, the components page's hand-shaped markup with the real style files, the stand-in fonts loaded, the drawn 4 : 3 stand-in picture, 2026-12-10). Not seen: the client page, the real component drawn by React, a real photo, Firefox or Safari, a screen at 125%, a phone.
- **TEMPORARY values these parts read:** the two stand-in fonts (they set where lines wrap, so every height above); `--opacity-inactive` on a faded picture. No new token.

Added on 2026-12-10, third pass (a stay that is not confirmed):

- **On a faded card the icon is the only thing that marks the stay,** because every name there is already in the muted colour. A still lighter name would fail as text (#928272 is 3.60 : 1 there). Not changed.
- **The icon keeps its amber on a faded card: the keeper's pick, not the owner's.** The decision names no faded look. It follows the status, which keeps its tone's colour on a faded card (owner, 2026-12-08, for the dot; 2026-12-23, for the whole chip). The other way, the icon in the muted colour with every other mark, is one rule.
- **The lighter name is the same colour as a label.** `--color-text-secondary` is also the colour of the Booking Team's label, of "None yet" and of a fact's name. It is the only existing text colour lighter than the text colour that passes 4.5 : 1, and the lead's brief names it. On the stays line nothing else is in it, so there it reads as "this one is different"; the icon says how.
- **6 px between the name and the icon** is the room a Flag had after a name (the gap already in the rule). Not chosen by the owner for the icon.
- **Nothing seen says the words "not confirmed",** and there is no hover tip: the owner's decision. Someone who does not know the triangle learns the meaning from the Status at the top.
- **On a line too narrow for a long name and its icon, the icon goes under the name by itself,** as a Flag did. Not seen at any width that was tried: at a card 1150 px wide with this status the fourth stay wraps and the icon stays with its name.
- **The amber is only just above the line:** 3.32 : 1 on the card and 3.22 : 1 faded, where a mark needs 3. On the page colour it would be 3.09 : 1 and on Sand 80 2.83 : 1; the stays line is on neither.
- **A stay's older `flag` and the Flag component are kept.** Once the builder passes `notConfirmed`, no screen uses Flag, and `flag` on a stay has no user. Not removed: nobody asked, and the client page passes it today.
- **Seen in a headless browser on the components page only** (Chrome, at 100%, the drawn stand-in picture, 2026-12-10): a live card and a faded card in the card's form since spec 004, and the older card under "Stays". Not seen: the client page, the real component running, a screen at 125%, a phone. Not heard in a screen reader.
- **TEMPORARY values this part reads:** none. (`--color-icon-warning` is the owner's and is not `TEMPORARY`.)

Added on 2026-12-10, second pass (the Booking Team line, no facts box):

- **Where the status and actions have dropped under the lines, the Booking Team's action is too close to them. Measured on the components page (headless browser, 2026-12-10).** The status and actions sit 4 px under the last line once they drop (the polish of this day made it 4; it was 8), and the action's button is 32 px tall on a 19.6 px line, so it reaches about 8 px below its line. On a card 612 px wide (the client page at 1280 with the changelog open) with "Provisional hold", names and Edit: the drawn Edit button and the drawn eye button overlap by 3.8 px, one above the other, and their press areas by 15.8 px. With "None yet" and Edit on the same card the two drawn buttons do not touch (Edit ends 5 px left of the eye), and their press areas overlap in a corner about 2.5 × 15.8 px (by reckoning from the measured places). A card 612 px wide with "Quoted" keeps its status and actions on the top line, and nothing is near the action. On the client page today Edit is shown only on an empty team. Ways out, none built, each a choice for the owner: more room between the rows of the top part, which is 8 px now (`--space-2`): 12 px clears the drawn buttons, 24 px clears the press areas, by reckoning from the measured places; or the action drawn as plain words with no 32 px button around them (a new Button look); or the action somewhere else than the end of the line.
- **Focus goes to the Booking Team's action before the eye, Edit and More,** though those are higher on the card: the name's column comes before the status and actions in the markup, as it must for a narrow card to drop them under. Not changed.
- **`people` is on the card twice,** on the Travelers line and on the Booking Team line. Keeper's pick between the two the lead's brief allowed; `BOOKING_TEAM_ICON` in `ItineraryCard.tsx` switches it off. The Icon set has no other icon for a team, and none was added.
- **Picked by the keeper inside existing tokens, not chosen by the owner:** the label in the muted text colour; 6 px between the label and the names (a word space, as between the name and the amount of the Cost Summary's figure, is the other precedent); the names at weight 400, as the other lines, not 500 as a fact's value; 4 px before the action, as in Facts; "None yet" muted.
- **On a faded card the label and the names are one colour.** Only the 6 px sets them apart. A colon that is seen, or a heavier or lighter weight for one of them, would be a new choice.
- **A long team wraps as a sentence,** and a break can fall inside a name ("Test agent" / "Two") or inside the label. Keeping each name whole would need the names as a list, as the stays are; not asked for. At a card 612 px wide with "Quoted" the label and "None yet" and Edit already take two lines (measured): there the name's column is at its narrowest.
- **The name's column is now taller than the picture** (118.4 px against 100 with one line of stays), so the picture no longer spans the lines beside it and the top part of a card is 18.4 px taller. With the facts box gone a card with a folded summary is 209 px tall; with two facts it was 216. (Since the fifth pass of 2026-12-10 the picture is as tall as the column, so this no longer holds.)
- **The Cost Summary alone is the full width of the card,** up to 1088 px on a card 1150 wide: folded, its title is at the far left and its figure and arrow at the far right; open, its two columns are each half of that (520 px, measured), with a cost's name at the left end of its column and its amount at the right end: 343 px of empty room between "Supplier Cost" and "$31,900.00", where the 464 px panel has about 31. The panel was given one width on 2026-12-04 so that "a cost is never far from its name"; alone, it loses that. This is what the card has always done with no facts, and nobody has chosen it for a card that never has facts. Other ways, none built: the panel keeps its 464 px and the rest of the line is empty; or the panel is the full width and its lines keep to 464 px inside it. A question for the owner.
- **The line above the Cost Summary and the panel under it are now the only things under the top part.** The older gap "The line above the two panels and the panels themselves both separate" is more plainly seen with one panel. Not changed.
- **`facts` and the facts panel's styles are kept,** for the older samples and any page that still passes facts. With the client page passing none, nothing on that page will use them, nor `--size-card-facts-min`. Not removed: nobody asked.
- **Facts pulls its own action by 6 px,** as this line first did; measured here, that made the line 1.8 px taller than its neighbours, so this line pulls by half the button's height instead. A fact's line with an action in it was not measured and may be taller than the lines around it in the same way. Not changed: Facts was not in this task.
- **Seen in a headless browser on the components page only** (Chrome, 1440 wide, the drawn stand-in picture, 2026-12-10): the samples under "Since 2026-12-10" at their own widths, and the two samples with Edit again at 612 and 700 px. Not seen: the client page, the real component running (the samples are hand-shaped markup with the real style files), hover and focus on the action, a screen at 125%, a phone. Not heard in a screen reader.
- **TEMPORARY values this line reads:** the stand-in body font; nothing else.

Added on 2026-12-10 (the travelers line, the folding Cost Summary, the chip, the branch mark, the polish):

- **The chip is PROVISIONAL (open item O-99).** Only its place is built. Its look is the existing Tag/Outline, as the lead's brief says, until the client's screenshot arrives; since 2026-12-23 that tag is the Sand chip (owner: "All sand"; spec 010). One thing the kit's own file shows, for when the look is chosen: the kit draws its tag on a photo as a white pill at 92% with a soft shadow and no edge, 12 px in from the photo's top left corner; this project's Tag has a thin edge in the shadow's place because it was made for a card, where nothing has a shadow (Tag's page; until 2026-12-23 that edge was `--color-tag-edge`, `TEMPORARY`; it is now the Sand chip's own edge, the owner's). Whether a chip on a picture should have the kit's shadow is the owner's choice. Not changed.
- **The chip's 6 px from the corner was not chosen by the owner.** It is what the builder's stand-in used; the kit's own tag on a photo is 12 px in. One token in one rule.
- **A card with no picture shows no chip,** so no Booking Reference at all, now that the reference has left the facts. Every itinerary is meant to have a picture (owner, 2026-12-08), and what a card with none shows is still not decided (the gap of 2026-12-08 below). A question for the owner.
- **A long reference is clipped** by the thumbnail's edge. Six characters measure 62 to 65 px of a picture 180 px wide, and fit on the smallest thumbnail (90 px). Nothing longer was tried.
- **The chip is read before the itinerary's name,** because the picture is first in the card. Moving it after the name for a screen reader only was not built.
- **The figure is passed as a name and an amount, not as one string.** The lead's brief says "the page passes the figure text". Two parts let the card set the amount as amounts are set in the open summary (heavier, in the text colour) and its name muted; one string would be one weight and one colour. If one string is wanted, it is a small change here. (Since the fifth pass of 2026-12-10 the name and the amount are set alike, as the title; the two parts are kept so the page and what a screen reader hears do not change.)
- **The figure shows while folded only: the lead's judgment,** flipped by `COST_FIGURE_WHEN_OPEN` in `ItineraryCard.tsx`. With it on, the row would show the figure above the same line in the summary.
- **Picked by the keeper inside existing tokens, not chosen by the owner:** the figure's type (14 px, as a cost line; name 400 muted, amount 500 in the text colour); a word space between the name and the amount; the folded panel not stretching to the height of the facts beside it (the other way, a stretched panel with the row at its top, leaves an empty panel under the row; a row centred in it would jump on opening); the branch mark at the small size (15 px) with 6 px after it (its colour was the keeper's too, the icon colour, until the owner chose orange on 2026-12-10, ledger F-60), as the icons on the dates and stays lines; the travelers line between the dates and the stays. (The figure's type is the owner's since the fifth pass of 2026-12-10: as the title, 12 / 500, muted.)
- **The two fold arrows on a proposal are not the same colour or in the same place.** The Cost Summary's is in its heading's muted colour and 12 px inside the panel's right edge; the ChangeList's is in the text colour at the card's content edge. Each takes its heading's colour, as FoldToggle does everywhere. Not changed.
- **The folded panel is shorter than the facts beside it** (about 40 px against 65 with two facts). Seen on the components page; whether it reads well on the client page was not looked at.
- **On a faded card the heading row turns to the text colour under the pointer,** as a ChangeList's title does (the gap of 2026-12-08 below). FoldToggle's own hover.
- **Folding is instant;** only the arrow turns. Left to the motion phase. The card gets about 32 px taller when one summary opens (57 px where the facts and the summary are stacked; both measured), and the cards under it move down with no transition.
- **The fold is forgotten when the card is drawn afresh,** as a ChangeList's is. A card that only changes place in its list keeps it, as long as the page keeps its key.
- **On a card between about 700 and 823 px wide the dates line can break before "nights".** There the name's column is at its narrowest (208 to about 240 px) while the thumbnail keeps its full 180, as it has since 2026-12-08, and the dates line is longer now that the page adds the nights. Seen at 772 px (the client page at 1440 with the changelog open): "Mar 12 – Mar 25, 2027 · 13" then "nights". How the top line shares its room is the open question of 2026-12-08 below; a no-break space between the number and "nights" in the page's string would keep the two together. Not changed here.
- **The older figures on this page for where the thumbnail narrows and where the status and actions drop were not measured again.** The polish does not change any width, but the page now passes a round Edit button, not "Edit Itinerary" with words, so the group is narrower than when those were measured.
- **Seen in a headless browser on the components page only** (Chrome, 1440 wide, the drawn stand-in picture, 2026-12-10): the three samples, the open and no-figure samples, the faded sample, and the card at 772 and 360 px. Not seen: the client page, a real photo under the chip, a screen at 125%, a phone, hover and focus, the real component running (the samples are hand-shaped markup with the real style files). Not heard in a screen reader: the fold's name, the chip's hidden words.
- **TEMPORARY values these parts read:** `--opacity-inactive`, the two stand-in fonts, and through FoldToggle `--duration-quick` and `--easing-standard`.

Added on 2026-12-08, third pass (a proposal's colours and the folding changes):

- **On the slim proposal the title row's 44 px press area reaches about 10 px over the bottom of the status and actions above it** (there are only 4 px between them there). The page has not drawn a slim proposal since 2026-12-08, so nothing was changed for it; if the slim form is used again this must be fixed first.
- **On a faded card the title turns from the muted colour to the text colour under the pointer.** That is FoldToggle's own hover. Whether a faded card's title should stay muted is a visual choice and was not made here.
- **On a live card the hover shows only by the pointer,** as FoldToggle's page says: the title is already in the text colour.
- **Folding is instant;** only the arrow turns (`--duration-quick`, `--easing-standard`, both `TEMPORARY`). Left to the motion phase.
- **The fold is forgotten when the card is drawn afresh:** after a reload, and if the page takes the card off and puts it back. A proposal that only changes place in its list keeps it.
- **The room around the folded row is 10 px above (to the line) and 14 px below (the card's own padding).** Both are values the card already had; making them equal would be a new choice.
- **Not looked at in a browser by its maker.** Type-checked only; the samples page is hand-shaped markup with the real style files.

Added on 2026-12-08, second pass (the thumbnail and the full proposal). The card widths in the second and third of these (700, 823, 772, 612 and the thumbnail sizes at them) were measured with the action buttons 4 px apart; since the fourth pass they are 12 px apart, the group is up to 16 px wider, and these figures are older. Not measured again.

- **How the thumbnail gives way on a narrow card was picked by the keeper, not the owner.** The lead's brief says it "must not push the status and action buttons off the top line" and "may shrink but keeps its proportions", and names no figures. Picked: the name's column gives way first, to its 208; then the thumbnail, to half its width (90 × 50); then the status and actions drop. Half is a pick; the old photo box's 88 (`--size-photo`) is the nearest named size. (Since the fifth pass of 2026-12-10 it no longer keeps its proportions while it narrows: it stays as tall as the name's column. See the gaps of that pass at the top of this list.)
- **In one list, thumbnails can be different sizes on cards between about 700 and 823 px wide.** How much the thumbnail must give way depends on how wide that card's status and actions are. Measured on the components page with a list 772 px wide, which is the client page at 1440 with the changelog open: a Lead with "Confirmed" has a thumbnail 161 × 90, an Option with "Provisional hold" 129 × 72, and a Proposal (its card 740) the full 180 × 100. So the pictures, and the names beside them, do not line up from card to card at that width. Two other ways, neither built: the thumbnail keeps 180 always and the status and actions drop sooner (at 772 they would drop on every card); or the thumbnail has one smaller fixed size on a narrow card (needs a figure, and a rule for "narrow" that a token cannot give a container query). A question for the owner.
- **On a card under about 700 px the status and actions are under the top part.** The client page at 1280 with the changelog open has cards 612 px wide (measured there on 2026-12-05). At 612 on the components page every card with a thumbnail has them dropped. Measured there with the picture taken out: at 612 a card with "Confirmed" or "Quoted" keeps them on the top line, and one with "Provisional hold" has already dropped them. So at that width the picture is what moves them, on most cards. No thumbnail size keeps them up there: the name's column (208) and the status and actions alone nearly fill the 550 inside the card.
- **The top part is top-aligned, not centred.** The name starts level with the top of the picture, and the dates and stays end about 29 px above its foot on a card with one line of stays. So the grip and a proposal's tail stay level with the name. Centring the words on the picture was not built; not chosen by the owner.
- **What a card with no picture shows is not decided.** The owner's words are that every itinerary has one. A card given no `photo` draws nothing before the name, so its words start 192 px left of its neighbours'. A stand-in of the thumbnail's size (a fill, an icon) was not built: nobody asked for one.
- **While a picture loads, or if it fails, the thumbnail is an empty Sand 80 box.** The kit names a colour for "behind a photo while it loads", Brown #221F20 (`--color-brown`, used by nothing). It was not used: a near-black box on a pale card, even for a moment, is a look nobody has chosen. A question for the owner.
- **The line above what a proposal changes is faint,** 1.09 : 1 on a proposal, the same as the line above its facts. The lead's brief allowed "a separating line or spacing"; the line was built, to match the one above the facts. Another way, not built: the table on a white panel of its own, like the facts and the Cost Summary. Its names and old values would then start exactly under the fact names and values above (136 and 16 inside the panel's 12), which they miss by 12 px now. A question for the owner.
- **A faded picture is only lighter, not grey.** It is at 60% over the faded card. Whether that reads as "inactive" on a strong photo was not looked at: the sample picture is a flat stand-in.
- **The thumbnail's size was read from a capture, by the lead.** "About 180 × 100" is in spec 002; the keeper did not measure the client's live card.
- **Seen on the components page only, in a headless browser at 1440 wide, with a drawn stand-in picture.** Not seen: the client page, a real photo, a photo of another shape than 4 : 3, a screen at 125%, a phone.
- **The stand-in picture on the components page is drawn, not a photo.** Its three colours (Sand 40, Sand 20, Paper) are written out in that page's script, because a picture cannot read the tokens. It is the page's own, not part of the system.
- **The slim proposal is kept but has no user once the builder passes the full values.** It can be taken out then; not done, because the page still uses it today.

- **Settled for the card on 2026-12-23: a Status in its pill has no dot.** What follows is true only of a Status with no pill, which the page puts on no card. **A faded card's status dot has its colour but not its ring** (2026-12-08). The change list says "status dot colour: turns sand, keeps its own tone" and names nothing else, so the ring is still taken off, as on every faded card since 2026-12-05. To bring the ring back, the one rule left under "The status dot keeps the colour of its own tone" in `ItineraryCard.css` is removed. A question for the owner.

- **Values with no kit source, tagged `TEMPORARY`:** the width of the handle strip (32, the kit's small control size); the width of the Cost Summary block (464 since 2026-12-05, measured to hold "Supplier Cost" and "$100,000.00" per column; 420 before); the width of the facts' name column (136); the landing line's colour (dark green); the dimming of a dragged card (50%).
- **Set by the decision of 2026-12-04 on the lead's judgment, not by the owner in person:** the two strips' fills and hovers, the proposal's fill and tail colour, the Inactive look, and where the two blocks stack. The owner can overrule any of them. Specimen 07 still shows the values from before for the tail, the indent and the Option strip's hover. The proposal's indent is the owner's since 2026-12-05 (32, the handle strip).
- **Picked by the keeper on 2026-12-05 because the lead's brief asked for a pick, not chosen by the owner:** the gap above a proposal (6; it was 4, and 8 is the next step); where the tail comes in (level with the middle of the name); and inside a ChangeList, 6 between the title and the rows, 4 between rows, 8 on each side of the arrow, 16 after the name column, 4 more above the title than a line of words has, and weight 600 for the difference ("heavier" in the brief; 600 is the kit's weight for a total).
- **The arrow in a ChangeList is the letter-like sign "→", not a drawing.** The Icon set has no arrow, and none was added. Whether the stand-in font draws it, or the browser borrows it from another font, was not looked at on screen. If it looks out of place, the way out is an `arrow` icon in the Icon set: a request for the owner.
- **A ChangeList's values do not start under the values of its parent's facts.** They start 152 px in from the card's content edge; the parent's start 164 px in, because the facts are on a panel with 12 of padding. Not asked for; not changed.
- **A ChangeList on a narrow card was looked at on screen on 2026-12-05 (third pass)** by narrowing the list in the browser: rows stack cleanly down to a card 300 wide; no value wraps.
- **A ChangeList was not heard in a screen reader.** The sentence is in the markup; some screen readers may pause between its parts, because each part is its own column.
- **The words of a proposal and its parent line up when both have a picture or neither has,** and both thumbnails are at the same size (see the 2026-12-08 gaps above for when they are not). With a `photo` on one only, the names start 192 px apart; with the older `tile` on one only, 64.
- **The hover of a handle strip is faint:** 1.27 : 1 on the Lead, 1.20 : 1 on an Option. The kit's Green hover is used for the Lead because it is the kit's own hover for solid dark green. The pointer changes too. If the hover must be seen by itself, it needs another sign; not chosen.
- **The quiet colours of a faded card were picked by the keeper, not the owner** (2026-12-05, third pass; the brief said "their quiet colours" and named none): the Lead's strip Green soft, an Option's Sand 80, the grip #76695C, Tag/Solid as the outlined pill (undone on 2026-12-23 by the owner's decision: the chips keep their full colours), the status dot the neutral sand with no ring (the sand was undone on 2026-12-08 by the owner's decision: the dot keeps its tone; "no ring" is still the keeper's, and since 2026-12-23 is for a Status with no pill only), values at 400. Each is an existing token. The fill is still the 60% mix (`--opacity-inactive`, `TEMPORARY`), now solid.
- **Where "Inactive" sits:** after the page's own tags, not straight after the name. Picked by the keeper; the other way round is a one-line change.
- **A red Flag on a faded card would fail:** #76695C on the red flag's fill measures 4.10 : 1. The page puts only amber flags on cards (4.83 : 1). Not changed: no red flag is used there.
- **Until 2026-12-23 the status word in its pill was the closest to the line,** 4.53 : 1 (#76695C on Sand 80). The chips now keep their own words; the lowest figure measured on a faded card is the muted text on its panels, 4.95 : 1.
- **The tail of a faded proposal still fades by opacity** (1.97 : 1, a part needs 3). Not in the brief; not changed.
- **On a faded card the three live controls no longer fall below the minimum.** Since the second pass of 2026-12-05 the eye, Edit Itinerary and More are at full strength.
- **ChangeList: the arrows of two rows no longer line up.** The old values start at one place on every row, but the arrows and new values follow each old value. Keeping them in columns and still letting a row stack would need a fixed break width (a container query cannot read a token), which would break or overflow when a value is longer than planned. The owner may prefer the columns back with a fixed break; not done.
- **A cancelled itinerary's eye is unavailable and is drawn at full strength too,** in the Button's own unavailable look. Not looked at on screen beside the faded card.
- **A faded card that is dragged is at 50%** where it was left, on top of its quiet colours. Not chosen.
- **Nothing moves when a card fades or comes back.** No transition: left to the motion phase. Opacity is one of the two things the kit lets move.
- **The slim proposal's room above and below (10) is not chosen.** The lead's brief of 2026-12-05 says "compact padding" and gives no figure. 10 is the kit's step for "blocks inside a card" and the fact panel's own padding (`--space-2-5`); 8 and 12 are the steps on either side; a full card has 14. The sides stay 14 so a slim and a full proposal start their names at the same place.
- **Where the tail meets the card is reckoned, not looked at on screen.** It comes in level with the middle of the name's row, taken as 24 px tall (the height of a tag): 24 px under the top of a slim proposal, 28 on the full form. A name that wraps onto two lines keeps the tail on its first line. The card's own corner (14) ends above that, so the tail meets a straight edge.
- **The faded fill needs a browser from 2023 or later** (`color-mix()`). In an older one the card keeps its own fill and edge; the words are still muted.
- **The first two passes of 2026-12-05 were not looked at on screen; the third was,** on the client page at 1280, 1440 and 1920, changelog folded and open, and on the components page at 1440.
- **A strip with no handle is not a sign of anything by itself.** It keeps the lead's colour and the line-up; a card that cannot be moved is told apart only by the missing grip.
- **The grip is level with the name when the name's row holds a tag.** It is centred on a row 24 px tall, the height of a tag. A name with no tag at all has a row about 3 px shorter, and the grip would sit about 1.5 px low.
- **The tail's level part is short.** The tail starts under the middle of the handle strip, as before; with the card set in 32 px its level part is 16 px long, 10 of which is the corner. The bend is the whole of it.
- **The 804 px break is worked out, and was seen on screen to hold** (a card 772 wide stacks; 880 does not): 804 less the line (2), the strip (32) and the padding (28) leaves 742; less the gap (10) and the Cost Summary (464) leaves 268 for the facts (`--size-card-facts-min`). A full Proposal has no strip, so it stacks at a card about 774 wide. The slim proposal has nothing to stack.
- **At the narrowest side-by-side width the facts are tight:** the name column takes 136 of the 244 px inside the facts panel, so a long Booking Team wraps onto several lines.
- **No shadow on hover.** The kit's card hover is the green edge "plus" a faint shadow. The rule for this project is that nothing that sits on the page has a shadow, so only the edge is built. `--shadow-card-hover` holds the kit's value, unused. A question for the owner.
- **The line above the two panels and the panels themselves both separate.** Spec 002 asks for "under a line" and for the kit's panel look; built as asked. It may read as one separator too many.
- **The Cost Summary heading** is set as the kit's label (12 / 500, +0.04em) in the muted colour. The kit also has a small capitals label (10 / 500). Not chosen by the owner.
- **The dragging itself is not here.** The card draws the looks; the page moves things. Nothing animates while dragging: left to the motion phase.
- **A long list of stays wraps** onto more lines; nothing is cut off.
- **TEMPORARY values used:** the two stand-in fonts; `--size-handle`, `--size-card-cost`, `--size-facts-label` (through Facts), `--color-landing`, `--opacity-dragged`, `--opacity-inactive`; `--duration-standard` and `--easing-standard`.
