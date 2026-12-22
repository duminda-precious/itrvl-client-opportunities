# Design system

The tokens and components every screen is built from. The system keeper is the only agent that writes here; the builder uses what is here and never adds to it.

## What is here

- `tokens.css`: colour, type, spacing, shape, elevation, layer, size and motion values, as CSS custom properties. Each line says where its value comes from.
- `fonts.css`: loads the two stand-in fonts from Google Fonts, the way the kit does. The app loads it once, before `tokens.css`.
- `components/`: the components, one folder each, with their states and their documentation. `components/all-components.html` shows every one of them with its states; open it by double-click.
- `specimens/`: pages showing the options for each visual choice, for the owner to pick from. `specimens/07-round-2-open-choices.html` holds the choices that are waiting now. `specimens/index.html` holds the 14 choices of 2026-11-27, kept as a record. Open them by double-click; no server is needed.

The app imports from here as `@ds`, for example `import '@ds/fonts.css'`, `import '@ds/tokens.css'` and `import { Button } from '@ds/components/Button/Button.tsx'`.

## Where the values come from

- **The client's ROW components kit** (`project/sources/2026-12-01-round-2/3 ROW Components Kit.html`) is the source of the look since the owner's decision of 2026-12-03. Its colours, type roles, corners, shadows, spacing steps, control sizes and motion times are in `tokens.css` under clear names, each marked "kit".
- **One value is added beside the kit's:** the amber of the warning icon, `--color-icon-warning` #B78415 (owner, 2026-12-10). The kit's amber #D59918 is too light for a mark on a white card (2.50 : 1); this is the same amber, darker (3.32 : 1). The kit's amber stays where the kit uses it: the status dot and the flag's edge.
- **A second value is added beside the kit's:** a pale orange, `--color-orange-pale` #FFF1E6 (2026-12-17), the fill of Tag/Favorite. The owner chose "Pale orange fill" (ledger F-75); the kit has no pale orange, and the figure is the lead's judgment: the kit's Vivid orange #FF6E00 mixed 90% with white, as light as the kit's pale amber. The owner can overrule it; two other figures are on Tag's page. **Since 2026-12-23 no component reads it:** the owner picked #FFE2CC for that fill (`--color-chip-orange-fill`). The token is kept.
- **The chips' colours are the owner's, beside the kit's** (2026-12-23; ledger F-94; spec 010): the status in its pill and the tags take seven looks read off the owner's picture of six chips, each a fill, a darker edge and dark words: `--color-chip-*`, 21 names. Where a value is one the kit already has (Sand 80, Dark green, Green soft, the amber flag's three, the red flag's edge), the chip's name points to the kit's; the other twelve are the client's palette mixed with white or black and are new figures. The kit draws its status in a sand pill with a dot and its tag white: the pills here no longer follow it. The section of that day below has the list.
- **One value is kept against the kit:** muted text, `--color-text-secondary`, stays #76695C (owner, 2026-11-27 and again 2026-12-03). The kit's Text muted #928272 measures 3.71 : 1 on Paper, 3.45 : 1 on Page and 3.16 : 1 on Sand 80; small text needs 4.5. #928272 is still used where the kit uses it for things that are not text: an icon (`--color-icon`), the edge of a field, the words of a control that cannot be used. (The icon of a round icon button that cannot be used is Sand 20 since 2026-12-08, `--color-icon-disabled`.)
- **One shape is changed against the kit:** Button/Text is fully round (`--radius-full`) since 2026-12-17, as every other button; the kit draws it with 8 px corners (owner, ledger F-79). No token changed: `--radius-mid` is still 8 for the parts that read it.
- **Four more things stand against the kit or the owner's picture since 2026-12-17, each the lead's judgment, not the owner's pick** (spec 007, the consistency pass; ledger F-81; the owner: "Continue all without asking. Use your best judgment"). The status pill is 24 px tall where the kit's is 26 (`--size-status-pill` follows `--size-tag`). The Banner's corners are 14 where the owner's picture has about 6. An empty state's action is an outlined button where the kit draws a text button. The eleven icons from Tabler are drawn in the kit's 1.8 line where Tabler's own is 2. The owner can overrule each; the section of that day below has the list.
- **Earlier choices of the owner (2026-11-27) stay where the kit gives no value:** the field, the dialog's shade, the notice, the failed block's edge.
- **Wireframe version 2** gives a few sizes (the width of a dialog, the heights of the loading blocks). Its look is never used.
- **The fonts are stand-ins.** Athelas and Atyp Display are licensed and no files were supplied. The kit itself stands Crimson Pro in for Athelas and Hanken Grotesk in for Atyp Display, from Google Fonts; `fonts.css` does the same. The two family tokens name the real font first, so a computer that has it installed shows it. Swapping the two tokens, or the one line in `fonts.css`, swaps the fonts everywhere.

## Rules

- **Tokens only.** A screen or a component never holds a raw colour, size, spacing or duration. If a value is missing, it is added here first.
- **`TEMPORARY` means not yet chosen.** The tag is removed when the owner's choice is in `project/decisions.md`. The list is below.
- **Every visual value is the owner's choice.** Options are shown as specimens; nothing is picked for the owner.
- **A change here reaches every screen.** Before a token or component that screens already use is changed, everything that uses it is listed and the owner is asked.
- **The kit's rules bind every component:** a status is never colour alone; nothing that sits on the page has a shadow; only transform and opacity move; an empty section names what will appear, how to add it, and offers one action; a destructive menu item is last, in red, under a divider.
- **Known gaps are written on the component's own page:** a missing variant, a contrast figure below the minimum, a value with no source.
- **Contrast is measured, not estimated.** The figures are on each component's page; the ones that fall short are also on specimen 07.

## Tokens tagged TEMPORARY

