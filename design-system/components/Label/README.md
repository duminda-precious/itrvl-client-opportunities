## Component: Label

### Description

A word in a small pill that says where something stands: which itinerary is the lead, whether an itinerary is active, whether an opportunity is current or past, which opportunity is showing, and which itinerary is a fresh copy. The word is always shown. This follows the decision of 2026-11-27: the lead is "marked with a word label", never colour alone.

For a booking status (Quoted, Confirmed), use Status, not Label. For the kind of an itinerary (Africa, Proposal), use Tag.

Since 2026-12-03 it is drawn as the kit's sand pill without a dot: 24 px tall, fully round, 12 / 500 with +0.04em. Spec 002 uses Label/Current and Label/Past; the other five are kept for the screens built before round 2.

Files: `Label.tsx`, `Label.css`.

### Variants

| Variant | Use when | Visual |
|---|---|---|
| `Label/Lead` | The lead itinerary of an opportunity. | Green soft fill, dark green word. |
| `Label/Active` | An itinerary that is active and not the lead. | Sand 80 fill, text colour. |
| `Label/Inactive` | An itinerary that was made inactive. | No fill, a thin sand-brown edge. |
| `Label/Current` | Beside the name of an opened current opportunity. | Sand 80 fill. |
| `Label/Past` | Beside the name of an opened past opportunity. | Sand 80 fill. |
| `Label/Showing` | On the list row of the opportunity that is open beside the list. | Green soft fill, dark green word. |
| `Label/NewCopy` | On an itinerary that was just copied. | No fill, a dark green edge. |

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `kind` | `'lead' \| 'active' \| 'inactive' \| 'current' \| 'past' \| 'showing' \| 'new-copy'` | required | Which label. |
| `children` | node | required | The word. |

### States

A label is not a control. It has one state.

### Accessibility

- **Role:** plain text, read in place. Put it before the name it describes so it is heard first ("Lead, Botswana Adventure").
- **Keyboard:** none; it cannot be focused.
- **Not colour alone:** the word carries the meaning. Active, Current and Past look the same on purpose.
- **Contrast, measured:** dark green on Green soft 9.07 : 1; text on Sand 80 17.23 : 1; text on Paper 20.24 : 1; dark green on Paper 13.34 : 1. The Inactive edge, #928272, is 3.71 : 1 on Paper and 3.45 : 1 on Page (with the sheet's Sand 40 it was 1.66 : 1).

### Do and don't

| Do | Don't |
|---|---|
| Show exactly one Lead in an opportunity. | Tell Lead from Active by the fill alone. |
| Put the label before the name. | Use a label as a button. |
| Pass the word in, so wording can change in one place. | Use Label for a booking status. |

### Code example

```tsx
import { Label } from '@ds/components/Label/Label.tsx'

// SAMPLE wording, from the wireframe.
<Label kind="lead">Lead</Label>
<Label kind="new-copy">New copy</Label>
```

### Known gaps

- **The fills were chosen 2026-11-27** (specimen 03, decision 5). The size and type are the kit's since 2026-12-03. The kit itself draws no label of this kind: its sand pill always holds a status dot.
- **Spec 002 names only Current and Past** for Label. On its cards the lead is told by its place under the "Lead Itinerary" heading and its green handle strip, not by a Label/Lead.
- **The Inactive edge uses `--color-border-field`,** so it became stronger when the field edge was chosen (specimen 01, decision 2). The owner saw it that way on that specimen.
- **TEMPORARY values used:** `--font-family-body` (a stand-in font).
