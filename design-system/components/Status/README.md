## Component: Status

### Description

The booking status of an itinerary, as a word. Two forms. **Status/Plain:** a small dot with a soft ring, then the word, in the look of the kit ("Status") since 2026-12-03. **Status/Pill:** since 2026-12-23, the word in a chip of its tone's colour, with no dot. The word is always shown; the colour only helps the eye.

For a word that says where something stands (Current, Past), use Label. For something that needs doing (Not confirmed), use Flag.

Files: `Status.tsx`, `Status.css`.

### Changed on 2026-12-23: Status/Pill is a coloured chip with no dot

For the owner's words of that day, with a picture of six chips (ledger F-94; spec 010, `project/specs/010-chip-colours.md`): "Can we update the chips component to this color and this design? Ask me questions to clarify." Asked whether the dot should leave the status chip, the owner chose "Remove the dot". The decision (`project/decisions.md`, 2026-12-23): "The status chip loses its dot; its own colour shows the status: green Confirmed, sand Quoted, yellow for stays not confirmed, red Cancelled... The bare dot in the left menu stays". It replaces the client's "keep the design system's status chip for now" of 2026-12-10 (F-44) and answers F-56.

- **What changed:** a Status passed `pill` draws no dot. The component leaves the dot's element out; it is not hidden by colour. The pill takes a fill, a 1 px edge and words in the colour of its tone:

| Tone | Chip | Fill | Edge | Words | Spec 010 uses it for |
|---|---|---|---|---|---|
| `neutral` | Sand | #F0ECE9 | #D8D4D2 | #070606 | Quoted |
| `green` | Green | #DBEEE0 | #3E884E | #0F2214 | Confirmed |
| `amber` | Yellow | #FFF3D9 | #D59918 | #4A3200 | "1 of 4 stays not confirmed" |
| `red` | Red | #F3DADA | #9C3939 | #752B2B | Cancelled |

- **As it was until that day:** every pill was Sand 80 with no edge, the words in the text colour, and the dot with its ring carried the tone.
- **Whose values:** the owner's, read off the owner's picture; each is the client's palette mixed with white or black (the recipes are beside the names in `tokens.css`). Yellow is the kit's amber flag, as it is.
- **The sizes did not change** (owner: "No need to change sizes. Keep the size in the current system."): 24 px tall, 12 px at each side, words 12 / 500, +0.04em. The edge is drawn inside the pill (an inset shadow, as Tag draws its own), so the pill is no taller and no wider for it. **The pill is narrower by the dot (7 px) and the gap after it (8 px): 15 px.** Read in a headless Chrome from a scratch page: 24 px tall; "Confirmed" 15.0 px narrower than the same pill with a dot.
- **Tokens:** twelve of the 21 new chip names, `--color-chip-sand-*`, `-green-*`, `-yellow-*` and `-red-*` (`-fill`, `-edge`, `-text`). The pill no longer reads `--color-surface-fill`; the Sand chip's fill is the same Sand 80.
- **Status/Plain did not change:** the dot, its ring, its colours, the 12.5 px word and the 8 px between them are exactly as they were. The rules for it in `Status.css` were not touched.
- **No prop changed.** `tone` and `pill` are as they were, and the four older tone names still work.
- **What uses it:** every Status in its pill. On the client page that is one place, `app/src/screens/ClientPage/StatusWord.tsx` (`StatusWord`): the status at the right of each itinerary card's top row, and on the copy of a card that follows the pointer while dragging. The dot in the side menu (`StatusDot`, in the same file) is Status/Plain and does not change. No page restyles the pill, so it changes with no edit in `app/`.
- **On a faded itinerary card** the pill keeps its full colours since the same day (owner: "Chips keep full colour"); see ItineraryCard's page.

### Changed on 2026-12-17: Status/Pill is 24 px tall

Spec 007, row C6 (the consistency pass; audit point 6, open item O-167; ledger F-81; `project/decisions.md`, 2026-12-17). **The lead's judgment, not the owner's pick:** the owner said "Continue all without asking. Use your best judgment", and can overrule it.

