## Component: Notice

### Description

A short message that something was done, with one way back. It appears after an action: an itinerary made inactive, the lead changed, the Assigned Agent changed, an opportunity deleted, a copy added. The one action is usually "Undo". Since 2026-12-04 it can also carry a close button, and it can sit at the foot of a column. Since 2026-12-23 its buttons go under its words when the two do not fit side by side.

Use a Notice when nothing needs answering. Use a Dialog when a question must be answered first.

Files: `Notice.tsx`, `Notice.css`. The action is a Button/Text; the close button is a Button/Icon with the `close` Icon.

### Variants

| Variant | Drawn | Use when |
|---|---|---|
| `Notice/Window` | Fixed to the bottom left of the window. The default, and what every notice was before 2026-12-04 (it was named Notice/Fixed). | A page with no column to hold it. |
| `Notice/Column` | At the foot of the column that holds it, centred, 24 px up from the column's lower edge and never wider than the column less 28 px each side. `placement="column"`. | The client page: the foot of the middle column. |
| `Notice/Inline` | In the flow of the page, where it is written. `placement="inline"`, or the older `inline`. | A specimen or a document; or a page that places the notice with a box of its own. |

**What the page must do for Notice/Column.** The notice places itself against the nearest box around it that has `position: relative`. The page gives that to the box of the middle column. If the column scrolls, the box must be one that stays still around the scrolling part, or the notice will scroll away with the list. The page writes this in its own styles; nothing in a `ds-` class changes.

### The words and the buttons (since 2026-12-23)

Changed for the owner's decision of 2026-12-23, "Yes, drop them below", for every notice (spec 008, row 11e).

- **The problem:** the words and the buttons were always on one line. In a narrow place the words were squeezed until one word no longer fitted, and then they lay on Undo or Open Copy. At 1280 px with 200% text, beside the open changelog, the notice has about 369 px. No placing by the page can fix that: it is inside the notice.
- **The rule:** side by side while they fit; the buttons under the words when they do not. "Fit" means: the longest word of the message, the 12 px between, and the buttons, in the width the notice has. So the buttons do not go down as soon as the sentence needs two lines: the words wrap beside the buttons first, as they always did, and the buttons go down only when a word would otherwise touch them.
- **Where the two fit, nothing changed.** A notice that fits on one line is as wide as its words and buttons, as before; a short notice is not stretched.
- **Under the words,** the buttons are at the end side (the right, in a language read from the left), 12 px below the words, and side by side with each other, 8 px apart as before. The words then have the notice's full width.
- **A word longer than the whole notice** breaks inside the notice. No word leaves the notice and none is cut off.
- **When the two buttons together are wider than the notice** (large text in a narrow place: at 200% Open Copy and the close button are 259 px together), the close button goes under the action, both at the end side, 12 px apart, so that the areas that answer a press meet and do not overlap. Beside the words the two buttons never part.
- **No prop changed and nothing in `Notice.tsx` changed.** In `Notice.css`: the notice may wrap its two parts; the message asks for the room of its longest word and takes what is left, and a word wider than the notice may break; the buttons have an automatic margin before them, which puts them at the end when they are on a line of their own, and may themselves wrap. No token was added.

**Measured (2026-12-23)** on a page of the keeper's own, in headless Chrome, with the stylesheet as it was and as it is: five notices (a short one with Undo and close; "A Wildlife Odyssey: Rwanda, South Africa and Seychelles (Copy) was added to August 2027 Rwanda, South Africa, Seychelles." with Open Copy and close; words only; words and close; one with a 36-letter word), the three placements, nine widths of the box round it from 240 to 1,300 px, at 100%, 150%, 175% and 200% text: 540 cases.

