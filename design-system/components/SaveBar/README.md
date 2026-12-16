## Component: SaveBar

Added 2026-12-08 for spec 003, the Client Details subpage, rows 5 to 7 (ledger F-37; the owner's decision of that day).

### Why it was added

- **The problem:** when a value on the form differs from the saved one, a bar appears reading "You have unsaved changes" with "Cancel" and "Save", and "stays in view while the form scrolls (at the foot of the window)".
- **What almost fits:** `Notice` is a message with one action and a close button; it reports something already done and leaves by itself. This bar is a standing state with two actions, one of them the main button, and it stays until the person saves or cancels. `Dialog` stops the page; this must not.
- **The proposal:** a small bar taking its message, its two labels and two callbacks. It holds two existing buttons, `Button/Outline` and `Button/Primary` (since 2026-12-17 `Button/Primary/Medium`; see "Changed on 2026-12-17"). No new token.

### Description

Says there are changes not yet saved and offers Cancel and Save. It sticks to the foot of the area that scrolls while the content moves under it. The screen puts it on the page while there are unsaved changes and takes it away after; the bar holds no state.

Files: `SaveBar.tsx`, `SaveBar.css`.

### Changed on 2026-12-17: Save is as tall as Cancel

Spec 007, row C2 (the consistency pass; audit point 2, open item O-163; ledger F-81; `project/decisions.md`, 2026-12-17). **The lead's judgment, not the owner's pick:** the owner said "Continue all without asking. Use your best judgment", and can overrule it.

- **What changed:** Save is `Button/Primary/Medium`, 34 px tall with 14 px at each side and words at 13 px, where it was `Button/Primary`, 44 px tall with 18 px at each side and words at 14 px. Cancel, `Button/Outline`, is 34 px as before, so the two are one height.
- **The rule it follows:** a main button that stands beside an outlined button takes the medium size, as Make This the Lead does beside See Changes in the changelog (spec 005, row R19). A main button that stands alone stays 44 px. The rule is on Button's page.
- **In `SaveBar.tsx`** one prop was added to the Save button, `size="medium"`. `SaveBar.css` was not touched, no prop of the bar changed and no token was added.
- **The bar is shorter, by calculation:** 8 px of padding above and below the buttons and a 1 px line make it 52 px tall on one line, where it was 62. Not measured on screen.
- **What uses it:** one screen, Client Details (`app/src/screens/ClientDetails/ClientDetails.tsx`). It passes nothing new and changes with no change in `app/`.

### Variants

One.

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `message` | string | required | What the bar says, in one short sentence. |
| `cancelLabel` | string | required | The words on the button that puts everything back. |
| `saveLabel` | string | required | The words on the main button. |
| `onCancel` | `() => void` | required | |
| `onSave` | `() => void` | required | |

### Where to put it

The last thing inside the content of the area that scrolls, after the sections, as a direct child of the box that holds them all. It then sticks 16 px above the foot of that area and comes to rest after the last section at the very end. It is as wide as the box that holds it. A box between it and the scrolling area that clips its content (`overflow: hidden`) stops it sticking.

### States

| State | Visual | Behavior |
|---|---|---|
| Default | Paper, a 1 px line, 16 corners, the raised shadow because it floats over the form. The message at the left in the text colour at 14 px; at the right, Cancel (Button/Outline, 34 px) and Save (Button/Primary/Medium, 34 px; it was Button/Primary, 44 px, until 2026-12-17). | Sticks to the foot of the scrolling area. |
| Narrow | The buttons drop under the message, still at the right. | |
| Hover, focus | The two buttons' own. | |
| Not shown | The screen does not draw it. | There is no disabled look: the bar is there only when there is something to save. |

### Accessibility

- **Role:** the message has `role="status"`, so a screen reader reads it when the bar appears without moving focus from the field being typed in. The two controls are buttons.
- **Keyboard:** Tab reaches Cancel, then Save, after the last field, in the order they are read.
- **Touch target:** Save and Cancel are each drawn 34 px tall and each answers a press over 44 px of height (5 px above and below the button; by reading Button's rule, not measured). The bar's 8 px of padding holds that area inside the bar. Until 2026-12-17 Save was drawn 44 px.
- **Contrast, measured:** the message, text colour on Paper, 20.24 : 1. Save, white on dark green, 13.34 : 1 (no colour changed on 2026-12-17; its words are 13 px where they were 14, and need the same 4.5 : 1). Cancel, dark green words on Paper, 13.34 : 1; its edge, Sand 40, is 1.66 : 1 (Button's own known gap, waiting on the owner on specimen 07).

### Do and don't

| Do | Don't |
|---|---|
| Show it only while something differs from what is saved. | Leave it on the page with its buttons disabled. |
| Say what happened after Save with a Notice. | Use it for a message that something was done: that is a Notice. |

### Code example

```tsx
import { SaveBar } from '@ds/components/SaveBar/SaveBar.tsx'

{changed ? (
  <SaveBar
    message="You have unsaved changes"
    cancelLabel="Cancel"
    saveLabel="Save"
    onCancel={putBack}
    onSave={save}
  />
) : null}
```

### Known gaps

- **Its look was put together from existing tokens, not chosen by the owner.** It takes the Notice's surface (Paper, line, 16 corners, raised shadow), on the kit's rule that things that float have a shadow. The other reading is a plain strip across the foot with a line above it and no shadow or corners. Cancel as `Button/Outline` (not `Button/Text`) is also the keeper's reading of the brief's "outline or text". Save at the medium size (2026-12-17) is the lead's judgment, not the owner's pick.
- **It is as wide as the box that holds it.** No maximum width was set.
- **A Notice/Window can sit over its left end.** After Save the bar leaves and "Changes saved." shows at the bottom left of the window for about 10 seconds. If the person edits again in that time, the bar comes back under the notice. Not resolved; the page could close the notice when the bar returns.
- **Whether a screen reader reads the message when the bar appears** was not tested on a real one.
- **Save is not a submit button.** The Enter key in a field does not save.
- **No loading state** while saving. The prototype saves at once.
- **The 34 px Save has not been seen on screen** (2026-12-17). No preview was run for the change; the heights are by reading the rules.
- **It appears and leaves with no movement.** Left to the motion phase.
