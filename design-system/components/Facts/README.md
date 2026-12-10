## Component: Facts

### Description

A list of names and values: "Travelers, 2 Adults". It is a part of other things: the itinerary card, a dialog, the older short row. A fact with nothing to show is left out, never shown empty.

Files: `Facts.tsx`, `Facts.css`.

### Variants

| Variant | Drawn | Use when |
|---|---|---|
| `Facts/Pairs` | One fact per line; the names in one column, the values in the next. The name column is one fixed width, 136 px (`--size-facts-label`), so values start at the same place on every card. 14 px, 6 px between lines, as the lines of the kit's fact panel. | Inside something that already has its own panel: the two blocks of an itinerary card. New on 2026-12-03. |
| `Facts/Panel` | The same, on the kit's page-coloured panel with 10 corners. | The same list standing on white by itself. New on 2026-12-03. |
| `Facts/Pairs` or `/Panel` with `columns={2}` | Two columns, filled downward. In each line the name is on the left and the value on the right, so figures line up on their right edge. Since 2026-12-05 a name never wraps and a value never breaks. The holder may set `--ds-facts-column-min` (the narrowest a column may be); where two such columns do not fit, the facts fall to one column. Left unset, there are always two. A line too narrow for its name and value puts the value, whole, under its name at the right. | The Cost Summary: four lines as two columns of two. |
| `Facts/Inline` | Pairs side by side, the name above the value, wrapping. | From before round 2: the older short row. |
| `Facts/Line` | The same, on the page-coloured panel. | From before round 2. |
| `Facts/Rows` | One pair per row, name left, value right, a thin line between rows. | From before round 2. |
| `Facts/Table` | A name column, then the value, with thin lines. | Inside a dialog. |

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `layout` | `'pairs' \| 'panel' \| 'inline' \| 'line' \| 'rows' \| 'table'` | required | The variant. |
| `items` | `{ label: string; value: node; action?: node }[]` | required | Only facts that have a value. |
| `columns` | `1 \| 2` | `1` | For Pairs and Panel only. |
| `className` | string | none | |

An item's `action` is a small Button/Text after the value: "Edit" after the Booking Team's names. Inside a value, the class `ds-facts__strong` sets words at weight 500.

Changed on 2026-12-05 (second audit: "$42,300.00" broke as "$42,300.0" / "0" in the Cost Summary): with `columns={2}`, names and values have `white-space: nowrap` and values lose `overflow-wrap: anywhere`; the two columns are newspaper columns (CSS multi-column) in place of a grid, so they can fall to one; the 6 between lines is room under each line. No prop changed. The page-side count `--ds-facts-rows` is no longer set or read. One column (Pairs, Panel), Inline, Line, Rows and Table are unchanged.

Changed on 2026-12-04: in Pairs and Panel with one column, the name column went from "as wide as its longest name" to one fixed width, `--size-facts-label`. No prop changed. Two columns (`columns={2}`), Inline, Line, Rows and Table are as they were.

Changed on 2026-12-03: `'pairs'` and `'panel'` added to `layout`; `columns` and an item's `action` added. Nothing was removed.

### States

Facts are not a control. An `action` has the states of Button/Text.

### Accessibility

- **Role:** a description list (`dl`), so a screen reader reads each name with its value.
- **Keyboard:** none, except an `action`, which is a button reached with Tab.
- **An action needs its own name:** several cards each have an "Edit". Give each an `aria-label` that says what it edits ("Edit booking team for Botswana Adventure").
- **Touch target:** an action is drawn 32 px tall inside a 20 px line and answers a press over 44 px of height. In a list of facts 6 px apart, that area reaches over the lines above and below; they hold only text, so nothing else is pressed by mistake. Do not put actions on two lines next to each other.
- **Contrast, measured:** values, text on Paper 20.24 : 1, on the panel (Page) 18.81 : 1. Names, #76695C on Paper 5.32 : 1, on the panel 4.95 : 1 (text needs 4.5). The panel against Paper is 1.08 : 1; the lines of Rows and Table (Sand 80) are 1.17 : 1 on Paper: both decoration.

### Do and don't

| Do | Don't |
|---|---|
| Leave out a fact that has no value. | Show "None" or a dash for a missing value unless the spec says so. |
| Use two columns for figures, so they line up. | Use two columns for long text values. |
| Write values out in full before passing them. | Format money or dates inside a screen in two different ways. |

### Code example

```tsx
import { Facts } from '@ds/components/Facts/Facts.tsx'

// SAMPLE content, from spec 002.
<Facts layout="panel" columns={2} items={[
  { label: 'Supplier Cost', value: '$24,300.00' },
  { label: 'My Margin', value: '$6,150.00' },
  { label: 'Sell Price', value: '$30,450.00' },
  { label: 'Invoiced', value: '$7,612.50' },
]} />
```

### Known gaps

- **The name column's width, 136 px, is `TEMPORARY`.** It is sized to hold "Booking Reference" on one line with a little room, by reckoning from the font's size; it was not measured on screen. A name longer than the column wraps onto a second line; nothing is cut off.
- **The fixed column is for Pairs and Panel only.** Facts/Table, inside a dialog, still sizes its name column by its longest name.
- **The kit's fact panel has an icon at the start of each line.** Spec 002's facts have names and no icons, so Pairs has a name column in its place.
- **Pairs and Table use a newer way of lining up columns** (CSS subgrid). Browsers from before late 2023 would draw the name and value stacked, not side by side.
- **Two columns: a value wider than a whole column would still overflow it.** Not possible with the amounts on the page (the widest, "$100,000.00", is 92 px; a column on the card is at least 208), but a value with no room at all is not cut either. Measured at the stand-in font only.
- **Two columns are balanced by the browser.** With an odd number of facts the first column holds one more. Not seen on screen: the page always passes four.
- **Inline, Line and Rows are kept for the older short row** and the screens built before round 2; spec 002 does not use them.
- **TEMPORARY values used:** `--font-family-body` (a stand-in font); `--size-facts-label`.
