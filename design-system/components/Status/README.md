## Component: Status

### Description

The booking status of an itinerary: a small dot with a soft ring, then the word. The word is always shown; the dot only helps the eye. In the look of the kit ("Status") since 2026-12-03.

For a word that says where something stands (Current, Past), use Label. For something that needs doing (Not confirmed), use Flag.

Files: `Status.tsx`, `Status.css`.

### Changed on 2026-12-17: Status/Pill is 24 px tall

Spec 007, row C6 (the consistency pass; audit point 6, open item O-167; ledger F-81; `project/decisions.md`, 2026-12-17). **The lead's judgment, not the owner's pick:** the owner said "Continue all without asking. Use your best judgment", and can overrule it.

- **What changed:** the pill is 24 px tall, the height of the tags beside it on a card's top row ("Lead", "Proposal", "Favorite"). It was 26 px. The token `--size-status-pill` now follows `--size-tag`; no rule in `Status.css` changed, and no prop.
- **This departs from the kit,** which draws the status pill 26 px tall ("status.pill { height: 26px").
- **As it was:** the words (12 / 500, +0.04em), the 12 px at each side, the Sand 80 fill, the dot (7 px) and its ring (3 px), the gap of 8 px between the dot and the word, and Status/Plain.
- **The dot and its ring are still centred, by calculation, not seen on screen.** The pill lines its contents up on its middle (`align-items: center`). The dot with its ring is 13 px across, so it has 5.5 px above and below it in a 24 px pill (6.5 in the 26 px one). At the start, the ring is 9 px from the pill's edge, and the pill's round end (12 px radius) is never nearer to the ring than that 5.5 px above and below. The word's line is 12 px tall, so the pill is as tall as its least height, 24.
- **On an itinerary card** the status stands centred in the 32 px group it shares with the action buttons, so the pill now starts and ends level with the name's row and its tags (both 24 px): 4 px inside the group above and below, where it was 3. Nothing moves: the group is 32 px tall either way.
- **What uses it:** every Status in its pill. On the client page that is one place, `app/src/screens/ClientPage/StatusWord.tsx`: the status at the right of each itinerary card's top row, and on the copy of a card that follows the pointer while dragging. The dot in the side menu is Status/Plain and does not change. No page restyles the pill, so it changes with no change in `app/`.

### Variants

| Variant | Drawn | Use when |
|---|---|---|
| `Status/Plain` | The dot and the word, 12.5 / 500 | The kit: "bare on photos and dense cards". |
| `Status/Pill` | The same in a Sand 80 pill, 24 px tall since 2026-12-17 (the kit's is 26), 12 / 500 | The kit: "in a sand pill in lists". Spec 002: at the right of a card's top line. `pill`. |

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

- **The pill's 24 px is not the kit's 26,** and is the lead's judgment (2026-12-17; spec 007, row C6), not the owner's pick. Only `--size-status-pill` would change to put it back.
- **The 24 px pill has not been seen on screen** (2026-12-17). No preview was run; the centring of the dot and its ring is by calculation, as written above.
- **The red ring has no kit value.** The kit draws rings for green and amber only. `--color-status-red-ring` is the red at the same 18% and is tagged `TEMPORARY` (specimen 07).
- **The red dot is not in the kit.** The kit draws three statuses: Available (green), On request (amber) and Not available (sand). Spec 002 sets Cancelled to a red tone; the dot uses the kit's Danger red #C34747, which the kit describes as for "errors and destructive actions only". Reported so the owner knows the kit's rule and the spec differ here.
- **Which tone each word gets is spec 002's choice,** not the kit's. The kit's words are Available, On request and Not available.
- **TEMPORARY values used:** `--font-family-body` (a stand-in font); `--color-status-red-ring`.
