## Component: Button

### Description

Something a person presses to do one thing, or a link that leaves the page. The label is a short verb that says what happens. In the look of the client's ROW components kit ("Buttons") since 2026-12-03.

Files: `Button.tsx`, `Button.css`. An icon is an `Icon`.

### Variants

| Variant | Drawn | Use when (kit's words in quotes) |
|---|---|---|
| `Button/Primary` | 44 px tall, fully round, solid dark green, white words 14 / 500 | "The one main action on the screen." |
| `Button/Primary/Medium` (`size="medium"`) | As Button/Primary, but 34 px tall, 14 px at each side, words 13 / 500: the size of Button/Outline. Not a kit size. | The main action inside a dense list, beside small buttons: Make This the Lead in a changelog entry, next to Go to Itinerary. Everywhere else the main action is Button/Primary. |
| `Button/Soft` | 32 px tall, fully round, green soft fill, dark green words 13 / 500 | "To change something already chosen": Edit Itinerary. |
| `Button/Outline` | 34 px tall, fully round, a 1 px Sand 40 edge, dark green words | "A second way forward": Import Booking, Share Client Portal. Also the look of a menu button that has words. |
| `Button/Text` | 32 px tall, 8 corners, no fill, dark green words | "Low-stakes actions", and links: Edit, Undo. |
| `Button/Icon` | 32 px round, no fill, an icon in #928272 and no words | The kit: "for remove". Spec 002: the three dots that open a menu, the chevron that folds the changelog, the eye, and the cross that closes a Dialog or a Notice. Always give `aria-label`: it is the button's name, and since 2026-12-08 also its hover tip. |

Each variant has one size, the kit's own. Only Button/Primary has a second one, `size="medium"`, since 2026-12-14. The word is the tokens' own: the system's control heights are `--size-control` (44), `--size-control-medium` (34) and `--size-control-small` (32), so "medium" is 34, and "small" would say 32.

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `variant` | `'primary' \| 'soft' \| 'outline' \| 'text' \| 'icon'` | required | The look. There is no default, so each use is a choice. |
| `size` | `'medium'` | none | Button/Primary only: 34 px tall, as Button/Outline. Left out, the button has its variant's own size. On any other variant it is a type error, so `tsc` stops it. New on 2026-12-14. |
| `children` | node | required | The label. For Button/Icon, the `Icon` itself. |
| `icon` | node | none | An `Icon`, placed before the label. Not for Button/Icon. |
| `unavailable` | boolean | `false` | The action cannot be used now. |
| `href` | string | none | Given, the button is a link. |
| `type` | `'button' \| 'submit'` | `'button'` | `submit` inside a Dialog that is a form. |
| `onClick` | function | none | Not called while unavailable. |
| `aria-label` | string | none | The name for a screen reader. Always needed for Button/Icon. |
| `title` | string | none; for Button/Icon, the `aria-label` | The browser's own hover tip: the small plain label a browser shows when the pointer rests on the button. Button/Icon shows its `aria-label` as the tip when `title` is left out, so an icon alone always says what it does. Give `title` to show other words; give `title=""` for no tip. The other variants have a tip only when `title` is given. New on 2026-12-08. |
| `aria-expanded`, `aria-controls` | boolean, string | none | For a button that folds something open and shut. New on 2026-12-03. |
| `aria-pressed` | boolean | none | For a button that switches something on and off: `true` while it is on. Passed to the element as it is; not passed to a link. New on 2026-12-05. |
| `autoFocus`, `id`, `className`, `aria-describedby` | | none | Passed to the element. |

Changed on 2026-12-14 (owner: "Can we make this button similar to the 'See Changes' button in size?"; ledger F-73; spec 005, row R19): `size="medium"` added, for Button/Primary. Nothing was removed and no token was added. A button that does not pass it is drawn as before. Measured on screen: the medium Primary and an Outline button are both 34 px tall, with 14 px at each side and words at 13 px. Hover (the lift and the shadow), focus, unavailable and reduced motion are Button/Primary's own, unchanged.

Changed on 2026-12-08 (spec 002, "UX round 1 of 2026-12-08", rows 6 and 8). Two things, and nothing was removed:

- **`title` added.** It is passed to the element, button or link. A Button/Icon with an `aria-label` and no `title` now shows that name as its hover tip. So every Button/Icon a page already has gains a tip without the page changing: on the client page the eye, the three dots beside an opportunity in the side menu and the chevron that hides the changelog; inside the system, the close button of a Notice and of a Dialog. Menu's round button gets the same tip from `Menu.tsx`.
- **An unavailable Button/Icon is drawn lighter.** Its icon is Sand 20 #C5B5A5 (new name `--color-icon-disabled`, an existing palette colour); an available one is #928272. Until now both were #928272. The only one on the client page is the eye of a cancelled itinerary. The words of an unavailable Primary, Soft, Outline and Text button are not changed, nor is an unavailable word in a Menu.

Changed on 2026-12-05: `aria-pressed` added, for a toggle. Nothing drawn changed and nothing was removed.

Changed on 2026-12-04: the area of a Button/Text that answers a press is now at least 44 px wide as well as 44 px tall. Nothing drawn changed and no prop changed.

Changed on 2026-12-03: `'icon'` added to `variant`; `aria-expanded` and `aria-controls` added. Nothing was removed.

### States

| State | Visual | Behavior |
|---|---|---|
| Default | As the variant. | |
| Hover | Primary: Green hover #1C454B, lifts 1 px, gains the kit's button shadow (it rises off the page while the pointer is on it). Soft: Green soft hover #A0AEAF. Outline and Text: a Sand 80 fill. Icon: a Sand 80 fill and the icon turns to the text colour. | Colours change over `--duration-standard`, the lift over `--duration-quick`. With reduced motion, nothing moves. |
| Pressed | The same as hover. | The kit times a "button press" at 150 ms but draws no pressed look; see known gaps. |
| Focus | A 2 px dark green outline, 2 px out. | Keyboard focus only. |
| Open (`aria-expanded="true"`, Icon only) | The hover look, held. | For the button of an open menu. |
| On (`aria-pressed="true"`) | No look of its own: the button is drawn as at rest. The page shows which way it is by what it puts in the button, for example the `view` or the `view-off` icon. | A screen reader says "pressed" or "not pressed" after the name. |
| Unavailable | A Sand 80 fill with words in #928272, no edge, no lift. Text and Icon have no fill. Icon, since 2026-12-08: the icon is Sand 20 #C5B5A5, lighter than an available one's #928272, on hover too. | Stays in the tab order; a press does nothing. Say why beside it. A Button/Icon keeps its hover tip. |
| Loading | Not built. See known gaps. | |

### Accessibility

- **Role:** a `button`, or a link when `href` is given.
- **Keyboard:** Tab reaches it; Enter or Space presses a button; Enter follows a link.
- **Screen reader:** read by its label, or by `aria-label` when the label alone does not say what it acts on ("More actions for Claire Whitman Botswana"). Unavailable is announced through `aria-disabled`, and the button can still be reached, so the reason beside it can be read. Tie the reason to the button with `aria-describedby`. For a toggle, either keep one name and set `aria-pressed` ("Inactive, pressed"), or change the name with the state and leave `aria-pressed` out ("Make Botswana Adventure active"). Both together read wrongly.
- **Hover tip:** a Button/Icon shows its name as the browser's own tip (`title`), for a person who sees the icon and does not know it. The tip shows for a pointer only: not on a touch screen, and not when the button is reached with the keyboard. The name for a screen reader is still `aria-label`; the tip is the same words, so nothing new is said.
- **Touch target:** the area that answers a press is at least 44 px tall for every variant, though Soft, Text and Icon are drawn 32 px, and Outline and the medium Primary 34 px. For Button/Icon it is 44 by 44. For Button/Text it is also at least 44 px wide: a short word such as "Edit" is drawn about 41 px wide, and the area reaches out evenly on both sides to make up the rest. Two small buttons stacked closer than 12 px apart would share part of that area: keep small buttons side by side, or 12 px apart.
- **Contrast, measured:** white on dark green 13.34 : 1; white on Green hover 10.49 : 1; dark green on Green soft 9.07 : 1; dark green on Green soft hover 5.82 : 1; dark green on Paper 13.34 : 1, on Page 12.40 : 1, on Sand 80 11.36 : 1. The Icon button's icon, #928272: 3.71 : 1 on Paper, 3.45 : 1 on Page (an icon needs 3). Unavailable: #928272 on Sand 80 3.16 : 1, on Paper 3.71 : 1 (a control that cannot be used is exempt, which is why the reason is written in the text colour). Unavailable Icon button, Sand 20 #C5B5A5 (measured 2026-12-08): 1.99 : 1 on Paper, 1.85 : 1 on Page, 1.94 : 1 on a faded white card, 1.85 : 1 on a faded proposal; exempt in the same way. Against an available icon's #928272 it is 1.86 : 1, which is what tells the two apart.
- **Below the minimum:** the Outline button's edge is the kit's Sand 40: 1.66 : 1 on Paper, 1.54 : 1 on Page. An edge that is the only sign of a control needs 3. Here the button is also marked by its dark green label (13.34 : 1). Reported to the owner; see known gaps.

### Do and don't

| Do | Don't |
|---|---|
| Use one Primary in a view. | Put two Primary buttons side by side. |
| Use `size="medium"` for a main action inside a dense list, where the buttons beside it are small. | Use it to make room in a dialog, a page heading or a save bar: those keep the 44 px button. Or restyle a button in the page's CSS. |
| Write the label as a short verb that says what happens. | Use "OK" or "Submit". |
| Keep an unavailable button on screen and say why. | Hide a button the person expects, or leave an unavailable one unexplained. |
| Give an Icon button, and two buttons with the same word, an `aria-label` that names what each acts on. | Rely on position to tell two "More" buttons apart. |

### Code example

```tsx
import { Button } from '@ds/components/Button/Button.tsx'
import { Icon } from '@ds/components/Icon/Icon.tsx'

// SAMPLE wording, from spec 002.
<Button variant="primary" icon={<Icon name="add" />} onClick={build}>Build New Itinerary</Button>
// In a changelog entry, beside small buttons.
<Button variant="primary" size="medium" onClick={makeLead}>Make This the Lead</Button>
<Button variant="soft" icon={<Icon name="edit" />} href={editUrl}>Edit Itinerary</Button>
<Button variant="outline" onClick={importBooking}>Import Booking</Button>
// The hover tip is "Show the changelog", from aria-label. No `title` is needed.
<Button variant="icon" aria-label="Show the changelog" aria-expanded={open} aria-controls={panelId} onClick={toggle}>
  <Icon name="chevron-left" />
</Button>
```

### A back control (2026-12-08, spec 003)

"Back to Opportunities" on the Client Details subpage is a `Button/Text` with the `chevron-left` icon before its words. Nothing was added for it: the variant and the icon were already here. Give it `href` when going back is a change of address, so the browser treats it as a link, or `onClick` when the screen must ask about unsaved changes first.

```tsx
<Button variant="text" icon={<Icon name="chevron-left" />} onClick={goBack}>Back to Opportunities</Button>
```

Its words are dark green: 13.34 : 1 on Paper, 12.40 : 1 on the page colour. The icon is the chevron; the system holds no arrow with a shaft.

### Known gaps

- **The Outline edge fails 3 : 1** (1.66 on Paper). It is the kit's own value. Alternatives: the field edge #928272 (3.71 : 1), or dark green (13.34 : 1). Waiting on the owner; see specimen 07.
- **Soft and Outline with a word of one or two letters could still be narrower than 44 px.** Only Button/Text was widened (2026-12-04): it is the one the audit measured, and it has the least padding (8 px a side; Soft has 12, Outline 14).
- **The hover tip is the browser's own, not a designed one** (decision of 2026-12-08: "a designed tooltip is left for later"). Its look, its place and how long it waits are the browser's. It does not show on a touch screen or for keyboard focus. With a long name ("More actions for Botswana Adventure with Victoria Falls") the tip is long.
- **Whether a screen reader reads the name twice** (once as the name, once as the tip) was not tested with a screen reader. The words are the same on purpose, so that nothing new would be said; it needs a check on a real one.
- **The unavailable icon's colour, Sand 20, was named in the lead's brief of 2026-12-08, not picked by the owner in person.** The decision says "visibly lighter, from an existing token". The other existing sand step is Sand 40 #D3C7BC, lighter still. Only `--color-icon-disabled` would change.
- **No "on" look for a toggle.** `aria-pressed` is passed through and draws nothing; no source draws a toggle button. If a toggle must show its state without changing its icon, it needs a look; not asked for, not chosen.
- **No pressed look.** The kit times a "button press" at 150 ms and draws nothing for it. Left to the motion phase.
- **No loading state.** No source draws one. Until it is decided, a screen can set `unavailable` while an action runs.
- **One size per variant, but for Primary.** The kit draws no smaller Primary; the medium one is the owner's (2026-12-14). There is no large Soft.
- **Every button changed size on 2026-12-03** except Primary: Soft and Text went from 44 to 32, Outline from 44 to 34. The area that answers a press stayed 44 tall.
- **TEMPORARY values used:** `--font-family-body` (a stand-in font), and `--duration-quick`, `--duration-standard` and `--easing-standard` (until the motion phase).
