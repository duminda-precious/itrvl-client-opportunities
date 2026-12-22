## Component: Tag

Added 2026-12-03 for spec 002. Two variants added 2026-12-04. An optional icon before the words added 2026-12-16. A fourth variant, Tag/Favorite, added 2026-12-17. **New colours for every pill, and a fifth variant, Tag/Grey, on 2026-12-23.**

### Changed on 2026-12-23: every pill is a chip in the owner's colours, and Tag/Grey is added

For the owner's words of that day, with a picture of six chips (ledger F-94; spec 010, `project/specs/010-chip-colours.md`): "Can we update the chips component to this color and this design? Ask me questions to clarify." The owner then answered eight questions (`project/decisions.md`, 2026-12-23). "Chips" is the glossary's word: the status in its pill and the tags on a card, not the changelog's filter buttons.

Every tag that is a pill is now one style: a fill, a 1 px edge of a darker shade drawn inside the pill, and dark words.

| Variant | Chip | Fill | Edge | Words | For | Until 2026-12-23 |
|---|---|---|---|---|---|---|
| `Tag/Outline` | Sand | #F0ECE9 | #D8D4D2 | #070606 | "Proposal", "Replaced by ...", the booking reference on a card's picture | White, a Sand 40 edge, dark green words |
| `Tag/Solid` | Dark | #123438 | #123438 | #D0D6D7 | "Lead" | Dark green, no edge, white words |
| `Tag/Favorite` | Orange | #FFE2CC | #CC5800 | #331600 | "Favorite". The star keeps the kit's orange #FF6E00 | #FFF1E6, an edge in the kit's orange, dark green words |
| `Tag/Grey`, new | Grey | #D3D2D2 | #BDBCBC | #4E4C4D | "Inactive" | "Inactive" was a Tag/Outline |
| `Tag/Label` | not a chip | none | none | #76695C | the region | the same |

- **Whose values.** The owner's, read off the owner's picture; each is the client's palette mixed with white or black, and the recipes are beside the names in `tokens.css`. "All sand" for Proposal, "Replaced by" and the booking reference; "Inactive, darker words" for the grey chip; "Keep it orange, but the same style with darker borders and a lighter background. But in orange", then "Same recipe: #FFE2CC", for Favorite. **Two figures are the lead's judgment, not the owner's pick,** as spec 010 marks them: the grey chip's words, #4E4C4D (the picture's own, #A7A5A6, measure 1.62 : 1 on the fill), and the orange chip's words, #331600. The owner can overrule either.
- **The sizes did not change** (owner: "No need to change sizes. Keep the size in the current system."): 24 px tall, fully round, 10 px at each side, words 11.5 / 500, +0.04em. The edge is an inset shadow, as it was on Tag/Outline, so no tag is taller or wider for it. The picture's second, larger size is not added.
- **The names did not change.** `outline`, `solid`, `favorite` and `label` work as before, so no page needs an edit. Tag/Outline keeps its name though it is no longer an outline on white: it is the default and three places on the client page pass it.

#### New variant: Tag/Grey

- **The problem:** the owner's picture has a grey chip, and the owner gave it to "Inactive" (decisions.md, 2026-12-23: "The grey chip is the Inactive tag, with words darker than the picture's so they can be read"). Until then the card drew "Inactive" as a Tag/Outline, the same pill as "Proposal".
- **What almost fits:**

| Existing | What is shared | Why it is not enough |
|---|---|---|
| Tag/Outline | The pill, the size, the type | It is the Sand chip now, the look of "Proposal" and of a Quoted status; "Inactive" would not be told from them |
| Tag/Label | Muted words | It has no pill, and it is the region's |
| Status/Pill, tone neutral | A pale pill | It is the Sand chip too, and Status is for the booking status |

- **The proposal:** one more value of `variant`, `'grey'`: the same pill at the same size, with the Grey chip's three colours. Named for its look, as `outline` and `solid` are; the keeper's choice of the name, not the owner's. ItineraryCard draws its own "Inactive" tag (`inactiveLabel`) with it.
- **Tokens used:** `--color-chip-grey-fill`, `-edge`, `-text`; the size, padding and type tokens of every tag.

#### Tokens

