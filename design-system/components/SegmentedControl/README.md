## Component: SegmentedControl

Added 2026-12-03 for spec 002.

### Why it was added

- **The problem:** spec 002 has a "sample switch": the control that moves the prototype between the sample client and a client with no opportunities. The spec asks for it as the kit's segmented control.
- **What almost fits:** Tabs is a row of links with a line under the current one; it moves between pages and is not the kit's pill. Menu/Pick hides the choices behind a button.
- **The proposal:** the kit's control ("Segmented control"): "a white pill holding stages", the current one dark green.

### Description

Two to four choices side by side in one white pill. Exactly one is current. Pressing another makes it current at once.

Files: `SegmentedControl.tsx`, `SegmentedControl.css`.

### Variants

One: `SegmentedControl`. Each choice is drawn 32 px tall, fully round, 12 / 500. The current choice is dark green with white words; the others are muted words on white.

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `label` | string | required | What is being chosen, for a screen reader. Not shown. |
| `options` | `{ id: string; label: string }[]` | required | Two to four choices. |
| `value` | string | required | The `id` of the current choice. |
| `onChange` | `(id: string) => void` | required | Called when another choice is pressed. Not called for the current one. |
| `className` | string | none | |

### States

| State | Visual | Behavior |
|---|---|---|
| Default (a choice that is not current) | Muted words, no fill. | |
| Hover | The words turn to the text colour. | |
| Focus | A 2 px dark green outline, 2 px out. | Keyboard focus only. |
| Current | Dark green fill, white words. | Pressing it does nothing. |
| Disabled, loading, error | Not built. Spec 002 does not need them. | |

### Accessibility

- **Role:** a `group` named by `label`, holding buttons. The current one has `aria-pressed="true"`.
- **Keyboard:** Tab moves from choice to choice; Enter or Space presses one.
- **Not colour alone:** the current choice is also told by `aria-pressed`, and by a filled shape against unfilled ones.
- **Touch target:** each choice answers a press over 44 px of height, though it is drawn 32 px.
- **Contrast, measured:** white on dark green 13.34 : 1; the muted words #76695C on Paper 5.32 : 1; the text colour on Paper 20.24 : 1. The pill's edge is the kit's Line, 1.25 : 1: decoration, the choices are read by their words.

### Do and don't

| Do | Don't |
|---|---|
| Use it for two to four views of the same thing. | Use it for more than four choices, or for actions. |
| Keep each word short. | Let the pill wrap onto two lines. |
| Change what is shown at once, with no Save. | Use it inside a form that is saved later: that is a Field. |

### Code example

```tsx
import { SegmentedControl } from '@ds/components/SegmentedControl/SegmentedControl.tsx'

// SAMPLE wording.
<SegmentedControl
  label="Sample client"
  options={[{ id: 'claire', label: 'Claire Whitman' }, { id: 'empty', label: 'A client with no opportunities' }]}
  value={client}
  onChange={setClient}
/>
```

### Known gaps

- **The highlight does not slide.** The kit: "a dark green highlight slides behind the current one at 320ms". Here the fill changes in place. Left to the motion phase.
- **No numbers and no compact size.** The kit numbers the stages "only when the order matters" and has a compact size "for top bars". Spec 002 uses neither.
- **Arrow keys do not move between choices.** Each choice is a button reached with Tab. A radio-group pattern with arrow keys is the other common way; not built.
- **TEMPORARY values used:** `--font-family-body` (a stand-in font), and `--duration-standard` and `--easing-standard` (until the motion phase).
