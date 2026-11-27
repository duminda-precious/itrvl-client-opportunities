## Component: EmptyState

### Description

Says that there is nothing here yet and offers the way to start. Version 2 uses it three times: a client with no opportunities, an opportunity with no itineraries, and the Current group when every opportunity is past.

Files: `EmptyState.tsx`, `EmptyState.css`.

### Variants

| Variant | Use when |
|---|---|
| `EmptyState/Block` | A whole area is empty: a title, a sentence or two, and the buttons that start something. |
| `EmptyState/Slim` | One group inside a list is empty: one line, the words on the left and one button on the right. `slim`. |

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `title` | string | required | What is empty: "No opportunities yet". |
| `children` | node | none | How to start. Not shown in EmptyState/Slim. |
| `actions` | node | none | The Buttons. |
| `slim` | boolean | `false` | EmptyState/Slim. |
| `level` | `3 \| 4` | none | Makes the title a heading of that level. Left out, it is plain text. |

### States

One state. Its buttons have their own.

### Accessibility

- **Role:** plain content, read in place. Give `level` when the empty block stands where a headed section would be.
- **Keyboard:** Tab reaches its buttons.
- **Contrast, measured:** text on Sand 80 17.23 : 1. The block itself, Sand 80 against Page, is 1.09 : 1, so it is found by its words, not its edge.

### Do and don't

| Do | Don't |
|---|---|
| Say what is missing and offer the action that fills it. | Leave an empty area with no words. |
| Use the same button labels as elsewhere on the page. | Offer more than two actions. |

### Code example

```tsx
import { EmptyState } from '@ds/components/EmptyState/EmptyState.tsx'
import { Button } from '@ds/components/Button/Button.tsx'

// SAMPLE wording, from the wireframe.
<EmptyState
  title="No opportunities yet"
  actions={<>
    <Button variant="outline" href={builderUrl}>Build New Itinerary</Button>
    <Button variant="outline" onClick={openNewOpportunity}>New Opportunity</Button>
  </>}
>
  Build New Itinerary starts a trip in the builder. New Opportunity sets one up here first, to build in later.
</EmptyState>
```

### Known gaps

- **The look has no source.** The sheet says to hide a section that has no data and draws no empty state; the wireframe needs one. It is built from the sheet's "light fills" (Sand 80) and 12 radius. Say if it should be shown as a choice.
- **On the page colour the block is faint** (1.09 : 1).
- **Which button is the main one** in an empty block is for the spec.
- **TEMPORARY values used:** `--font-family-body` (a stand-in font). The rest were chosen on 2026-11-27.
