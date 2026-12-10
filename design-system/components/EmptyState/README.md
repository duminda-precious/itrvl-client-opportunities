## Component: EmptyState

### Description

What stands in a place that has nothing in it yet. In the look of the kit's empty section since 2026-12-03: paper inside a dashed Sand 40 edge, 14 corners, no shadow. The kit's rule: "One line that names what will appear, one line on how to add it, one action. Used only where the agent can act. Sections with nothing to act on hide."

Files: `EmptyState.tsx`, `EmptyState.css`. The action is a Button.

### Variants

| Variant | Drawn | Use when |
|---|---|---|
| `EmptyState/Block` | Three lines stacked: the title at 15 / 500, the line of help in the muted colour, the action. 22 px padding. | A whole section is empty: an opportunity with no itineraries, a client with no opportunities. |
| `EmptyState/Slim` | One line: the title at body size on the left, the action on the right. `slim`. | An empty group inside a list. |

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `title` | string | required | What will appear here: "No itineraries yet". |
| `children` | node | none | One line on how to add the first one. Left out in Slim. |
| `actions` | node | none | The one action: a Button. |
| `slim` | boolean | `false` | EmptyState/Slim. |
| `level` | `3 \| 4` | none | The level of the title in the page outline. Left out, the title is plain text. |

No prop changed on 2026-12-03; only the look.

### States

One state. The action has the states of the Button it is.

### Accessibility

- **Role:** plain content. With `level`, the title is a heading and can be reached by heading.
- **Keyboard:** Tab reaches the action.
- **Touch target:** the action is a Button: at least 44 px of height answers a press.
- **Contrast, measured:** the title, text on Paper 20.24 : 1; the line of help, #76695C on Paper 5.32 : 1; the action, dark green on Paper 13.34 : 1. The dashed edge, Sand 40, is 1.66 : 1 on Paper and 1.54 : 1 on Page: decoration, the block is read by its words.

### Do and don't

| Do | Don't |
|---|---|
| Name what will appear, say how to add it, offer one action. | Offer two or three buttons. |
| Use it only where the person can act. | Show it where there is nothing to do: hide the section. |
| Use the same word on the action as on the page's own button for it. | Say "Nothing here" with no way forward. |

### Code example

```tsx
import { EmptyState } from '@ds/components/EmptyState/EmptyState.tsx'

// Wording from spec 002.
<EmptyState
  level={3}
  title="No itineraries yet"
  actions={<Button variant="text" icon={<Icon name="add" />} onClick={build}>Build New Itinerary</Button>}
>
  Build New Itinerary or Import Booking adds the first one. It becomes the lead.
</EmptyState>
```

### Known gaps

- **The kit says "no component yet"** for the empty section: it is "built from the text button, line and type values". This component follows the kit's drawing.
- **Which Button the action is** is the page's choice. The kit draws a text button with an icon.
- **`actions` can hold more than one button.** The component does not stop it; the kit's rule is one.
- **TEMPORARY values used:** `--font-family-body` (a stand-in font).
