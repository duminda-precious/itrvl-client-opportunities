## Component: Tag

Added 2026-12-03 for spec 002. Two variants added 2026-12-04.

### Why it was added

- **The problem:** spec 002 sets one or two short words after an itinerary's name that say what kind of thing it is: the region ("Africa", "Rest of World"), and "Proposal" on a proposal.
- **What almost fits:** Label is the sand pill for where something stands (Current, Past). Status has a dot and means the booking status. Neither is the kit's tag.
- **The proposal:** the kit's tag ("Tags"): a small white pill with dark green words.

### Why two variants were added (2026-12-04)

- **The problem:** the first audit of the round 2 page found that every tag looked like an outlined button, and that the lead card had no word on it that said "lead". The decision of 2026-12-04: the lead carries a "Lead" tag; the region is drawn as the kit's small capitals label, not a pill, so it does not look pressable; "Proposal" keeps the pill.
- **What almost fits:** Label/Lead is a sand pill from before round 2, in the older look. The kit's count badge is solid dark green but is for a number. The kit's small capitals label is a text style with no component of its own here.
- **The proposal:** two more variants of Tag, so the words after a name stay one component: `solid` and `label`. The pill from before is named `outline` and stays the default.

### Description

A word or two after a name. It names a kind; it is not a state and not a control.

Files: `Tag.tsx`, `Tag.css`.

### Variants

| Variant | Drawn | Use when |
|---|---|---|
| `Tag/Outline` | The kit's tag: 24 px tall, fully round, Paper fill, dark green words 11.5 / 500, a thin Sand 40 edge. | "Proposal". The default, and the look every tag had before 2026-12-04. |
| `Tag/Solid` | The same pill at the same size, filled dark green, white words, no edge. | "Lead", after the lead's name. |
| `Tag/Label` | The kit's "Small caps label": 10 / 500, capitals, +0.14em, in the muted text colour #76695C. No fill, no edge, no padding. It keeps the pill's 24 px of height so a name's row is as tall with it as with a pill. | The region: "Africa", "Rest of World". |

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `children` | node | required | The word or two. Write it in ordinary case: Tag/Label draws the capitals itself. |
| `variant` | `'outline' \| 'solid' \| 'label'` | `'outline'` | New on 2026-12-04. Left out, the tag looks as it did before. |
| `className` | string | none | |

### States

A tag is not a control. It has one state.

### Accessibility

- **Role:** plain text, read in place after the name.
- **Keyboard:** none; it cannot be focused.
- **Screen reader:** Tag/Label's capitals are drawn by the style, so the word is read as a word, not letter by letter.
- **Not colour alone:** the word is the meaning.
- **Contrast, measured:**
  - Tag/Outline: dark green on Paper 13.34 : 1. The edge, Sand 40, is 1.66 : 1 on Paper and 1.54 : 1 on Page: decoration only, the tag is read by its words.
  - Tag/Solid: white on dark green 13.34 : 1. The fill against Paper 13.34 : 1, against Page 12.40 : 1.
  - Tag/Label: #76695C on Paper 5.32 : 1, on Page 4.95 : 1 (small text needs 4.5). The kit sets its small capitals in #928272, which is 3.71 : 1 on Paper; the darker muted colour is used, as everywhere here (decision of 2026-12-03).

### Do and don't

| Do | Don't |
|---|---|
| Put tags after the name. | Use more than two on one name. |
| Keep each to one or two words. | Use a tag as a button or a filter. |
| Use Tag/Solid for the one thing that leads: "Lead". | Put Tag/Solid on more than one card of a list. |
| Use Status for the booking status and Flag for a warning. | Colour a tag to rank it. |

### Code example

```tsx
import { Tag } from '@ds/components/Tag/Tag.tsx'

// SAMPLE wording, from spec 002.
<ItineraryCard variant="lead" name="Botswana Adventure" tags={<><Tag variant="solid">Lead</Tag><Tag variant="label">Africa</Tag></>} ... />
<ItineraryCard variant="proposal" name="Botswana Adventure, 4 travelers" tags={<><Tag variant="label">Africa</Tag><Tag>Proposal</Tag></>} ... />
```

### Known gaps

- **The edge of Tag/Outline is `TEMPORARY`.** The kit's tag floats on a photo and is told from it by a shadow. On a white card a white pill with no shadow cannot be seen, and nothing that sits on the page has a shadow. A thin Sand 40 edge, the edge of the kit's chip, stands in (`--color-tag-edge`). Three options are on specimen 07 for the owner.
- **The order of the tags is the page's.** The component does not sort them. The samples draw "Lead", then the region, then "Proposal".
- **10 px capitals are small.** It is the kit's own size for this label. It passes contrast; whether it is large enough to find at a glance was not tested with anyone.
- **Tag/Solid and Tag/Label have no colour names of their own.** They read `--color-action`, `--color-on-action` and `--color-text-secondary`, so they follow the main button's green and the muted text.
- **The kit's tag can carry a small round icon** (a tick in "Selected"). Not built: spec 002 does not use it.
- **TEMPORARY values used:** `--font-family-body` (a stand-in font); `--color-tag-edge` (Tag/Outline only).
