## Component: ItineraryRow (with ItineraryRows)

### Description

One itinerary as a short row: place label, name, travel dates, nights, booking status, Sell Price and its actions, with the rest of its facts behind a fold that reads "Show Details" while folded and "Hide Details" while open. In version 2 it is used for every itinerary of the opened opportunity that is not the lead: the other active ones, and the inactive ones.

`ItineraryRows` is the list that holds the rows. It gives them one shared set of columns, so the rows line up (sheet line 44: "fixed columns so rows line up").

Files: `ItineraryRow.tsx` (both parts), `ItineraryRow.css`. It uses Facts.

### Variants

| Variant | Use when |
|---|---|
| `ItineraryRow/Active` | An active itinerary: pass a Label/Active. |
| `ItineraryRow/Inactive` | An inactive itinerary: pass a Label/Inactive. It sits in the folded "Inactive" Group. |
| `ItineraryRow/NewCopy` | A fresh copy: also pass a Label/NewCopy as `extraLabel`. |

The row looks the same in all three; the labels differ.

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `name` | string | required | The itinerary's name. |
| `label` | node | none | A Label before the name. |
| `extraLabel` | node | none | A second Label after the name. |
| `dates`, `nights`, `sellPrice` | string | required | Already written out: "12 Mar to 25 Mar 2027", "13 Nights", "Sell Price $39,950". |
| `status` | node | required | A Status. |
| `actions` | node | none | A Button/Text and the "More" Menu. |
| `detailsLabel` | string | required | The words on the fold while it is folded: "Show Details". |
| `detailsOpenLabel` | string | none | The words on the fold while it is open: "Hide Details". Left out, the fold keeps the `detailsLabel` words open and folded. |
| `stays` | string | none | Inside the fold: the names of the stays. |
| `facts` | `Fact[]` | required | Inside the fold: the rest of the facts. |
| `defaultOpen` | boolean | `false` | Whether the fold starts open. |

`ItineraryRows` takes `label` (what the list holds, for a screen reader) and its rows as `children`.

### States

| State | Visual | Behavior |
|---|---|---|
| Default | White, 1 px line, 12 radius; the fold closed. | The row itself is not a control. |
| Fold closed | The `detailsLabel` words ("Show Details") and a small arrow pointing down. | Pressing opens it. |
| Fold open | The `detailsOpenLabel` words ("Hide Details"); the arrow points up; the stays and the facts show under the row. | Pressing closes it. The row keeps the fold's state to itself. |
| Focus | A 2 px dark green outline on the fold's button, or on an action. | |
| Nothing behind the fold | The fold is not shown. | |

### Accessibility

- **Role:** a list item in a named list. The fold is a button with `aria-expanded` and `aria-controls`.
- **Keyboard:** Tab reaches the actions, then the fold; Enter or Space opens and closes it.
- **Screen reader:** the fold's button is named with the words it shows and the itinerary ("Show Details: Botswana Adventure, shorter stay" while folded, "Hide Details: Botswana Adventure, shorter stay" while open), so several folds on one page can be told apart. The name follows the words, and `aria-expanded` gives the state as well. Give each "More" menu an `aria-label` with the itinerary's name too.
- **Touch target:** the fold's button is 44 px tall.
- **Contrast, measured:** text on Paper 20.24 : 1; the fold's words, dark green on Paper 13.34 : 1. The stays line and the fact names are in the muted colour #76695C, 5.32 : 1 on Paper, which passes 4.5 (chosen 2026-11-27, specimen 01, decision 1; the sheet's #928272 measured 3.71).

### Do and don't

| Do | Don't |
|---|---|
| Put all the rows of one group in one `ItineraryRows`, so their columns line up. | Put a single row on its own outside `ItineraryRows`: it has no columns. |
| Keep an inactive itinerary's menu to what it can do (no "Make this the lead", per the approved cut). | Use a row for the lead. |

### Code example

```tsx
import { ItineraryRows, ItineraryRow } from '@ds/components/ItineraryRow/ItineraryRow.tsx'
import { Label } from '@ds/components/Label/Label.tsx'
import { Status } from '@ds/components/Status/Status.tsx'

// SAMPLE content, from the wireframe. The fold's words are the approved copy of spec 001.
<ItineraryRows label="Other versions">
  <ItineraryRow
    label={<Label kind="active">Active</Label>}
    name="Botswana Adventure with Victoria Falls"
    dates="12 Mar to 25 Mar 2027"
    nights="13 Nights"
    status={<Status tone="on-request">Quoted</Status>}
    sellPrice="Sell Price $39,950"
    detailsLabel="Show Details"
    detailsOpenLabel="Hide Details"
    stays="Matetsi Victoria Falls, Abu, Wilderness King's Pool, Wilderness Little Mombo"
    facts={[{ label: 'Booking Reference', value: '773978' }]}
    actions={<>{/* Button variant="text": Edit Itinerary; Menu: More */}</>}
  />
</ItineraryRows>
```

### Known gaps

- **The active rows and the inactive rows are two lists,** so their columns line up within each list but may differ a little between the two.
- **Rows are tall** (about 110 px closed) because the fold's button and the actions are each 44 px. A smaller control size is not in the short sheet.
- **The name is in the serif at 19 px,** chosen 2026-11-27 (specimen 02, decision 3).
- **Opening the fold is instant.** Movement is left to the motion phase.
- **The row manages its own fold.** A screen cannot open or close it from outside, or read whether it is open; it can only set `defaultOpen`. The owner chose this on 2026-11-27 over a fold the screen controls. A row that is taken off the page and put back starts from `defaultOpen` again.
- **The state is said twice to a screen reader** when both labels are given: by the words ("Hide Details") and by `aria-expanded` ("expanded"). Both are correct; some people find it wordy.
- **Not checked at widths under about 900 px:** the six columns do not wrap. The brief is desktop at 1440 px.
- **TEMPORARY values used:** the two stand-in fonts. The rest were chosen on 2026-11-27.
