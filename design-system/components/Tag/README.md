## Component: Tag

Added 2026-12-03 for spec 002. Two variants added 2026-12-04. An optional icon before the words added 2026-12-16. A fourth variant, Tag/Favorite, added 2026-12-17.

### Why it was added

- **The problem:** spec 002 sets one or two short words after an itinerary's name that say what kind of thing it is: the region ("Africa", "Rest of World"), and "Proposal" on a proposal.
- **What almost fits:** Label is the sand pill for where something stands (Current, Past). Status has a dot and means the booking status. Neither is the kit's tag.
- **The proposal:** the kit's tag ("Tags"): a small white pill with dark green words.

### Why two variants were added (2026-12-04)

- **The problem:** the first audit of the round 2 page found that every tag looked like an outlined button, and that the lead card had no word on it that said "lead". The decision of 2026-12-04: the lead carries a "Lead" tag; the region is drawn as the kit's small capitals label, not a pill, so it does not look pressable; "Proposal" keeps the pill.
- **What almost fits:** Label/Lead is a sand pill from before round 2, in the older look. The kit's count badge is solid dark green but is for a number. The kit's small capitals label is a text style with no component of its own here.
- **The proposal:** two more variants of Tag, so the words after a name stay one component: `solid` and `label`. The pill from before is named `outline` and stays the default.

### Why an icon was added (2026-12-16)

- **The problem:** spec 006 (linked proposals, Version A; row 2a) marks the top card of an opportunity's list, the favorite, with a star and the word "Favorite" after its name. The owner's go-ahead that day: "Can we integrate those [flows] and those designs into our itinerary interactions and change the design and the flows accordingly?"
- **What almost fits:** Tag/Outline is the right pill and the right words; it could not hold a drawing. An Icon placed beside a Tag would sit outside the pill.
- **The proposal:** one optional prop, `icon`: an icon by its name, drawn before the words inside the tag. A tag that does not pass it has the same markup and look as before.

### Why Tag/Favorite was added (2026-12-17)

- **The problem:** the owner, on 2026-12-16 with the favorite card selected (ledger F-75): "All favorite itineraries should have an orange border, and the favorite chip needs to have orange icons and be more prominent than other chips." Until then "Favorite" was a Tag/Outline with a dark green star: the same white pill as "Proposal". Asked on 2026-12-17 how the tag should stand out, the owner chose "Pale orange fill" (decisions.md, 2026-12-17; spec 006, Revision 2, row R7).
- **What almost fits:**
  - Tag/Outline with the star: the right shape, size and words, but white with a sand edge and a green star. It is what the owner asked to change.
  - Tag/Solid: louder, but it is dark green and means "Lead"; a favorite can also be the lead, and the two would read as one kind.
  - Flag/Amber: a pale warm fill with a darker edge, but it is a rounded box that says something needs doing, in amber, with its own text colour.
- **The proposal:** one more variant, `favorite`. Tag/Outline's pill at the same size, padding, font and weight, with three things changed: a pale orange fill, a 1 px edge in the kit's orange (drawn the way Tag/Outline draws its edge, inside the pill), and the icon in the kit's orange. The words stay the tag's dark green. Tag/Outline, Tag/Solid and Tag/Label are exactly as they were.
- **Tokens used:** `--color-orange-pale` (new, see below), `--color-orange`, `--color-tag-text`, `--border-width`; the size, padding and type tokens of every tag.
- **One new token, `--color-orange-pale`, #FFF1E6. Its figure is the lead's judgment, not the owner's pick.** The owner chose "Pale orange fill"; the kit has no pale orange. It is the kit's Vivid orange #FF6E00 mixed 90% with white, which is as light as the kit's own pale amber, `--color-amber-pale` #FFF3D9 (dark green measures 12.12 : 1 on that, 12.06 : 1 on this). Two other figures that were weighed are under "Known gaps", for the owner.

### Description

A word or two after a name. It names a kind; it is not a state and not a control.

Files: `Tag.tsx`, `Tag.css`.

### Variants

