## Component: Status

### Description

The booking status of an itinerary: a small dot with a soft ring, then the word. The word is always shown; the dot only helps the eye. In the look of the kit ("Status") since 2026-12-03.

For a word that says where something stands (Current, Past), use Label. For something that needs doing (Not confirmed), use Flag.

Files: `Status.tsx`, `Status.css`.

### Variants

| Variant | Drawn | Use when |
|---|---|---|
| `Status/Plain` | The dot and the word, 12.5 / 500 | The kit: "bare on photos and dense cards". |
| `Status/Pill` | The same in a Sand 80 pill, 26 px tall, 12 / 500 | The kit: "in a sand pill in lists". Spec 002: at the right of a card's top line. `pill`. |

Four tones. The page says which tone a word gets; spec 002's five words are shown here.

| Tone | Dot | Spec 002 uses it for |
|---|---|---|
| `neutral` | Sand 20 #C5B5A5, no ring | Quoted |
| `amber` | Amber #D59918, with a soft amber ring | Provisional hold; "1 of 4 stays not confirmed" |
| `green` | Green #4DAA62, with a soft green ring | Confirmed |
| `red` | Red #C34747, with a soft red ring | Cancelled |

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `tone` | `'neutral' \| 'amber' \| 'green' \| 'red'` | required | The dot's colour. The four names from before round 2 still work: `available` is green, `on-request` is amber, `not-available` is neutral, `danger` is red. |
| `children` | node | required | The word. |
| `pill` | boolean | `false` | Status/Pill. |
| `className` | string | none | |

Changed on 2026-12-03: the four new tone names were added. The old ones were kept, so no screen breaks.

### States

A status is not a control. It has one state.

### Accessibility

- **Role:** plain text, read in place. The dot is hidden from a screen reader.
- **Keyboard:** none; it cannot be focused.
- **Not colour alone:** the word carries the meaning. Two words that share a tone (Provisional hold and "1 of 4 stays not confirmed") are told apart by their words.
- **Contrast, measured:** the word, text on Paper 20.24 : 1, on Sand 80 (the pill) 17.23 : 1, on Page 18.81 : 1. The dots, as decoration beside a word: green 2.90 : 1 on Paper and 2.47 : 1 on Sand 80; amber 2.50 and 2.13; neutral (Sand 20) 1.99 and 1.70; red 4.87 and 4.15. Three of the four dots are under 3 : 1, which is why the word is never left out.

### Do and don't

| Do | Don't |
|---|---|
| Always pass the word. | Show a dot alone, or a coloured word with no dot rule behind it. |
| Use the pill on a card and in lists. | Put a pill inside another pill or on a Sand 80 fill. |
| Keep one tone for one meaning across the product. | Use Status for "Not confirmed" on a single stay: that is a Flag. |

### Code example

```tsx
import { Status } from '@ds/components/Status/Status.tsx'

// SAMPLE wording, from spec 002.
<Status tone="green" pill>Confirmed</Status>
<Status tone="amber" pill>1 of 4 stays not confirmed</Status>
```

### Known gaps

- **The red ring has no kit value.** The kit draws rings for green and amber only. `--color-status-red-ring` is the red at the same 18% and is tagged `TEMPORARY` (specimen 07).
- **The red dot is not in the kit.** The kit draws three statuses: Available (green), On request (amber) and Not available (sand). Spec 002 sets Cancelled to a red tone; the dot uses the kit's Danger red #C34747, which the kit describes as for "errors and destructive actions only". Reported so the owner knows the kit's rule and the spec differ here.
- **Which tone each word gets is spec 002's choice,** not the kit's. The kit's words are Available, On request and Not available.
- **TEMPORARY values used:** `--font-family-body` (a stand-in font); `--color-status-red-ring`.
