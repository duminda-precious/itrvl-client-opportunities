## Component: KeptRoom

### Description

A dashed box that keeps room for something that is not designed yet. Version 2 has one, to the right of the lead card: room for change proposals next to the lead, and a summary of what changed between versions (brief, "coming next"). Nothing is designed in it.

It is scaffolding for the prototype, not part of the product's look.

Files: `KeptRoom.tsx`, `KeptRoom.css`.

### Variants

One.

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `title` | string | required | What the room is kept for. |
| `children` | node | none | A sentence more. |

### States

One state. It is not a control.

### Accessibility

- **Role:** an `aside`, read in place.
- **Contrast, measured:** text on Page 18.81 : 1. The dashed edge is the sheet's Sand 40 #D3C7BC, through a token of its own, `--color-border-kept-room`: 1.66 : 1 on Paper, 1.54 : 1 on Page. That is below the 3 to 1 an interface part needs, and it is allowed because the edge is decoration: the box is found by its words.

### Do and don't

| Do | Don't |
|---|---|
| Say plainly that nothing is designed here yet. | Draw anything inside it that looks like a design. |
| Remove it when the real thing is designed. | Ship it to agents as product copy without the owner's word. |

### Code example

```tsx
import { KeptRoom } from '@ds/components/KeptRoom/KeptRoom.tsx'

// SAMPLE wording, from the wireframe.
<KeptRoom title="Room kept for what comes next.">
  Change proposals next to the lead, and a summary of what changed between versions. Nothing is designed here yet.
</KeptRoom>
```

### Known gaps

- **Whether this box is shown to the client at all** is an open question (O-42: scaffolding or product copy).
- **Its width is the screen's to set.** The wireframe gives it 230 px beside the lead card; that value is the token `--layout-kept-room-column`, and the gap between the card and the box is `--space-4`.
- **Its faint edge was decided on 2026-11-27** (the ten points, point 2). Between the choice of the field edge and that decision it shared the text field's stronger edge; it no longer does.
- **TEMPORARY values used:** `--font-family-body` (a stand-in font).
