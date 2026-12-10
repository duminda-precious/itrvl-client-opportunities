## Component: TopBar

Added 2026-12-08 for spec 002, "Top bar, 2026-12-08" (rows 12a to 12e; ledger F-35; the owner's decision of that day).

**A drawn placeholder, not a designed component.** It copies the client's present-day top bar from the owner's capture so the prototype's client page sits under the bar people know. Its look is the live bar's, not the ROW kit's. Its controls can be pressed and do nothing.

### Why it was added

- **The problem:** the owner sent a capture of today's bar and said "Include this on the top of the page. Just prototype. No need to be functional."
- **What almost fits:** nothing draws a bar. `Button/Soft` and `Button/Icon` are the nearest to the bar's buttons, but they are drawn for a light page: dark green words, a dark green focus ring, and no grey-green fill. On a dark green bar the ring and the words would not show.
- **The proposal:** one piece that draws the whole bar, with its own buttons for a dark ground. Three tokens, all `TEMPORARY`, and three icons.

### Description

A `header` across the full width, 64 px high (`--size-top-bar`), dark green, white content. Left to right:

1. the menu button (four lines), round, icon only;
2. the logo, whatever the page passes, drawn 40 px high;
3. at the right: "Masquerade" with the masks icon; a round light search button with a dark magnifier; the client button;
4. an orange block the full height of the bar at its right end: a people icon above "Client Details" in small underlined capitals.

Files: `TopBar.tsx`, `TopBar.css`. Icons: `menu`, `masks`, `search`, `people`, at Icon/Medium (16 px).

The page below the bar is shorter by `--size-top-bar` (spec 002, row 12e); the page reads that token for its own height.

### Variants

One.

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `logo` | node | required | The logo. The page passes an `img` with its `alt`; a picture is drawn 40 px high at its own width. |
| `clientLabel` | string | required | The words of the client button, for example "Client: Claire Whitman". |
| `onPress` | `(control: 'menu' \| 'masquerade' \| 'search' \| 'client' \| 'details') => void` | none | Called with the control's name when one is pressed. Left out, every control can be pressed and does nothing. |
| `words` | `{ menu?, masquerade?, search?, details? }` | "Navigation menu", "Masquerade", "Search", "Client Details" | Other wording for the bar's fixed words. `menu` and `search` are the names and hover tips of the two icon-only buttons. |
| `className` | string | none | |

The bar's four fixed words have defaults inside the component, against the system's habit of passing every word in, so that the page can write the bar in one line. They are the live bar's own words. "Client Details" is typed in ordinary case and drawn in capitals by the style file.

### States

| State | Visual | Behavior |
|---|---|---|
| Default | Menu button: no fill, white icon. "Masquerade" and the client button: grey-green fill #415C5F, white words, corners of 8, 32 px high. Search: round, 32 px, Green soft fill, near-black icon. The block: orange, white icon and words. | |
| Hover, pressed | "Masquerade" and the client button turn one step lighter (#597174). The menu button gains the grey-green fill. Search turns to Green soft hover #A0AEAF. The pointer becomes a hand. | The orange block does not change colour; see Known gaps. |
| Focus | On the bar: a 2 px white outline, 2 px out. On the orange block: a 2 px dark green outline drawn 4 px inside the block. | Keyboard focus only. |
| Disabled, loading, error, empty | None. | A placeholder has none. |
| Narrow window | The client button's words are cut short with three dots first. | Not designed further; see Known gaps. |

### Accessibility

- **Role:** a `header`, which a screen reader lists as the page's banner when it is not inside an `article`, `section`, `main` or the like. Each control is a real `button type="button"`.
- **Keyboard:** Tab reaches the five buttons in reading order: menu, Masquerade, search, client, Client Details. Enter or Space presses.
- **Screen reader:** "Navigation menu, button"; "Masquerade, button"; "Search, button"; the client label; "Client Details, button". The icons are hidden. The logo is the page's `img`; its `alt` is read.
- **Hover tip:** the two icon-only buttons show their name as the browser's own tip, as Button/Icon does.
- **Touch target:** the buttons are drawn 32 px high and answer a press over 44 px of height; the two round ones over 44 by 44. The gap between buttons is 12 px, so the areas touch and do not overlap. The orange block is 64 px high and at least 44 wide.
- **Contrast, measured** (text needs 4.5 : 1; large text, icons and parts need 3 : 1):

| Pair | Figure | Result |
|---|---|---|
| White words and icons on the bar, #123438 | 13.34 : 1 | passes |
| White words on the grey-green button, #415C5F | 7.19 : 1 | passes |
| White words on its hover, #597174 | 5.20 : 1 | passes |
| Near-black icon #070606 on the search button, #D0D6D7 | 13.76 : 1 | passes |
| The same on its hover, #A0AEAF | 8.83 : 1 | passes |
| The search button's fill against the bar | 9.07 : 1 | passes |
| The orange block against the bar | 4.75 : 1 | passes |
| **White words on the orange block, #FF6E00** | **2.81 : 1** | **fails 4.5** |
| **White icon on the orange block** | **2.81 : 1** | **fails 3** |
| White focus ring against the bar | 13.34 : 1 | passes |
| Dark green focus ring on the orange block | 4.75 : 1 | passes |
| The grey-green button's fill against the bar | 1.86 : 1 | below 3; the button is known by its white words, not by its edge |

### Do and don't

| Do | Don't |
|---|---|
| Put it once, first on the page, outside `main`. | Put it inside a section or a card. |
| Pass the logo as an `img` with `alt`. | Give the logo a height from the page; the bar sets it. |
| Take the page's height from `--size-top-bar`. | Write 64 into the page. |
| Leave `onPress` out, or use it to say where a control would lead. | Build the live bar's menus behind it; it is a placeholder. |
| Type "Client Details" in ordinary case if you change the words. | Use its buttons anywhere else; they are drawn for the dark bar only. |

### Code example

```tsx
import { TopBar } from '@ds/components/TopBar/TopBar.tsx'

// SAMPLE client name, from spec 002.
<TopBar
  logo={<img src="/sample/itrvl-logo-white.png" alt="itrvl" />}
  clientLabel="Client: Claire Whitman"
/>
```

### Known gaps

- **White on the orange block fails:** 2.81 : 1 for the small words (4.5 needed) and for the icon (3 needed). Built as in the capture because it is the client's live bar. Alternatives, measured, for the owner if the bar is ever designed: near-black words and icon on the orange, 7.21 : 1 (`--color-text`); or dark green on the orange, 4.75 : 1 (`--color-green`). Not chosen here.
- **The search button is Green soft #D0D6D7, not the capture's plain light grey #E0E0E0.** The system has no neutral grey; Green soft is the nearest existing fill and brings its own hover. A token for the capture's exact grey was not added.
- **The orange block has no hover colour.** No token is a darker or lighter orange, and the capture shows no hover. Only the pointer changes.
- **The hover of the grey-green buttons (#597174) is not from the capture,** which shows no hover. It is dark green with 30% white, one step lighter than the rest fill. `TEMPORARY`.
- **Type sizes are the system's nearest roles, not the live bar's:** 13 px medium for the buttons (`--font-size-control`), 10 px medium capitals for "Client Details" (`--font-size-label`, with `--letter-spacing-control`). The fonts are the kit's stand-ins; the live bar's own font was not identified.
- **Sizes are read off the capture by proportion** (it is larger than life; the bar's 64 px is the lead's reading): buttons 32 high where the capture gives about 28 to 30; corners of 8 where it gives about 6; the block is as wide as its words need, wider than the capture's because the type is larger.
- **`people` draws two people; the live bar's icon draws three. `masks` is a plain line drawing of two masks.** Both are stand-ins.
- **Narrow windows are not designed.** The client button's words shorten; nothing folds away. The client page is a desktop page.
- **The logo is not a link or a button.** The brief names five controls; the logo is not one.
- **TEMPORARY values used:** `--color-top-bar-control`, `--color-top-bar-control-hover`, `--size-top-bar`; `--duration-standard` and `--easing-standard` (until the motion phase); the font.
- **Not looked at in a browser by its maker.** The sample in `all-components.html` is hand-shaped markup with the real style file; the component itself was type-checked, not run. The three new icons were not seen drawn.
