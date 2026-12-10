## Component: SectionHeading

Added 2026-12-03 for spec 002.

### Why it was added

- **The problem:** spec 002 heads the parts of an opened opportunity with the kit's headings: "Lead Itinerary" with a line of help under it, and "Options" with a count, each followed by a rule to the edge.
- **What almost fits:** Group has a heading with a count, but it always wraps what it heads in a section that can fold, and it has no line of context. A heading that only labels what follows did not exist.
- **The proposal:** the kit's two headings ("Section headings") as one component. Group now wears the same Sub look, so a fixed heading and a folding one sit on one rhythm.

### Description

A heading for a part of a page. It only labels; it does not fold. For a heading that folds, use Group.

Files: `SectionHeading.tsx`, `SectionHeading.css`.

### Variants

| Variant | Drawn (kit's words in quotes) | Use when |
|---|---|---|
| `SectionHeading/Main` | "One quiet line", sans 18 / 500, "a muted count beside it, the context on a muted line under it". | The heading of a whole section. |
| `SectionHeading/Sub` | "Muted label and count, then a 1px rule to the edge." Sans 15 / 500, in the muted text colour. `sub`. | "Splits one list into groups without boxes": Lead Itinerary, Options. |

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `title` | string | required | The heading. |
| `count` | number | none | How many things the section holds. Left out, no count is shown. |
| `context` | node | none | One muted line under the heading. |
| `sub` | boolean | `false` | SectionHeading/Sub. |
| `level` | `2 \| 3 \| 4` | required | The heading's level in the page outline. |
| `id`, `className` | string | none | `id` lets a list name itself by its heading (`aria-labelledby`). |

### States

A heading is not a control. It has one state.

### Accessibility

- **Role:** a real heading at the level given, so the page outline is right. The count is read as part of the heading ("Options 2"). The rule is hidden from a screen reader.
- **Keyboard:** none; it cannot be focused.
- **Contrast, measured:** Main, text on Page 18.81 : 1, on Paper 20.24 : 1. Sub, the muted colour #76695C on Page 4.95 : 1, on Paper 5.32 : 1 (text needs 4.5). The count and the context line use the same muted colour. The rule is the kit's Line: 1.25 : 1, decoration only.

### Do and don't

| Do | Don't |
|---|---|
| Give the level that fits the page outline. | Pick a level for its size: the look does not depend on it. |
| Use the context line for one short sentence. | Put a button in the context line. |
| Use Sub to split one list into groups. | Box each group as well. |

### Code example

```tsx
import { SectionHeading } from '@ds/components/SectionHeading/SectionHeading.tsx'

// SAMPLE wording, from spec 002.
<SectionHeading sub level={3} title="Lead Itinerary" context="Drag an itinerary to the top by its handle to make it the lead." />
<SectionHeading sub level={3} title="Options" count={2} />
```

### Known gaps

- **The Sub heading's size, 15 px, is read from the kit's own sample** ("Other stays"); the kit's type table does not list it.
- **The Sub heading is in #76695C, not the kit's Text muted #928272,** by the owner's decision of 2026-11-27 (the kit's value is 3.45 : 1 on Page; small text needs 4.5).
- **The count is a number only.** The kit's main heading shows "9 results" in words; spec 002 does not need it. If a spec does, `count` would need to take words.
- **TEMPORARY values used:** `--font-family-body` (a stand-in font).
