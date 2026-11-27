## Component: Facts

### Description

A list of facts, each a name and a value: "Booking Reference 274567", "Sell Price $30,450". It is a part used inside ItineraryCard, ItineraryRow and Dialog; a screen can also use it on its own. A fact with nothing to show is left out of the list, never shown empty (sheet line 6: "If a value is missing, hide the section").

Files: `Facts.tsx`, `Facts.css`.

This part was not in the list of components asked for. It was added because three of the components asked for need the same list of facts. Say if it should be folded back into them.

### Variants

| Variant | Use when |
|---|---|
| `Facts/Line` | The key facts of a card, on a sand line (sheet line 43). |
| `Facts/Inline` | Facts side by side with no fill: the cost lines, the facts inside a row's fold. |
| `Facts/Rows` | One fact per row, the name on the left and the value on the right. |
| `Facts/Table` | A name column and a value column with thin dividers: the "New lead" and "Lead now" lines of a dialog. |

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `layout` | `'line' \| 'inline' \| 'rows' \| 'table'` | required | The variant. |
| `items` | `{ label: string; value: node }[]` | required | The facts. An empty list shows nothing at all. |

### States

Not a control. One state. With no items it renders nothing.

### Accessibility

- **Role:** a description list (`dl`), so a screen reader pairs each name with its value.
- **Contrast, measured:** values, text on Sand 80 17.23 : 1 and on Paper 20.24 : 1. Names are in the muted colour #76695C: 4.53 : 1 on Sand 80 and 5.32 : 1 on Paper, which pass 4.5. It was chosen on 2026-11-27 (specimen 01, decision 1); the sheet's #928272 measured 3.16 and 3.71 and failed.

### Do and don't

| Do | Don't |
|---|---|
| Leave out a fact that has no value. | Show a dash or "N/A" for a missing value. |
| Pass a Status as the value of a status fact. | Put a button inside a fact. |

### Code example

```tsx
import { Facts } from '@ds/components/Facts/Facts.tsx'

// SAMPLE values, from the wireframe.
<Facts layout="line" items={[
  { label: 'Booking Reference', value: '274567' },
  { label: 'Travelers', value: '2 Adults' },
]} />
```

### Known gaps

- **On the sand line, fact names pass by a thin margin:** 4.53 against the 4.5 needed.
- **The name sits above the value.** The wireframe writes "Name: value" on one line; today's page puts a small grey name above the value, and that is followed here. Say if it should be the other way.
- **Each fact needs a different name:** the name is used to tell the facts apart.
- **TEMPORARY values used:** `--font-family-body` (a stand-in font). The rest were chosen on 2026-11-27.
