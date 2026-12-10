## Component: Panel

Added 2026-12-08 for spec 003, the Client Details subpage (ledger F-37; the owner's decision of that day).

### Why it was added

- **The problem:** each of the five sections of the Client Details form sits "in its own outlined box (as Recent Activity's box: outline, `--radius-outer`, no fill)", with a serif heading.
- **What almost fits:** the Recent Activity box itself is the client page's own styling (`.cp-activity`), not a component. `Group` and `SectionHeading` draw headings with no box, in the sans. `FoldToggle` is only a button inside a heading. `ItineraryCard` and `EmptyState` are boxes with their own content.
- **The proposal:** that box as a small component: the same line, corner, padding and gap, the same serif heading, no fill, and a body the page fills. No new token.

### Description

An outlined box with a serif heading and a body: one section of a page. It sits on the page, so it has a 1 px line and no shadow.

Files: `Panel.tsx`, `Panel.css`.

### Variants

One.

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `title` | string | required | The section's heading. |
| `level` | `2 \| 3 \| 4` | required | The heading's level in the page outline. |
| `children` | node | required | What the section holds. The page lays it out (for example its fields in columns). |
| `className` | string | none | |

### States

| State | Visual | Behavior |
|---|---|---|
| Default | No fill. A 1 px line, 16 corners, 14 px padding. The heading in the serif at 18 px, weight 400; 10 px between it and the body. | It does not fold and answers no press. |

### Accessibility

- **Role:** a `section` named by its heading (`aria-labelledby`), so a screen reader lists it as a region.
- **Keyboard:** none of its own. Tab goes to what it holds.
- **Contrast, measured:** the heading, text colour on the page colour, 18.81 : 1. The outline is the kit's Line (black at 10%): 1.26 : 1 on the page colour. It groups; it is not a control and no control is found by it alone.

### Do and don't

| Do | Don't |
|---|---|
| Give each section its own Panel, with a heading that names it. | Put a Panel inside a Panel. |
| Lay out what it holds in the page's own styles, with tokens. | Use it for something that floats: that is a Dialog, a Menu or a Notice. |

### Code example

```tsx
import { Panel } from '@ds/components/Panel/Panel.tsx'

<Panel title="Emergency Contact Information" level={2}>
  {/* the fields, laid out by the page */}
</Panel>
```

### Known gaps

- **The client page's Recent Activity box was not changed to use it.** That is the page's own code, in `app/`, which the system keeper does not edit. The two are the same values today; if one changes, the other does not follow until the page uses Panel.
- **It does not fold.** Recent Activity folds with `FoldToggle`; spec 003 asks for no folding.
- **No filled variant.** The kit's own panel is Paper; spec 003 asks for no fill.
- **How the fields inside are set in columns is the page's,** not the Panel's.
- **TEMPORARY values used:** the two stand-in fonts.
