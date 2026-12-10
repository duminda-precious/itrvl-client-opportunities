## Component: FoldToggle

Added 2026-12-08 for spec 002, "UX round 1, addition of 2026-12-08: Recent Activity folds" (rows 9a to 9e; ledger F-31; the owner's decision of that day).

### Why it was added

- **The problem:** the Recent Activity box in the client page's side menu is to fold and unfold from its own heading, keeping its serif heading and its outlined box, with a small arrow at the right end of the heading row.
- **What almost fits:** `Group/Foldable` folds in the same way (a button inside the heading, an arrow that turns), but it draws its own heading: the small muted label, the count and the rule to the edge. The owner did not pick that look for this box. `SectionHeading` has the look of a heading and never folds. `Button/Icon` with a chevron would make only the arrow pressable, not the heading row, and would be a second control beside the heading.
- **The proposal:** the smallest piece that does the folding and nothing else. A button that goes inside any heading, fills its row, and takes its type and colour from that heading. The hover, the focus ring and the turning arrow are Group/Foldable's, unchanged. No new token.

### Description

Goes inside a heading and makes the whole heading row a button that folds and unfolds the part under it. The words are at the left; a small arrow sits at the right end and turns when the part is open.

It is only the button and its arrow. The heading (its level, its type, its colour), the box around it and the part that folds all stay the screen's.

Use it when a boxed section should fold from its own heading and keep that heading's look. For a group in a list, with a count and a rule, use `Group/Foldable`.

Files: `FoldToggle.tsx`, `FoldToggle.css`. The arrow is an `Icon`, `chevron-down`, at Icon/Medium (16 px), the same as Group's.

### Variants

One. It has no look of its own to vary: it looks like the heading it is put in.

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `open` | boolean | required | Whether the part it folds is open. The screen holds this. |
| `onOpenChange` | `(open: boolean) => void` | required | Called with the new state when the heading is pressed. |
| `controls` | string | required | The `id` of the part it folds. The screen gives that part the same `id`. |
| `children` | node | required | The heading's words, as they were. |
| `className` | string | none | |

It does not manage itself, as Group can, because it does not hold the part it folds: the screen has to know the state to hide that part.

### States

| State | Visual | Behavior |
|---|---|---|
| Folded | The arrow points down. | The screen hides the part named in `controls`. |
| Open | The arrow points up (the same arrow, turned). | |
| Hover | The words and the arrow take the text colour, as in Group/Foldable. The pointer becomes a hand. | In a heading already in the text colour nothing changes colour; see Known gaps. |
| Focus | A 2 px dark green outline, 2 px out, around the heading row, corners of 8. | Keyboard focus only. |
| Disabled, loading, error, empty | None. | A heading that cannot fold is a plain heading: leave FoldToggle out. |

### Accessibility

- **Role:** a real `button` inside the screen's own heading, so the heading stays in the page outline. It carries `aria-expanded` and `aria-controls`.
- **Keyboard:** Tab reaches it; Enter or Space folds and unfolds. What is folded away must not be reachable: the screen hides it with `hidden`, or leaves it out.
- **Screen reader:** read as the heading's words, a button, "expanded" or "collapsed". The arrow is hidden; the state is in `aria-expanded`.
- **Touch target:** the row is drawn as tall as the heading's own line and as wide as the heading. It answers a press over at least 44 px of height, centred on the row. In the Recent Activity box (a line of about 21 px) that reaches about 12 px above and below the words: into the box's own padding above (14 px), and below across the 10 px gap and about 2 px over the top of the first event, which is not a control.
- **Contrast, measured:** FoldToggle draws in the heading's colour, so the figure is the heading's. In the text colour #070606: 18.81 : 1 on Page, 20.24 : 1 on Paper (text needs 4.5; the arrow, a part, needs 3). In the muted colour #76695C, as in the third sample: 4.95 : 1 on Page, 5.32 : 1 on Paper. The focus outline, dark green #123438: 12.40 : 1 on Page, 13.34 : 1 on Paper (a part needs 3).

### Do and don't

| Do | Don't |
|---|---|
| Put it inside a real heading (`h2`, `h3`, `h4`) and pass the heading's words as its children. | Wrap the heading in it: a heading inside a button is lost from the page outline. |
| Give the part it folds an `id`, pass the same value as `controls`, and hide that part with `hidden` when `open` is false. | Leave the folded part on the page where Tab can still reach it. |
| Let the heading set the type and the colour. | Style the button's type, colour or arrow from the page. |
| Keep the box's outline and padding on the screen's own element. | Put another button or a link inside it. |

### Code example

```tsx
import { FoldToggle } from '@ds/components/FoldToggle/FoldToggle.tsx'

// SAMPLE wording, from spec 002. `open` starts true (row 9c).
<h2 className="cp-heading" id="cp-activity-heading">
  <FoldToggle open={open} onOpenChange={setOpen} controls="cp-activity-events">
    {words.recentActivity}
  </FoldToggle>
</h2>
<div id="cp-activity-events" hidden={!open}>...</div>
```

A plain `div` with `hidden` needs no page style to disappear. An element that has its own `display` rule (a flex list, say) does not obey `hidden` by itself; wrap it in a plain `div`, as above, or leave it out of the page when folded.

### Known gaps

- **Hover shows nothing in a heading that is already in the text colour.** The hover is Group/Foldable's: the words turn from the heading's colour to the text colour. The Recent Activity heading is already in the text colour, so there only the pointer changes. A stronger hover (a tint behind the row, or a quieter arrow that darkens) would be a new visual choice; it is a question for the owner and was not made here.
- **Folding is instant;** only the arrow turns. Left to the motion phase.
- **The arrow is 16 px in every heading.** It does not grow or shrink with the heading's type size. It is Group's size; no other size was asked for.
- **If the screen leaves the folded part out of the page instead of hiding it,** `aria-controls` names an `id` that is not there while folded. Screen readers still read the button and its state correctly; hiding with `hidden` keeps the reference whole.
- **TEMPORARY values used:** `--duration-quick` and `--easing-standard` (until the motion phase). The font is whatever the heading uses.
- **Second use, 2026-12-08:** `ItineraryCard/ChangeList` puts it in its title line, which is a `p`, not a heading, and holds the state itself. The title was not in the page outline before either.
- **Not looked at in a browser by its maker.** The sample in `all-components.html` is hand-shaped markup with the real style file; the component itself was type-checked, not run.