| | Cases |
|---|---|
| Nothing changed, to the hundredth of a pixel (the notice, its words, its buttons) | 413 |
| The buttons are now under the words | 121 |
| of those: before, the words lay on the buttons, or the words or the buttons ran out of the notice | 107 |
| of those: before, the words were squeezed to one or two a line and the longest word was already in the space before the buttons | 14 |
| of those: the close button is also under the action, as the two were wider than the notice | 33 |
| No buttons, and a word that ran out of the notice now breaks inside it | 6 |
| Changed although the two fit | 0 |
| The words lie on the buttons, or a word leaves the notice, or the notice leaves its place, now | 0 |
| A button is still wider than the notice itself, now (see known gaps) | 12 |

At 100% text, 126 of 135 cases are unchanged; the 9 that changed are all in a 240 or 300 px box.

**A notice that may be 369 px wide,** the room spec 008, row 11e speaks of, as Notice/Column, same page, same day:

| Text | Notice | Before | After |
|---|---|---|---|
| 200% | short, with Undo | 369 by 269 px, 6 lines, **the words on the buttons** | 369 by 240 px, 3 lines, the buttons under |
| 200% | the longest | 369 by 739 px, 18 lines, **the words on the buttons** | 369 by 357 px, 6 lines, the buttons under |
| 175% | short, with Undo | 369 by 205 px, 5 lines, side by side | the same, unchanged |
| 175% | the longest | 369 by 656 px, 18 lines, **the words on the buttons** | 369 by 316 px, 6 lines, the buttons under |
| 150% | short, with Undo | 369 by 147 px, 4 lines, side by side | the same, unchanged |
| 150% | the longest | 369 by 444 px, 14 lines, side by side | **the same, unchanged: 14 lines beside the buttons.** Its longest word still fits, so by the rule the buttons stay. See known gaps. |

