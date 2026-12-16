## Component: EmptyState

### Description

What stands in a place that has nothing in it yet. In the look of the kit's empty section since 2026-12-03: paper inside a dashed Sand 40 edge, 14 corners, no shadow. The kit's rule: "One line that names what will appear, one line on how to add it, one action. Used only where the agent can act. Sections with nothing to act on hide."

Files: `EmptyState.tsx`, `EmptyState.css`. The action is a Button: since 2026-12-17 an outlined one, `Button/Outline`.

### Changed on 2026-12-17: the action is an outlined button

Spec 007, row C4 (the consistency pass; audit point 4, open item O-165; ledger F-81; `project/decisions.md`, 2026-12-17). **The lead's judgment, not the owner's pick:** the owner said "Continue all without asking. Use your best judgment", and can overrule it.

- **The rule:** the one action of an empty state is `Button/Outline`, the system's second button (34 px tall, a 1 px Sand 40 edge, dark green words), with the `add` icon before its words where the page's own button for the same thing has one. It was `Button/Text`.
- **Why:** it is the look "+ Build New Itinerary" has in an opportunity's header, so the same action looks the same in both places. "+ New Opportunity" in an empty client is outlined too, not dark: the dark one in the client's header is the page's one main button.
- **This departs from the kit's drawing.** The kit builds its empty section "from the text button, line and type values" and draws a text button with an icon.
- **No code changed here.** The page passes the button in `actions`; the component draws whatever it is given. The builder changes the two buttons on the client page ("+ Build New Itinerary" in an opportunity with no itineraries, "+ New Opportunity" for a client with no opportunities).
- **On the components page** the three samples, the two Blocks and the Slim, now hold an outlined button.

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
| `actions` | node | none | The one action: a `Button/Outline` (since 2026-12-17; see above). |
| `slim` | boolean | `false` | EmptyState/Slim. |
| `level` | `3 \| 4` | none | The level of the title in the page outline. Left out, the title is plain text. |

No prop changed on 2026-12-03; only the look.

### States

One state. The action has the states of the Button it is: Button/Outline's hover (a Sand 80 fill), focus ring and unavailable look.

### Accessibility

- **Role:** plain content. With `level`, the title is a heading and can be reached by heading.
- **Keyboard:** Tab reaches the action.
- **Touch target:** the action is a Button: drawn 34 px tall as Button/Outline, and at least 44 px of height answers a press.
- **Contrast, measured:** the title, text on Paper 20.24 : 1; the line of help, #76695C on Paper 5.32 : 1; the action, dark green on Paper 13.34 : 1, and 11.36 : 1 on its Sand 80 hover fill. The outlined button's own edge, Sand 40, is 1.66 : 1 on Paper, under the 3 : 1 an edge needs when it is the only sign of a control; the button is also marked by its dark green words (Button's own known gap, waiting on the owner on specimen 07). The dashed edge, Sand 40, is 1.66 : 1 on Paper and 1.54 : 1 on Page: decoration, the block is read by its words.

### Do and don't

| Do | Don't |
|---|---|
| Name what will appear, say how to add it, offer one action. | Offer two or three buttons. |
| Use it only where the person can act. | Show it where there is nothing to do: hide the section. |
| Use the same word on the action as on the page's own button for it. | Say "Nothing here" with no way forward. |
| Pass the action as a `Button/Outline`. | Pass a `Button/Primary`: the page already has its one main button. Or a `Button/Text`, as before 2026-12-17. |

### Code example

```tsx
import { EmptyState } from '@ds/components/EmptyState/EmptyState.tsx'

// Wording from spec 002.
<EmptyState
  level={3}
  title="No itineraries yet"
  actions={<Button variant="outline" icon={<Icon name="add" />} onClick={build}>Build New Itinerary</Button>}
>
  Build New Itinerary or Import Booking adds the first one. It becomes the lead.
</EmptyState>
```

### Known gaps

- **The kit says "no component yet"** for the empty section: it is "built from the text button, line and type values". This component follows the kit's drawing.
- **Which Button the action is** is passed by the page; the component cannot stop another one. The rule since 2026-12-17 is `Button/Outline` (the lead's judgment; spec 007, row C4). The kit draws a text button with an icon.
- **The outlined action has not been seen on screen** in an empty state (2026-12-17). No preview was run. By calculation an EmptyState/Block is 2 px taller than with the 32 px text button, and an EmptyState/Slim is 56 px tall where it was 54 (a 34 px button, 10 px of padding above and below it, and the 1 px dashed edge).
- **No screen uses EmptyState/Slim.** The rule is written for it too, as it is the same one action.
- **`actions` can hold more than one button.** The component does not stop it; the kit's rule is one.
- **TEMPORARY values used:** `--font-family-body` (a stand-in font).