| Token | Value now | Why it is not settled |
|---|---|---|
| `--font-family-title`, `--font-family-body` | Athelas then Crimson Pro; Atyp Display then Hanken Grotesk | Stand-ins until the licensed files arrive. |
| `--color-status-red-ring` | the Danger red at 18% | The kit draws rings for green and amber only. |
| `--color-action-destructive-hover` | the kit's darker red, errorRed.black20 #9C3939 | Added 2026-12-23 for the red button's hover and pressed look. The kit draws no red button, so it gives none. The owner approved the button, not this red; ways out are on Button's page. |
| `--color-tag-edge` | Sand 40 | **No component reads it since 2026-12-23:** the tag's edge is now the Sand chip's, `--color-chip-sand-edge`, the owner's (spec 010), so the choice it waited for was settled another way. The name and its tag are still in `tokens.css`; whether it is removed is the owner's. Before that: the kit's tag has a shadow, on a card nothing has one, and Sand 40 stood in (options on specimen 07). |
| `--color-landing` | dark green | The line that shows where a dragged card will land. No kit value. |
| `--opacity-dragged` | 0.5 | A card dimmed while it is dragged. No kit value. |
| `--opacity-inactive` | 0.6 | Since the second audit of 2026-12-05 no word is faded by it (an inactive card fades by colour). It still sets an inactive card's fill and edge, its thumbnail (the picture, since 2026-12-08) and older picture tile, a proposal's tail, and the page's dragged copy. No source gives a figure. |
| `--color-top-bar-control` | #415C5F | Owner, 2026-12-08: today's top bar, placeholder. The grey-green fill of the "Masquerade" and client buttons, read off the owner's capture. Not a kit value. |
| `--color-top-bar-control-hover` | #597174 | The same fill on hover: dark green with 30% white. The capture shows no hover; no source gives it and the owner has not chosen it. |
| `--size-top-bar` | 64 | The height of the top bar (spec 002, row 12a: "about 64 px"). The lead's reading of the capture, which is larger than life. |
| `--size-handle` | 32 | The width of a card's handle strip. No kit value. |
| `--size-card-cost` | 464 | The width of the Cost Summary block on a card. Was 420 (brief of 2026-12-04, "about 400 to 420"); raised 2026-12-05 so "Supplier Cost" and "$100,000.00" fit on one line in each of its two columns, measured at the stand-in font. |
| `--size-facts-label` | 136 | The width of the name column in Facts/Pairs and Facts/Panel. Sized to hold "Booking Reference", by reckoning. |
| `--duration-notice-stay` | 10 seconds | How long a notice stays. The decision of 2026-12-04 says "about 10 seconds". |
| `--duration-instant`, `--duration-quick`, `--duration-standard`, `--duration-slow` | 80, 150, 220, 320 ms (the kit's) | Every motion value waits for the motion phase. |
| `--easing-standard` | ease-out | The kit gives no easing. Waits for the motion phase. |

Three names left this list on 2026-12-04, because the decision of that day (audit round 1, taken on the lead's judgment under the owner's "no gates" for round 2) gives their values: `--color-surface-handle-option-hover` (now Sand 20), `--color-tail` (now #928272) and `--size-proposal-indent` (then 70). The owner has not chosen the first two in person and can overrule them. `--size-proposal-indent` is the owner's since 2026-12-05: the width of the handle strip, 32 (it reads `--size-handle`, which is still `TEMPORARY`).

## What changed on 2026-12-23: the chips take the owner's colours, and the status pill loses its dot

For spec 010 (`project/specs/010-chip-colours.md`), from the owner's words of that day with a picture of six chips (ledger F-94): "Can we update the chips component to this color and this design? Ask me questions to clarify." The owner answered eight questions; each answer is a line in `project/decisions.md`, 2026-12-23. "Chips" is the glossary's word: the status in its pill and the tags on a card. The changelog's filter buttons (FilterChip) are not chips and did not change.

- **One style for every chip:** a fully round pill with a fill, a 1 px edge of a darker shade drawn inside it, and dark words. Seven looks:

| Look | Fill | Edge | Words | Which chip | Read by |
|---|---|---|---|---|---|
| Sand | #F0ECE9 | #D8D4D2 | #070606 | "Quoted"; "Proposal", "Replaced by ...", the booking reference on a card's picture | Status/Pill, tone neutral; Tag/Outline |
| Green | #DBEEE0 | #3E884E | #0F2214 | "Confirmed" | Status/Pill, tone green |
| Yellow | #FFF3D9 | #D59918 | #4A3200 | "1 of 4 stays not confirmed" | Status/Pill, tone amber |
| Red | #F3DADA | #9C3939 | #752B2B | "Cancelled" | Status/Pill, tone red |
| Grey | #D3D2D2 | #BDBCBC | #4E4C4D | "Inactive" | Tag/Grey, new |
| Dark | #123438 | #123438 | #D0D6D7 | "Lead" | Tag/Solid |
| Orange | #FFE2CC | #CC5800 | #331600 | "Favorite"; its star keeps the kit's orange #FF6E00 | Tag/Favorite |

- **Whose values:** the owner's, read off the picture and settled in the eight answers. **Two figures are the lead's judgment, not the owner's pick,** as spec 010 marks them: the grey chip's words #4E4C4D (the owner chose "Inactive, darker words"; the picture's own words measure 1.62 : 1) and the orange chip's words #331600. The owner can overrule either. None is tagged `TEMPORARY`: each look is in `project/decisions.md`.
- **21 new tokens,** `--color-chip-<look>-fill`, `-edge` and `-text`, in `tokens.css` after the tag's. Nine point to a kit name that has the same value (Sand's fill and words; all three of Yellow; Red's edge; all three of Dark). Twelve hold a new figure, each the client's palette mixed with white or black; every mix was worked out again and gives the figure in the table. **No existing token's value changed.** In particular `--color-red-pale`, `--color-flag-*`, `--color-on-request`, `--color-amber-pale`, `--color-amber-ink`, `--color-orange`, `--color-surface-fill` and `--color-green` are as they were, so Flag, Banner, Button, the changelog's cards and the card's edges did not change.
- **Status:** a Status passed `pill` draws no dot; the component leaves the element out. Its tone colours the whole pill. Status with no pill (the dot in the side menu) is exactly as it was: dot, ring, colours.
- **Tag:** Tag/Outline is the Sand chip, Tag/Solid the Dark chip (its words Green soft where they were white), Tag/Favorite the Orange chip. One new variant, **Tag/Grey** (`variant="grey"`). Tag/Label, the region's small capitals, is not a chip and did not change. Every name that was there still works.
- **ItineraryCard:** its own "Inactive" tag is a Tag/Grey. **On a faded card the chips are no longer faded** (owner: "Chips keep full colour"): the rule that muted their words no longer names them, and the rule that gave "Lead" a white pill there was removed. Everything else on a faded card is faded as before.
- **No size changed** (owner: "No need to change sizes. Keep the size in the current system."). Every chip is 24 px tall with the padding and the type it had. The edge is drawn inside the pill, so no chip is taller or wider. One width changed, as the spec says: the status is narrower by its dot and the gap after it, 15 px.
- **Four tokens have no reader now** and are kept: `--color-tag-fill`, `--color-tag-text`, `--color-tag-edge` (still marked `TEMPORARY`) and `--color-orange-pale`. Whether they are removed is the owner's.
- **Measured, from the token values** (small text needs 4.5 : 1; a part needs 3 : 1). The words on their fill: Sand 17.23 : 1, Green 13.75, Yellow 10.92, Red 7.42, Grey 5.65, Dark 9.07, Orange 13.54. All pass. The edge on its fill, then on the white card: Sand **1.25** and **1.47**; Green 3.58 and 4.34; Yellow **2.27** and **2.50**; Red 5.18 and 6.87; Grey **1.26** and **1.89**; Orange 3.43 and 4.23; Dark has none to see. **Under 3 : 1: the edges of the Sand, Yellow and Grey chips, and the orange star in "Favorite" on its new fill, 2.27 : 1** (it was 2.54). Each is the owner's settled look and stands; none is the only sign of anything, as the word is in every chip. The fills against the white card: Sand 1.17, Green 1.21, Yellow 1.10, Red 1.32, Grey 1.51, Orange 1.24, Dark 13.34.
- **What uses these files:** the client page (`StatusWord.tsx`: the status on each card; `ItineraryList.tsx`: "Lead", "Proposal", "Replaced by ...", "Favorite", the booking reference) and the changelog (`Changelog.tsx`: "Lead" in the list of confirmed itineraries). None restyles a chip, and no prop or variant name changed, so each takes the new look with no edit in `app/`.
- **Checked:** the type check passes with no change in `app/` (`npx tsc -p tsconfig.app.json --noEmit`, from `app/`), and `oxlint` exits clean on the three folders. Each chip's colours were worked out from the stylesheets and the tokens by a script and match the spec's table; the same was read in a headless Chrome from a scratch page holding only the stylesheets, live and inside a faded card, with every chip 24 px tall and the status exactly 15 px narrower than with a dot. The Slop Patterns check flagged nothing in the chip tokens, `Status.css`, `Tag.css` and the two changed rules of `ItineraryCard.css` (it tests the 104 patterns that can be told from code alone).
- **Not seen:** the client page itself. No preview was started. Not seen with the real or the stand-in font (the scratch page used the browser's fallback), in Firefox or Safari, on a phone, or with a screen reader.
- **Reported, not decided:** the measured card widths on ItineraryCard's page were taken with the dot in the pill and are now about 15 px out; "Quoted" and "Proposal" are the same chip apart from the word; the Yellow chip is the amber Flag's colours; the Red chip's fill #F3DADA is not the red flag's #FCDADA. All on the components' pages under "Known gaps".

## What was added on 2026-12-23: a red main button, for a confirm that cannot be taken back

For spec 009 ("The confirm window", "Components used"), which the owner approved on 2026-12-23 "including the new red button in the design system" (`project/decisions.md`). It is used only as the last button of the window that cancels an itinerary.

- **Button has a seventh look, `variant="destructive"`, always with `size="medium"`:** Button/Destructive/Medium. The kit's Danger red #C34747 with white words; in every other way Button/Primary/Medium: 34 px tall, 14 px at each side, words 13 / 500, fully round, a press area 44 px tall. It takes every prop the other buttons take. Leaving `size` out is a type error: there is no 44 px red button.
- **States:** at rest; on hover and while pressed the kit's darker red #9C3939, 1 px up, with the kit's button shadow, as the green main button; keyboard focus, the 2 px dark green ring 2 px out; unavailable, the Sand 80 look every unavailable button has.
- **Two names added to the tokens, no colour:** `--color-action-destructive` (the kit's Danger) and `--color-action-destructive-hover` (the kit's errorRed.black20, until now only the red flag's edge; `TEMPORARY`, as the owner has not chosen the hover red).
- **By adding only.** No existing button changed in look, size or props. Checked on the components page with the stylesheets as they were and as they are: all 270 buttons that were there are the same.
- **Measured:** white on the red 4.87 : 1 at rest and with focus, 6.87 : 1 on hover and pressed (4.5 needed). The red against Paper 4.87 : 1, against the page colour 4.53 : 1. The focus ring against Paper 13.34 : 1.
- **The keeper's picks, not the owner's:** the hover red, and that the red button lifts and takes the shadow as the green one does. The ways out are on Button's page.
- **Dialog's page** says which button a confirm that cannot be undone takes, and that focus starts on the button that backs out. `Dialog.tsx` did not change.

## What changed on 2026-12-23: a very light yellow fill on an itinerary card in conflict

For the owner's words of 2026-12-23 (ledger F-92): "Can we add a slight yellow tint for the conflicting cards? Very light yellow tint that's almost white." Spec 008, row 10g. The first value was halfway between white and the kit's amber flag fill. **Made lighter the same day** (owner, on seeing the built card: "Can you make the background color lighter?"; ledger F-93): three parts white to one part the amber flag fill. **The share is the lead's figure.**

- **One new token, `--color-surface-conflict`,** made in `tokens.css` from two kit colours (three parts Paper to one part the amber flag fill; half each at first, #FFF9EC). It is #FFFCF6. No new colour is written.
- **A card passed `conflict` is filled with it** in place of white. No prop was added: the fill comes and goes with the amber edge, on every variant, on a favorite in conflict, at rest, under the pointer and with the focus inside. On a faded card it is faded as the white fill is (#FDFAF5).
- **What keeps its own colour:** the strip, the picture, the page-colour panels, the status pill, the tags (white when this was written; coloured chips since later that day), the white buttons to a proposal at an original's foot.
- **Nothing moves, and a card not in conflict is as it was.** Checked on the components page (8,556 boxes, none moved; 45 white cards and 9 faded ones unchanged) and on the client page in the preview: of 19 cards the two Christmas cards of Japan are tinted, 14 are white and 3 faded as before.
- **This changed a built screen, as asked:** the client page passes `conflict` since the builder built spec 008, section 10 (`app/src/screens/ClientPage/ItineraryList.tsx`, line 686). Nothing else uses the card.
- **Measured, with the lighter value:** the tint against a white card **1.02 : 1** and against the page colour round the card **1.05 : 1**. As a difference in colour (the scale is on ItineraryCard's page; about 2 is just seen): 3.3 from a white card and 2.5 from the page colour, where the first value was 6.1 and 5.0 and a white card is 2.3 from the page colour. Beside a white card it is a faint difference; the amber edge is what marks the card. On the tint: text 19.76 : 1, muted text 5.20 : 1, an icon 3.62 : 1, the warning icon 3.24 : 1, the amber edge's inner px 2.44 : 1 (under 3, as it was on white at 2.50), its outer px against the page colour 2.32 : 1 as before. The page-colour panels are 1.05 : 1 against the tint, where they are 1.08 : 1 against white.
- **A correction:** two of the four figures first written for a faded card's amber edge were on the wrong row. They are put right on ItineraryCard's page and in the stylesheet.

## What changed on 2026-12-23: a notice's buttons go under its words when the two do not fit

For the owner's decision of 2026-12-23, "Yes, drop them below", for every notice (spec 008, row 11e).

- **Notice:** while the longest word of the message and the buttons fit side by side, a notice is exactly as it was. When they do not, the buttons go under the words, at the end side, 12 px below them. Until now the words lay on the buttons.
- **When the two buttons together are wider than the notice,** the close button goes under the action, 12 px apart, so their press areas do not overlap.
- **`Notice.css` only.** No prop, no token, nothing in `Notice.tsx`.
- **Measured** in headless Chrome over 540 cases (five notices, three placements, nine widths, four text sizes), before and after: 413 unchanged to the hundredth of a pixel; 121 with the buttons now under the words, none of them a case where the two fitted; 6 with no buttons where a word now breaks inside the notice; none where the words lie on the buttons or leave the notice.
- **What is left:** a notice narrower than one of its own buttons (12 of the 540: a 240 px box at 150% text and more, a 300 px box at 200%). On Notice's page.
- **What uses the Notice:** the client page (`app/src/screens/ClientPage/ClientPage.tsx`), as Notice/Column.

## What was added on 2026-12-23: an amber edge on an itinerary card in conflict

For the owner's words of 2026-12-23 (ledger F-89): "When two itineraries are showing as confirmed, then we need to add a border around those itinerary items so the travel agents can visually identify those easily. Only when there's a conflict. Probably a yellow border." Spec 008, section 10, is the lead's reading of them: the kit's amber, 2 px, in place of the favorite's orange on a favorite (the lead's judgment, decisions.md, 2026-12-23).

- **ItineraryCard has one new prop, `conflict`,** a string: the words a screen reader hears, written by the page ("Confirmed for the same dates as Japan for Christmas"). Words given means in conflict. One prop for both, the keeper's call, so the edge is never drawn without words.
- **What it draws:** a 2 px edge in `--color-flag-amber-edge`, the edge of the changelog's card for the same thing, in place of the card's 1 px line, on any variant, at rest, under the pointer and with the focus inside. The words are read out, unseen, after the card's name and tags.
- **Nothing moves.** The card's own 1 px line takes the amber, and the second px is a line round the outside of the card that takes no room (`--border-width-strong` less `--border-width`). Measured on the components page: 462 boxes in and round five cards, with and without the edge, none moved; on the client page in the preview, 2,704 boxes, none.
- **With the favorite:** the amber wins over the orange. **Faded:** both px faded as the favorite's orange is, at 60%. **While dragging:** the copy that follows the pointer keeps the hover green and its shadow, as the favorite's does.
- **By adding only.** No token was added or moved; no other prop, variant or component was touched. A card not passed `conflict` is exactly as it was.
- **What uses the card:** the client page (`app/src/screens/ClientPage/ItineraryList.tsx`). It does not pass `conflict` yet, so no built screen changed; the builder passes it for spec 008, section 10.
- **Measured, from the token values:** the amber edge against the page colour **2.32 : 1** and against the white card **2.50 : 1**, both **under the 3 : 1 a mark needs**; against the grey line it replaces 1.99 : 1; against the favorite's orange 1.12 : 1; against the hover green 1.38 : 1; against an option's Sand 40 strip 1.51 : 1; against a lead's dark green strip and the focus ring 5.34 : 1. Faded: 1.61 to 1.71 : 1. The edge is not the only sign (its width, and the words read out). The ways out are on ItineraryCard's page under "In conflict": the darker amber the owner picked for the warning icon, `--color-icon-warning`, measures 3.09 and 3.32 : 1. Nothing was swapped.
- **Checked:** the type check passes and `oxlint` is clean on the folder. Seen on the components page in a headless Chrome and on the client page in the preview the owner had running, where the class was added in one tab only. Not seen in Firefox or Safari, on a phone, with a screen reader, or on a card being dragged.

## What was added on 2026-12-22: filter chips, and two icons for the changelog

For spec 008 (`project/specs/008-changelog-cards-and-filters.md`), which the owner approved that day; its "Components used" names both as missing, and approving it agreed to them (decisions.md, 2026-12-22: "The changelog gets filter chips at the top: pressing one shows only that kind of entry").

- **New component: FilterChip** (`components/FilterChip/`), with its row, **FilterChipGroup**, in the same file. A chip is a real toggle button (`aria-pressed`). **FilterChip/Off** is the kit's chip: a white pill with a Sand 40 edge and words in the text colour. **FilterChip/On** is dark green with white words, as the current choice of the SegmentedControl, whose height (32) and type (12 / 500) the chip has in both looks. It takes its words, `on`, an optional `count` (a number after the words, in the kit's count badge; white with a dark green number on a chip that is on), `countLabel`, `onClick`, a `ref` and a `className`. It keeps no state: the page decides what a press does, so the chip that is on can be pressed off.
- **Why not what was there:** SegmentedControl is for two to four choices in one pill that must not wrap, and its current choice cannot be pressed off; Button has no "on" look. The full comparison is on FilterChip's page.
- **Icon:** two more names from Tabler, `tabler-pencil` ("Itinerary edited") and `tabler-credit-card` ("Client made payment"), for the changelog's round marks. 37 names now. Copied path by path from Tabler Icons v3.58.0 (MIT), opened at the source on 2026-12-22, and drawn in the system's 1.8 line as the other eleven.
- **No new token, and no token moved.** The chip reads existing names only. Three kit values that no component used until now have their first user, the number's badge: `--size-count` (20), `--font-size-count` (11) and `--font-weight-semibold` (600).
- **By adding only.** No existing component, variant, prop or token was changed. `Icon.css` was not touched.
- **The row is one line that scrolls sideways.** The owner changed it on 2026-12-22 (ledger F-88: "Can we make it a single-line horizontal scroll?"; spec 008, 6d); as first built that day it wrapped. It draws no scroll bar. A chip that is cut off by an end of the row fades out there, over 24 px at the most; a chip that is wholly in view never fades, and an end with nothing beyond it has no fade. It moves by touch, a trackpad, the arrow keys, and a mouse wheel turned over it (taken only while the row can still move that way; never with Ctrl held). A chip that is pressed or takes keyboard focus comes wholly into view, and only the row moves. Otherwise the row never moves by itself. The row moves at once: no movement was built.
- **The area that answers a press:** each chip is drawn 32 px tall and answers over 44 px of height and exactly its own width; a chip is never drawn narrower than 44 px, so its area never reaches sideways into a neighbour. A box that scrolls cuts off what reaches outside it, so the row's box is 44 px tall with the 6 px above and below the chips inside it, and takes them back outside: **the row takes 32 px of the page's height,** and the page keeps 6 px clear above and below it, as before. Measured in a headless browser on the components page: every area 44 px tall and as wide as its chip, none overlapping.
- **How much is in view:** the eight chips of spec 008 are 598 px wide together and the changelog panel is 338 px wide inside. As the panel opens All, To Do, Created and Edited are in view whole and Proposals is cut off and fades; Confirmed, Payments and Other are out of sight until the row is moved. A page can let the row run out to the edge of its container (`--ds-filter-chips-run-end`), which spec 008 asks of the panel's right edge; the builder sets it.
- **Picked by the keeper, not by the owner, each from an existing step:** the room at each side of the words (10), the 6 between chips, the longest fade (24), how clear of the row's end a pressed chip is brought (24), that only a chip that is cut off fades, what the wheel does at the row's end, the words of an off chip in the text colour, the Sand 80 hover of an off chip, the darker green hover of an on chip, the kit's count badge for the number and where it stands. Each is on FilterChip's page under "The keeper's picks", with the other steps; the owner can overrule each.
- **Measured, from the token values:** off, words on Paper 20.24 : 1, on the Sand 80 hover 17.23 : 1; on, white on dark green 13.34 : 1, on its hover 10.49 : 1; the number, both ways round, 13.34 : 1; the focus ring 13.34 : 1 on Paper and 12.40 : 1 on the page colour; the two new icons in a plain round mark (muted text colour on Sand 80) 4.53 : 1. **One figure is under the 3 : 1 a part of a control needs: the Sand 40 edge of a chip that is off, 1.66 : 1 on Paper** (1.54 : 1 on the page colour). It is the kit's chip edge and Button/Outline's; the way out is on FilterChip's page, and nothing was swapped.
- **What uses these files:** the changelog on the client page (`app/src/screens/ClientPage/Changelog.tsx`), which the builder wrote on 2026-12-22 while the row still wrapped. It passes the row a `className` and nothing else, so the row's change reached it with no change to the app; the builder still has the run-out to set.
- **Checked:** the type check passes (`npx tsc -p tsconfig.app.json --noEmit` from `app/`), and `oxlint` is clean on the two folders. The Slop Patterns check flagged nothing in `FilterChip.css`.
- **Seen:** the chip's section and the icons on the components page, in a headless Chrome; and the row in the changelog on the client page, in the preview the owner had running (Chrome, 125%), with a wheel turn, the Tab key, the arrow keys and a press sent by the browser tool, not by a hand on a mouse. Not seen in Firefox or Safari, on a phone, with touch or a real trackpad, or with a screen reader.

## What changed on 2026-12-17: the consistency pass (spec 007)

The design-system rows of spec 007 (`project/specs/007-consistency-pass.md`), from the lead's consistency audit of that day (open items O-163 to O-177) and ledger F-81. The owner: "Continue all without asking. Use your best judgment. After you are done, commit and push." (decisions.md, 2026-12-17, last row). **Every value below is THE LEAD'S JUDGMENT under that instruction, not the owner's pick, and the owner can overrule any of them.** None is tagged `TEMPORARY`: the calls are in `project/decisions.md`, as the lead's calls of 2026-12-04 were. The rule above, "Every visual value is the owner's choice", stands; these are the values the owner handed to the lead that day.

| Row | What | From | To | Where | Against the kit or the owner's picture? |
|---|---|---|---|---|---|
| C2 | SaveBar's Save | Button/Primary, 44 px | Button/Primary/Medium, 34 px, as tall as the outlined Cancel beside it | `SaveBar.tsx`, one prop | No: neither size of this pair is drawn by the kit. The medium size is the owner's of 2026-12-14, for the changelog; its use here is the lead's |
| C4 | An empty state's action | Button/Text | Button/Outline | EmptyState's page and the three samples on the components page; no code (the page passes the button) | Yes: the kit builds its empty section "from the text button" |
| C6 | Status/Pill's height, `--size-status-pill` | 1.625rem, 26 px | `var(--size-tag)`, 24 px, the height of the tags beside it. Its words stay 12 px | `tokens.css` | Yes: the kit's status pill is 26 px |
| C7 | Banner's corners | `--radius-mid`, 8 | `--radius-card`, 14, the corners of the cards under it | `Banner.css`, one value | Yes: the owner's picture (F-76) has about 6; 8 was the keeper's nearest step |
| C9 | `--radius-medium` | 0.75rem, 12, not a step of the kit | `var(--radius-card)`, 14 | `tokens.css` | No: it moves a value the kit does not have onto one it has |
| C10 | The line of the eleven `tabler-` icons | Tabler's own 2 on the 24 grid | the system's `--icon-stroke`, 1.8, so every icon has one line. The paths are unchanged | `Icon.tsx`: the `tabler` wrapper sets no line | It moves towards the kit (1.8 is the kit's line) and away from Tabler's own drawing, which the owner chose `git-branch` and `plus` from (F-72) |

- **The rule behind C2,** written on Button's page: a main button that stands beside an outlined button takes the medium size, 34 px, so the two are one height; a main button that stands alone stays 44 px. The builder applies it to the dialogs and the rename in `app/`. Dialog's page and its samples on the components page were brought in line with it; `Dialog.tsx` did not change.
- **No token was added and none was removed.** Two token values moved: `--size-status-pill` and `--radius-medium`. Each now follows another token, so it moves with it. No component was added, no prop changed, and `Button.css` was not touched.
- **Everything that reads what moved** (listed before the change):
  - `--size-status-pill`: one rule, Status/Pill's least height (`Status.css`). On built screens: the status on every itinerary card of the client page and on the copy that follows the pointer while dragging (`app/src/screens/ClientPage/StatusWord.tsx`).
  - `--radius-medium`: FailedState, Skeleton, KeptRoom, OpportunityRow and ItineraryRow (one rule each), none on a built screen; and `.sp-stage` in `specimens/specimen.css`, the frame round the samples on every specimen page and on the components page, which is now 14 too. Nothing in `app/` reads it.
  - Banner's corner: one built screen, the client page, the line above an opportunity's cards (`ItineraryList.tsx`).
  - The eleven Tabler icons: the changelog's round marks and the Favorite tag's star, passed by the client page; the link and arrows of a ProposalFoot and a ProposalList and the Banner's info icon, drawn by the system.
  - SaveBar: one built screen, Client Details (`app/src/screens/ClientDetails/ClientDetails.tsx`).
- **Contrast: no figure changed,** as no colour did. Two things to know: Save's words in the SaveBar are 13 px where they were 14 (white on dark green, 13.34 : 1, where small text needs 4.5); and a thinner line does not change an icon's contrast figure, so the icons that were under 3 : 1 still are (the orange link icon and the Favorite star, 2.81 : 1 and 2.54 : 1; see Icon's and Tag's pages).
- **By calculation, not seen:** in a 24 px pill the status dot with its ring (13 px across) has 5.5 px above and below it and stands centred, as the pill lines its contents up on its middle; on a card the pill is now level with the name's row and its tags (all 24 px). The SaveBar is 52 px tall on one line, where it was 62. The line of a Tabler icon at 15 px is 1.125 px, where it was 1.25. The Banner's words and icon start where a 14 px corner's curve ends, so nothing is cut.
- **Not seen:** no browser was started for this pass. The type check passes (`npx tsc -p tsconfig.app.json --noEmit` from `app/`).
- **Also in this pass, records only:** the notes that the round text button was "not seen on screen" and that "the owner saw" its hover were corrected (Button's page; the section two below this one): the lead looked, in the browser pane beside the chat, before the owner chose. The comment on `--size-control-medium` names the two medium buttons. On the components page the Button section's opening lists the changes of 2026-12-14 and 2026-12-17, the Button/Text/Medium sample has its dashed press area and the small chevron the client page draws after "Go to Itinerary". The doc comment on `variant` in `Button.tsx` was put on the right lines. (Open items O-180, O-181, O-182, O-188 (1) and (2).)
- **Words on the components page, from the builder's rows C13 and C14:** the field label reads "Opportunity Name", and the unseen words before a proposal's summary are "See Changes" and "Hide Changes", as the app says them. Samples and comments only.

## What was added on 2026-12-17: a taller text button

For the owner's choice of that day on audit point 1 (ledger F-80; spec 005, Revision 6, row R22): of four options, "A, changelog only" (decisions.md, 2026-12-17).

- **Button:** `size="medium"` is allowed on Button/Text as well as Button/Primary. Button/Text/Medium is 34 px tall (`--size-control-medium`), the height of Button/Outline and Button/Primary/Medium, so that in a changelog entry the round hover fill of Go to Itinerary and Go to Proposal is as tall as See Changes and Make This the Lead beside them. Its side padding (8, the owner's "Keep 8 px" of the same day), words (13 / 500), round corners, colours, hover fill (Sand 80), focus ring and unavailable look are Button/Text's own. Not a kit size.
- **By adding only.** One rule in `Button.css`, and the type in `Button.tsx`. No token was added or changed. A Button/Text that does not pass `size` is drawn as before, 32 px, on every page.
- **The area that answers a press, by calculation:** 44 px tall (5 px above and below the 34), and at least 44 px wide, as Button/Text.
- **Contrast: no figure changed,** as no colour did. The words are dark green: 13.34 : 1 on Paper, 11.36 : 1 on the Sand 80 hover fill (Button's page).
- **What uses it:** nothing yet. The builder puts it on the two changelog buttons after this; no other text button takes it.
- **Not seen:** no browser was started for this change.

## What changed on 2026-12-17: the text button is fully round

For the owner's words of that day (ledger F-79): "The buttons should have fully rounded corners… It has to be fully rounded corners 100%". Asked whether only Go to Itinerary or every text button, the owner chose "All seven" (decisions.md, 2026-12-17). The owner was told first that this departs from the kit's "text 32 with 8 corners".

- **Button/Text:** its corners are `--radius-full`, where they were `--radius-mid` (8 px). In `Button.css` the corner the variant set for itself was taken out, so it has the base rule's, as Primary, Soft, Outline and Icon do. No other rule of the button changed.
- **As it was:** its height (32), side padding (8), words, colours, hover fill (Sand 80), focus ring, press area (44 by at least 44), and its unavailable look. At rest it has no fill and no edge, so the round ends show only in the hover fill and the focus ring.
- **No token was added and none moved. No prop changed.** Only the comment on `--radius-mid` in `tokens.css` says that Button/Text no longer reads it.
- **Contrast: no figure changed,** as no colour did.
- **What uses it:** on the client page, Go to Itinerary and Go to Proposal (changelog), Edit (Booking Team), + Build New Itinerary (empty opportunity), + New Opportunity (empty client) and Cancel (rename); on Client Details, Back to Opportunities; inside the system, the Notice's action and Menu's `text` trigger (on no page today). No page restyles the button, so all of them change with no change in `app/`. The components page and specimens 01, 02 and 04 to 07 load `Button.css` too, so a text button on them is round as well; specimen 04, a record of the choice of 2026-11-27, shows three.
- **Left as they were, with 8 px corners:** Menu items, fields, FoldToggle, Group's toggle, the top bar's buttons, the Banner, and the buttons of a ProposalFoot and a ProposalList. They are not Button/Text. Button/Inline keeps its 4 px focus corners. (The Banner's corners became 14 later the same day, for another reason: spec 007, row C7, above.)
- **Not seen by the keeper when it was made:** no browser was started for this change. **Seen since, the same day, by the lead,** in the browser pane beside the chat, on the owner's running page (open item O-179): every text button on that page reads fully round corners, the hover fill on Go to Itinerary is a pill, and so is the keyboard focus ring on Go to Proposal. Still not seen, as O-179 lists them: Edit (Booking Team), the two empty-state buttons, Cancel (rename), Back to Opportunities, the Notice's action, and a phone. The 8 px of side padding inside the round fill is settled: the lead looked before the owner chose, and the owner chose "Keep 8 px" (decisions.md, 2026-12-17; the note is on Button's page).

## What changed on 2026-12-17: smaller words in a proposal's foot and in an original's list

For the owner's words of that day, with a proposal's foot selected (ledger F-78): "Can we make the font sizes smaller, match the cost summary, sale price, and collapsible, so we can put more information in this row?" Asked, the owner chose "Same sizes as that row" and "Also the original's list" (decisions.md, 2026-12-17; spec 006, Revision 3, rows R12 and R13).

- **ItineraryCard/ProposalFoot:** every word of its row is 12 px at the caption's line height (`--font-size-caption`, `--line-height-caption`), the size of the Cost Summary's title row. They were 14 px (`--font-size-body`, `--line-height-body`). A Status passed as the original's state takes the row's size.
- **ItineraryCard/ProposalList:** the list's own size is 12 px where it was 14. Only a proposal's name was 14; the heading and the muted line were 12 already.
- **As they were:** weights, colours, letter spacing, the icons and arrows, the two small pictures, gaps and paddings, the 44 px of each button, and the list of changes that opens under the foot (ChangeRows, 14 px).
- **No token was added and none moved. No prop changed.** Two existing tokens are read in two more places.
- **Contrast: no figure changed,** as no colour did; 12 px text needs the same 4.5 : 1 as 14 px, and every pair of words in the two parts is above it (the figures are on ItineraryCard's page).
- **Not seen:** no browser was started for this change. The widths noted on ItineraryCard's page and on the components page for a ProposalFoot were measured at 14 px and have not been measured again.
- **What uses these files:** one screen, the client page. It restyles neither part, so both are smaller there with no change in `app/`.

## What was added on 2026-12-17: the banner above the list

For the owner's words of that day, with the line above the list selected and a picture attached (ledger F-76): "Let's make this into a more prominent notification container. Something similar in this design, attached PNG." Asked, the owner chose "Amber, as the picture", "No title" and "Keep the link, no buttons" (decisions.md, 2026-12-17; spec 006, row 6d and Revision 2, row R10).

- **New component: Banner** (`components/Banner/`), one variant, **Banner/Amber**: a block as wide as the place it is put in, in the kit's amber flag colours (pale amber fill, 1 px amber edge), 8 corners (14 since spec 007, row C7, later the same day; above), an info icon at the start and then the words, which can hold a Button/Inline. It takes its words, an optional `tone` (amber is the only one) and a `className`. No title, no menu, no action button.
- **Icon:** one more name from Tabler, `tabler-info-circle`. 35 names now. Copied unchanged from Tabler Icons v3.58.0 (MIT), in Tabler's line of 2 (the system's 1.8 since spec 007, row C10, later the same day; above). The Banner draws it; it is for nothing else.
- **No new token, and no token moved.** The Banner reads the amber flag's three colour names (`--color-flag-amber-fill`, `-edge`, `-text`), which until now only Flag read, and existing spacing, corner, type and size names.
- **Picked by the keeper, as the lead's brief asked, not by the owner:** the corner (8, the picture's is about 6; since spec 007 the lead's judgment, 14), the room inside the edge (14 all round), the icon's size (15) and its colour (the amber flag's text colour, #4A3200, which is the picture's own), and the 4 between the icon and the words. The picture's figures and the other steps near each pick are on Banner's page under "The keeper's picks".
- **Measured, from the token values, on the fill #FFF3D9:** the words 18.38 : 1; the muted words the line uses 4.83 : 1 (small text needs 4.5); Button/Inline's words and underline 18.38 : 1, and 9.53 : 1 under the pointer; its focus ring 12.12 : 1; the info icon 10.92 : 1 (a mark needs 3). Nothing failed, so no colour was swapped. The edge is 2.27 : 1 against the fill, 2.32 : 1 against the page colour and 2.50 : 1 against white; the fill against the page colour is 1.02 : 1: on the page it is the edge that draws the block.
- **Reported, not decided:** the picture's words are in the amber flag's text colour, where the line keeps the text colour and the muted text colour it has today, as the brief asks. It is on Banner's page under "Known gaps".
- **By adding only.** Flag, Notice, Tag, ItineraryCard and every existing token are as they were.
- **What uses these files:** no screen yet. The client page draws the line as a plain paragraph until the builder puts it in a Banner (spec 006, row R11).

## What was added on 2026-12-17: the favorite in orange

For the owner's words of 2026-12-16, with the favorite card selected (ledger F-75): "All favorite itineraries should have an orange border, and the favorite chip needs to have orange icons and be more prominent than other chips." Asked on 2026-12-17, the owner chose "Pale orange fill" and "1 px" (decisions.md, 2026-12-17; spec 006, Revision 2, rows R7 and R8).

- **Tag:** a fourth variant, **Tag/Favorite** (`variant="favorite"`): Tag/Outline's pill at the same size, padding, font and weight, filled pale orange, with a 1 px edge in the kit's orange and its icon in the kit's orange. The words stay the tag's dark green.
- **ItineraryCard:** a new prop, `favorite`. The card's 1 px edge is the kit's orange in place of the grey line, at rest, under the pointer and with the focus inside; no wider, so nothing moves. On a faded card the orange edge is faded as the grey one is.
- **One new token:** `--color-orange-pale`, #FFF1E6, next to `--color-orange`. **Not a kit value, and its figure is the lead's judgment, not the owner's pick:** orange mixed 90% with white. It is not tagged `TEMPORARY`, as the owner's choice of a pale orange fill is in `project/decisions.md`; the owner has not seen the figure and can overrule it. Only Tag reads it.
- **Measured, from the token values:** the tag's dark green words on the pale orange **12.06 : 1** (small text needs 4.5); a muted word on it, on a faded card, 4.81 : 1; the tag's orange edge and orange star on it **2.54 : 1**; the card's orange edge 2.81 : 1 against the white card and 2.61 : 1 against the page colour, and faded 1.88 : 1 and 1.80 : 1. A mark or a part needs 3 : 1: **the orange edge of the tag, its star and the card's orange edge are all under it.** None is the only sign of the favorite: the word "Favorite" is.
- **By adding only.** No existing token moved. A tag that is not `favorite` and a card that does not pass `favorite` are drawn as before. Tag/Outline, Tag/Solid and Tag/Label were not touched.
- **Reported, not decided:** the copy of a card that follows the pointer while dragging keeps the hover green, favorite or not; a Tag/Favorite on a faded card keeps its fill, edge and star. Both are on the components' pages under "Known gaps".
- **What uses these files:** one screen, the client page. It still passes Tag/Outline and no `favorite`, so it draws as before until the builder changes it (spec 006, row R9).

## What was added on 2026-12-16: linked proposals on the itinerary card

For the owner's request that day: "Can we integrate those [flows] and those designs into our itinerary interactions and change the design and the flows accordingly?" (spec 006, Version A of the design file the client picked).

- **Icon:** four more names from Tabler, `tabler-star`, `tabler-arrow-up`, `tabler-arrow-down`, `tabler-link`. 34 names now. Copied unchanged from Tabler Icons v3.58.0 (MIT), in Tabler's line of 2 (the system's 1.8 since 2026-12-17, spec 007, row C10).
- **Tag:** `icon`, an icon before the words: the star before "Favorite".
- **ItineraryCard:** `foot`, a place at the very end of the card, and two new parts to put in it. `ProposalFoot` (`components/ItineraryCard/ProposalFoot.tsx`): at a proposal's foot, a button that names its original and goes to it, and a button that opens what changed. `ProposalList` (`components/ItineraryCard/ProposalList.tsx`): at an original's foot, its proposals, each a button that goes to that card.
- **Four new tokens,** for the two small pictures: `--size-thumbnail-link` (44) and `--ratio-thumbnail-link` (11 / 7) in a ProposalFoot; `--size-thumbnail-item` (54) and `--ratio-thumbnail-item` (3 / 2) in a ProposalList. The figures are the design file's (Version A, board A1). No existing size fits: the kit's tile is 52 and square, the card's own picture is 180. They are not tagged `TEMPORARY`, as the owner asked for the file's designs; the owner has not looked at the four figures one by one.
- **By adding only.** No existing token moved. A card with no `foot`, a tag with no `icon`, and the 30 icons that were there are drawn as before. ChangeList and ChangeRows were not touched.
- **Not added:** the outline on a card that was gone to. The client page already draws it with the system's focus ring (`data-cp-gone`), and spec 006 says to reuse it.
- **Picked by the keeper, not chosen by the owner:** listed on ItineraryCard's page under "The keeper's picks".
- **After the verifier's sheet (spec 006, Revision 1), the same day.** Row R3: **Button/Inline** (`variant="inline"`), a button inside a line of text, with the line's own type and colour and an underline; the client page had made one in its own stylesheet. A variant of Button, not a part of its own. Row R2: **the summary in a ProposalFoot wraps inside the card** where one of its parts is wider than the card (a narrow window with larger text); on a card with room nothing changes. No token was added for either.

## What changed on 2026-12-14: the rows of a ChangeList on their own, and a wider changelog panel

For the owner's decision that day (ledger F-71; spec 005, Revision 2): "increase the width a bit … similar to how the changes are shown in the proposal item list. Like before versus after".

- **New part of ItineraryCard: `ChangeRows`** (`components/ItineraryCard/ChangeRows.tsx`): the rows of a `ChangeList` without its title and its fold, with a form for a narrow column (`narrow`). ChangeList draws its own rows with it, so the proposal's card and the changelog share one table.
- **The proposal's card is unchanged:** every part of its table measured the same before and after, in place, size, colour and type. The figures are on ItineraryCard's page.
- **Token value that moved, the owner's:** `--layout-changelog-panel` from 20rem (320) to 23rem (368). Read in three places, all the changelog's own: once in `app/src/screens/ClientPage/ClientPage.css`, twice in `Changelog.css`.
- **New token:** `--size-change-label-narrow` (3.75rem, 60), the column of names in the narrow form. Read by ChangeRows only. The figure is the lead's, "about 60 px".

## What was added on 2026-12-14: a smaller main button

For the owner's request that day (ledger F-73; spec 005, row R19).

- **Button:** `size="medium"`, for Button/Primary only: the outlined button's height (34), side padding (14) and text size (13), in the main button's colours. For a main action inside a dense list. Not a kit size.
- **By adding only.** No token was added or changed, and a button that does not pass it is drawn as before.

## What was added on 2026-12-14: six icons from Tabler, for the changelog

For the owner's decision that day (ledger F-72; spec 005, Revision 4, row R17): the changelog's entry icons are the ones of the A/B drawing.

- **Icon:** six new names, `tabler-git-branch`, `tabler-plus`, `tabler-check`, `tabler-chevron-up`, `tabler-eye`, `tabler-eye-off`. 30 names now. Copied unchanged from Tabler Icons v3.58.0 (MIT), with Tabler's own line of 2 on the grid, not the kit's 1.8 (the kit's 1.8 since 2026-12-17, spec 007, row C10). For the changelog's round marks only; the two sets are never mixed in one list.
- **By adding only.** No token was added or changed, and the 24 icons that were there keep their names and drawings.

## What changed on 2026-12-10, fifth pass: one spacing step, the taller picture, the quieter folded figure

For three decisions of the owner that day (ledger F-62, F-63 and F-64).

- **New token, the owner's, not `TEMPORARY`:** `--space-12` (3rem, 48), the gap between the client page's three columns ("48 px", F-62). It follows `--space-10` (40) in the series, whose numbers are steps of 4 px. **Not a kit value.** `--space-8` (32), the owner's gap of 2026-12-08, is kept and unchanged: the client page still reads it (`app/src/screens/ClientPage/ClientPage.css`, one place) until the builder moves that gap to `--space-12`. By adding only: no existing token and no component was touched for it.
- **ItineraryCard, the picture (F-63):** it is as tall as the name's column beside it (the name, the dates, the travelers, the stays, the Booking Team), still 180 px wide, never shorter than its 9 : 5 shape (100 px at full width), the picture cropped to fit. Measured: 180 × 118.4 on a card with the four lines, its foot level with the last line; the card is no taller.
- **ItineraryCard, the folded Cost Summary's figure (F-64):** its name and its amount are set exactly as the title "Cost Summary": 12 / 500 in the muted text colour #76695C. The amount is no heavier and no darker. Measured on its panel: 4.95 : 1, where text needs 4.5 (the amount was 18.81 : 1). The opened summary is unchanged.
- **No token, prop or markup of the card changed,** and the app compiles unchanged (`npx tsc -b` and `oxlint`, both clean). The one screen that uses the card, the client page, shows both card changes with nothing for the builder to do.
- **Reported, not touched, and the owner's choice:** on a narrowing card the picture can become a tall narrow strip (as narrow as 91 px, 222 to 266 px tall), because the thumbnail still gives up width before the status and actions drop, as the keeper picked on 2026-12-08. The figures, a sample at 690 px and three ways out are on ItineraryCard's page ("Known gaps") and on the components page.

## What was added on 2026-12-10: one colour, one icon, and how a stay that is not confirmed is marked

For two decisions of the owner that day (ledger F-59; spec 004, section 6): "Yes, go ahead" and "B, darker amber".

- **New token, the owner's, not `TEMPORARY`:** `--color-icon-warning`, #B78415. **Not a kit value:** it is the kit's Needs attention amber #D59918 mixed 14% with black. The kit's amber measures 2.50 : 1 on Paper and a mark needs 3 : 1; this one measures 3.32 : 1 on Paper, 3.22 : 1 on a faded card and 3.09 : 1 on Page. It is below 3 on Sand 80 (2.83 : 1) and is not for text. Only ItineraryCard reads it.
- **Icon:** a new name, `warning`, a triangle with an exclamation mark in it, in the kit's line. 24 names now.
- **ItineraryCard:** a stay can be passed `notConfirmed` (the words a screen reader hears). The card then draws its name in `--color-text-secondary` (by colour, never see-through) and the small `warning` icon after it in the new amber. The older `flag` on a stay is still drawn when passed.
- **Flag:** not changed, and no longer used on a stay.
- **By adding only.** No existing token was changed, no prop was removed or renamed, and the app compiles unchanged. The one screen that uses the card, the client page, sees nothing until the builder passes `notConfirmed` in place of the Flag.

The same day's other changes to ItineraryCard (the Travelers line, the folding Cost Summary, the chip on the picture, the Booking Team line, no facts box) and the `branch` icon are on those components' own pages; none of them added or changed a token.

## What was added on 2026-12-08, seventh pass: one spacing step

`--space-8` (2rem, 32) is new: the gap between the client page's three columns (ledger F-38; the owner's decision of that day, "32px"). It sits between `--space-7` (28) and `--space-10` (40). Not a kit value and not `TEMPORARY`. By adding only: no existing token and no component was touched, so no screen changes until the builder uses it.

## What was added on 2026-12-08, sixth pass: the form pieces for Client Details

For spec 003, the Client Details subpage (ledger F-37; the owner's decision of that day, which agreed the system gains the form pieces it needs). No screen uses them yet. Nothing that a built screen uses changed its look or its props. The app compiles unchanged.

- **Field:** `TextAreaField` (several lines), `DateField` (the browser's own date input) and `CheckboxGroup` (a `fieldset` with its `legend` and a box per choice) were added, in the field's existing label, edge, corner, focus, error and disabled looks. `TextField` gained two optional props, `type` and `inputMode`; left out, it is as before.
- **Panel:** new. The outlined, unfilled box with a serif heading that the client page draws for Recent Activity, as a component.
- **SaveBar:** new. A message with Cancel and Save that sticks to the foot of the scrolling area.
- **The back control** is `Button/Text` with the `chevron-left` icon; nothing was added for it.
- **No new token.** Three looks were put together from existing tokens and are not the owner's own choice yet: the checkbox (16 px box from `--size-icon`, 4 corner from `--radius-inner`, dark green when ticked), the SaveBar's surface (the Notice's: Paper, line, 16 corners, raised shadow) and its Cancel as Button/Outline. Each is written under "Known gaps" on its page.
- **Contrast, measured:** on each page. New figures on the page colour: text 18.81 : 1, dark green 12.40 : 1, the Panel's outline 1.26 : 1 (a grouping line, not a control).

## What changed on 2026-12-08, fifth pass: a proposal's colours and the folding changes

For the owner's decision of that day (ledger F-36; spec 002, rows 13a to 13c). One component, ItineraryCard; the only screen that uses it is the client page, which needs no change. The app compiles unchanged.

- **ItineraryCard/Proposal:** an option's colours, plain and faded: a white card with its two panels in the page colour. The rule that swapped the two was removed. Outline, indent, tail, no handle and the "Proposal" tag are unchanged. The older Inactive variant was not touched.
- **ItineraryCard/ChangeList:** its title row is a `FoldToggle` that shows and hides the rows. It starts folded and keeps its own state; no prop was added.
- **No new token, no new component.** FoldToggle itself was not changed.
- **By calculation:** on the white card, text 20.24 : 1, muted text 5.32 : 1, the arrow between values 3.71 : 1, the focus ring 13.34 : 1; on the panels 18.81 : 1 and 4.95 : 1; faded, 5.16 : 1.
- **Reported, not decided:** the slim proposal's press area, the hover on a faded card, and the 10 and 14 px around the folded row. All on ItineraryCard's page under "Known gaps".

## What was added on 2026-12-08, fourth pass: the top bar

For "Top bar, 2026-12-08" in spec 002 (rows 12a to 12e; ledger F-35; the owner's decision of that day: today's top bar is drawn at the top of the client page as a placeholder). By adding only: no existing token and no existing component was changed except `Icon`, which gained three names. No screen changes until the builder uses the new piece.

- **New component:** `TopBar` (`components/TopBar/`). A `header` across the full width, 64 px high, dark green: the menu button and the logo at the left; at the right "Masquerade", the round search button, the client button, and an orange block the full height of the bar with a people icon above "Client Details" in small underlined capitals. Every control is a real button that can be focused and pressed and does nothing unless the page passes `onPress`.
- **It is the one component whose look is not the kit's.** It is read off the owner's capture of the client's live bar. It is a drawn placeholder, not a designed component.
- **Three new tokens, all `TEMPORARY`:** `--color-top-bar-control` (#415C5F, the capture's grey-green), `--color-top-bar-control-hover` (#597174; the capture shows no hover) and `--size-top-bar` (64). The bar itself is `--color-green` and the block is `--color-orange`: the capture's pixels are exactly the kit's #123438 and #FF6E00. `--color-orange` had no user until now; the kit says of it "Use rarely".
- **Three new icons:** `menu`, `masks`, `people`. The magnifier is the kit's `search`.
- **Measured:** white on the bar 13.34 : 1; white on the grey-green buttons 7.19 : 1, and 5.20 : 1 on hover; the dark icon on the search button 13.76 : 1, and 8.83 : 1 on hover. **White on the orange block is 2.81 : 1**, where its small words need 4.5 and its icon needs 3: it fails, and is built as in the capture because it is the client's live bar. The alternatives are on TopBar's page.
- **Reported, not decided:** the search button's fill is Green soft #D0D6D7 where the capture has a plain light grey #E0E0E0; the orange block has no hover; the type sizes are the system's nearest roles, not measured off the capture. All on TopBar's page as known gaps.

## What changed on 2026-12-08

The design-system half of "UX round 1 of 2026-12-08" in spec 002 (rows 5, 6, 7 and the Button part of row 8; the owner's decision of that day). The only screen that uses these components is the client page; the app compiles unchanged.

- **New token name, no new colour:** `--color-icon-disabled`, which is Sand 20 (`--color-sand-20`). Only an unavailable Button/Icon reads it. `--color-text-disabled` and `--color-icon` were not touched, so nothing else changed colour.
- **Button:** an unavailable Button/Icon is drawn in Sand 20, lighter than an available one (both were #928272). New prop `title`, the browser's own hover tip; a Button/Icon with an `aria-label` shows it as its tip without being asked.
- **Dialog:** the close control is a round Button/Icon with the cross, not the word "Close". `closeLabel` is its name and its tip.
- **Menu:** the round icon button shows its `ariaLabel` as its hover tip.
- **ItineraryCard:** on a faded card the status dot keeps the colour of its own tone; it still has no ring.
- **What a page that passes nothing new will see change:** every Button/Icon and every Menu with `trigger="icon"` gains a hover tip; every Dialog's close control becomes the cross; the eye of a cancelled itinerary is lighter; a faded card with a green, amber or red status shows that colour in its dot.
- **Measured:** Sand 20 as an unavailable icon is 1.99 : 1 on Paper, 1.85 : 1 on Page and 1.94 : 1 on a faded white card (a control that cannot be used is exempt), and 1.86 : 1 against an available icon. The other figures are on Button's, Dialog's and ItineraryCard's pages.

## What changed on 2026-12-08, third pass: the thumbnail and the full proposal

For two decisions of the owner that day (ledger F-32 and F-33; spec 002, "Thumbnails and the full proposal card", rows 10a, 10b, 10d, 11a, 11b, 11d): "every itinerary needs an image thumbnail, just like the existing UIs", and "the proposal is also considered as an independent itinerary, but connected to the lead itinerary". They reverse two points of 2026-12-05 (no picture tile; the slim proposal). One component changed, ItineraryCard; one screen uses it, the client page (`app/src/screens/ClientPage/ItineraryList.tsx`, three places). The app compiles unchanged.

- **Two new tokens, both the owner's, neither `TEMPORARY`:** `--size-thumbnail` (180 px) and `--ratio-thumbnail` (9 / 5), the width and the shape of the picture on an itinerary card: 180 × 100. Only ItineraryCard reads them. The figure is spec 002's "about 180 × 100 px", read from the owner's capture by the lead. No existing token was changed. `--size-tile` (52) is still the older square tile; `--size-photo` and `--ratio-photo` are still legacy and unused.
- **ItineraryCard, `photo`:** from the 52 px tile to a wide thumbnail at the left of the top part, before the name, on every variant; 10 corners; the picture cropped to fill, never stretched; faded to 60% on an inactive card. On a narrower card it gets smaller, keeping its shape, before the status and actions leave the top line.
- **ItineraryCard, `changes`:** from directly under the name to the foot of the card, under the facts and costs, under a line. A proposal was already able to draw everything an option draws; nothing had to be added for that.
- **No prop was added, removed or renamed.** The builder passes `photo={<img src={url} alt="" />}` to any card, and dates, stays, facts, costs and its own eye to a proposal, with no page CSS.
- **What the client page will see before the builder changes it:** nothing. It passes no `photo`, and its proposals are still slim.
- **Picked by the keeper, not the owner, and reported:** how the thumbnail gives way on a narrow card (to half its width, then the status and actions drop); the line above the changes at the foot; the words level with the top of the picture. The figures, the other ways and what was not looked at are on ItineraryCard's page, under "Known gaps".
- **Measured on the components page:** the thumbnail is 180 × 100 on a card from 791 to 823 px wide and up (it depends on how wide the status is); at 772 it is 129 to 161 px wide on a lead or an option; under about 700 the status and actions are under the top part.

## What was added on 2026-12-08, second pass

For "UX round 1, addition of 2026-12-08: Recent Activity folds" in spec 002 (rows 9a to 9e; ledger F-31; the owner's decision of that day). By adding only: no token and no existing component was touched, so no screen changes until the builder uses the new piece.

- **New component:** `FoldToggle` (`components/FoldToggle/`). A button that goes inside a heading, fills its row and folds the part under it: the words at the left, a `chevron-down` at the right end that turns when open. It takes its type and colour from the heading. Its hover, focus ring and turning arrow are Group/Foldable's.
- **No new token, no new icon.**
- **Measured:** the figures are the heading's own; they are on FoldToggle's page.
- **Reported, not decided:** in a heading already in the text colour the hover shows only by the pointer. It is on FoldToggle's page as a known gap.

## What changed on 2026-12-05, second audit

For the decision of that day on money, the changes table and inactive cards. All by adding; every existing prop works, and the app compiles unchanged.

- **Token value changed:** `--size-card-cost` from 420 to 464 (`TEMPORARY`). Only ItineraryCard reads it. On the client page every Cost Summary is 44 px wider and its facts 44 px narrower, and the two stack on a card under 804 px (was 760): at 1440 with the changelog open they now stack.
- **Facts, two columns:** a name and a value never wrap; the columns fall to one by themselves (new hook `--ds-facts-column-min`, set by the holder). The `--ds-facts-rows` count is no longer set.
- **ItineraryCard:** new prop `inactiveLabel`; an inactive card fades by colour, not opacity; the slim proposal's ChangeList takes the full width under the name row.
- **ChangeList:** no value wraps; the difference follows the new value; a row too narrow stacks. The arrows of two rows no longer line up.

## What changed on 2026-12-05

For the owner's two decisions of that day: an itinerary is made inactive with an eye and its card fades where it stands; the page is simplified. Everything was added; nothing was removed or renamed. The only screen that uses these components is the client page.

- **New token:** `--opacity-inactive` (0.6, `TEMPORARY`).
- **Icon:** `view-off`, an eye crossed out.
- **Button:** `aria-pressed`, passed through.
- **ItineraryCard:** `inactive` (fades any card where it stands) and `tile` (the picture tile is now drawn only when asked for); `dates` and `facts` are optional; a Lead or Option with no handle keeps its strip, empty; a Proposal with no dates, stays, facts or costs takes a slim form. The `Inactive` variant is kept and no longer used by the page.
- **What a page that passes nothing new will see change:** the picture tile is gone from every card, and a Lead or Option card with no handle gains its strip.
- **Below the minimum, reported:** on a faded card the eye, the three dots and the words "Edit Itinerary" do not reach the contrast a live control needs, at any of the three figures offered. The figures and the ways out are on ItineraryCard's page.

## What changed on 2026-12-05, second pass

For what the owner said on seeing the proposal card that day: the changes are to be clearer, as a table; the proposal moves left until its words line up with its parent's. One screen uses what changed, the client page; one component reads the token, ItineraryCard.

- **Token value that moved:** `--size-proposal-indent` from 70 to 32. It is now `var(--size-handle)`, the width of the handle strip. Read in two places, both in `ItineraryCard.css`: how far a proposal is set in, and how long its tail's level part is. Specimen 07 names the token in a table with an older figure (40); the specimen was not changed.
- **No new token.**
- **ItineraryCard:** a new part, `ChangeList` (`components/ItineraryCard/ChangeList.tsx`), the table of what a proposal changes; the `changes` place can hold it; the tail redrawn for the smaller indent; the gap above a proposal from 4 to 6; on a faded card the eye, Edit Itinerary and More stay at full strength. Its page has the list, the figures and what was not looked at.

## What changed on 2026-12-04

The design-system half of the fixes from the first audit of the round 2 client page (decision of 2026-12-04). Everything that reads the changed names is one component, ItineraryCard, with Facts and Tag inside it; the only screen that uses them is the client page.

- **Token values that moved:** `--color-surface-handle-lead` Green soft to dark green; `--color-surface-handle-lead-hover` Green soft hover to the kit's Green hover; `--color-surface-handle-option` Sand 80 to Sand 40; `--color-surface-handle-option-hover` Sand 40 to Sand 20; `--color-tail` Sand 40 to #928272; `--size-proposal-indent` 40 to 70.
- **New tokens:** `--color-on-handle-lead` (white: the grip and the focus mark on the lead's strip); `--size-card-cost` (420); `--size-card-facts-min` (268); `--size-facts-label` (136); `--layout-itinerary-list-max` (1200); `--layout-changelog-panel` (320); `--duration-notice-stay` (10 seconds).
- **No longer read by any component:** `--size-card-block-min` (480). Kept, marked legacy.
- **The focus ring was already the kit's 2 px** (`--focus-width`), and every ring in the system reads that one name. The audit measured 1.6 px on the page. That figure is what a browser reports for a 2 px line on a screen set to 125%: it draws 2 whole screen dots, which is 1.6 px. Nothing was changed; the note is on the token. Whether the audit's screen was at 125% was not checked.
- **Components:** ItineraryCard, Facts, Tag, Button, Notice and Icon; each one's page says what changed.

## What changed on 2026-12-03

- **`tokens.css` was rewritten to the kit's values.** Every name that existed before still exists, so nothing that reads a token broke. Values that moved: the name on a card 19 to 18 px; the fonts, from Georgia and the computer's own font to the kit's stand-ins; the menu 250 to 220 px wide; corners of 4, 10 and 14 added beside 8 and 16; new half steps of spacing (2, 6, 10, 14, 18, 22); new control heights 34 and 32 beside 44.
- **Sixteen components** were added or changed; `components/README.md` lists them.
- **Older names kept so older parts keep working** (marked "legacy" in `tokens.css`): `--radius-small`, `--radius-medium` (12, which the kit does not have; 14 since 2026-12-17, when it began to follow `--radius-card`), `--radius-large`, `--color-status-available`, `--color-status-on-request`, `--color-status-not-available`, `--color-status-danger`, `--color-not-available`, `--size-photo`, `--ratio-photo`, the four `--layout-*` sizes.
- **Kit values held as tokens that no component uses yet:** `--color-brown`, `--color-available-on-photo`, `--color-on-request-on-photo`, `--color-amber-soft`, `--color-orange`, `--font-weight-semibold`, `--font-size-count`, `--size-count`, `--radius-inner`, `--shadow-raised-small`, `--shadow-card-hover`, `--duration-instant`, `--duration-slow`. They are there so the kit's whole set has names.
- **The specimen pages 01 to 06 are drawn from `tokens.css`,** so they now show the kit's values, not the ones that were on screen when the owner chose on 2026-11-27. The decisions themselves are in `project/decisions.md`.

## Token groups

| Group | Names | Note |
|---|---|---|
| Brand and neutral colour | `--color-green`, `-green-hover`, `-green-soft`, `-green-soft-hover`, `--color-page`, `--color-paper`, `--color-sand-80`, `-sand-40`, `-sand-20`, `--color-ink`, `--color-ink-muted`, `--color-line`, `--color-brown`, `--color-available`, `--color-on-request`, their `-on-photo` pair, `--color-amber-pale`, `-amber-soft`, `-amber-ink`, `--color-danger`, `--color-red-pale`, `-red-mid`, `-red-ink`, `--color-orange`, `--color-orange-pale` (not a kit value; 2026-12-17; read by nothing since 2026-12-23) | The kit's palette. Components do not use these directly. A few are held for the kit's sake and used by nothing yet (brown, the two on-photo colours, amber soft, orange). |
| Surface colour | `--color-surface-page`, `--color-surface`, `-raised`, `-fill`, `-panel`, `-hover`, `-selected`, `-disabled`, `-handle-lead`, `-handle-lead-hover`, `-handle-option`, `-handle-option-hover`, `--color-on-handle-lead`, `--color-scrim` | What a thing sits on. |
| Semantic colour | `--color-text`, `-text-secondary`, `-text-disabled`, `-text-danger`, `--color-icon`, `--color-icon-disabled`, `--color-icon-warning`, `--color-border`, `-border-inner`, `-border-strong`, `-border-hover`, `-border-field`, `-border-kept-room`, `--color-action`, `-action-hover`, `-action-soft`, `-action-soft-hover`, `--color-on-action`, `--color-selected`, `--color-focus`, `--color-error`, `--color-success`, `--color-status-*`, `--color-flag-*`, `--color-chip-*` (21 names, the owner's, since 2026-12-23: seven looks, each `-fill`, `-edge`, `-text`), `--color-tag-*` (read by nothing since 2026-12-23), `--color-tail`, `--color-landing` | What a colour is for. Components use these. |
| Type | `--font-family-*`, `--font-weight-*` (400, 500, 600), `--font-size-*`, `--letter-spacing-*`, `--line-height-*` | The kit's roles: title 24 serif, name 18 serif, heading 18, sub heading 15, body 14, value 14, control 13, status 12.5, caption 12, tag 11.5, count 11, small capitals label 10. |
| Spacing | `--space-0-5` to `--space-8`, `--space-10`, `--space-12` | The kit: 4, 8 and 12 inside a component, with its half steps; 16 to 28 between components; 40 for a dialog's padding. Not from the kit: 32 (`--space-8`), the owner's gap between the client page's columns, 2026-12-08; and 48 (`--space-12`), the owner's wider gap for the same place, 2026-12-10. |
| Shape | `--radius-inner` (4), `-mid` (8), `-tile` (10), `-card` (14), `-outer` (16), `-full`, `--border-width`, `--border-width-strong`, `--focus-width`, `--focus-offset` | The kit's corners. Three legacy names follow them: `--radius-small` (8), `--radius-medium` (14 since 2026-12-17; it was 12) and `--radius-large` (16). |
| Elevation | `--shadow-none`, `--shadow-raised-small`, `--shadow-raised`, `--shadow-button-hover`, `--shadow-card-hover`, `--lift-hover`, `--opacity-dragged`, `--opacity-inactive` | Shadows only on things that float. `--shadow-raised-small` and `--shadow-card-hover` hold the kit's values and are used by nothing. |
| Layers | `--layer-raised`, `--layer-menu`, `--layer-notice` | The dialog uses the browser's own top layer. |
| Sizes | `--target-min`, `--size-control` (44), `-control-medium` (34), `-control-small` (32), `--size-status-pill` (24 since 2026-12-17: it follows `--size-tag`; the kit's is 26), `--size-tag` (24), `--size-count`, `--size-status-dot`, `--size-status-ring`, `--size-icon`, `--size-icon-small`, `--icon-stroke`, `--size-tile`, `--size-thumbnail`, `--ratio-thumbnail`, `--size-handle`, `--size-proposal-indent`, `--size-card-cost`, `--size-card-facts-min`, `--size-facts-label`, `--size-change-label-narrow`, `--size-card-block-min` (legacy), `--size-menu-min`, `--size-dialog`, `--size-notice-max`, `--size-skeleton-row`, `--size-skeleton-panel` | The sizes of parts. |
| Page layout | `--layout-page-width`, `--layout-page-gutter`, `--layout-list-column`, `--layout-kept-room-column`, `--layout-itinerary-list-max`, `--layout-changelog-panel` | The sizes of the client page: the first four from wireframe version 2, then the widest the itinerary list grows (1200, decision of 2026-12-04) and the open changelog panel (368, decision of 2026-12-14; it was 320). For the page; no component reads them. |
| Motion | `--duration-instant`, `--duration-quick`, `--duration-standard`, `--duration-slow`, `--easing-standard`, `--duration-notice-stay` | All `TEMPORARY` until the motion phase. `--duration-notice-stay` is how long a notice stays, for the page to read; nothing moves with it. |
