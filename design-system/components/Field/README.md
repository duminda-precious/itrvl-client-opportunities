## Component: Field

### Description

A labelled place to type or choose: the name of a new opportunity, renaming an opportunity where its name stands, and the client shown as fixed text.

The kit draws no field. Since 2026-12-03 the field keeps the look chosen on 2026-11-27 and takes the kit's fonts and its 8 corner ("MUI buttons and inputs") through the tokens. Its props did not change.

Since 2026-12-08 it also holds the form pieces of the Client Details subpage (spec 003; ledger F-37; the owner's decision of that day): several lines of text, a date, and a named group of checkboxes. They are in the look already chosen for the field: the same label, edge, 8 corner, focus ring, error and disabled looks. No new token.

Files: `Field.tsx` (`TextField`, `TextAreaField`, `DateField`, `CheckboxGroup`, `SelectField`, `ReadOnlyField`), `Field.css`.

### Variants

| Variant | Use when |
|---|---|
| `Field/Text/Medium` | An ordinary line of text. |
| `Field/Text/Large` | A name that is the main line of a dialog, or a name being renamed in place. It is set the way a name is set. |
| `Field/Select` | Choosing one from a short list, inside a form. |
| `Field/ReadOnly` | A label and a value that cannot be changed here ("Client: Claire Whitman"). |
| `Field/TextArea` | Several lines of text: an address, notes. Added 2026-12-08. |
| `Field/Date` | One date. The browser's own date input, in the field's look. Added 2026-12-08. |
| `Field/CheckboxGroup` | A named group of boxes, any number of which can be ticked ("Communication Preferences"). Added 2026-12-08. |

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
| `type` | `'text' \| 'email' \| 'tel'` | `'text'` | Added 2026-12-08. What kind of text it is. It changes the keyboard a phone shows and what a browser offers; the look is the same. |
| `inputMode` | `'text' \| 'email' \| 'tel' \| 'numeric' \| 'decimal' \| 'url' \| 'search' \| 'none'` | none | Added 2026-12-08. The keyboard a phone shows, where `type` alone does not say it. |

`TextAreaField`

| Property | Type | Default | Description |
|---|---|---|---|
| `label` | string | required | The field's name, shown above it. |
| `value`, `onChange` | string, `(value) => void` | required | The text and what to do when it changes. |
| `rows` | number | `3` | How many lines tall the box is drawn. Longer text scrolls inside it. |
| `error` | string | none | The message, in words. |
| `disabled` | boolean | `false` | |

`DateField`

| Property | Type | Default | Description |
|---|---|---|---|
| `label` | string | required | The field's name, shown above it. |
| `value`, `onChange` | string, `(value) => void` | required | The date as year-month-day (`"2031-04-17"`), or `""` for none. |
| `error` | string | none | The message, in words. |
| `disabled` | boolean | `false` | |

`CheckboxGroup`

| Property | Type | Default | Description |
|---|---|---|---|
| `label` | string | required | The group's name. It is the `legend` of a `fieldset`. |
| `options` | `{ value, label }[]` | required | The boxes, in order. |
| `value` | string[] | required | The values of the boxes that are ticked. |
| `onChange` | `(value: string[]) => void` | required | Called with the ticked values, in the order of `options`. |
| `disabled` | boolean | `false` | Disables the whole group. |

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
| Empty | An empty field. No placeholder text. | An empty Field/Date shows the browser's own pattern ("mm/dd/yyyy" or the like). |
| TextArea | As Field/Text/Medium, as tall as its `rows`. Focus, error and disabled are the same. | It can be pulled taller by its corner, never wider. |
| Checkbox, not ticked | A 16 px box: Paper, the field's 1 px edge #928272, a 4 corner. The words beside it in the text colour at 14 px. | Each box with its words answers a press over 44 px of height. |
| Checkbox, ticked | The box fills with dark green and shows the system's tick (`Icon` `check`) in white. | |
| Checkbox, focus | The 2 px dark green outline, 2 px out from the box. | |
| Checkbox, disabled | The box in Sand 80 with a faint line edge; the tick and the words in #928272. | Cannot be focused or changed. |

### Accessibility

- **Role:** a text input or a select, each tied to its label. A hidden label becomes the input's `aria-label`.
- **Keyboard:** Tab reaches it. In a select, Up and Down change the choice.
- **Screen reader:** an error sets `aria-invalid` and ties the message to the field with `aria-describedby`; the message has `role="alert"`.
- **Not colour alone:** the error is a message in words; the edge only marks the field.
- **Touch target:** 44 px tall.
- **CheckboxGroup:** a `fieldset` with its `legend`, so a screen reader reads the group's name with each box. Each box is a real checkbox inside its own `label`: Tab reaches each one, Space ticks and unticks it, and a press on the words does the same. Ticked is not colour alone: the tick is drawn.
- **Date:** the browser's own date input. The keyboard moves between day, month and year and changes each with Up and Down.
- **Contrast on the page colour, measured 2026-12-08** (the Client Details sections have no fill, so labels and checkbox words sit on Page #F9F6F4): the words of a checkbox 18.81 : 1; a label and the group's name 4.95 : 1; the error message 4.53 : 1; the edge of a field or an empty box 3.45 : 1 against the page and 3.71 : 1 against its own Paper fill; a ticked box, dark green, 12.40 : 1 against the page; the white tick on dark green 13.34 : 1; the focus outline 12.40 : 1. A ticked box against an unticked one's edge is 3.59 : 1. Disabled, exempt: words #928272 on Page 3.45 : 1, the tick on Sand 80 3.16 : 1.
- **Contrast, measured:** text on Paper 20.24 : 1; the error message, Danger on Paper 4.87 : 1; the focus edge, dark green on Paper 13.34 : 1. The resting edge, #928272, is 3.71 : 1 on Paper and 3.45 : 1 on Page, and passes the 3 to 1 an edge needs (chosen 2026-11-27, specimen 01, decision 2; the sheet's Sand 40 measured 1.66). The label is in the muted colour #76695C, 5.32 : 1 on Paper, which passes 4.5 (chosen 2026-11-27, specimen 01, decision 1; the sheet's #928272 measured 3.71).

### Do and don't

| Do | Don't |
|---|---|
| Always give a label, even when it is hidden. | Use placeholder text as the label, or at all. |
| Say in the message what to do. | Show an error before the person has tried to save. |
| Use Field/Select inside a form, and Menu/Pick for a choice that saves at once. | Use Field/Select for the Assigned Agent on the opportunity's line: that one saves at once and is a Menu. |

### Code example

```tsx
import { TextField, TextAreaField, DateField, CheckboxGroup } from '@ds/components/Field/Field.tsx'

// SAMPLE wording, from the wireframe.
<TextField
  label="Name"
  size="large"
  value={name}
  onChange={setName}
  autoFocus
  error={triedToSave && name.trim() === '' ? 'A name is needed.' : undefined}
/>

// The labels are spec 003's. The option values are this example's own.
<TextField label="Email Address" size="medium" type="email" value={email} onChange={setEmail} error={emailError} />
<TextField label="Phone Number" size="medium" type="tel" value={phone} onChange={setPhone} />
<TextAreaField label="Address" rows={3} value={address} onChange={setAddress} />
<DateField label="Date of Birth" value={born} onChange={setBorn} />
<CheckboxGroup
  label="Communication Preferences"
  options={[
    { value: 'email', label: 'Email' },
    { value: 'phone', label: 'Phone Call' },
    { value: 'video', label: 'Video Call' },
  ]}
  value={preferences}
  onChange={setPreferences}
/>
```

### Known gaps

- **The checkbox's size and corner were taken from existing tokens, not chosen by the owner** (added 2026-12-08). The box is `--size-icon` (16 px, the kit's icon) with `--radius-inner` (4, the kit's "small inner pieces"); the tick is the system's `check` icon. No source draws a checkbox: the kit has none and the client's capture was not used for its look. The other existing size that would fit is `--size-count` (20 px).
- **The checkbox has no hover look and no error look.** The field has no hover; spec 003 validates only the email.
- **Field/Date is the browser's own.** How the date is written (the order of day, month and year), the empty pattern, the small calendar button and the calendar it opens belong to the browser and the computer's language, and differ between browsers. They were not restyled, and not looked at in a browser.
- **Field/TextArea can be pulled taller** by the browser's own corner grip. It does not grow by itself as text is typed.
- **`type="email"` inside a `form` brings the browser's own error bubble on submit** unless the form has `noValidate`. Spec 003 wants the error in words under the field, so the screen should set `noValidate` or not use a submitting form.
- **TextArea, Date and CheckboxGroup have no `hideLabel`, `autoFocus` or `ref`.** Not asked for.

- **The resting edge and the label are not the sheet's own values.** The sheet's values failed contrast, and the owner chose these on 2026-11-27 (specimen 01). Whether the client is asked about them is still open.
- **The large field sets the name in the serif at 18 px,** the kit's size for a name on a card. It was 19 px until 2026-12-03 (specimen 02, decision 3); it follows `--font-size-name`.
- **Field/Select is not used by spec 002,** which took the Assigned Agent field out of the New Opportunity window. It is kept.
- **The select uses the browser's own arrow and list.** It was not restyled.
- **No hover look, no help text under a field, no character count.** None is in the wireframe.
- **TEMPORARY values used:** the two stand-in fonts, and `--duration-standard` and `--easing-standard` (until the motion phase).