| Variant | Drawn | Use when |
|---|---|---|
| `Tag/Outline` | The kit's tag: 24 px tall, fully round, Paper fill, dark green words 11.5 / 500, a thin Sand 40 edge. | "Proposal". The default, and the look every tag had before 2026-12-04. |
| `Tag/Solid` | The same pill at the same size, filled dark green, white words, no edge. | "Lead", after the lead's name. |
| `Tag/Label` | The kit's "Small caps label": 10 / 500, capitals, +0.14em, in the muted text colour #76695C. No fill, no edge, no padding. It keeps the pill's 24 px of height so a name's row is as tall with it as with a pill. | The region: "Africa", "Rest of World". |
| `Tag/Favorite` | Tag/Outline's pill at the same size (24 px tall, fully round, words 11.5 / 500), filled pale orange #FFF1E6, with a 1 px edge in the kit's orange #FF6E00 inside the pill, and its icon in the same orange. The words are the tag's dark green. Since 2026-12-17. | "Favorite", with the star (`icon="tabler-star"`), after the name of the top card of a list. One per list. |

With an icon (`icon`, since 2026-12-16): the icon is drawn before the words, at Icon/Small (15 px), in the colour of the words, with 4 px after it. The tag keeps its height of 24 and its padding. Built for Tag/Outline with `tabler-star`: "Favorite". Since 2026-12-17 "Favorite" is Tag/Favorite, and there the icon is in the kit's orange, not in the colour of the words. It works on Tag/Solid and Tag/Label, but no spec uses it there and they were not looked at.

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `children` | node | required | The word or two. Write it in ordinary case: Tag/Label draws the capitals itself. |
| `variant` | `'outline' \| 'solid' \| 'label' \| 'favorite'` | `'outline'` | New on 2026-12-04; `'favorite'` new on 2026-12-17. Left out, the tag looks as it did before. |
| `icon` | an Icon name | none | An icon before the words: `tabler-star` before "Favorite". Hidden from a screen reader. Left out, the tag is as before. New on 2026-12-16. |
| `className` | string | none | |

### States

A tag is not a control. It has one state.

On a faded itinerary card (an itinerary made inactive) the card turns every tag's words to the muted text colour. Tag/Favorite there keeps its pale orange fill, its orange edge and its orange star; only its word is muted. That is what the card's existing rule does to any tag: nothing was added for it, and no source says how a faded favorite's tag should look. See "Known gaps".

### Accessibility

- **Role:** plain text, read in place after the name.
- **Keyboard:** none; it cannot be focused.
- **Screen reader:** Tag/Label's capitals are drawn by the style, so the word is read as a word, not letter by letter.
- **Not colour alone:** the word is the meaning.
- **Not an icon alone:** a tag's icon is hidden from a screen reader (`aria-hidden`); the word beside it says the same. The star in Tag/Outline is dark green on Paper, 13.34 : 1 (a mark needs 3).
- **Contrast, measured:**
  - Tag/Outline: dark green on Paper 13.34 : 1. The edge, Sand 40, is 1.66 : 1 on Paper and 1.54 : 1 on Page: decoration only, the tag is read by its words.
  - Tag/Solid: white on dark green 13.34 : 1. The fill against Paper 13.34 : 1, against Page 12.40 : 1.
  - Tag/Label: #76695C on Paper 5.32 : 1, on Page 4.95 : 1 (small text needs 4.5). The kit sets its small capitals in #928272, which is 3.71 : 1 on Paper; the darker muted colour is used, as everywhere here (decision of 2026-12-03).
  - Tag/Favorite, measured from the token values (2026-12-17). The words, dark green on the pale orange fill: **12.06 : 1** (small text needs 4.5). The orange edge against the fill inside it: **2.54 : 1**; against the white card outside it 2.81 : 1. The orange star on the fill: **2.54 : 1**. A mark needs 3: the edge and the star are under it. They are not the only sign: the word "Favorite" is. It is the same orange as the branch mark and the link icon on the itinerary card, which the owner accepted under 3 on 2026-12-10 (ledger F-60); the owner has not been asked about this tag by its figure. The fill against the white card 1.11 : 1, against a faded card 1.07 : 1, against the page colour 1.03 : 1: the fill alone would not be seen; the edge and the star set the tag apart.
  - Tag/Favorite on a faded card: the muted word #76695C on the fill **4.81 : 1** (needs 4.5). The edge and the star as above.

### Do and don't

| Do | Don't |
|---|---|
| Put tags after the name. | Use more than two on one name. |
| Keep each to one or two words. | Use a tag as a button or a filter. |
| Use Tag/Solid for the one thing that leads: "Lead". | Put Tag/Solid on more than one card of a list. |
| Use Status for the booking status and Flag for a warning. | Colour a tag to rank it. |
| Pass the star as `icon="tabler-star"` with the word "Favorite". | Pass an icon with no word, or put an Icon inside the tag's words yourself: the spacing is the tag's. |
| Use Tag/Favorite for the one favorite of a list, with the star and the word. | Use Tag/Favorite for anything else that should stand out, or on more than one card of a list: the kit says of its orange "Use rarely". Or count on the orange alone: the word says it. |

