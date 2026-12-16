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
- **A second value is added beside the kit's:** a pale orange, `--color-orange-pale` #FFF1E6 (2026-12-17), the fill of Tag/Favorite. The owner chose "Pale orange fill" (ledger F-75); the kit has no pale orange, and the figure is the lead's judgment: the kit's Vivid orange #FF6E00 mixed 90% with white, as light as the kit's pale amber. The owner can overrule it; two other figures are on Tag's page.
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
| `--color-tag-edge` | Sand 40 | The kit's tag has a shadow; on a card nothing has one. Options on specimen 07. |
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
| Brand and neutral colour | `--color-green`, `-green-hover`, `-green-soft`, `-green-soft-hover`, `--color-page`, `--color-paper`, `--color-sand-80`, `-sand-40`, `-sand-20`, `--color-ink`, `--color-ink-muted`, `--color-line`, `--color-brown`, `--color-available`, `--color-on-request`, their `-on-photo` pair, `--color-amber-pale`, `-amber-soft`, `-amber-ink`, `--color-danger`, `--color-red-pale`, `-red-mid`, `-red-ink`, `--color-orange`, `--color-orange-pale` (not a kit value; 2026-12-17) | The kit's palette. Components do not use these directly. A few are held for the kit's sake and used by nothing yet (brown, the two on-photo colours, amber soft, orange). |
| Surface colour | `--color-surface-page`, `--color-surface`, `-raised`, `-fill`, `-panel`, `-hover`, `-selected`, `-disabled`, `-handle-lead`, `-handle-lead-hover`, `-handle-option`, `-handle-option-hover`, `--color-on-handle-lead`, `--color-scrim` | What a thing sits on. |
| Semantic colour | `--color-text`, `-text-secondary`, `-text-disabled`, `-text-danger`, `--color-icon`, `--color-icon-disabled`, `--color-icon-warning`, `--color-border`, `-border-inner`, `-border-strong`, `-border-hover`, `-border-field`, `-border-kept-room`, `--color-action`, `-action-hover`, `-action-soft`, `-action-soft-hover`, `--color-on-action`, `--color-selected`, `--color-focus`, `--color-error`, `--color-success`, `--color-status-*`, `--color-flag-*`, `--color-tag-*`, `--color-tail`, `--color-landing` | What a colour is for. Components use these. |
| Type | `--font-family-*`, `--font-weight-*` (400, 500, 600), `--font-size-*`, `--letter-spacing-*`, `--line-height-*` | The kit's roles: title 24 serif, name 18 serif, heading 18, sub heading 15, body 14, value 14, control 13, status 12.5, caption 12, tag 11.5, count 11, small capitals label 10. |
| Spacing | `--space-0-5` to `--space-8`, `--space-10`, `--space-12` | The kit: 4, 8 and 12 inside a component, with its half steps; 16 to 28 between components; 40 for a dialog's padding. Not from the kit: 32 (`--space-8`), the owner's gap between the client page's columns, 2026-12-08; and 48 (`--space-12`), the owner's wider gap for the same place, 2026-12-10. |
| Shape | `--radius-inner` (4), `-mid` (8), `-tile` (10), `-card` (14), `-outer` (16), `-full`, `--border-width`, `--border-width-strong`, `--focus-width`, `--focus-offset` | The kit's corners. Three legacy names follow them: `--radius-small` (8), `--radius-medium` (14 since 2026-12-17; it was 12) and `--radius-large` (16). |
| Elevation | `--shadow-none`, `--shadow-raised-small`, `--shadow-raised`, `--shadow-button-hover`, `--shadow-card-hover`, `--lift-hover`, `--opacity-dragged`, `--opacity-inactive` | Shadows only on things that float. `--shadow-raised-small` and `--shadow-card-hover` hold the kit's values and are used by nothing. |
| Layers | `--layer-raised`, `--layer-menu`, `--layer-notice` | The dialog uses the browser's own top layer. |
| Sizes | `--target-min`, `--size-control` (44), `-control-medium` (34), `-control-small` (32), `--size-status-pill` (24 since 2026-12-17: it follows `--size-tag`; the kit's is 26), `--size-tag` (24), `--size-count`, `--size-status-dot`, `--size-status-ring`, `--size-icon`, `--size-icon-small`, `--icon-stroke`, `--size-tile`, `--size-thumbnail`, `--ratio-thumbnail`, `--size-handle`, `--size-proposal-indent`, `--size-card-cost`, `--size-card-facts-min`, `--size-facts-label`, `--size-change-label-narrow`, `--size-card-block-min` (legacy), `--size-menu-min`, `--size-dialog`, `--size-notice-max`, `--size-skeleton-row`, `--size-skeleton-panel` | The sizes of parts. |
| Page layout | `--layout-page-width`, `--layout-page-gutter`, `--layout-list-column`, `--layout-kept-room-column`, `--layout-itinerary-list-max`, `--layout-changelog-panel` | The sizes of the client page: the first four from wireframe version 2, then the widest the itinerary list grows (1200, decision of 2026-12-04) and the open changelog panel (368, decision of 2026-12-14; it was 320). For the page; no component reads them. |
| Motion | `--duration-instant`, `--duration-quick`, `--duration-standard`, `--duration-slow`, `--easing-standard`, `--duration-notice-stay` | All `TEMPORARY` until the motion phase. `--duration-notice-stay` is how long a notice stays, for the page to read; nothing moves with it. |
