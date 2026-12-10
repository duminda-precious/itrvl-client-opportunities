## Component: Flag

Added 2026-12-03 for spec 002.

### Why it was added

- **The problem:** spec 002 marks a single stay that is not confirmed, on the stays line of a card: "Benesse House Naoshima, Not confirmed".
- **What almost fits:** Status is a dot and a word for the whole itinerary's booking status; a second one beside a stay's name would read as a second status. Label says where something stands and has no warning look.
- **The proposal:** the kit's flag ("Flags"): a pale pill inside an edge of the same colour, with dark words.

### Description

A few words that say something needs doing, set after the thing they are about.

**Since 2026-12-10 a Flag is no longer used on a stay** (the owner's decision of that day, ledger F-59; spec 004, section 6). A stay that is not confirmed is now marked by the itinerary card itself: its name lighter, and a small amber warning icon after it (`notConfirmed` on a stay; see ItineraryCard's page). The Flag was made for that one place, so no screen uses it once the builder has changed the client page. The component is kept, unchanged: nobody asked for it to go.

Files: `Flag.tsx`, `Flag.css`.

### Variants

| Variant | Drawn | Use when (kit's words) |
|---|---|---|
| `Flag/Amber` | Amber pale #FFF3D9 fill, Amber #D59918 edge, Amber ink #4A3200 words | Something is missing. Spec 002: "Not confirmed" after a stay. |
| `Flag/Red` | Red pale #FCDADA fill, Red mid #9C3939 edge, Red ink #270E0E words | Something is wrong. Not used by spec 002 yet. |

One size: 12 / 500, 2 px above and below the words, 8 px each side, fully round.

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `tone` | `'amber' \| 'red'` | required | Flag/Amber or Flag/Red. |
| `children` | node | required | The words. |
| `className` | string | none | |

### States

A flag is not a control. It has one state.

### Accessibility

- **Role:** plain text, read in place, straight after the name it follows ("Benesse House Naoshima, Not confirmed").
- **Keyboard:** none; it cannot be focused.
- **Not colour alone:** the words say what is wrong. Amber and red only rank it.
- **Contrast, measured:** Amber ink on Amber pale 10.92 : 1; Red ink on Red pale 14.00 : 1. The red edge against Paper 6.87 : 1, against Page 6.38 : 1. The amber edge against Paper 2.50 : 1 and against Page 2.32 : 1, and the amber fill against Paper 1.10 : 1: the amber flag's shape is faint on white, and it is its words (10.92 : 1) that are read.

### Do and don't

| Do | Don't |
|---|---|
| Put the flag after the name it is about. | Use a flag as a button. |
| Keep it to two or three words. | Use a flag for the itinerary's booking status: that is Status. |
| Say the same thing in the card's Status when a flag is shown ("1 of 4 stays not confirmed"). | Leave a flag as the only sign that something is wrong with an itinerary. |

### Code example

```tsx
import { Flag } from '@ds/components/Flag/Flag.tsx'

// SAMPLE wording, from spec 002. Until 2026-12-10; a stay is now marked with `notConfirmed`, not a Flag.
<ItineraryCard stays={[
  { name: 'Hoshinoya Kyoto' },
  { name: 'Benesse House Naoshima', flag: <Flag tone="amber">Not confirmed</Flag> },
]} ... />
```

### Known gaps

- **The amber flag's edge is 2.50 : 1 on Paper.** It is the kit's value. The flag is text, not a control, so the edge is decoration; reported so the owner knows.
- **No icon in a flag.** The kit draws none.
- **TEMPORARY values used:** `--font-family-body` (a stand-in font).
