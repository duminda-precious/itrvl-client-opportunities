## Component: OpportunityRow (with OpportunityList)

### Description

One opportunity in the narrow list on the left of the client page. It shows the opportunity's name, then its lead itinerary's travel dates, booking status and Sell Price, then the Assigned Agent and the number of itineraries. Pressing it shows that opportunity beside the list. `OpportunityList` is the white block that holds the rows of one group.

Files: `OpportunityRow.tsx` (both parts), `OpportunityRow.css`.

### Variants

| Variant | Use when |
|---|---|
| `OpportunityRow/Default` | An opportunity that is not the one beside the list. |
| `OpportunityRow/Showing` | The opportunity that is open beside the list. |
| `OpportunityRow/Past` | An opportunity in the Past group. It looks like Default: see known gaps. |
| `OpportunityRow/Empty` | An opportunity with no itinerary yet: `emptyNote` in place of dates, status and price. |

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `name` | string | required | The opportunity's name. |
| `dates` | string | none | The lead's travel dates, already written out. |
| `status` | node | none | The lead's booking status: a Status. |
| `sellPrice` | string | none | The lead's Sell Price with its label: "Sell Price $30,450". |
| `meta` | string | required | The last line: "Test agent Two, 4 itineraries". |
| `emptyNote` | string | none | "No itineraries yet", when there is no lead. |
| `showing` | boolean | `false` | OpportunityRow/Showing. |
| `showingLabel` | string | none | The word on the row that is showing. |
| `past` | boolean | `false` | Marks the row as past in the markup. |
| `onSelect` | function | none | Called when the row is pressed. |
| `href` | string | none | Given, the row is a link. |

`OpportunityList` takes only its rows as `children`.

### States

| State | Visual | Behavior |
|---|---|---|
| Default | On Paper, thin dividers between rows. | |
| Hover | Tinted with the page colour (sheet line 44). | |
| Focus | A 2 px dark green outline, drawn inside the row. | |
| Showing | The word "Showing" and a Sand 80 fill. No edge. | `aria-current="true"`. Pressing it again changes nothing. |
| Loading | Use Skeleton/Row in the list's place. | |
| Empty list | Use EmptyState/Slim in the list's place. | |
| Failed | Use FailedState in the list's place. | |

### Accessibility

- **Role:** each row is a button (or a link) inside a list item, so a screen reader says how many opportunities there are.
- **Keyboard:** Tab moves row to row; Enter or Space shows that opportunity.
- **Screen reader:** the whole row is read as one name: name, dates, status, price, agent and count. The row that is showing is announced as current.
- **Not colour alone:** the row that is showing has the word "Showing" as well as a fill. The word is what marks it, so always pass `showingLabel` with `showing`: the fill alone is too faint to be a sign (1.17 : 1 against the list's Paper).
- **Touch target:** the whole row, far above 44 px.
- **Contrast, measured:** text on Paper 20.24 : 1, on Page 18.81 : 1 (hover), on Sand 80 17.23 : 1 (showing). The showing row's Sand 80 fill against the list's Paper is 1.17 : 1, and against a hovered row's page-colour tint 1.09 : 1; the "Showing" label's green-soft fill against the Sand 80 fill is 1.25 : 1, and its word is 9.07 : 1. The last line is in the muted colour #76695C: 5.32 : 1 on Paper, 4.95 : 1 on the hover tint, 4.53 : 1 on Sand 80 (showing), which pass 4.5 (chosen 2026-11-27, specimen 01, decision 1; the sheet's #928272 measured 3.71, 3.45 and 3.16).

### Do and don't

| Do | Don't |
|---|---|
| Keep exactly one row showing. | Mark the row that is showing by the fill alone. |
| Write dates and money out before passing them in. | Put a button or a menu inside a row: the row itself is the control. |
| Say under the list's heading that dates, status and price are the lead's. | Leave a missing value as an empty line. |

### Code example

```tsx
import { OpportunityList, OpportunityRow } from '@ds/components/OpportunityRow/OpportunityRow.tsx'
import { Status } from '@ds/components/Status/Status.tsx'

// SAMPLE content, from the wireframe.
<OpportunityList>
  <OpportunityRow
    name="Claire Whitman Botswana"
    dates="12 Mar to 22 Mar 2027"
    status={<Status tone="on-request">Quoted</Status>}
    sellPrice="Sell Price $30,450"
    meta="Test agent Two, 4 itineraries"
    showing
    showingLabel="Showing"
    onSelect={() => show('a')}
  />
</OpportunityList>
```

### Known gaps

- **A past row has no look of its own.** No source or decision gives one, and the Past group's heading already says it. The markup carries `data-state="past"` so a look can be added in one place.
- **The look of the row that is showing was chosen 2026-11-27** (specimen 03, decision 6) **and changed on 2026-11-28:** the owner had the dark green edge on the left removed. The row is now marked by the word "Showing" and the Sand 80 fill.
- **`showingLabel` is optional in the code.** A screen that sets `showing` and leaves the word out would mark the row by the faint fill alone (and by `aria-current` for a screen reader). Before 2026-11-28 the edge covered that case.
- **The name is in the serif at 19 px,** chosen 2026-11-27 (specimen 02, decision 3). A long name takes two lines in a 360 px list.
- **On the row that is showing, the last line passes by a thin margin:** 4.53 against the 4.5 needed.
- **Not built:** long lists (the cut leaves them out), and what the row shows while a change to it is being saved.
- **TEMPORARY values used:** the two stand-in fonts, and `--duration-standard` and `--easing-standard` (until the motion phase). The rest were chosen on 2026-11-27.
