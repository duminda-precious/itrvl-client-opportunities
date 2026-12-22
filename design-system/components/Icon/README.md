## Component: Icon

Added 2026-12-03 for spec 002.

### Why it was added

- **The problem:** spec 002 puts icons on the page: the grip on a card's handle, a calendar before the dates, a place pin before the stays, a picture in an empty picture tile, three dots on a menu button, chevrons on folds, and a plus and a pencil on buttons. Before round 2 the system had no icons at all; Button had an empty `icon` slot.
- **What almost fits:** nothing. The old fold marks were drawn with CSS borders inside Group and ItineraryRow; that cannot draw a calendar.
- **The proposal:** one small component that draws a named line icon in the colour of the words around it.

### Description

A line drawing on a 24-unit grid with a 1.8 line and round ends, as the kit draws its icons (`svg.ic`). It takes the colour of the text it sits in. Since 2026-12-17 every icon has that one line, the ones from Tabler too (eleven then; thirteen since 2026-12-22).

Files: `Icon.tsx`, `Icon.css`.

### Added on 2026-12-22: two more from Tabler, for the changelog

For spec 008, section 3 and "Components used" (the owner agreed to them that day by approving spec 008; which two drawings is the lead's judgment, as the spec marks it).

| Name | In the changelog | Nearest in the system's own set |
|---|---|---|
| `tabler-pencil` | Itinerary edited | `edit`, the kit's pencil on "Edit rooms": a plainer pencil with no line across its top |
| `tabler-credit-card` | Client made payment | none |

- **By adding only.** Two names in `IconName` and two drawings in `Icon.tsx`. No name, prop, token or existing drawing changed; `Icon.css` was not touched. 37 names now.
- **Source:** github.com/tabler/tabler-icons, v3.58.0, `icons/outline/pencil.svg` and `icons/outline/credit-card.svg`, each opened on 2026-12-22 at that tag and copied path by path: two paths for the pencil (its body, and the line across its top), four for the card (its outline, the stripe, a dot and a short line). The same version as the other eleven. Nothing was drawn from memory. No package is installed. The licence is at the foot of this page.
- **Names:** "tabler-", then Tabler's own name, as the others.
- **The line:** the system's 1.8 (`--icon-stroke`), as every icon since 2026-12-17; Tabler's own is 2. The `tabler` wrapper in `Icon.tsx` sets nothing, so the two take the rule on `.ds-icon`. The shapes are unchanged.
- **Where they are for:** the round marks at the start of a changelog entry, with the six of 2026-12-14, and nowhere else. The client page draws the round mark and passes the icon; the builder places them.
- **Contrast, by calculation:** in the plain round mark the icon is the muted text colour #76695C on Sand 80 #F0ECE9, **4.53 : 1** (a mark needs 3), as `tabler-plus`, `tabler-check`, `tabler-eye` and `tabler-eye-off` are there. If the page ever draws one of the two on the pale amber of an entry with something to do, the muted colour on #FFF3D9 is 4.83 : 1. Neither carries a meaning alone: the entry's title says what happened.
- **Seen in a headless browser** (2026-12-22): on the components page at 16 px as tiles and at 15 px in round marks, and enlarged. The pencil's body and the line across its top are clear at 15 px; on the card the stripe is clear and the dot and short line under it are small but apart. Not seen in the client page, not at 125%, not on a phone.

### Changed on 2026-12-17: one line for every icon

Spec 007, row C10 (the consistency pass; audit point 10, open item O-171; ledger F-81; `project/decisions.md`, 2026-12-17). **The lead's judgment, not the owner's pick:** the owner said "Continue all without asking. Use your best judgment", and can overrule it.

- **What changed:** the eleven `tabler-` icons are drawn with the system's line, `--icon-stroke`, 1.8 on the 24 grid, where they had Tabler's own 2. Every icon now has one weight. At Icon/Small, 15 px, the line is 1.125 px where it was 1.25; at Icon/Medium, 16 px, 1.2 px where it was 1.33.
- **The drawings are unchanged.** Every path is still Tabler's, copied from v3.58.0; `git-branch` and `plus` are the owner's choice (F-72), the others spec 005's, spec 006's and the Banner's. Only the thickness of the line differs from Tabler's own, which the MIT licence allows; its text is at the foot of this page.
- **In `Icon.tsx`** the `tabler` wrapper no longer sets a line: it set `strokeWidth={2}` on a group round the paths, and now returns the paths as they are, so the rule on `.ds-icon` in `Icon.css` applies. No name, no prop and no token changed; `--icon-stroke` is still 1.8.
- **What this settles:** the known gap "Two sets meet in one row" (a ProposalFoot's Tabler link and arrow beside the system's fold chevron). It named two ways out and this is the first: the Tabler drawings in the kit's 1.8 line. The four of 2026-12-16 now also have the line the design file draws its own star and arrows in.
- **What uses the eleven:** on the client page, the changelog's round marks (`changelog.ts`: git-branch, plus, check, chevron-up, eye, eye-off), the star in the Favorite tag (`ItineraryList.tsx`), and through the system's own parts the link and the arrows of a ProposalFoot and a ProposalList and the info icon of the Banner. No page sets an icon's line, so all change with no change in `app/`.
- **Not seen on screen.** No preview was run. The line's thickness is by calculation from the grid.

### Variants

| Variant | Size | Use when |
|---|---|---|
| `Icon/Medium` | 16 px, the kit's size | In a button, a menu item, a heading. |
| `Icon/Small` | 15 px, the kit's size at the start of a fact line | Before the dates and the stays on a card. |

The names it can draw:

| From the kit, unchanged | Made for this system, in the kit's line | From Tabler: the paths unchanged, in the kit's line since 2026-12-17 (Tabler's own is 2) |
|---|---|---|
| `calendar`, `place`, `add`, `edit`, `delete`, `check`, `search`, `view`, `refresh`, `bed` | `grip`, `picture`, `more`, `chevron-down`, `chevron-up`, `chevron-left`, `chevron-right`, `close`, `view-off`, `menu`, `masks`, `people`, `branch`, `warning` | `tabler-git-branch`, `tabler-plus`, `tabler-check`, `tabler-chevron-up`, `tabler-eye`, `tabler-eye-off`; since 2026-12-16 `tabler-star`, `tabler-arrow-up`, `tabler-arrow-down`, `tabler-link`; since 2026-12-17 `tabler-info-circle`; since 2026-12-22 `tabler-pencil`, `tabler-credit-card` |

**Which set to use.** The first two columns are the system's own set: use them everywhere. The first six from Tabler are for the round marks in the changelog only. The four of 2026-12-16 are for the linked proposals on the itinerary card only (see below). The one of 2026-12-17, `tabler-info-circle`, is for the Banner only, which draws it itself. The two of 2026-12-22, `tabler-pencil` and `tabler-credit-card`, are for the changelog's round marks only, with the first six. One list never mixes the two sets; the one place where they meet is written under "Known gaps". Since 2026-12-17 the two sets have the same line, so where they meet they differ in their shapes only.

`close`, a cross, was added on 2026-12-04 for the close button of a Notice. The kit draws no cross.

`view-off`, an eye crossed out, was added on 2026-12-05 for the button that makes an itinerary inactive and active again (decision of that day: "toggled with the eye icon"). It is the kit's `view`, unchanged, with one straight line across it from the top left to the bottom right, in the same 1.8 line with round ends. `view` is the eye of an active itinerary; `view-off` of an inactive one. The kit draws no crossed-out eye.

`menu`, `masks` and `people` were added on 2026-12-08 for the TopBar (owner, that day: today's top bar, drawn as a placeholder; spec 002, rows 12a to 12e). They follow the Material icons of the client's live bar, made plain in the kit's 1.8 line with round ends: `menu` is four lines, the last one short ("subject"); `masks` is two masks, one behind the other ("theater_comedy"); `people` is one person with a second behind (the live bar draws three, "groups"). The bar's magnifier is the kit's `search`, already here. None of the three was looked at in a browser by its maker.

`branch` was added on 2026-12-10 for the proposal card (owner, that day: "Yes, add it"; spec 004, section 3b). It goes before the label of the card's folding "Changes from [parent's name]" heading, to show that the proposal is a branch of its parent. It follows Material's "fork_right", made plain in the kit's 1.8 line with round ends: a main line going straight up with an arrowhead at its top, and a second line that leaves it near the foot, turns to the right and ends in its own arrowhead. "fork_right" was taken, not "call_split", because "call_split" splits one line into two equal halves, and here one line (the parent) carries on while the other (the proposal) leaves it. The icon is not placed on the card yet: that is the builder's work.

`warning` was added on 2026-12-10 for a stay that is not confirmed on an itinerary card (owner, that day: "Yes, go ahead", ledger F-59; spec 004, section 6). It follows Material's "warning_amber", made plain in the kit's 1.8 line with round ends and round corners: a triangle standing on its base (from 12, 3.5 down to 2, 20.5 and 22, 20.5 on the 24 grid) with an exclamation mark in it, a short upright line and a dot under it. The dot is a line so short that only its round ends show, so it is as thick as the line. Like every icon here it has no colour of its own. **The itinerary card colours it** with `--color-icon-warning`, #B78415, the darker amber the owner chose for it the same day ("B, darker amber"): the kit's own amber #D59918 measures 2.50 : 1 on Paper, and a mark needs 3. That is the one place in the system where an icon is given a colour to carry a meaning; see "Do and don't". Seen in a headless browser on the components page at 15 px and 16 px, in the text colour and in the amber; the triangle and the mark inside it are both clear at 15 px.

**The Tabler six** were added on 2026-12-14 (owner, that day: "The ones in my A/B drawing", ledger F-72; spec 005, Revision 4, row R17).

| Name | In the changelog | Nearest in the system's own set |
|---|---|---|
| `tabler-git-branch` | Proposal created | `branch` |
| `tabler-plus` | Itinerary created | `add` (the same shape; in a lighter line until 2026-12-17, in the same line since) |
| `tabler-check` | Client confirmed | `check` |
| `tabler-chevron-up` | Made the lead | `chevron-up` (the same shape; in a lighter line until 2026-12-17, in the same line since) |
| `tabler-eye` | Made active | `view` |
| `tabler-eye-off` | Made inactive | `view-off` |

- **Whose choice:** the owner chose `git-branch` and `plus`. The other four come from the same set so that one list does not mix two styles; that is the lead's judgment.
- **Source:** github.com/tabler/tabler-icons, v3.58.0, `icons/outline/[name].svg`, copied path by path. No package is installed. The licence is at the foot of this page.
- **Names:** "tabler-", then Tabler's own name. `check` and `chevron-up` exist in both sets, so a name must say which set it is from; and with Tabler's own name after it, the drawing can be found at its source.
- **The line:** Tabler draws with a line of 2 on the 24 grid, round ends; the system's own icons have 1.8. At Icon/Small, 15 px, that is 1.25 px against 1.125 px. **Until 2026-12-17 the six kept their 2,** as in the drawing the owner chose from. **Since then they are drawn in the system's 1.8** (`--icon-stroke`), as every icon: the lead's judgment under ledger F-81 (spec 007, row C10), not the owner's pick. The shapes are still the ones the owner chose from.

**Four more from Tabler** were added on 2026-12-16 (owner, that day: "Can we integrate those [flows] and those designs into our itinerary interactions and change the design and the flows accordingly?"; spec 006, which names the four and says "Tabler, MIT").

| Name | Where | Nearest in the system's own set |
|---|---|---|
| `tabler-star` | Before "Favorite" in a Tag, after the name of the top card (Tag's `icon`). | none |
| `tabler-arrow-up` | On a button that goes to another card of the list, when that card is above: after "Go to Original" in a ProposalFoot, at the end of an item in a ProposalList. | none (`chevron-up` is a fold mark, not an arrow) |
| `tabler-arrow-down` | The same, when that card is below. | none (`chevron-down`) |
| `tabler-link` | Before "Proposal for" or "Made from" in a ProposalFoot, in the kit's orange. | none (`branch` is the nearest in meaning) |

- **Source, names and line:** as the six above. github.com/tabler/tabler-icons, v3.58.0, `icons/outline/[name].svg`, copied path by path on 2026-12-16; "tabler-" then Tabler's own name; Tabler's line of 2 until 2026-12-17, the system's 1.8 since (spec 007, row C10).
- **Whose choice:** spec 006 names the four. The design file the client picked draws its star and arrows in a line of 1.8, the kit's, and draws a branch, not a link, before "Proposal for". Since 2026-12-17 the four have that 1.8 line too (the lead's judgment; spec 007, row C10). The link in place of the file's branch is still as spec 006 names it; see "Known gaps".

**One more from Tabler** was added on 2026-12-17: `tabler-info-circle`, a circle with an "i" in it (owner, that day, ledger F-76: "Let's make this into a more prominent notification container. Something similar in this design, attached PNG."; spec 006, Revision 2, row R10, which names the icon and says "Tabler, MIT, as the others").

| Name | Where | Nearest in the system's own set |
|---|---|---|
| `tabler-info-circle` | At the start of a Banner, before its words. The Banner draws it itself, at Icon/Small. | none |

- **Source, name and line:** as the ten above. github.com/tabler/tabler-icons, v3.58.0, `icons/outline/info-circle.svg`, opened on 2026-12-17 and copied path by path (three paths: the circle, the dot, the stem); "tabler-" then Tabler's own name; added in Tabler's line of 2 and, later the same day, drawn in the system's 1.8 with the other ten (spec 007, row C10).
- **Its colour is set by the Banner,** not by the words round it: `--color-flag-amber-text`, #4A3200, the kit's colour for what is written on the amber flag's fill. That is the keeper's pick, as the lead's brief asked ("your pick, measured"), not the owner's; the other colours it could take are on Banner's page.
- **Whose choice:** the owner's picture has an info icon at that place, and spec 006 names Tabler's. The picture's own drawing is 12 px across and was not compared line by line with Tabler's.

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `name` | one of the 37 names above | required | Which drawing. |
| `size` | `'small' \| 'medium'` | `'medium'` | Icon/Small or Icon/Medium. |
| `label` | string | none | Given, a screen reader reads the icon by this name. Left out, the icon is hidden from it. |
| `className` | string | none | |

### States

An icon is not a control. It has one state. Its colour follows the control it is in.

### Accessibility

- **Role:** none by default; the icon is hidden from a screen reader (`aria-hidden`), because it sits beside a word or inside a control that has its own name. With `label` it is an image with that name.
- **Keyboard:** none; it cannot be focused.
- **Not an icon alone:** an icon never carries a meaning by itself. A button with only an icon has an `aria-label`; a line with an icon has its words.
- **Contrast, measured:** the icon colour `--color-icon` #928272 is 3.71 : 1 on Paper, 3.45 : 1 on Page and 3.16 : 1 on Sand 80 (an icon needs 3). In dark green: 13.34 : 1 on Paper, 9.07 : 1 on Green soft.
- **Contrast of `warning` in its amber, by calculation (2026-12-10):** `--color-icon-warning` #B78415 is 3.32 : 1 on Paper, 3.22 : 1 on a faded card (#FDFBFB) and 3.09 : 1 on Page; all pass the 3 a mark needs. On Sand 80 it is 2.83 : 1 and on the amber flag's fill 3.02 : 1: it is not for a mark on Sand 80. For comparison, the kit's amber #D59918: 2.50, 2.43, 2.32 and 2.13.
- **Contrast of the four of 2026-12-16, by calculation:** the star, in the dark green of its tag's words, 13.34 : 1 on Paper. The two arrows, dark green, 13.34 : 1 on Paper, 12.94 : 1 on a faded card, 11.36 : 1 on an item's Sand 80 hover fill; on hover of "Go to Original", 10.49 : 1. The link icon, in the kit's orange #FF6E00, **2.81 : 1** on Paper and **2.72 : 1** on a faded card: under the 3 a mark needs. The words beside it say the same ("Proposal for"), so it is decoration; the figures and the other colours it could take are on ItineraryCard's page.
- **Contrast of `tabler-info-circle` in a Banner, by calculation (2026-12-17):** `--color-flag-amber-text` #4A3200 on the banner's fill #FFF3D9, **10.92 : 1** (a mark needs 3). It carries no meaning of its own: the banner's words say everything, and the icon is hidden from a screen reader.
- **`warning` is not the only sign.** On the itinerary card the stay's name is also lighter, the card's Status says in words how many stays are not confirmed, and a screen reader hears "not confirmed" after the stay's name. The shape, a triangle, says "attention" without the colour.

### Do and don't

| Do | Don't |
|---|---|
| Put an icon before the word it goes with. | Use an icon in place of a word, except on Button/Icon with an `aria-label`. |
| Let the icon take the colour of its text. | Colour an icon to carry a meaning. One exception, the owner's (2026-12-10): `warning` after a stay that is not confirmed is amber, and the itinerary card sets that, not the screen. |
| Use the `tabler-` icons in the changelog's round marks, all from that set: the six of 2026-12-14 and, since 2026-12-22, `tabler-pencil` and `tabler-credit-card`. | Put a `tabler-` icon beside the system's own in one list, or use it to replace `branch`, `add`, `check`, `chevron-up`, `view` or `view-off` elsewhere. The two sets share a line since 2026-12-17, but six things are still drawn in two shapes. |
| Let `--icon-stroke` set the line of every icon. | Set a line of its own on one icon or one set, in a component or on a screen. |
| Use `tabler-star` through Tag's `icon`, and let ProposalFoot and ProposalList draw `tabler-link` and the two arrows themselves. | Use an arrow as a fold mark (that is a chevron), or the star for anything but the favorite. |
| Let the Banner draw `tabler-info-circle` itself. | Put `tabler-info-circle` beside a word on a screen, or on a button. No spec asks for that. |
| Ask for a new name when a spec needs one. | Paste a drawing from somewhere else into a screen. |

### Code example

```tsx
import { Icon } from '@ds/components/Icon/Icon.tsx'

<Icon name="calendar" size="small" />
<Button variant="icon" aria-label="More actions for Botswana Adventure"><Icon name="more" /></Button>
```

### Known gaps

- **A seventh thing is drawn twice** (2026-12-22): a pencil is `edit` in the system's own set (the kit's, on Edit Itinerary) and `tabler-pencil` in the changelog's marks. As with the six of 2026-12-14, the two never stand in one list.
- **`tabler-pencil` and `tabler-credit-card` are used by no screen yet** (2026-12-22). The builder places them in the changelog for spec 008.
- **The eleven Tabler icons have not been seen in the 1.8 line** (2026-12-17, spec 007, row C10). No preview was run. Every note on this page that says a Tabler icon was seen on screen describes it in a line of 2. A line 0.125 px thinner at 15 px may not show at all on a screen at 100%, where a browser draws either as about one screen dot; it needs a look at 100% and on a sharper screen.
- **The owner chose `git-branch` and `plus` from a drawing in Tabler's line of 2** (F-72). The thinner line is the lead's judgment, away from that drawing by 0.2 on the grid.
- **`tabler-info-circle` was seen in a headless browser** (2026-12-17), in the Banner samples of the components page, at 15 px on a screen at 100% and enlarged three times: the circle, the dot and the stem are each clear. That was in a line of 2. Not seen at 125%, not on a phone, and not at Icon/Medium other than as its tile among the icons.
- **Three colours are now given to an icon by the part that draws it:** the amber of `warning` (ItineraryCard), the kit's orange of `tabler-link` and of the star in a Tag/Favorite, and since 2026-12-17 the amber ink of `tabler-info-circle` (Banner). Each is set by a component, never by a screen. The line below, "The amber is the only colour an icon is given", was written on 2026-12-10 and is no longer true.
- **Two sets meet in one row** (2026-12-16). In a ProposalFoot the link icon and the arrow are Tabler's and the small fold arrow at the right end is the system's `chevron-down`, as on every other fold of the card. Until 2026-12-17 the first two were in a line of 2 and the chevron in 1.8, and two ways out were written here for the owner: draw the four in the kit's 1.8 line (as the design file does), or take Tabler's chevron for that one fold. **Settled 2026-12-17 by the first, on the lead's judgment** (spec 007, row C10; ledger F-81): all three are in 1.8 now. The owner can overrule it.
- **The four of 2026-12-16 are not the design file's drawings.** The file draws a star and arrows of its own in a line of 1.8, at 13 px in the tag, and a branch before "Proposal for". Spec 006 asks for Tabler's star, arrows and link, and those were built; since 2026-12-17 in the file's 1.8 line. The system has no 13 px icon: in the tag the star is Icon/Small, 15 px.
- **The four were seen on the components page at 15 and 16 px on a screen at 100%;** not at 125%, not on a phone.
- **Six things are drawn twice, once in each set** (2026-12-14). The owner did not ask for the icons outside the changelog to change, so a proposal's branch looks one way on its card and another in the changelog. Spec 007 gave the two sets one line; it did not change which shape is used where.
- **Nine icons are not the kit's drawings.** The kit draws no grip, picture, three dots, chevron, cross or crossed-out eye. Spec 002 names Material outlined icons for the first seven, and the cross follows Material's "close"; those eight follow those shapes, drawn on the kit's grid with the kit's line. The ninth, `view-off`, is the kit's own eye with a line added. No icon font is loaded. Whether the client's own icons should replace them is a question for the owner.
- **`view-off` was not looked at on screen.** The line is drawn straight over the eye, from 4,4 to 20,20 on the 24 grid, with no gap cut where it crosses the eye's outline and its centre. At 16 px the crossing may look crowded; the other way to draw it is to cut the eye's line on each side of the stroke. It follows no drawing of today's client page: the capture of that page was not used to trace from.
- **`branch` was looked at only as a rough test drawing, not in a browser.** Its maker drew the same lines with a small script at 16 px and 15 px beside `chevron-right`, `check` and `edit`; the component itself and the components page were not opened. At 16 px its two arrowheads are about 2 px each and sit close together. A plainer drawing, with the arrowhead on the branch only and the main line left bare, was tried and is easier to read at that size, but is further from "fork_right"; which of the two to keep is a question for the owner. The Material drawing itself was not opened; the shape was taken from memory of it.
- **`warning` is not used by any screen yet.** ItineraryCard draws it for a stay passed `notConfirmed`; the client page still passes a Flag until the builder changes it.
- **`warning` was drawn from memory of Material's "warning_amber"; the Material drawing itself was not opened.** Its triangle is as wide as the eye (2 to 22 on the grid) and a little taller than most icons here (3.5 to 20.5), so the mark inside it has room at 15 px. Seen at 15 and 16 px on a screen at 100%; not at 125%, not on a phone.
- **The amber is the only colour an icon is given.** If a second coloured icon is ever wanted, it needs its own token and its own decision; `--color-icon-warning` is named for this one use.
- **`branch` is not used by any screen yet.** ItineraryCard does not draw it until the builder places it (spec 004, section 3b).
- **Five kit icons are here that spec 002 does not use yet:** `delete`, `check`, `search`, `refresh`, `bed`. (`view` is used since 2026-12-05.) They were copied with the rest of the kit's set. `delete` and `edit` are drawn in the Menu samples.
- **Two sizes only.** The kit has no larger icon.
- **TEMPORARY values used:** none.

### Licence of the Tabler drawings

For the thirteen `tabler-` icons (six of 2026-12-14, four of 2026-12-16, one of 2026-12-17, two of 2026-12-22), from github.com/tabler/tabler-icons:

```text
MIT License

Copyright (c) 2020-2026 Paweł Kuna

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
