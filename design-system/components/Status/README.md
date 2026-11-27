## Component: Status

### Description

The booking status of an itinerary: "a coloured dot plus the word. Never colour alone" (sheet line 42). Use it wherever a status is shown: in the opportunity row, on the itinerary card's sand line, in an itinerary short row.

Files: `Status.tsx`, `Status.css`.

### Variants

| Variant | Use when |
|---|---|
| `Status/Plain` | On a card or a dense row: the dot and the word, no pill. |
| `Status/Pill` | In a list or table: the same, in a Sand 80 pill. (Full sheet: "In tables and lists, a sand pill.") |

Tones, the dot's colour:

| Tone | Colour | From |
|---|---|---|
| `available` | #4DAA62 | Sheet line 19 |
| `on-request` | #D59918 | Sheet line 19 |
| `danger` | #C34747 | Sheet line 19 |
| `not-available` | #C5B5A5 | Full sheet only. Chosen 2026-11-27. |

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `tone` | `'available' \| 'on-request' \| 'not-available' \| 'danger'` | required | The dot's colour. |
| `children` | node | required | The word. |
| `pill` | boolean | `false` | Status/Pill. |

### States

A status is not a control. It has one state.

### Accessibility

- **Role:** plain text. The dot is hidden from screen readers; the word is read.
- **Not colour alone:** the word is always there.
- **Contrast, measured:** the word, text on Paper 20.24 : 1, on Sand 80 17.23 : 1. The dots on Paper: green 2.90 : 1, amber 2.50 : 1, sand 1.99 : 1, red 4.87 : 1. Three of the four are below 3 to 1; that is acceptable only because the word is beside them.

### Do and don't

| Do | Don't |
|---|---|
| Always pass the word. | Show a dot with no word. |
| Use the same tone for the same status everywhere. | Use the `danger` tone for something that is not an error or a destructive action, unless the owner chooses that. |

### Code example

```tsx
import { Status } from '@ds/components/Status/Status.tsx'

// SAMPLE status, from the wireframe.
<Status tone="on-request">Quoted</Status>
```

### Known gaps

- **Which booking status gets which tone was chosen 2026-11-27** (specimen 03, decision 7): Quoted `on-request`, Confirmed `available`, Cancelled `not-available`. It may change when the client gives the real list of statuses.
- **No source lists the booking statuses of an itinerary.** Today's page shows only "Quoted". The list is a question for the client (open item O-29).
- **Today's page shows the status as a button with an icon.** Here it is a word, as the approved flow picks (UN-13).
- **TEMPORARY values used:** `--font-family-body` (a stand-in font).
