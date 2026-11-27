## Component: Skeleton

### Description

A plain block that holds the place of content while it loads, so the page does not jump when the content arrives. Version 2 uses it on the client page while the opportunities load: two row blocks in the list's place and one large block in place of the opened opportunity.

Files: `Skeleton.tsx`, `Skeleton.css`.

### Variants

| Variant | Use when |
|---|---|
| `Skeleton/Row` | The place of one opportunity row. 92 px tall, 12 radius. |
| `Skeleton/Panel` | The place of the opened opportunity. 420 px tall, 16 radius. |

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `shape` | `'row' \| 'panel'` | required | The variant. |

### States

One state. It does not move.

### Accessibility

- **Role:** none. The block is hidden from screen readers.
- **Screen reader:** put the words ("Loading opportunities") beside it in an element with `role="status"`. The block alone tells a screen reader nothing.
- **Contrast, measured:** Sand 80 against Page 1.09 : 1. The block is very faint on the page colour, so the words beside it are what say that something is loading.

### Do and don't

| Do | Don't |
|---|---|
| Show the words "Loading ..." with it. | Rely on the block alone. |
| Keep controls that cannot be used yet on screen and unavailable. | Use a Skeleton for something that will take a moment only. |

### Code example

```tsx
import { Skeleton } from '@ds/components/Skeleton/Skeleton.tsx'

// SAMPLE wording, from the wireframe.
<p role="status">Loading opportunities</p>
<Skeleton shape="row" />
<Skeleton shape="row" />
```

### Known gaps

- **Both heights are the wireframe's,** kept by the decision of 2026-11-27 (specimen 05). They will not match the real rows exactly.
- **It does not move.** A moving shimmer is a motion choice and is left to the motion phase.
- **Very faint on the page colour** (1.09 : 1). On Paper it is 1.17 : 1.
- **TEMPORARY values used:** none.
