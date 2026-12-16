## Component: Banner

Added 2026-12-17 for spec 006, Revision 2 (row 6d and row R10).

### Why it was added

- **The problem:** the line above an opportunity's cards ("Client sees first … · Lead … · 3 open proposals") is a plain line of muted text. The owner, with that line selected and a picture attached (ledger F-76, 2026-12-17): "Let's make this into a more prominent notification container. Something similar in this design, attached PNG." Asked, the owner chose "Amber, as the picture", "No title" and "Keep the link, no buttons" (`project/decisions.md`, 2026-12-17). The picture is `project/sources/2026-12-17-F-76-banner-reference.png`.
- **What almost fits:**

  | Component | What is shared | Why it is not enough |
  |---|---|---|
  | `Flag/Amber` | The same three colours: pale amber fill, amber edge. | A pill for two or three words at 12 px, after a name. It cannot hold a line, an icon or a button, and it is as wide as its words. |
  | `Notice` | A message in a box, with room for a control. | It says something was done and then leaves; it floats, so it is white with a shadow. This line stays, and sits on the page. |
  | `Panel` | A box on the page, as wide as its place. | An outlined section with a serif heading and a body. No fill, no icon; made to hold a form. |

- **The proposal:** the kit's amber flag as a block: its fill and its edge, rounded, as wide as the place it is put in, an info icon at the start and then the words. By the owner's choice it takes no title, no menu and no action button, so the picture's "Title", its ⋮ button and its "ACTION" button are not drawn.

### Description

A standing remark about the part of the page under it, set in a pale amber block so it is seen before the list. An info icon, then one line of words, or a few. The words can hold a Button/Inline (a name that goes somewhere on the page).

Use a Banner for something that is true while the page stands as it is. Use a Notice for something that was just done. Use a Flag for two or three words after a name.

Files: `Banner.tsx`, `Banner.css`. The icon is `tabler-info-circle` at Icon/Small, which the Banner draws itself.

### Changed on 2026-12-17, after it was added: the corners are the cards'

Spec 007, rows C7 and C10 (the consistency pass; audit points 7 and 10, open items O-168 and O-171; ledger F-81; `project/decisions.md`, 2026-12-17). **Both are the lead's judgment, not the owner's pick:** the owner said "Continue all without asking. Use your best judgment", and can overrule either.

- **The corners are 14** (`--radius-card`), the corners of the itinerary cards the banner stands above. They were 8 (`--radius-mid`). **This departs from the owner's picture,** whose corner is about 6; 8 was the keeper's pick as the system's nearest step to it. In `Banner.css` one value changed, the corner; nothing else.
- **The info icon's line is 1.8,** the system's (`--icon-stroke`), where it was Tabler's 2: at 15 px, 1.125 px where it was 1.25. Its shape is unchanged. That change is Icon's; see Icon's page.
- **As they were:** the fill, the edge, the 14 inside the edge, the icon's size and colour, the 4 between the icon and the words, the type, the role, and every contrast figure (no colour changed).
- **By calculation, not seen on screen:** the words and the icon start 14 px in from the edge and 14 px down, which is where a 14 px corner's curve ends, so nothing is cut by the rounder corner. A one-line banner is 49.6 px tall (measured before this change), so a 14 px corner leaves 21.6 px of straight side.
- **What uses it:** one screen, the client page: the line above an opportunity's cards (`app/src/screens/ClientPage/ItineraryList.tsx`). It does not restyle the corner, so it changes with no change in `app/`.

### Variants

| Variant | Drawn | Use when |
|---|---|---|
| `Banner/Amber` | Amber pale #FFF3D9 fill (`--color-flag-amber-fill`), a 1 px edge in Amber #D59918 (`--color-flag-amber-edge`), 14 corners as the cards under it (`--radius-card`; 8 until spec 007 on 2026-12-17), 14 inside the edge all round. The info icon, 15 px, in Amber ink #4A3200 (`--color-flag-amber-text`), then 4, then the words: 14 / 400 / 1.4 in the text colour. | The line above an opportunity's cards (spec 006, section 6). |

One tone and one size. The kit's amber means "something is missing" on a Flag; here the owner chose it for the look of the picture, and the words carry the meaning.

It is as wide as the place it is put in, and as tall as its words: one line makes it 49.6 px tall (measured). It has no room of its own above or below; the page gives it that through `className`.

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `children` | node | required | The words. Inline content only: words, a `span`, a `b`, a Button/Inline. They are set inside a paragraph, so a block (a `div`, a `p`, a list) must not be passed. |
| `tone` | `'amber'` | `'amber'` | Banner/Amber. The only value; it is there so the name says the colour and a second tone can be added without changing a screen. |
| `className` | string | none | For the page to place the banner: the room above and below it. |

