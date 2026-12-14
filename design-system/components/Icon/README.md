## Component: Icon

Added 2026-12-03 for spec 002.

### Why it was added

- **The problem:** spec 002 puts icons on the page: the grip on a card's handle, a calendar before the dates, a place pin before the stays, a picture in an empty picture tile, three dots on a menu button, chevrons on folds, and a plus and a pencil on buttons. Before round 2 the system had no icons at all; Button had an empty `icon` slot.
- **What almost fits:** nothing. The old fold marks were drawn with CSS borders inside Group and ItineraryRow; that cannot draw a calendar.
- **The proposal:** one small component that draws a named line icon in the colour of the words around it.

### Description

A line drawing on a 24-unit grid with a 1.8 line and round ends, as the kit draws its icons (`svg.ic`). It takes the colour of the text it sits in.

Files: `Icon.tsx`, `Icon.css`.

### Variants

| Variant | Size | Use when |
|---|---|---|
| `Icon/Medium` | 16 px, the kit's size | In a button, a menu item, a heading. |
| `Icon/Small` | 15 px, the kit's size at the start of a fact line | Before the dates and the stays on a card. |

The names it can draw:

| From the kit, unchanged | Made for this system, in the kit's line | From Tabler, unchanged, in Tabler's line |
|---|---|---|
| `calendar`, `place`, `add`, `edit`, `delete`, `check`, `search`, `view`, `refresh`, `bed` | `grip`, `picture`, `more`, `chevron-down`, `chevron-up`, `chevron-left`, `chevron-right`, `close`, `view-off`, `menu`, `masks`, `people`, `branch`, `warning` | `tabler-git-branch`, `tabler-plus`, `tabler-check`, `tabler-chevron-up`, `tabler-eye`, `tabler-eye-off` |

**Which set to use.** The first two columns are the system's own set: use them everywhere. The Tabler six are for the round marks in the changelog only. One list never mixes the two sets.

`close`, a cross, was added on 2026-12-04 for the close button of a Notice. The kit draws no cross.

`view-off`, an eye crossed out, was added on 2026-12-05 for the button that makes an itinerary inactive and active again (decision of that day: "toggled with the eye icon"). It is the kit's `view`, unchanged, with one straight line across it from the top left to the bottom right, in the same 1.8 line with round ends. `view` is the eye of an active itinerary; `view-off` of an inactive one. The kit draws no crossed-out eye.

`menu`, `masks` and `people` were added on 2026-12-08 for the TopBar (owner, that day: today's top bar, drawn as a placeholder; spec 002, rows 12a to 12e). They follow the Material icons of the client's live bar, made plain in the kit's 1.8 line with round ends: `menu` is four lines, the last one short ("subject"); `masks` is two masks, one behind the other ("theater_comedy"); `people` is one person with a second behind (the live bar draws three, "groups"). The bar's magnifier is the kit's `search`, already here. None of the three was looked at in a browser by its maker.

`branch` was added on 2026-12-10 for the proposal card (owner, that day: "Yes, add it"; spec 004, section 3b). It goes before the label of the card's folding "Changes from [parent's name]" heading, to show that the proposal is a branch of its parent. It follows Material's "fork_right", made plain in the kit's 1.8 line with round ends: a main line going straight up with an arrowhead at its top, and a second line that leaves it near the foot, turns to the right and ends in its own arrowhead. "fork_right" was taken, not "call_split", because "call_split" splits one line into two equal halves, and here one line (the parent) carries on while the other (the proposal) leaves it. The icon is not placed on the card yet: that is the builder's work.

`warning` was added on 2026-12-10 for a stay that is not confirmed on an itinerary card (owner, that day: "Yes, go ahead", ledger F-59; spec 004, section 6). It follows Material's "warning_amber", made plain in the kit's 1.8 line with round ends and round corners: a triangle standing on its base (from 12, 3.5 down to 2, 20.5 and 22, 20.5 on the 24 grid) with an exclamation mark in it, a short upright line and a dot under it. The dot is a line so short that only its round ends show, so it is as thick as the line. Like every icon here it has no colour of its own. **The itinerary card colours it** with `--color-icon-warning`, #B78415, the darker amber the owner chose for it the same day ("B, darker amber"): the kit's own amber #D59918 measures 2.50 : 1 on Paper, and a mark needs 3. That is the one place in the system where an icon is given a colour to carry a meaning; see "Do and don't". Seen in a headless browser on the components page at 15 px and 16 px, in the text colour and in the amber; the triangle and the mark inside it are both clear at 15 px.

**The Tabler six** were added on 2026-12-14 (owner, that day: "The ones in my A/B drawing", ledger F-72; spec 005, Revision 4, row R17).

| Name | In the changelog | Nearest in the system's own set |
|---|---|---|
| `tabler-git-branch` | Proposal created | `branch` |
| `tabler-plus` | Itinerary created | `add` (the same shape, in a lighter line) |
| `tabler-check` | Client confirmed | `check` |
| `tabler-chevron-up` | Made the lead | `chevron-up` (the same shape, in a lighter line) |
| `tabler-eye` | Made active | `view` |
| `tabler-eye-off` | Made inactive | `view-off` |

- **Whose choice:** the owner chose `git-branch` and `plus`. The other four come from the same set so that one list does not mix two styles; that is the lead's judgment.
- **Source:** github.com/tabler/tabler-icons, v3.58.0, `icons/outline/[name].svg`, copied path by path. No package is installed. The licence is at the foot of this page.
- **Names:** "tabler-", then Tabler's own name. `check` and `chevron-up` exist in both sets, so a name must say which set it is from; and with Tabler's own name after it, the drawing can be found at its source.
- **The line:** Tabler draws with a line of 2 on the 24 grid, round ends; the system's own icons have 1.8. At Icon/Small, 15 px, that is 1.25 px against 1.125 px. The six keep their 2, as in the drawing the owner chose from. It is part of the drawing, so there is no token for it; `--icon-stroke` is unchanged and still sets every other icon.

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `name` | one of the 30 names above | required | Which drawing. |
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
- **`warning` is not the only sign.** On the itinerary card the stay's name is also lighter, the card's Status says in words how many stays are not confirmed, and a screen reader hears "not confirmed" after the stay's name. The shape, a triangle, says "attention" without the colour.

### Do and don't

| Do | Don't |
|---|---|
| Put an icon before the word it goes with. | Use an icon in place of a word, except on Button/Icon with an `aria-label`. |
| Let the icon take the colour of its text. | Colour an icon to carry a meaning. One exception, the owner's (2026-12-10): `warning` after a stay that is not confirmed is amber, and the itinerary card sets that, not the screen. |
| Use the `tabler-` icons in the changelog's round marks, all from that set. | Put a `tabler-` icon beside the system's own in one list, or use it to replace `branch`, `add`, `check`, `chevron-up`, `view` or `view-off` elsewhere. |
| Ask for a new name when a spec needs one. | Paste a drawing from somewhere else into a screen. |

### Code example

```tsx
import { Icon } from '@ds/components/Icon/Icon.tsx'

<Icon name="calendar" size="small" />
<Button variant="icon" aria-label="More actions for Botswana Adventure"><Icon name="more" /></Button>
```

### Known gaps

- **Six things are drawn twice, once in each set** (2026-12-14). The owner did not ask for the icons outside the changelog to change, so a proposal's branch looks one way on its card and another in the changelog.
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

For the six `tabler-` icons, from github.com/tabler/tabler-icons:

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