### Code example

```tsx
import { Tag } from '@ds/components/Tag/Tag.tsx'

// SAMPLE wording, from spec 002.
<ItineraryCard variant="lead" name="Botswana Adventure" tags={<><Tag variant="solid">Lead</Tag><Tag variant="label">Africa</Tag></>} ... />
<ItineraryCard variant="proposal" name="Botswana Adventure, 4 travelers" tags={<><Tag variant="label">Africa</Tag><Tag>Proposal</Tag></>} ... />

// SAMPLE wording, from spec 006: the favorite, and a favorite that is also the lead.
// Since 2026-12-17 (Revision 2): Tag/Favorite, and `favorite` on the card for its orange edge.
<ItineraryCard favorite name="South Korea in Winter" tags={<Tag variant="favorite" icon="tabler-star">Favorite</Tag>} ... />
<ItineraryCard favorite variant="lead" name="Japan for Christmas" tags={<><Tag variant="favorite" icon="tabler-star">Favorite</Tag><Tag variant="solid">Lead</Tag></>} ... />
```

### Known gaps

- **The edge of Tag/Outline is `TEMPORARY`.** The kit's tag floats on a photo and is told from it by a shadow. On a white card a white pill with no shadow cannot be seen, and nothing that sits on the page has a shadow. A thin Sand 40 edge, the edge of the kit's chip, stands in (`--color-tag-edge`). Three options are on specimen 07 for the owner.
- **The order of the tags is the page's.** The component does not sort them. The samples draw "Lead", then the region, then "Proposal".
- **10 px capitals are small.** It is the kit's own size for this label. It passes contrast; whether it is large enough to find at a glance was not tested with anyone.
- **Tag/Solid and Tag/Label have no colour names of their own.** They read `--color-action`, `--color-on-action` and `--color-text-secondary`, so they follow the main button's green and the muted text.
- **The kit's tag can carry a small round icon** (a tick in "Selected"). Since 2026-12-16 a tag can carry a line icon before its words (`icon`); the kit's round filled one is still not built.
- **The star is 15 px; the design file draws 13** (2026-12-16). The system has two icon sizes, 16 and 15, and no 13. The keeper's pick, not the owner's: 15 with 4 px after it. A 13 px size would be a new token.
- **Where "Favorite" stands among the other tags is the page's.** The samples draw it first, before "Lead". No source settles the order.
- **Two tags and the inactive tag can now meet on one name** ("Favorite", "Lead", "Inactive"): "Do and don't" says no more than two. The card wraps them; it was not looked at on a narrow card.
- **The pale orange's figure is not the owner's (2026-12-17).** The owner chose "Pale orange fill"; `--color-orange-pale` #FFF1E6 is the lead's judgment, worked out by the keeper as orange mixed 90% with white. Two others were weighed, each the same orange with less white. With 85% white, #FFE9D9: a fill that shows a little more against the card (1.17 : 1), words 11.38 : 1, a muted word on a faded card 4.54 : 1, which only just passes; the edge and star 2.39 : 1. With 80% white, #FFE2CC, the mix the kit uses for its Green soft: the loudest of the three (1.24 : 1 against the card), words 10.80 : 1, but a muted word on a faded card 4.31 : 1, which fails 4.5; the edge and star 2.27 : 1. The lighter the fill, the better the orange edge and star read against it. The keeper would keep #FFF1E6.
- **The orange edge and the orange star are under 3 : 1** (2.54 : 1 on the fill). The kit's orange does not reach 3 on any light fill (on white, its best, it is 2.81 : 1); a darker orange would be a new colour, and the owner asked for orange. The word carries the meaning.
- **Tag/Favorite on a faded card was not designed.** It keeps its fill, edge and star, and its word turns muted, because that is what the card's rule for every tag does. Tag/Solid has a quiet look of its own on a faded card; Tag/Favorite has none. Whether an inactive favorite's tag should go quiet too is the owner's.
- **Tag/Favorite without an icon, or with another icon, works** but no spec uses it and it was not looked at.
- **Tag/Favorite beside Tag/Solid** ("Favorite", "Lead" on one name) was not looked at in a browser.
- **The don't above, "Colour a tag to rank it", still stands for the page.** Tag/Favorite is the one coloured tag, by the owner's decision; it marks one card, it does not rank the rest.
- **TEMPORARY values used:** `--font-family-body` (a stand-in font); `--color-tag-edge` (Tag/Outline only).