The Banner gives its words the text colour, the body size (14), the regular weight and the body line height. A `b` or a `strong` inside it is the medium weight (500), as in a Notice. Anything quieter or heavier than that is the line's own, set by the page: on the client page "Client sees first" and "· Lead" are in `--color-text-secondary` and the names at the medium weight.

### States

A banner is not a control. It has one state.

| State | Visual | Behavior |
|---|---|---|
| Shown | As under Variants. | Read in place. Nothing in it moves, and it does not leave by itself. |
| A Button/Inline inside it: hover, focus, unavailable | As Button/Inline: the words and the underline turn to `--color-action-hover` under the pointer; a 2 px dark green outline, 2 px out, on focus. | The button's own. |
| Words longer than one line | They wrap inside the banner; the icon stays level with the first line. A long word breaks inside itself rather than run out of a narrow place. | |
| Nothing to say | Not drawn: the page leaves the banner out (spec 006, row 6b: no cards, no banner). The component has no empty look. | |

No loading, error or disabled state: nothing asks for one.

### Accessibility

- **Role:** `note`: a standing remark about the part of the page it sits over. Not `status`: a status is read aloud each time its words change, and when the lead or the favorite changes the page already says so in a Notice.
- **Screen reader:** the words are read in place, as a paragraph, before the list. The icon is hidden from it; it says nothing the words do not.
- **Keyboard:** the banner itself cannot be focused. A Button/Inline inside it is reached with Tab in the page's order and pressed with Enter or Space.
- **Focus:** the button's ring is the system's, 2 px dark green, 2 px out. It is drawn on the fill and stays inside the banner's padding.
- **Touch target:** a Button/Inline answers a press over 44 px of height. In a one-line banner that area reaches 12.2 px above and below the words (measured) and the padding is 14, so the area stays inside the banner.
- **Not colour alone:** the amber only draws the eye. The words say everything.
- **Contrast, worked out from the token values, on the fill #FFF3D9.** Small text needs 4.5 : 1; a mark or a part needs 3 : 1.

  | What | Token | Value | On the fill | Needs |
  |---|---|---|---|---|
  | The words, and the names in them | `--color-text` | #070606 | **18.38 : 1** | 4.5, passes |
  | The muted words ("Client sees first", "· Lead") | `--color-text-secondary` | #76695C | **4.83 : 1** | 4.5, passes |
  | Button/Inline, words and underline, at rest | the colour of the words round it, `--color-text` | #070606 | **18.38 : 1** | 4.5, passes |
  | Button/Inline, words and underline, under the pointer | `--color-action-hover` | #1C454B | **9.53 : 1** | 4.5, passes |
  | Button/Inline's focus ring | `--color-focus` | #123438 | 12.12 : 1 | 3, passes |
  | The info icon | `--color-flag-amber-text` | #4A3200 | **10.92 : 1** | 3, passes |
  | A Button/Inline that cannot be used | `--color-text-disabled` | #928272 | 3.37 : 1 | exempt; no spec uses one here |
  | The edge against the fill | `--color-flag-amber-edge` | #D59918 | 2.27 : 1 | none: not a control |
  | The edge against the page colour #F9F6F4; against white | `--color-flag-amber-edge` | #D59918 | 2.32 : 1; 2.50 : 1 | none: not a control |
  | The fill against the page colour; against white | `--color-flag-amber-fill` | #FFF3D9 | 1.02 : 1; 1.10 : 1 | none |

  No colour failed, so no token was swapped for another.

### Do and don't

| Do | Don't |
|---|---|
| Use it for one standing line about what is under it. | Use it to say something was done, or failed: that is a Notice, or the failed state where it happened. |
| Keep the words to a line or two. | Put a title, a menu or a main button in it: the owner chose none (F-76). |
| Put a name that goes somewhere in a Button/Inline. | Put a Button/Primary, /Soft, /Outline or /Text in it. |
| Leave the banner out when there is nothing to say. | Draw an empty banner. |
| Give the muted words `--color-text-secondary` and nothing lighter. | Use `--color-ink-muted` #928272 for words on the fill: 3.37 : 1, under the 4.5 small text needs. |
| Place it with `className`. | Stack two banners. |

### Code example

```tsx
import { Banner } from '@ds/components/Banner/Banner.tsx'
import { Button } from '@ds/components/Button/Button.tsx'

// SAMPLE wording, from spec 006, section 6. The two class names are the page's own.
<Banner className="cp-summary">
  <span className="cp-summary__quiet">Client sees first</span>{' '}
  <span className="cp-summary__name">South Korea in Winter</span>{' '}
  <span className="cp-summary__quiet">· Lead</span>{' '}
  <span className="cp-summary__name">
    <Button variant="inline" onClick={() => goTo(lead.id)}>Japan for Christmas</Button>
  </span>{' '}
  <span className="cp-summary__quiet">·</span>{' '}
  <span className="cp-summary__name">3 open proposals</span>
</Banner>
```