**Measured on the client page** (Notice/Column in the page's own frame), 2026-12-23, in the keeper's own tab of the running preview, Chrome engine. Two notices: "Botswana Adventure is now inactive." with Undo, and Duplicate Itinerary on Rwanda's longest name with Open Copy. Each with the changelog open and folded, old rules against new rules on the same page. Text size was set on the page's root, not with the browser's zoom.

| Window | Text | Result |
|---|---|---|
| 1024, 1280, 1440, 1920 wide | 100% | All 16 cases identical to the hundredth of a pixel. |
| 853 by 533 | 100% | All 4 identical. |
| 1000 by 625 | 100% | 3 identical. The longest notice beside the open changelog is 222 px wide: before, 18 lines with **the words on the buttons**; now 6 lines, the buttons under, 12 px below. |
| 1280 | 150% | All 4 identical, nothing touching. |
| 1280 | 175% | 3 identical. The longest, changelog folded (372 px): before 18 lines, **words on the buttons**; now 6 lines, buttons under. |
| 1280 | 200% | All 4 changed. Changelog open (369 px): short, before 4 lines **on the buttons**, now 2 lines, buttons under; longest, before 18 lines **on the buttons and its top cut off by the window**, now 6 lines, 357 px tall, buttons under, whole. Changelog folded (245 px): short, now 3 lines, buttons under; longest, before **on the buttons, a button out of the notice, top cut off**, now 12 lines, Open Copy with the close button under it, 24 px apart at this text size, whole. |
| 1440 | 150%, 175% | All 8 identical, nothing touching. |
| 1440 | 200% | 3 identical. The longest, changelog folded (405 px): before 18 lines, **words on the buttons**; now 6 lines, buttons under. |

In all of these, after the change: no words on a button, no word or button out of the notice, nothing cut off, and the notice never on the changelog panel. Still by the rule and not changed: at 1280 with 175% and the changelog open, the longest notice is 11 lines beside its buttons (481 by 412 px); at 1440 with 200%, 12 lines (529 by 504 px). See known gaps.

**Not asked for, and seen:** at 1024 wide with 175% or 200% text the page leaves the notice 50 to 225 px. In 225 px the new rules hold (the buttons under, the close button under the action). In 116 px and less a button is wider than the notice, and at 50 px the words break letter by letter and the notice grows taller than the window. That room is the page's, not the notice's.

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `children` | node | required | What was done, in one sentence. |
| `actionLabel` | string | none | The words on the action: "Undo". Left out, there is no action. |
| `onAction` | function | none | Called when the action is pressed. |
| `actionHref` | string | none | Given, the action is a link ("Open Copy"). |
| `placement` | `'window' \| 'column' \| 'inline'` | `'window'` | New on 2026-12-04. Where it sits. |
| `onClose` | function | none | New on 2026-12-04. Given, a round close button is drawn at the end, after the action. Called when it is pressed. The page then takes the notice away. |
| `closeLabel` | string | none | New on 2026-12-04. The close button's name for a screen reader, for example "Close this message". Needed whenever `onClose` is given: the type check refuses one without the other. |
| `inline` | boolean | `false` | Older: the same as `placement="inline"`. `placement` wins if both are given. |

Changed on 2026-12-04, all by adding: `placement`, `onClose`, `closeLabel`. A notice written before that day draws exactly as it did.

### How long it stays

The component has no timer. The page takes the notice away, and reads how long to wait from the token `--duration-notice-stay` (10 seconds, `TEMPORARY`). It is written in milliseconds so the number can be read directly:

```ts
const stay = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--duration-notice-stay'))
```

### States

| State | Visual | Behavior |
|---|---|---|
| Shown | Paper, 1 px line, 16 corners, the raised shadow because it floats. The message, then the action, then the close button. | Read by a screen reader when it appears; focus does not move. |
| Shown, the words and the buttons fit side by side | One row: the words, 12 px, the buttons. The words wrap beside the buttons when the sentence is long. As it always was. | |
| Shown, they do not fit (since 2026-12-23) | The words take the full width; the buttons are under them, at the end side, 12 px below. | The order for the keyboard and for a screen reader is the same: words, action, close. |
| Shown, the two buttons are wider than the notice (since 2026-12-23) | As the row above, and the close button is under the action, both at the end side, 12 px apart. | The same order. |
| Action hover, focus | As Button/Text. | |
| Close hover, focus | As Button/Icon: a Sand 80 round fill and the cross turns to the text colour; a 2 px dark green outline on focus. | |
| Gone | Nothing. | The page removes it: after the wait, on close, or when the next notice comes. |

### Accessibility

- **Role:** `status`, so the message is read politely without taking focus away from what the person was doing.
- **Keyboard:** the action and the close button are reached with Tab, in that order. See known gaps.
- **Screen reader:** the close button is read by `closeLabel`; the cross is hidden.
- **Touch target:** the action is a Button/Text, drawn 32 px tall; it answers a press over 44 px of height and at least 44 px of width. The close button is drawn 32 px round and answers over 44 by 44. The two are 8 px apart; the close button's area reaches 6 px into that space, so neither area reaches the other button. Under the words (since 2026-12-23) the two are still side by side and 8 px apart, so that holds; their areas reach 6 px up into the 12 px between them and the words, and the words are not a control. Where the close button has to go under the action, the two are 12 px apart, and each area reaches 6 px, so the two meet and do not overlap.
- **Larger text:** with text at 200% the notice no longer lays its words on its buttons (it did). The words wrap and the buttons go under them. Checked from 100% to 200% by setting the size of the page's text, which every size in the system follows; a browser's own zoom was not used.
- **Contrast, measured:** text on Paper 20.24 : 1; the action, dark green on Paper 13.34 : 1; the cross, #928272 on Paper 3.71 : 1 (an icon needs 3), and on hover the text colour on Sand 80 17.23 : 1.
- **Time:** a message that leaves by itself must stay long enough to be read and for Undo to be reached. The page should stop the wait while the pointer is on the notice or focus is inside it. That is the page's to build; the component has no timer.

### Do and don't

| Do | Don't |
|---|---|
| Name the thing that changed ("Botswana Adventure, shorter stay is now inactive."). | Use it for a failure: a failure is shown where it happened. |
| Offer one action. | Stack several notices. Show the latest. |
| Keep the action's word the same as the action it reverses or opens. | Put the only way to undo a destructive action in a notice that vanishes quickly. |
| Give `closeLabel` whenever you give `onClose`. | Use the close button as the only way to make a notice leave. |

### Code example

```tsx
import { Notice } from '@ds/components/Notice/Notice.tsx'

// SAMPLE wording.
<Notice placement="column" actionLabel="Undo" onAction={undo} onClose={dismiss} closeLabel="Close this message">
  <b>Botswana Adventure, shorter stay</b> is now inactive.
</Notice>
```

### Known gaps

- **The look was chosen 2026-11-27** (specimen 04, decision 9). The kit draws no notice. On 2026-12-03 its corner went from 12 to 16, the kit's corner for things that float (the kit has no 12), and it took the kit's fonts, shadow and text button through the tokens.
- **The close button is the kit's round icon button with a cross.** The kit draws the button but no cross; the cross is made in the kit's line (see Icon).
- **The 10 seconds is `TEMPORARY`.** The decision of 2026-12-04 says "about 10 seconds". Nothing has tested whether that is long enough to reach Undo by keyboard.
- **The 12 px between the words and the buttons under them is the keeper's pick** (2026-12-23), not the owner's: it is the step the notice already keeps between the two side by side (`--space-3`), so no new value was written. Other steps: 8 or 4, which would need a second value for the downward gap.
- **Under the words, the notice is not even top and bottom.** The words start 8 px from the top; the buttons are 32 px tall with their word in the middle, so the last thing read stands about 17 px from the bottom. Side by side the words stand in the middle of a 32 px row. Not changed: any more room above the words would change every notice of two lines or more that fits today.
- **A notice narrower than one of its buttons** still has that button run out of it. In the 540 cases that happens 12 times, all in a 240 px box at 150% or more, or a 300 px box at 200%: there the notice is 128 to 188 px wide and the action alone is wider than the room inside it. Nothing smaller than a button is left to move.
- **The 12 px between the two buttons, when one is under the other, is not a chosen value.** It is the least that keeps their press areas from overlapping (6 px beyond each), as the 8 px side by side is.
- **The buttons stay beside the words as long as the longest word fits, however many lines that makes.** At 150% in 369 px the longest notice is 14 lines of one or two words beside its buttons, 444 px tall; under the words it would be about 6 lines. That is the rule of the lead's brief for this change: "only when the longest word and the buttons do not fit side by side". The owner's own words are "Yes, drop them below", and spec 008, row 11e says "When its words and buttons do not fit side by side", which can also be read as sooner than that. A rule that sent the buttons down sooner, for example as soon as the words are narrower than the buttons, would be a different rule and would change notices that are untouched today; the owner's to decide.
- **A word longer than the notice breaks where the line ends,** not at a syllable. It only happens when one word alone is wider than the notice.
- **A long message in a narrow place is tall:** the longest notice at 200% in a 369 px box is twelve lines. The notice has no greatest height and does not scroll; a place lower than that would cut it. That is the page's frame, not this change.
- **The rule that makes it work is `flex-basis: min-content`.** It was run in Chrome only (headless, and the preview's own). Not run in Firefox or Safari. In a browser that did not know it, the buttons would go under the words as soon as the sentence needs two lines; nothing would be cut.
- **The 8 px between the action and the close button is not a chosen value.** It is the smallest step of the spacing scale that keeps the close button's 44 px press area (6 px beyond its edge) off the action.
- **Notice/Column needs the page's help,** as written under Variants. Placed inside a box that scrolls, it scrolls with it.
- **Reaching it by keyboard:** it is read when it appears, but Tab reaches it only where it stands in the page's order. No shortcut to it is built.
- **It appears and goes at once.** Movement is left to the motion phase.
- **TEMPORARY values used:** `--font-family-body` (a stand-in font), `--duration-notice-stay` (read by the page), and the Button's durations and easing.
