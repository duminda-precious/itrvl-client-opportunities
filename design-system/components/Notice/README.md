## Component: Notice

### Description

A short message that something was done, with one way back. It appears after an action: an itinerary made inactive, the lead changed, the Assigned Agent changed, an opportunity deleted, a copy added. The one action is usually "Undo". Since 2026-12-04 it can also carry a close button, and it can sit at the foot of a column.

Use a Notice when nothing needs answering. Use a Dialog when a question must be answered first.

Files: `Notice.tsx`, `Notice.css`. The action is a Button/Text; the close button is a Button/Icon with the `close` Icon.

### Variants

| Variant | Drawn | Use when |
|---|---|---|
| `Notice/Window` | Fixed to the bottom left of the window. The default, and what every notice was before 2026-12-04 (it was named Notice/Fixed). | A page with no column to hold it. |
| `Notice/Column` | At the foot of the column that holds it, centred, 24 px up from the column's lower edge and never wider than the column less 28 px each side. `placement="column"`. | The client page: the foot of the middle column. |
| `Notice/Inline` | In the flow of the page, where it is written. `placement="inline"`, or the older `inline`. | A specimen or a document; or a page that places the notice with a box of its own. |

**What the page must do for Notice/Column.** The notice places itself against the nearest box around it that has `position: relative`. The page gives that to the box of the middle column. If the column scrolls, the box must be one that stays still around the scrolling part, or the notice will scroll away with the list. The page writes this in its own styles; nothing in a `ds-` class changes.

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
| Action hover, focus | As Button/Text. | |
| Close hover, focus | As Button/Icon: a Sand 80 round fill and the cross turns to the text colour; a 2 px dark green outline on focus. | |
| Gone | Nothing. | The page removes it: after the wait, on close, or when the next notice comes. |

### Accessibility

- **Role:** `status`, so the message is read politely without taking focus away from what the person was doing.
- **Keyboard:** the action and the close button are reached with Tab, in that order. See known gaps.
- **Screen reader:** the close button is read by `closeLabel`; the cross is hidden.
- **Touch target:** the action is a Button/Text, drawn 32 px tall; it answers a press over 44 px of height and at least 44 px of width. The close button is drawn 32 px round and answers over 44 by 44. The two are 8 px apart; the close button's area reaches 6 px into that space, so neither area reaches the other button.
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
- **The 8 px between the action and the close button is not a chosen value.** It is the smallest step of the spacing scale that keeps the close button's 44 px press area (6 px beyond its edge) off the action.
- **Notice/Column needs the page's help,** as written under Variants. Placed inside a box that scrolls, it scrolls with it.
- **Reaching it by keyboard:** it is read when it appears, but Tab reaches it only where it stands in the page's order. No shortcut to it is built.
- **It appears and goes at once.** Movement is left to the motion phase.
- **TEMPORARY values used:** `--font-family-body` (a stand-in font), `--duration-notice-stay` (read by the page), and the Button's durations and easing.
