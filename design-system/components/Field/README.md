## Component: Field

### Description

A labelled place to type or choose. Version 2 uses it for the name of a new opportunity, for renaming an opportunity where its name stands, for picking the Assigned Agent of a new opportunity, and for showing the client, which cannot be changed there.

Files: `Field.tsx` (`TextField`, `SelectField`, `ReadOnlyField`), `Field.css`.

### Variants

| Variant | Use when |
|---|---|
| `Field/Text/Medium` | An ordinary line of text. |
| `Field/Text/Large` | A name that is the main line of a dialog, or a name being renamed in place. It is set the way a name is set. |
| `Field/Select` | Choosing one from a short list, inside a form. |
| `Field/ReadOnly` | A label and a value that cannot be changed here ("Client: Claire Whitman"). |

### Props

`TextField`

| Property | Type | Default | Description |
|---|---|---|---|
| `label` | string | required | The field's name. |
| `hideLabel` | boolean | `false` | Hides the label from sight; a screen reader still reads it. For renaming in place. |
| `value`, `onChange` | string, `(value) => void` | required | The text and what to do when it changes. |
| `size` | `'medium' \| 'large'` | required | The variant. |
| `error` | string | none | The message, in words. Given, the field is marked as wrong. |
| `disabled`, `autoFocus`, `ref` | | none | Passed to the input. |

`SelectField`: `label`, `value`, `options` (`{ value, label }[]`), `onChange`, `disabled`.

`ReadOnlyField`: `label`, `children`.

### States

| State | Visual | Behavior |
|---|---|---|
| Default | Paper, a 1 px edge in the sheet's Text muted #928272, 8 radius, 44 px tall. | |
| Hover | No change. | No source gives one in the short sheet. |
| Focus | The edge turns dark green and a 2 px dark green outline appears. | |
| Error | A Danger edge, doubled in thickness, and the message under the field in the Danger colour at weight 500. | The message is read as soon as it appears. |
| Disabled | A Sand 80 fill, words in #928272 (3.16 : 1; exempt as disabled), a faint line edge. | Cannot be focused. |
| Empty | An empty field. No placeholder text. | |

### Accessibility

- **Role:** a text input or a select, each tied to its label. A hidden label becomes the input's `aria-label`.
- **Keyboard:** Tab reaches it. In a select, Up and Down change the choice.
- **Screen reader:** an error sets `aria-invalid` and ties the message to the field with `aria-describedby`; the message has `role="alert"`.
- **Not colour alone:** the error is a message in words; the edge only marks the field.
- **Touch target:** 44 px tall.
- **Contrast, measured:** text on Paper 20.24 : 1; the error message, Danger on Paper 4.87 : 1; the focus edge, dark green on Paper 13.34 : 1. The resting edge, #928272, is 3.71 : 1 on Paper and 3.45 : 1 on Page, and passes the 3 to 1 an edge needs (chosen 2026-11-27, specimen 01, decision 2; the sheet's Sand 40 measured 1.66). The label is in the muted colour #76695C, 5.32 : 1 on Paper, which passes 4.5 (chosen 2026-11-27, specimen 01, decision 1; the sheet's #928272 measured 3.71).

### Do and don't

| Do | Don't |
|---|---|
| Always give a label, even when it is hidden. | Use placeholder text as the label, or at all. |
| Say in the message what to do. | Show an error before the person has tried to save. |
| Use Field/Select inside a form, and Menu/Pick for a choice that saves at once. | Use Field/Select for the Assigned Agent on the opportunity's line: that one saves at once and is a Menu. |

### Code example

```tsx
import { TextField } from '@ds/components/Field/Field.tsx'

// SAMPLE wording, from the wireframe.
<TextField
  label="Name"
  size="large"
  value={name}
  onChange={setName}
  autoFocus
  error={triedToSave && name.trim() === '' ? 'A name is needed.' : undefined}
/>
```

### Known gaps

- **The resting edge and the label are not the sheet's own values.** The sheet's values failed contrast, and the owner chose these on 2026-11-27 (specimen 01). Whether the client is asked about them is still open.
- **The large field sets the name in the serif at 19 px,** chosen 2026-11-27 (specimen 02, decision 3).
- **The select uses the browser's own arrow and list.** It was not restyled.
- **No hover look, no help text under a field, no character count.** None is in the wireframe.
- **TEMPORARY values used:** the two stand-in fonts, and `--duration-standard` and `--easing-standard` (until the motion phase). The rest were chosen on 2026-11-27.
