## Component: ItineraryCard

### Description

One itinerary shown in full: photo, place label, name, travel dates, stays, the key facts on a sand line, the cost lines, and its actions. In version 2 it is used for the lead itinerary of the opened opportunity. The other itineraries use ItineraryRow.

It follows sheet line 43: "Cards and side panels: white, 1px line, 16 radius, key facts on a sand line", and line 36: no shadow.

Files: `ItineraryCard.tsx`, `ItineraryCard.css`. It uses Facts.

### Variants

| Variant | Use when |
|---|---|
| `ItineraryCard/Lead` | The lead itinerary: pass a Label/Lead as `label`. |

There is one layout. The label is passed in, so the card does not decide what the itinerary is.

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `name` | string | required | The itinerary's name. |
| `label` | node | none | A Label, shown before the name. |
| `dates` | string | required | The travel dates, already written out. |
| `stays` | string | none | The names of the stays. Left out when there are none. |
| `photo` | node | none | An `img`. Left out, a Sand 80 block holds its place. |
| `facts` | `Fact[]` | required | The key facts for the sand line. |
| `costTitle` | string | none | "Cost Summary". |
| `costs` | `Fact[]` | none | The cost lines. Left out or empty, the cost block is not shown. |
| `actions` | node | none | A Button/Text and the "More" Menu. |
| `level` | `3 \| 4` | required | The level of the name in the page outline. |

### States

| State | Visual | Behavior |
|---|---|---|
| Default | White, 1 px line, 16 radius. | The card itself is not a control; its actions are. |
| No photo | A Sand 80 block in the photo's place. | |
| A fact or the stays missing | That fact or line is left out. | |
| Loading | Use Skeleton/Panel in place of the opened opportunity. | |
| Empty (no itinerary in the opportunity) | Use EmptyState in the card's place. | |

### Accessibility

- **Role:** an `article` named by the itinerary's name. The name is a real heading.
- **Keyboard:** Tab reaches the actions only.
- **Screen reader:** the label is read before the name ("Lead, Botswana Adventure"). Give the "More" menu an `aria-label` that includes the itinerary's name.
- **Contrast, measured:** text on Paper 20.24 : 1 and on the sand line 17.23 : 1. Fact names and the stays line are in the muted colour #76695C: 5.32 : 1 on Paper, 4.53 : 1 on the sand line, which pass 4.5 (chosen 2026-11-27, specimen 01, decision 1; the sheet's #928272 measured 3.71 and 3.16).

### Do and don't

| Do | Don't |
|---|---|
| Pass only the facts that have a value. | Show an empty fact, a dash or a placeholder. |
| Give the photo a useful `alt`, or an empty one if it adds nothing. | Put a shadow on the card. |
| Keep the main action a Button/Text and the rest in the Menu. | Add a second card for another itinerary in version 2: use ItineraryRow. |

### Code example

```tsx
import { ItineraryCard } from '@ds/components/ItineraryCard/ItineraryCard.tsx'
import { Label } from '@ds/components/Label/Label.tsx'
import { Status } from '@ds/components/Status/Status.tsx'

// SAMPLE content, from the wireframe.
<ItineraryCard
  level={3}
  label={<Label kind="lead">Lead</Label>}
  name="Botswana Adventure"
  dates="12 Mar to 22 Mar 2027"
  stays="Abu, Wilderness King's Pool, Wilderness Little Mombo"
  facts={[
    { label: 'Status', value: <Status tone="on-request">Quoted</Status> },
    { label: 'Booking Reference', value: '274567' },
    { label: 'Travelers', value: '2 Adults' },
    { label: 'Nights', value: '10 Nights' },
    { label: 'Booking Agent', value: 'Test agent Two' },
  ]}
  costTitle="Cost Summary"
  costs={[
    { label: 'Supplier Cost', value: '$24,300' },
    { label: 'My Margin', value: '$6,150' },
    { label: 'Sell Price', value: '$30,450' },
    { label: 'Invoiced', value: '$0' },
  ]}
  actions={<>{/* Button variant="text": Edit Itinerary; Menu: More */}</>}
/>
```

### Known gaps

- **The photo's size (88 px wide, 4 to 3) is the wireframe's box,** kept by the decision of 2026-11-27 (specimen 05). No source says how large the photo is in the new layout.
- **The name is in the serif at 19 px,** chosen 2026-11-27 (specimen 02, decision 3).
- **Today's card has a drag handle and a "Quoted" button with an icon.** Neither is here: dragging is out of the wireframe, and the status is a word (flow pick UN-13).
- **On the sand line, fact names pass by a thin margin:** 4.53 against the 4.5 needed.
- **TEMPORARY values used:** the two stand-in fonts. The rest were chosen on 2026-11-27.