The Banner's words start in the text colour, where today's line starts muted. So the page marks the quiet words (`color: var(--color-text-secondary)`) and gives the names the medium weight; the names need no colour of their own.

### The keeper's picks

The lead's brief asked for the sizes "as near the picture as the system's existing sizes allow" and for the icon's colour as "your pick, measured". None of these is the owner's own choice, and the owner can overrule each. The picture was measured pixel by pixel (it is 835 × 96; the banner in it is about 806 × 56).

One row is no longer the keeper's pick: **the corner is the lead's judgment since spec 007** (row C7; ledger F-81; 2026-12-17), and is no longer the step nearest the picture.

| Part | In the picture | Picked | The other steps near it |
|---|---|---|---|
| Fill | #FFF3D9 exactly | `--color-flag-amber-fill`, #FFF3D9: the same | none needed |
| Edge | 1 px, amber, blurred by the picture's own smoothing | `--color-flag-amber-edge`, #D59918, 1 px | none needed |
| Corner | about 6 | **now `--radius-card`, 14, as the cards under it: the lead's judgment under F-81 (spec 007, row C7), away from the picture.** The keeper's pick until then was `--radius-mid`, 8, the nearest step to the picture | `--radius-inner` 4; `--radius-mid` 8; `--radius-tile` 10 |
| Room inside the edge | 13 above and below its 28 px buttons; 15 before the icon; 13 after the last button | `--space-3-5`, 14, all round: the kit's card padding | `--space-3` 12 above and below with `--space-4` 16 at the sides |
| Icon size | its drawing is 12 across | Icon/Small, 15: Tabler's circle is 12.4 across at that size in the system's 1.8 line (12.5 in Tabler's 2, until spec 007, row C10) | Icon/Medium, 16: 13.2 across (13.3 in a line of 2) |
| Icon to words | 4 (icon to "Title") | `--space-1`, 4 | `--space-1-5` 6; `--space-2` 8 |
| Icon colour | #4A3200 exactly | `--color-flag-amber-text`, #4A3200: the same, 10.92 : 1 | `--color-text` #070606, 18.38 : 1 (the icon as dark as the words); `--color-text-secondary` #76695C, 4.83 : 1; `--color-icon` #928272, 3.37 : 1; `--color-icon-warning` #B78415, 3.02 : 1, which only just passes and is named for the warning on a card |
| Height | 56, set by its 28 px buttons | not set: 49.6 with one line of words | 56 would need 17 above and below, between `--space-4` (16) and `--space-4-5` (18) |

### Known gaps

- **The picture's words are amber ink, not the text colour.** Its "Title" and its message are #4A3200 (`--color-flag-amber-text`, 10.92 : 1 on the fill), the colour of the kit's flag text. The lead's brief asks for the line's words as they are today: the text colour and the muted text colour. That was built. Whether the words should take the picture's amber ink is a question for the owner; the muted words would then need a second, lighter amber-brown that the system does not have.
- **On the page colour the fill is almost the page's own** (1.02 : 1). It is the edge that draws the block there, at 2.32 : 1 against the page. A banner is not a control, so nothing requires 3 : 1; reported so the owner knows how strong "more prominent" is. On white the fill shows a little more (1.10 : 1).
- **The meaning of amber.** The kit says of its amber flag "something is missing". This banner says nothing is missing; it uses the colours for the look of the owner's picture. If a banner is later wanted for a real warning, the two will look the same.
- **One tone.** `tone` has one value. The kit's red flag colours exist as tokens; nobody has asked for a red banner and none is drawn.
- **The 14 px corners have not been seen on screen** (2026-12-17, spec 007). No preview was run for that change. The line below describes the banner as it was looked at before it, with 8 px corners and the icon in a line of 2.
- **The corner is rounder than the owner's picture** (14 against about 6). The owner chose "Amber, as the picture" for the colours (F-76); the corner was never the owner's own pick, at 8 or at 14.
- **Seen in a headless browser on the components page** (2026-12-17), at 100% and enlarged three times: full width on the page colour and on white, the shortest line, and 360 px wide with a long name. On this computer the page drew in Atyp Display, which is installed here, not in the stand-in font. Not seen at 125%, not on a phone, not inside the client page, and not with a screen reader.
- **A long lead name drops to a line of its own.** That is Button/Inline's doing (it is never wider than the line and starts a new line when it does not fit); see Button's page. The 360 px sample shows it.
- **It appears at once.** Movement is left to the motion phase.
- **TEMPORARY values used:** `--font-family-body` (a stand-in font). Through a Button/Inline inside it: the Button's durations and easing.