Twelve of the 21 new chip names: `--color-chip-sand-*`, `-dark-*`, `-orange-*` and `-grey-*` (`-fill`, `-edge`, `-text`). A name points to an existing token where the value is the same (Sand's fill is Sand 80, its words the text colour; Dark is the kit's Dark green and Green soft). Tag/Favorite's star still reads `--color-orange`. **Four names are no longer read by any component:** `--color-tag-fill`, `--color-tag-text`, `--color-tag-edge` and `--color-orange-pale`. They are kept with their values; whether they go is the owner's.

#### What uses it

- The client page, `app/src/screens/ClientPage/ItineraryList.tsx`: "Lead" (solid), "Proposal" and "Replaced by ..." (outline), "Favorite" (favorite, with the star), and the booking reference on a card's picture (outline).
- The changelog, `app/src/screens/ClientPage/Changelog.tsx`: "Lead" (solid) after an itinerary's name in the list of confirmed itineraries. Its words go from white to Green soft there too.
- ItineraryCard: its own "Inactive" (grey).
- None of them restyles a tag, so each changes with no edit in `app/`.

### Why it was added

- **The problem:** spec 002 sets one or two short words after an itinerary's name that say what kind of thing it is: the region ("Africa", "Rest of World"), and "Proposal" on a proposal.
- **What almost fits:** Label is the sand pill for where something stands (Current, Past). Status has a dot and means the booking status. Neither is the kit's tag.
- **The proposal:** the kit's tag ("Tags"): a small white pill with dark green words.
- **This is as it was written when Tag was added.** Since 2026-12-23 the pill is no longer white: Tag/Outline is the Sand chip, and Status/Pill has no dot (see "Changed on 2026-12-23" above).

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
| `Tag/Outline` | The Sand chip since 2026-12-23: 24 px tall, fully round, Sand 80 fill #F0ECE9, a 1 px edge #D8D4D2 inside the pill, words 11.5 / 500 in the text colour. Until then the kit's tag: Paper fill, a thin Sand 40 edge, dark green words. | "Proposal", "Replaced by ...", the booking reference on a card's picture. The default. |
| `Tag/Solid` | The Dark chip: the same pill at the same size, filled dark green, words in Green soft #D0D6D7 since 2026-12-23 (white until then). Its edge is the fill's own colour. | "Lead", after the lead's name. |
| `Tag/Label` | The kit's "Small caps label": 10 / 500, capitals, +0.14em, in the muted text colour #76695C. No fill, no edge, no padding. It keeps the pill's 24 px of height so a name's row is as tall with it as with a pill. | The region: "Africa", "Rest of World". |
| `Tag/Favorite` | The Orange chip since 2026-12-23: the same pill at the same size, filled #FFE2CC, with a 1 px edge #CC5800 inside the pill and words #331600. Its icon keeps the kit's orange #FF6E00. (From 2026-12-17 until then: #FFF1E6, an edge in the kit's orange, dark green words.) | "Favorite", with the star (`icon="tabler-star"`), after the name of the top card of a list. One per list. |
| `Tag/Grey` | The Grey chip, new on 2026-12-23: the same pill at the same size, filled #D3D2D2, with a 1 px edge #BDBCBC inside the pill and words #4E4C4D. | "Inactive", after the tags of an itinerary made inactive. ItineraryCard draws it. |

With an icon (`icon`, since 2026-12-16): the icon is drawn before the words, at Icon/Small (15 px), in the colour of the words, with 4 px after it. The tag keeps its height of 24 and its padding. Built for Tag/Outline with `tabler-star`: "Favorite". Since 2026-12-17 "Favorite" is Tag/Favorite, and there the icon is in the kit's orange, not in the colour of the words. It works on Tag/Solid, Tag/Grey and Tag/Label, but no spec uses it there and they were not looked at.

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `children` | node | required | The word or two. Write it in ordinary case: Tag/Label draws the capitals itself. |
| `variant` | `'outline' \| 'solid' \| 'label' \| 'favorite' \| 'grey'` | `'outline'` | New on 2026-12-04; `'favorite'` new on 2026-12-17; `'grey'` new on 2026-12-23. Left out, the tag is Tag/Outline, the Sand chip. |
| `icon` | an Icon name | none | An icon before the words: `tabler-star` before "Favorite". Hidden from a screen reader. Left out, the tag is as before. New on 2026-12-16. |
| `className` | string | none | |

### States

A tag is not a control. It has one state.

