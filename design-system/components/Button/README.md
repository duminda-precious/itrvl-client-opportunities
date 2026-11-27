## Component: Button

### Description

Something a person presses to do one thing, or a link that leaves the page. The label is a short verb that says what happens. Use Button/Primary for the one main action in a view, Button/Soft or Button/Outline for the others, and Button/Text for small actions and links such as "Edit Itinerary", "Undo" and "Close".

Files: `Button.tsx`, `Button.css`.

### Variants

| Variant | Use when |
|---|---|
| `Button/Primary` | The one main action: Create, Make Lead, Try Again. Dark green, white words (sheet line 40). |
| `Button/Soft` | A supporting action; green soft fill (sheet line 41). The full sheet: "to change something already chosen". |
| `Button/Outline` | A supporting action; outlined in dark green (sheet line 41). The full sheet: "a secondary way forward". Also the look of the "More" menu's button. |
| `Button/Text` | A small action or a link (sheet line 41). |

One size: 44 px tall (sheet line 40).

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `variant` | `'primary' \| 'soft' \| 'outline' \| 'text'` | required | The look. There is no default, so each use is a choice. |
| `children` | node | required | The label. |
| `icon` | node | none | An outlined line icon, placed before the label. |
| `unavailable` | boolean | `false` | The action cannot be used now. |
| `href` | string | none | Given, the button is a link. |
| `type` | `'button' \| 'submit'` | `'button'` | `submit` inside a Dialog that is a form. |
| `onClick` | function | none | Not called while unavailable. |
| `autoFocus`, `id`, `className`, `aria-label`, `aria-describedby` | | none | Passed to the element. |

### States

| State | Visual | Behavior |
|---|---|---|
| Default | As the variant. | |
| Hover | Primary: Green hover #1C454B. Soft: gains a dark green edge. Outline and Text: a Sand 80 fill. | Colours fade over `--duration-standard`. |
| Pressed | The same as hover. | No source gives a pressed look. |
| Focus | A 2 px dark green outline, 2 px out. | Keyboard focus only. |
| Unavailable | A Sand 80 fill with words in the sheet's Text muted #928272; Text has no fill. Every variant looks the same. | Stays in the tab order; a press does nothing. Say why beside it. |
| Loading | Not built. See known gaps. | |

### Accessibility

- **Role:** a `button`, or a link when `href` is given.
- **Keyboard:** Tab reaches it; Enter or Space presses a button; Enter follows a link.
- **Screen reader:** read by its label, or by `aria-label` when the label alone does not say what it acts on ("More for Claire Whitman Botswana"). Unavailable is announced through `aria-disabled`, and the button can still be reached, so the reason beside it can be read. Tie the reason to the button with `aria-describedby`.
- **Touch target:** 44 px tall. A very short label makes a narrow button: "Undo" is about 50 px wide.
- **Contrast, measured:** white on dark green 13.34 : 1; white on Green hover 10.49 : 1; dark green on Green soft 9.07 : 1; dark green on Paper 13.34 : 1, on Page 12.40 : 1, on Sand 80 11.36 : 1. Unavailable: the sheet's Text muted #928272 on Sand 80 3.16 : 1, and on Paper 3.71 : 1 for Button/Text (a control that cannot be used is exempt, which is why the reason is written in the text colour).

### Do and don't

| Do | Don't |
|---|---|
| Use one Primary in a view. | Put two Primary buttons side by side. |
| Write the label as a short verb that says what happens. | Use "OK" or "Submit". |
| Keep an unavailable button on screen and say why. | Hide a button the person expects, or leave an unavailable one unexplained. |
| Give two buttons with the same word different `aria-label`s. | Rely on position to tell two "More" buttons apart. |

### Code example

```tsx
import { Button } from '@ds/components/Button/Button.tsx'

// SAMPLE wording, from the wireframe.
<Button variant="primary" type="submit" unavailable={name.trim() === ''}>Create</Button>
<Button variant="outline" onClick={openNewOpportunity}>New Opportunity</Button>
<Button variant="text" href={editUrl}>Edit Itinerary</Button>
```

### Known gaps

- **Which secondary look goes where is not decided.** The short sheet offers Soft "or" Outline. Both are built; each spec says which it uses.
- **No loading state.** The approved cut leaves "the working state of a button" out, and no source draws one. Until it is decided, a screen can set `unavailable` while an action runs.
- **No small size.** The full sheet has a 34 px button and a 32 px text button; the short sheet gives 44 px only.
- **No icons.** The sheet asks for Material Outlined icons before the label. No icon set is installed. The `icon` slot is ready.
- **The primary button does not lift on hover** as the full sheet describes. Movement is left to the motion phase.
- **TEMPORARY values used:** `--font-family-body` (a stand-in font), and `--duration-standard` and `--easing-standard` (until the motion phase). Everything else the Button uses was chosen on 2026-11-27, the unavailable look included (specimen 05).
- **Label case** was chosen on 2026-11-27: Title Case (specimen 06, decision 11). The component shows the words it is given.
