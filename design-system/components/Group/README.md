## Component: Group

### Description

A heading with a count, over the things it counts. It can fold and unfold. Use it for "Current" and "Past" in the opportunity list, and for "Other versions" and "Inactive" inside an opened opportunity.

Files: `Group.tsx`, `Group.css`.

### Variants

| Variant | Use when |
|---|---|
| `Group/Fixed` | The group is always open: "Current", "Other versions". |
| `Group/Foldable` | The group can be folded away: "Past" (folded on arrival, open by itself when nothing is current), "Inactive". |

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `title` | string | required | The heading. |
| `count` | number | none | How many things the group holds. Left out, no badge is shown. |
| `level` | `2 \| 3 \| 4` | required | The heading's level in the page outline. |
| `foldable` | boolean | `false` | Group/Foldable. |
| `defaultOpen` | boolean | `false` | Whether a foldable group starts open, when it manages itself. |
| `open`, `onOpenChange` | boolean, function | none | For a screen that controls the fold itself. |
| `children` | node | required | What the group holds. |

### States

| State | Visual | Behavior |
|---|---|---|
| Fixed | The heading and a dark green count badge. | Not a control. |
| Folded | The same, with a small arrow pointing down. The body is hidden. | Pressing the heading opens it. |
| Open | The arrow points up. | Pressing the heading folds it. |
| Hover | No change. | The pointer becomes a hand. |
| Focus | A 2 px dark green outline around the heading's button. | |
| Empty | Not handled here: put an EmptyState/Slim inside, or leave the group out. | |

### Accessibility

- **Role:** a real heading (`h2` to `h4`). In a foldable group the heading holds a button with `aria-expanded` and `aria-controls`.
- **Keyboard:** Tab reaches the heading's button; Enter or Space folds and unfolds.
- **Screen reader:** "Past 2, collapsed, button". The count is read as part of the name. The arrow is hidden from screen readers.
- **Touch target:** the heading's button is 44 px tall.
- **Contrast, measured:** heading, text on Page 18.81 : 1; the count, white on dark green 13.34 : 1.

### Do and don't

| Do | Don't |
|---|---|
| Give the level that fits the page's outline. | Pick a level for its size: the size does not change with the level. |
| Show the count when the group can be folded, so a person knows what is inside. | Fold "Current". |

### Code example

```tsx
import { Group } from '@ds/components/Group/Group.tsx'

// SAMPLE wording, from the wireframe.
<Group title="Past" count={2} level={3} foldable defaultOpen={nothingCurrent}>
  {/* OpportunityList */}
</Group>
```

### Known gaps

- **The heading's look was chosen 2026-11-27** (specimen 02, decision 4). It is sans 14 / 500, the same size as a value.
- **The fold is marked by a drawn arrow, not by the words "Show" and "Hide"** that the wireframe uses. The wording is not final, and the state is carried by `aria-expanded`.
- **Folding and unfolding is instant.** Movement is left to the motion phase.
- **A count of 0** shows a badge reading 0. The copy review suggests "Current (0)" for an empty group; whether to show it is not decided.
- **TEMPORARY values used:** `--font-family-body` (a stand-in font). The rest were chosen on 2026-11-27.
