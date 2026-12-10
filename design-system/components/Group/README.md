## Component: Group

### Description

A heading with a count, over the things it counts. It can fold and unfold. Since 2026-12-03 its heading has the look of the kit's sub heading: a muted label and a small muted count, then a 1 px rule to the edge.

For a heading that only labels and never folds, with or without a line of context, use SectionHeading.

Files: `Group.tsx`, `Group.css`. The fold mark is an `Icon`.

### Variants

| Variant | Drawn | Use when |
|---|---|---|
| `Group/Fixed` | The label, the count, the rule. | The group is always open: Current Opportunities. |
| `Group/Foldable` | The same, with a small arrow after the count. The whole heading is a button. `foldable`. | The group can be put away: Inactive, Past Opportunities. |

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `title` | string | required | The heading. |
| `count` | number | none | How many things the group holds. Left out, no count is shown. |
| `level` | `2 \| 3 \| 4` | required | The heading's level in the page outline. |
| `foldable` | boolean | `false` | Group/Foldable. |
| `defaultOpen` | boolean | `false` | For a group that manages itself: whether it starts open. |
| `open`, `onOpenChange` | boolean, `(open) => void` | none | For a group the screen controls. |
| `children` | node | required | What the group holds. |
| `className` | string | none | |

No prop changed on 2026-12-03; only the look.

### States

| State | Visual | Behavior |
|---|---|---|
| Fixed | As drawn. | Not a control. |
| Folded | The arrow points down. What the group holds is hidden. | |
| Open | The arrow points up. | |
| Hover (foldable) | The label turns from the muted colour to the text colour. | |
| Focus (foldable) | A 2 px dark green outline, 2 px out, around the heading. | Keyboard focus only. |
| Empty | Not the Group's job: the screen leaves an empty group out, or puts an EmptyState/Slim in it. | |

### Accessibility

- **Role:** a `section` with a real heading. In Group/Foldable the heading holds a button with `aria-expanded` and `aria-controls`.
- **Keyboard:** Tab reaches the heading of a foldable group; Enter or Space folds and unfolds it. What is folded away cannot be reached.
- **Screen reader:** the count is read with the heading ("Inactive 1"). The arrow and the rule are hidden; the state is in `aria-expanded`.
- **Touch target:** the heading is drawn 32 px tall and runs the full width; it answers a press over 44 px of height.
- **Contrast, measured:** the label and count, #76695C on Page 4.95 : 1, on Paper 5.32 : 1 (text needs 4.5); on hover, text on Page 18.81 : 1. The rule is the kit's Line, 1.25 : 1: decoration.

### Do and don't

| Do | Don't |
|---|---|
| Keep the count true as things move in and out. | Show a count of 0: leave the group out. |
| Fold away what is rarely needed (Inactive, Past). | Fold away the lead or the options. |
| Use SectionHeading for a heading that never folds. | Put buttons inside the heading. |

### Code example

```tsx
import { Group } from '@ds/components/Group/Group.tsx'

// SAMPLE wording, from spec 002.
<Group title="Inactive" count={1} level={3} foldable>
  <ItineraryCards label="Inactive">...</ItineraryCards>
</Group>
```

### Known gaps

- **The count is no longer a dark green badge.** On 2026-11-27 the owner chose a badge; the kit's sub heading shows a small muted number, and the kit look was chosen on 2026-12-03. The kit does have a dark green count badge "beside a heading" for other places; no component draws it now. A screen that still uses the class `ds-group__count` by hand gets the small muted number.
- **Folding is instant;** only the arrow turns. Left to the motion phase.
- **The label is in #76695C, not the kit's #928272,** by the owner's decision of 2026-11-27.
- **TEMPORARY values used:** `--font-family-body` (a stand-in font), and `--duration-quick` and `--easing-standard` (until the motion phase).