On a faded itinerary card (an itinerary made inactive) no chip is faded, since 2026-12-23 (owner: "Chips keep full colour"; spec 010, section 4): Tag/Outline, Tag/Solid, Tag/Favorite and Tag/Grey keep their fill, their edge and their words there. Until then the card turned every tag's words to the muted text colour and gave Tag/Solid a white pill. Tag/Label is in the muted colour on every card, faded or not.

### Accessibility

- **Role:** plain text, read in place after the name.
- **Keyboard:** none; it cannot be focused.
- **Screen reader:** Tag/Label's capitals are drawn by the style, so the word is read as a word, not letter by letter.
- **Not colour alone:** the word is the meaning.
- **Not an icon alone:** a tag's icon is hidden from a screen reader (`aria-hidden`); the word beside it says the same. An icon in Tag/Outline is in the colour of the words, 17.23 : 1 on the sand fill (a mark needs 3). The star in Tag/Favorite is under 3: see below.
- **Contrast, measured from the token values on 2026-12-23** (small text needs 4.5 : 1; a mark or a part needs 3 : 1):

| Variant | Words on the fill | Edge on the fill | Edge on the white card | Edge on the page colour | Fill on the white card | Fill on the page colour |
|---|---|---|---|---|---|---|
| Tag/Outline, Sand | 17.23 : 1 | **1.25 : 1** | **1.47 : 1** | **1.37 : 1** | 1.17 : 1 | 1.09 : 1 |
| Tag/Solid, Dark | 9.07 : 1 | none: the fill's colour | 13.34 : 1 | 12.40 : 1 | 13.34 : 1 | 12.40 : 1 |
| Tag/Favorite, Orange | 13.54 : 1 | 3.43 : 1 | 4.23 : 1 | 3.93 : 1 | 1.24 : 1 | 1.15 : 1 |
| Tag/Grey | 5.65 : 1 | **1.26 : 1** | **1.89 : 1** | **1.76 : 1** | 1.51 : 1 | 1.40 : 1 |

  - **Under 3 : 1, in bold: the edges of the Sand and Grey chips.** They are the owner's settled look and stand. Neither edge is the only sign of anything: the word is in the tag. The Grey chip's fill is the strongest of the pale fills against the card.
  - **The star in Tag/Favorite keeps the kit's orange, #FF6E00: 2.27 : 1 on its fill, under 3** (it was 2.54 : 1 on the fill of 2026-12-17). The owner settled that the star keeps this orange. It is not the only sign: the word "Favorite" is, and a screen reader does not meet the star.
  - **Tag/Solid's words lost contrast and still pass:** Green soft on dark green 9.07 : 1; white was 13.34 : 1.
  - **Tag/Favorite's edge now passes 3 : 1** (3.43 on its fill, 4.23 on the white card); in the kit's orange it was 2.54 and 2.81.
  - Tag/Label: #76695C on Paper 5.32 : 1, on Page 4.95 : 1 (small text needs 4.5). The kit sets its small capitals in #928272, which is 3.71 : 1 on Paper; the darker muted colour is used, as everywhere here (decision of 2026-12-03). Not changed.
  - On a faded card (#FDFBFB) and on a card in conflict (#FFFCF6) the words' figures are the same, as each chip keeps its own fill; the edges and fills against those two cards are on ItineraryCard's page, under "The chips on a card".

### Do and don't

| Do | Don't |
|---|---|
| Put tags after the name. | Use more than two on one name. |
| Keep each to one or two words. | Use a tag as a button or a filter. |
| Use Tag/Solid for the one thing that leads: "Lead". | Put Tag/Solid on more than one card of a list. |
| Use Status for the booking status and Flag for a warning. | Colour a tag to rank it, or pick a variant for its colour: each one has its own meaning. |
| Use Tag/Grey for "Inactive". | Use Tag/Grey for anything that is merely less important, or Tag/Outline for "Inactive": it would look like "Proposal". |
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

- **Not seen on the client page** (2026-12-23). No preview was started. The colours and sizes were read from a scratch page with only the stylesheets, in a headless Chrome, at the fallback font: each variant's fill, edge and words as the table at the top, every pill 24 px tall, live and inside a faded card.
- **Tag/Outline is no longer the kit's tag.** The kit's is white with dark green words and floats on a photo with a shadow. Since 2026-12-23 it is the owner's Sand chip. Its edge was `TEMPORARY` (`--color-tag-edge`, Sand 40, with three options on specimen 07 for the owner); the owner's picture settled the edge, so that question is closed. `--color-tag-edge` is still in `tokens.css`, still marked `TEMPORARY`, and nothing reads it.
- **Four tokens have no reader now:** `--color-tag-fill`, `--color-tag-text`, `--color-tag-edge`, `--color-orange-pale`. Kept, not removed.
- **"Proposal" (Tag/Outline) and a "Quoted" status are the same Sand chip** apart from the word, its size (11.5 and 12) and the room at its sides (10 and 12). The owner was told and chose it (spec 010).
- **The name `outline` no longer describes the look,** and `grey` is named for its look while `favorite` is named for its meaning. The names were kept so no page breaks; renaming is a change to `app/` and is the owner's.
- **Tag/Grey with an icon, and Tag/Grey anywhere but after a faded card's name,** was not looked at.
- **The Sand chip on a card's picture** (the booking reference): while a picture has not loaded, the box behind the chip is Sand 80, the chip's own fill, and only the edge (1.25 : 1) tells the two apart. On a loaded picture it depends on the picture. The chip's look there is still PROVISIONAL (open item O-99).
- **The order of the tags is the page's.** The component does not sort them. The samples draw "Lead", then the region, then "Proposal".
- **10 px capitals are small.** It is the kit's own size for this label. It passes contrast; whether it is large enough to find at a glance was not tested with anyone.
- **Tag/Label has no colour name of its own.** It reads `--color-text-secondary`, so it follows the muted text. (Until 2026-12-23 Tag/Solid read `--color-action` and `--color-on-action`; it now has the Dark chip's names, which point to the kit's Dark green and Green soft.)
- **The kit's tag can carry a small round icon** (a tick in "Selected"). Since 2026-12-16 a tag can carry a line icon before its words (`icon`); the kit's round filled one is still not built.
- **The star is 15 px; the design file draws 13** (2026-12-16). The system has two icon sizes, 16 and 15, and no 13. The keeper's pick, not the owner's: 15 with 4 px after it. A 13 px size would be a new token.
- **Where "Favorite" stands among the other tags is the page's.** The samples draw it first, before "Lead". No source settles the order.
- **Two tags and the inactive tag can now meet on one name** ("Favorite", "Lead", "Inactive"): "Do and don't" says no more than two. The card wraps them; it was not looked at on a narrow card.
- **Settled on 2026-12-23: the Favorite's fill is #FFE2CC, the owner's pick** ("Same recipe: #FFE2CC"), the third of the three figures below. What follows is as it was written on 2026-12-17, when the tag's words were dark green and were muted on a faded card. **The pale orange's figure is not the owner's (2026-12-17).** The owner chose "Pale orange fill"; `--color-orange-pale` #FFF1E6 is the lead's judgment, worked out by the keeper as orange mixed 90% with white. Two others were weighed, each the same orange with less white. With 85% white, #FFE9D9: a fill that shows a little more against the card (1.17 : 1), words 11.38 : 1, a muted word on a faded card 4.54 : 1, which only just passes; the edge and star 2.39 : 1. With 80% white, #FFE2CC, the mix the kit uses for its Green soft: the loudest of the three (1.24 : 1 against the card), words 10.80 : 1, but a muted word on a faded card 4.31 : 1, which fails 4.5; the edge and star 2.27 : 1. The lighter the fill, the better the orange edge and star read against it. The keeper would keep #FFF1E6.
- **The orange star is under 3 : 1** (2.27 : 1 on the fill since 2026-12-23; 2.54 before). The kit's orange does not reach 3 on any light fill (on white, its best, it is 2.81 : 1). The owner settled that the star keeps it. The word carries the meaning. The edge is no longer under 3: since 2026-12-23 it is the darker #CC5800.
- **Settled on 2026-12-23: on a faded card Tag/Favorite keeps its full colours,** as every chip does (owner: "Chips keep full colour"). Until then its word turned muted there and the question was open.
- **Tag/Favorite without an icon, or with another icon, works** but no spec uses it and it was not looked at.
- **Tag/Favorite beside Tag/Solid** ("Favorite", "Lead" on one name) was not looked at in a browser.
- **The don't above, "Colour a tag to rank it", still stands for the page.** Since 2026-12-23 every pill has a colour of its own, by the owner's decision, and each colour goes with one meaning (sand for a kind, dark green for the lead, orange for the favorite, grey for inactive); none of them ranks the cards.
- **TEMPORARY values used:** `--font-family-body` (a stand-in font). None of the chip colours is `TEMPORARY`.
