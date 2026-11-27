## Component: Menu

### Description

A button that opens a short list. It has two uses in version 2:

- **The "More" menu** of an opportunity (Rename, Delete) and of an itinerary (Make this the lead, Make inactive or Make active, Duplicate Itinerary, Copy to Builder).
- **The agent picker:** the Assigned Agent's name is the button, and the list is the agents, with the one assigned now marked.

The agent picker is this component with `kind="pick"`, not a separate one.

Files: `Menu.tsx`, `Menu.css`. The button uses the Button styles.

### Variants

| Variant | Use when |
|---|---|
| `Menu/Actions` | A list of actions. `kind="actions"`. |
| `Menu/Pick` | A list to pick one from, such as the agents. `kind="pick"`. |
| `Menu/Item/Default` | An item that can be chosen. |
| `Menu/Item/Unavailable` | An item that is shown but cannot be chosen, with its reason on a second line. |
| `Menu/Item/Current` | In Menu/Pick, the one chosen now, with a note on a second line. |

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `label` | node | required | The words on the button: "More", or the agent's name. |
| `ariaLabel` | string | none | The button's full name: "More for Claire Whitman Botswana"; "Assigned Agent: Test agent Two. Change". |
| `kind` | `'actions' \| 'pick'` | required | Menu/Actions or Menu/Pick. |
| `trigger` | `'outline' \| 'text'` | required | The look of the button. |
| `align` | `'start' \| 'end'` | required | Which edge of the button the list lines up with. |
| `items` | `{ id, label, href?, unavailable?, current?, note? }[]` | required | The list. |
| `onSelect` | `(id) => void` | none | Called when an item is chosen. Not called for an unavailable or current item. |

### States

| State | Visual | Behavior |
|---|---|---|
| Closed | The button, with a small arrow. | |
| Open | The list under the button: Paper, 16 radius, a shadow. | Focus moves to the first item. |
| Item hover, item focus | Tinted with the page colour; focus also has a 2 px dark green outline inside the item. | |
| Item unavailable | The item's name in the sheet's Text muted #928272, its reason under it in the text colour. | Can be reached and read. Pressing it does nothing and the menu stays open. |
| Item current | The name at weight 500, a note under it. | Pressing it does nothing. |
| Empty | Not handled. A menu with no items should not be shown. | |

### Accessibility

- **Role:** the button has `aria-haspopup="menu"` and `aria-expanded`. The list is a `menu`; items are `menuitem`, or `menuitemradio` with `aria-checked` in Menu/Pick.
- **Keyboard:** Enter, Space or Down Arrow on the button opens the list. Up and Down move through the items and wrap; Home and End go to the first and last. Enter chooses. Esc closes and returns focus to the button. Tab closes and moves on. A press outside closes.
- **Screen reader:** an unavailable item is announced as unavailable and its reason is read with it (`aria-describedby`). The current item is announced as checked.
- **Not colour alone:** unavailable has its reason in words; current has its note and a heavier weight.
- **Touch target:** the button and every item are at least 44 px tall.
- **Contrast, measured:** item text on Paper 20.24 : 1, on the page-colour tint 18.81 : 1. The page-colour tint against Paper is 1.08 : 1, so the tint is never the only sign: focus has the outline. An unavailable item's name is in #928272, 3.71 : 1 on Paper (exempt as unavailable); its reason is in the text colour. The note on the current item is in the muted colour #76695C: 5.32 : 1 on Paper, 4.95 : 1 on the tint.

### Do and don't

| Do | Don't |
|---|---|
| Keep an unavailable action in the list and say why. | Hide an action the person will look for. |
| Give two "More" buttons on one page different `ariaLabel`s. | Put more than a handful of actions in one menu. |
| Use Menu/Pick when exactly one of the items is the current choice. | Use the menu for a choice with a long list that needs a search. |

### Code example

```tsx
import { Menu } from '@ds/components/Menu/Menu.tsx'

// SAMPLE wording, from the wireframe.
<Menu
  kind="actions" trigger="outline" align="end"
  label="More" ariaLabel="More for Claire Whitman Botswana"
  items={[
    { id: 'rename', label: 'Rename' },
    { id: 'delete', label: 'Delete', unavailable: true,
      note: 'Not available: this opportunity holds itineraries. Only an empty opportunity can be deleted.' },
  ]}
  onSelect={handleMore}
/>

<Menu
  kind="pick" trigger="text" align="start"
  label="Test agent Two" ariaLabel="Assigned Agent: Test agent Two. Change"
  items={agents.map((agent) => ({
    id: agent.id, label: agent.name,
    current: agent.id === assignedId,
    note: agent.id === assignedId ? '(assigned now)' : undefined,
  }))}
  onSelect={assignAgent}
/>
```

### Known gaps

- **The list always opens downward** and lines up with one edge of the button. It does not flip when there is no room below or beside it.
- **Typing a letter does not jump to an item.** With six agents this is small; with many it would matter.
- **A long list does not scroll.** No source says how many agents there can be.
- **The menu's corner (16 px) and its shadow are the full sheet's,** kept by the decision of 2026-11-27 (specimen 05). Opening is instant; the full sheet's "menus grow from the thing that opened them" is left to the motion phase.
- **TEMPORARY values used:** `--font-family-body` (a stand-in font), and the Button's duration and easing on the menu's button. The rest were chosen on 2026-11-27.
