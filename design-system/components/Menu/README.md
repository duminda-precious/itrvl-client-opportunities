## Component: Menu

### Description

A button that opens a short list. Either a list of actions (the "More" menu on a card or an opportunity), or a list to pick one from. In the look of the kit's menu since 2026-12-03: "White, 16px corners, raisedBig shadow", 220 px wide, with "destructive item last, below a divider, in red".

Files: `Menu.tsx`, `Menu.css`. The button uses the Button styles; icons are `Icon`.

### Variants

| Variant | Use when |
|---|---|
| `Menu/Actions` | A list of things to do. `kind="actions"`. |
| `Menu/Pick` | A list to pick one from; the current one is marked. `kind="pick"`. |

The button, `trigger`:

| Trigger | Drawn | Use when |
|---|---|---|
| `icon` | Button/Icon: round, 32 px, the icon passed as `label`, no arrow. | The three dots on a card or an opportunity. Always give `ariaLabel`: it is the button's name, and since 2026-12-08 also its hover tip. New on 2026-12-03. |
| `outline` | Button/Outline with words and a small arrow. | A menu named by a word: "More". |
| `text` | Button/Text with words and a small arrow. | The same, quieter. |

The items:

| Item | Drawn |
|---|---|
| `Menu/Item/Default` | 14 px, text colour; 8 corners; tints with the page colour on hover. An optional icon in #928272 before the words. |
| `Menu/Item/Destructive` | Red words and a red icon. The menu puts it last, under a divider, whatever order it was given in. New on 2026-12-03. |
| `Menu/Item/Unavailable` | Words in #928272; its reason on a second line in the text colour. |
| `Menu/Item/Current` | In Menu/Pick: words at weight 500, and a note on a second line. |

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `label` | node | required | What is on the button: the words, or for `trigger="icon"` an `Icon`. |
| `ariaLabel` | string | none | The button's full name for a screen reader: "More actions for Botswana Adventure". With `trigger="icon"` the same words are the button's hover tip (the browser's own). |
| `kind` | `'actions' \| 'pick'` | required | The variant. |
| `trigger` | `'outline' \| 'text' \| 'icon'` | required | The look of the button. |
| `align` | `'start' \| 'end'` | required | Which edge of the button the list lines up with. |
| `items` | `MenuItem[]` | required | See below. |
| `onSelect` | `(id: string) => void` | none | Called with the chosen item's `id`. Not called for an unavailable or current item. |
| `className` | string | none | |

`MenuItem`: `id`, `label`, `icon?` (an `Icon`), `href?` (the item is a link), `destructive?`, `unavailable?`, `current?`, `note?` (the second line).

Changed on 2026-12-08 (spec 002, "UX round 1 of 2026-12-08", row 8): with `trigger="icon"` the button shows its `ariaLabel` as the browser's own hover tip (`title`), as Button/Icon does. No prop was added. A button with words (`outline`, `text`) has no tip. On the client page: the three dots on every card and proposal, and the three dots of the opened opportunity.

Changed on 2026-12-03: `'icon'` added to `trigger`; `icon` and `destructive` added to an item; `label` may now be a node. Nothing was removed.

### States

| State | Visual | Behavior |
|---|---|---|
| Closed | The button only. | |
| Open | The list under the button, white, with the raised shadow. An icon button holds its hover look. | Focus moves to the first item. The icon button keeps its hover tip while the list is open; see known gaps. |
| Item hover, focus | A page-coloured tint with 8 corners; with keyboard focus, a 2 px dark green outline on the tint. | |
| Item unavailable | See above. | It can be reached and read; pressing it does nothing and the menu stays open. |
| Empty | Not built: a menu is not shown with no items. | |

### Accessibility

- **Role:** the button has `aria-haspopup="menu"` and `aria-expanded`. The list is a `menu`; items are `menuitem`, or `menuitemradio` with `aria-checked` in Menu/Pick. The divider is a `separator`.
- **Keyboard:** Enter, Space or Down on the button opens the list. Up and Down move through the items and wrap; Home and End go to the first and last. Enter or Space chooses. Esc closes and puts focus back on the button. Tab closes and moves on. A press outside closes.
- **Screen reader:** an unavailable item is announced as unavailable (`aria-disabled`) and its reason is tied to it (`aria-describedby`), so it is read with the item.
- **Not colour alone:** a destructive item is red, and also last and under a divider. The current item is heavier and has its note.
- **Touch target:** every item answers a press over 44 px of height; its tint is drawn 36 px so the list keeps the kit's close rhythm. The icon button answers over 44 by 44.
- **Contrast, measured:** item words, text on Paper 20.24 : 1, on the page-coloured tint 18.81 : 1. Destructive, Danger red on Paper 4.87 : 1, on the tint 4.53 : 1 (text needs 4.5). The note, #76695C on Paper 5.32 : 1. The item icon, #928272 on Paper 3.71 : 1. Unavailable words, #928272 on Paper 3.71 : 1 (exempt as unavailable; the reason is in the text colour). The tint against Paper is 1.08 : 1, so keyboard focus has its outline as well.

### Do and don't

| Do | Don't |
|---|---|
| Name the icon button for what it acts on. | Leave five "More actions" buttons with the same name on one page. |
| Keep an action that cannot be used now in the list, with its reason. | Hide it, so the person wonders where it went. |
| Mark an item that removes or deletes something `destructive`. | Put a destructive item first, or between ordinary ones: the menu will move it anyway. |
| Use Menu/Pick for a choice that saves at once. | Use it inside a form saved later: that is Field/Select. |

### Code example

```tsx
import { Menu } from '@ds/components/Menu/Menu.tsx'
import { Icon } from '@ds/components/Icon/Icon.tsx'

// SAMPLE wording, from spec 002.
<Menu
  kind="actions"
  trigger="icon"
  align="end"
  label={<Icon name="more" />}
  ariaLabel="More actions for Claire Whitman Botswana"
  items={[
    { id: 'rename', label: 'Rename', icon: <Icon name="edit" /> },
    { id: 'delete', label: 'Delete', icon: <Icon name="delete" />, destructive: true,
      unavailable: hasItineraries, note: hasItineraries ? 'Not available: this opportunity holds itineraries.' : undefined },
  ]}
  onSelect={run}
/>
```

### Known gaps

- **The unavailable word is #928272, not the kit's.** The kit's sample menu draws a disabled word in Sand 20, which measures 1.99 : 1 on white. The value chosen on 2026-11-27 for unavailable words (3.71 : 1) was kept. A question for the owner. Since 2026-12-08 an unavailable round icon button (Button/Icon) is drawn in Sand 20; an unavailable word here was left as it is, on purpose (spec 002, UX round 1, row 6 names the icon button only). So the two unavailable looks now differ.
- **The icon button's hover tip is the browser's own, and it is not held back while the list is open** (2026-12-08). If the pointer rests on the three dots with the list open, the tip can show beside the list. Not looked at in a browser. See Button's known gaps for what the tip does not do.
- **It opens and closes at once.** The kit: "grows from what opened it at 220ms, exits at 150ms". Left to the motion phase.
- **The list does not flip** when it would run off the bottom or the side of the window; `align` is set by hand.
- **The list is 220 px wide** (it was 250). A long item or reason wraps onto more lines.
- **No sections or headings inside a list,** and no nested menus.
- **TEMPORARY values used:** `--font-family-body` (a stand-in font), and `--duration-quick` and `--easing-standard` (until the motion phase), with the Button's.
