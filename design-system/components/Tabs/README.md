## Component: Tabs

### Description

The sections of the client page: "Opportunities" and "Client Details". Use it once, under the client's header. It is a set of links between sections, not a way to filter a list.

Files: `Tabs.tsx`, `Tabs.css`.

### Variants

| Variant | Use when |
|---|---|
| `Tabs/Tab/Default` | A section that is not on screen. |
| `Tabs/Tab/Current` | The section that is on screen. |

One size: 44 px tall.

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `label` | string | required | What the tabs are, for a screen reader: "Client sections". |
| `items` | `{ id, label, href? }[]` | required | The tabs. With `href` a tab is a link; without, a button. |
| `currentId` | string | required | The tab whose section is on screen. |
| `onSelect` | `(id) => void` | none | Called when a tab without `href` is pressed. |

### States

| State | Visual | Behavior |
|---|---|---|
| Default | Words in the text colour, regular weight. | |
| Hover | A Sand 80 fill behind the words. | |
| Focus | A 2 px dark green outline, drawn inside the tab. | |
| Current | Dark green words at weight 500, and a 2 px dark green line under the tab. | Marked with `aria-current="page"`. |

### Accessibility

- **Role:** a `nav` landmark holding a list of links (or buttons).
- **Keyboard:** Tab moves from tab to tab; Enter follows.
- **Screen reader:** "Client sections, navigation"; the current tab is announced as the current page.
- **Not colour alone:** the current tab differs by weight and by the line, as well as colour.
- **Contrast, measured:** text on Page 18.81 : 1; dark green on Page 12.40 : 1; the line against Page 12.40 : 1.

### Do and don't

| Do | Don't |
|---|---|
| Write the labels in Title Case, as the short sheet asks for tabs. | Use it for more than a handful of sections. |
| Keep exactly one tab current. | Use it to filter the opportunity list. |

### Code example

```tsx
import { Tabs } from '@ds/components/Tabs/Tabs.tsx'

<Tabs
  label="Client sections"
  currentId="opportunities"
  items={[
    { id: 'opportunities', label: 'Opportunities' },
    { id: 'client-details', label: 'Client Details', href: clientDetailsUrl },
  ]}
/>
```

### Known gaps

- **The look was chosen 2026-11-27** (specimen 04, decision 8).
- **It is navigation, not a tab panel.** The wireframe treats Client Details as another page. If both sections are ever swapped in place on one page, the tab-panel pattern (arrow keys, `role="tab"`) would be needed and is not built.
- **TEMPORARY values used:** `--font-family-body` (a stand-in font), and `--duration-standard` and `--easing-standard` (until the motion phase). The rest were chosen on 2026-11-27.