- **What changed:** the pill is 24 px tall, the height of the tags beside it on a card's top row ("Lead", "Proposal", "Favorite"). It was 26 px. The token `--size-status-pill` now follows `--size-tag`; no rule in `Status.css` changed, and no prop.
- **This departs from the kit,** which draws the status pill 26 px tall ("status.pill { height: 26px").
- **As it was:** the words (12 / 500, +0.04em), the 12 px at each side, the Sand 80 fill, the dot (7 px) and its ring (3 px), the gap of 8 px between the dot and the word, and Status/Plain.
- **Since 2026-12-23 the pill has no dot, so the next point is history.** **The dot and its ring are still centred, by calculation, not seen on screen.** The pill lines its contents up on its middle (`align-items: center`). The dot with its ring is 13 px across, so it has 5.5 px above and below it in a 24 px pill (6.5 in the 26 px one). At the start, the ring is 9 px from the pill's edge, and the pill's round end (12 px radius) is never nearer to the ring than that 5.5 px above and below. The word's line is 12 px tall, so the pill is as tall as its least height, 24.
- **On an itinerary card** the status stands centred in the 32 px group it shares with the action buttons, so the pill now starts and ends level with the name's row and its tags (both 24 px): 4 px inside the group above and below, where it was 3. Nothing moves: the group is 32 px tall either way.
- **What uses it:** every Status in its pill. On the client page that is one place, `app/src/screens/ClientPage/StatusWord.tsx`: the status at the right of each itinerary card's top row, and on the copy of a card that follows the pointer while dragging. The dot in the side menu is Status/Plain and does not change. No page restyles the pill, so it changes with no change in `app/`.

### Variants

| Variant | Drawn | Use when |
|---|---|---|
| `Status/Plain` | The dot and the word, 12.5 / 500 | The kit: "bare on photos and dense cards". On the client page: the dot in the side menu, with its word kept for a screen reader. |
| `Status/Pill` | The word alone in a chip of its tone's colour: a fill, a 1 px edge inside it, dark words, 12 / 500. 24 px tall since 2026-12-17 (the kit's is 26). No dot since 2026-12-23. | Spec 002: at the right of a card's top row. `pill`. |

Four tones. The page says which tone a word gets; spec 002's five words are shown here.

| Tone | Status/Plain: the dot | Status/Pill: the chip | Used for |
|---|---|---|---|
| `neutral` | Sand 20 #C5B5A5, no ring | Sand | Quoted |
| `amber` | Amber #D59918, with a soft amber ring | Yellow | Provisional hold; "1 of 4 stays not confirmed" |
| `green` | Green #4DAA62, with a soft green ring | Green | Confirmed |
| `red` | Red #C34747, with a soft red ring | Red | Cancelled |

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `tone` | `'neutral' \| 'amber' \| 'green' \| 'red'` | required | The colour: of the dot in Status/Plain, of the whole chip in Status/Pill. The four names from before round 2 still work: `available` is green, `on-request` is amber, `not-available` is neutral, `danger` is red. |
| `children` | node | required | The word. |
| `pill` | boolean | `false` | Status/Pill: the word in a chip of its tone's colour, with no dot (since 2026-12-23). |
| `className` | string | none | |

Changed on 2026-12-03: the four new tone names were added. The old ones were kept, so no screen breaks.

### States

A status is not a control. It has one state.

On a faded itinerary card (an itinerary made inactive) a Status in its pill is not faded: it keeps its fill, its edge and its words (owner, 2026-12-23: "Chips keep full colour"). A Status with no pill there has its word in the muted text colour and its dot in its own tone without its ring, as before.

### Accessibility

- **Role:** plain text, read in place. In Status/Plain the dot is hidden from a screen reader; Status/Pill has none.
- **Keyboard:** none; it cannot be focused.
- **Not colour alone:** the word carries the meaning. Two words that share a tone (Provisional hold and "1 of 4 stays not confirmed") are told apart by their words.
- **Contrast of Status/Plain, measured:** the word, text on Paper 20.24 : 1, on Page 18.81 : 1. The dots, as decoration beside a word, on Paper: green 2.90 : 1, amber 2.50, neutral (Sand 20) 1.99, red 4.87. Three of the four dots are under 3 : 1, which is why the word is never left out. (The figures of a dot inside the Sand 80 pill, written here until 2026-12-23, no longer apply: the pill has no dot.)
- **Contrast of Status/Pill, measured from the token values on 2026-12-23** (small text needs 4.5 : 1; a part needs 3 : 1):

| Chip | Word on its fill | Edge on its fill | Edge on the white card | Edge on the page colour | Fill on the white card |
|---|---|---|---|---|---|
| Sand | 17.23 : 1 | **1.25 : 1** | **1.47 : 1** | **1.37 : 1** | 1.17 : 1 |
| Green | 13.75 : 1 | 3.58 : 1 | 4.34 : 1 | 4.04 : 1 | 1.21 : 1 |
| Yellow | 10.92 : 1 | **2.27 : 1** | **2.50 : 1** | **2.32 : 1** | 1.10 : 1 |
| Red | 7.42 : 1 | 5.18 : 1 | 6.87 : 1 | 6.38 : 1 | 1.32 : 1 |

- **Two edges are under 3 : 1, in bold: Sand's and Yellow's.** They are the owner's settled values and stand. Neither is the only sign of anything: the word is in the pill. The Yellow edge is the kit's amber, which is under 3 wherever it lies on a light fill (the Flag, the card in conflict).
- **The four pale fills are close to each other** (1.03 to 1.20 : 1 between any two of them) and to the card. A reader who cannot tell the hues apart reads the word; the edges of Green and Red are the strongest marks.

### Do and don't

| Do | Don't |
|---|---|
| Always pass the word. | Show a dot alone with no word for a screen reader, or a coloured pill with no word. |
| Use the pill on a card and in lists. | Put a pill inside another pill, or the Sand pill on a Sand 80 fill: its fill is that colour and only its edge (1.25 : 1) would show. |
| Let the tone colour the pill. | Put a dot back inside the pill, or recolour a pill from the page. |
| Keep one tone for one meaning across the product. | Use Status for "Not confirmed" on a single stay: that is a Flag. |

### Code example

```tsx
import { Status } from '@ds/components/Status/Status.tsx'

// SAMPLE wording, from spec 002.
<Status tone="green" pill>Confirmed</Status>
<Status tone="amber" pill>1 of 4 stays not confirmed</Status>
```

### Known gaps

- **The pill without its dot has not been seen on the client page** (2026-12-23). No preview was started. Its colours and its size were read from a scratch page with only the stylesheets, in a headless Chrome, at the fallback font: every pill 24 px tall, each tone's fill, edge and words as the table above.
- **The pill departs further from the kit,** which draws the status in a sand pill with its dot ("in a sand pill in lists"). The owner's decision of 2026-12-23.
- **The client asked on 2026-12-10 to keep the chip as it was for now** (F-44). The owner's decision replaces that; telling the client is open item O-256.
- **"Provisional hold" in a pill is the Yellow chip too,** as it shared the amber dot with "1 of 4 stays not confirmed". The page shows no "Provisional hold" today; spec 010 names only the four words in the table at the top.
- **The Yellow pill is the kit's amber flag, colour for colour,** and both are fully round. Apart from its size, a status that says "1 of 4 stays not confirmed" looks as a Flag/Amber does. The client page draws no Flag today.
- **The Red pill's fill, #F3DADA, is not the red flag's fill, #FCDADA** (`--color-red-pale`). Spec 010's figure is the kit's Danger mixed 80% with white; the kit writes its own red flag fill a little differently. The two are 1.02 : 1 apart. The flag's token was not touched.
- **The pill's 24 px is not the kit's 26,** and is the lead's judgment (2026-12-17; spec 007, row C6), not the owner's pick. Only `--size-status-pill` would change to put it back.
- **The red ring has no kit value.** The kit draws rings for green and amber only. `--color-status-red-ring` is the red at the same 18% and is tagged `TEMPORARY` (specimen 07).
- **The red dot is not in the kit.** The kit draws three statuses: Available (green), On request (amber) and Not available (sand). Spec 002 sets Cancelled to a red tone; the dot uses the kit's Danger red #C34747, which the kit describes as for "errors and destructive actions only". Reported so the owner knows the kit's rule and the spec differ here.
- **Which tone each word gets is spec 002's choice,** not the kit's. The kit's words are Available, On request and Not available.
- **TEMPORARY values used:** `--font-family-body` (a stand-in font); `--color-status-red-ring` (Status/Plain only). None of the chip colours is `TEMPORARY`.
