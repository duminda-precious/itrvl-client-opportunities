# Components

One folder per component, named from big to small: `Button/`, `Field/`, `ItineraryCard/`.

Each folder holds:

- the component itself;
- its styles, using tokens only;
- a `README.md` documenting it: when to use it, its variants and sizes, its props, its states, its accessibility (role, keyboard, focus, touch target, measured contrast), do and don't, and its known gaps. A component added after phase 5 also says why it was added: the problem, what almost fit, and the proposal.

## What every component has

- **States,** as they apply: default, pressed or hover, focus, disabled, loading, error, empty.
- **A visible focus state,** and an area of at least `--target-min` (44 px) that answers a press, even where the control is drawn 32 or 34 px tall.
- **No raw values.** Colour, size, spacing and duration come from `tokens.css`.
- **No shadow on anything that sits on the page.** Shadows are for things that float: a menu, a dialog, a notice, a card while it is dragged.
- **Words are passed in,** never written inside a component, so wording can change without touching the system.

## Adding one

A component is added because a spec needs it and the owner has agreed, never in advance. The proposal names the problem, the existing components that almost fit, and why they are not enough.

## What exists

`all-components.html` in this folder shows every one with its states; open it by double-click.

Since 2026-12-03 the look is the client's ROW components kit (`project/sources/2026-12-01-round-2/3 ROW Components Kit.html`), by the owner's decision of that day.

### Used by spec 002 (the client page, round 2)

The last column says what changed on 2026-12-03, then on 2026-12-04, after the first audit of the round 2 page, and then on 2026-12-05, for the owner's decisions of that day.

| Folder | What it is | Named variants | On 2026-12-03 |
|---|---|---|---|
| `Icon/` | A line icon in the colour of its text | `Icon/Medium`, `Icon/Small`; 37 names | new. 2026-12-04: `close` added. 2026-12-05: `view-off` added. 2026-12-08: `menu`, `masks` and `people` added, for the TopBar. 2026-12-10: `branch` added, for a proposal's changes heading, and `warning`, for a stay that is not confirmed. 2026-12-14: six from Tabler added (`tabler-…`), for the changelog's round marks only. 2026-12-16: four more from Tabler added (`tabler-star`, `tabler-arrow-up`, `tabler-arrow-down`, `tabler-link`), for the linked proposals on the itinerary card (spec 006). 2026-12-17: one more from Tabler added, `tabler-info-circle`, for the Banner (owner, ledger F-76). 2026-12-17, spec 007, row C10 (the lead's judgment, ledger F-81): the eleven from Tabler are drawn in the system's 1.8 line, `--icon-stroke`, where they had Tabler's 2; every icon has one line; the shapes are unchanged. 2026-12-22: two more from Tabler added, `tabler-pencil` and `tabler-credit-card`, for the round marks of two new kinds of changelog entry (spec 008, section 3); by adding only, 37 names now |
| `Button/` | A button, or a link that leaves the page | `Button/Primary` (and `/Primary/Medium`), `/Soft`, `/Outline`, `/Text` (and `/Text/Medium`), `/Icon`, `/Inline`, `/Destructive/Medium` (red; since 2026-12-23, for the last button of a confirm that cannot be taken back, only there); unavailable | changed: the kit's sizes and shapes; `Button/Icon` added. 2026-12-04: Button/Text answers a press over at least 44 px of width. 2026-12-05: `aria-pressed` added, for a toggle. 2026-12-08: `title` added (a Button/Icon shows its name as the browser's hover tip); an unavailable Button/Icon is drawn lighter, Sand 20. 2026-12-14: `size="medium"` added, for Button/Primary only: 34 px tall, as Button/Outline. 2026-12-16: `Button/Inline` added (`variant="inline"`), a button inside a line of text, with the line's own type and an underline (spec 006, Revision 1, row R3). 2026-12-17: Button/Text is fully round, as every other button, where it had the kit's 8 px corners (owner, ledger F-79); nothing else about it changed. 2026-12-17, second change: `size="medium"` is allowed on Button/Text too, `Button/Text/Medium`, 34 px tall and otherwise as Button/Text, for Go to Itinerary and Go to Proposal in a changelog entry only (owner: "A, changelog only"; ledger F-80; spec 005, Revision 6, row R22); a Button/Text without `size` is 32 px as before. 2026-12-17, third change, spec 007, row C2 (the lead's judgment, ledger F-81): no code; the rule for Button/Primary/Medium is wider: a main button that stands beside an outlined button takes it (changelog, dialogs, save bar, rename), and one that stands alone stays 44 px. The doc comment on `variant` in `Button.tsx` was tidied, and two notes on who saw the round text button were corrected (open items O-181, O-188). 2026-12-23, spec 009 (the owner approved it, "including the new red button in the design system"): `variant="destructive" size="medium"`, Button/Destructive/Medium, a main button in the kit's Danger red with white words, 34 px, for the last button of a confirm that cannot be taken back, only there; by adding only, the other buttons are as they were |
| `Status/` | A booking status: a dot plus the word, or the word in a coloured pill | `Status/Plain`, `Status/Pill`; tones neutral, amber, green, red | changed: the kit's dot with a soft ring. 2026-12-17, spec 007, row C6 (the lead's judgment, ledger F-81): Status/Pill is 24 px tall, as the tags beside it, where it was the kit's 26 (`--size-status-pill` follows `--size-tag`); its words stay 12 px. 2026-12-23 (owner, ledger F-94; spec 010): Status/Pill has no dot and is a chip in the colour of its tone (sand, green, yellow, red: a fill, a darker edge, dark words); the same size, 15 px narrower; Status/Plain unchanged |
| `Flag/` | A few words that say something needs doing | `Flag/Amber`, `Flag/Red` | new. 2026-12-10: no longer used on a stay (ItineraryCard marks the stay itself); kept, unchanged |
| `Tag/` | A word that names a kind, after a name | `Tag/Outline` (the default), `Tag/Solid`, `Tag/Label`, `Tag/Favorite`, `Tag/Grey` | new. 2026-12-04: Solid and Label added. 2026-12-16: `icon` added, an icon before the words (the star before "Favorite"). 2026-12-17 (owner, ledger F-75): `Tag/Favorite` added, the pill filled pale orange with an orange edge and an orange star, for "Favorite"; the other three unchanged. 2026-12-23 (owner, ledger F-94; spec 010): every pill is a chip in the owner's colours, a fill, a darker edge and dark words: Outline is sand, Solid dark green with Green soft words, Favorite orange (#FFE2CC, edge #CC5800; the star keeps the kit's orange); `Tag/Grey` added, for "Inactive"; Label and every size unchanged |
| `Label/` | A word that says where something stands | `Label/Current`, `/Past`; kept: `/Lead`, `/Active`, `/Inactive`, `/Showing`, `/NewCopy` | restyled |
| `SectionHeading/` | A heading for a part of a page | `SectionHeading/Main`, `SectionHeading/Sub` | new |
| `Group/` | A heading with a count that can fold and unfold | `Group/Fixed`, `Group/Foldable` | changed: the kit's sub heading look |
| `FoldToggle/` | A button inside a heading that folds the part under it, in that heading's own type and colour | one | 2026-12-08: new, for the Recent Activity box (spec 002, rows 9a to 9e) |
| `TopBar/` | The client's present-day top bar, drawn as a placeholder: menu button and logo at the left; "Masquerade", search, the client button and the orange "Client Details" block at the right | one | 2026-12-08: new, for the top of the client page (spec 002, rows 12a to 12e; ledger F-35). Its look is read off the owner's capture of today's bar, not the kit |
| `SegmentedControl/` | A few choices in one white pill | one | new |
| `ItineraryCard/` | One itinerary in full, with its handle and its list | `ItineraryCard/Lead`, `/Option`, `/Proposal` (a full itinerary card; the slim form is kept), `/ChangeList` (the table of what a proposal changes, at the foot of the card), `/ChangeRows` (the rows of that table on their own, with a narrow form for the changelog; since 2026-12-14), `/ProposalFoot` (at a proposal's foot: a button to its original and a button that opens what changed; since 2026-12-16), `/ProposalList` (at an original's foot: its proposals, each a button to that card; since 2026-12-16), `/Inactive` (kept, no longer used by the page); with a thumbnail; faded; favorite (an orange edge; since 2026-12-17); dragged, lifted, landing place | changed: one card for all four. 2026-12-04: the strips, the grip's place, the Proposal and Inactive looks, and where the two blocks stack; see its page. 2026-12-05: `inactive` fades any card where it stands; `tile` (the picture tile is no longer drawn unless asked for); a Lead or Option with no handle keeps its strip; the slim Proposal; `dates` and `facts` optional. 2026-12-05, second pass: the `ChangeList` part added; a proposal set in 32, not 70, with its tail redrawn and 6 above it, not 4; the actions on a faded card stay at full strength. 2026-12-05, third pass: `inactiveLabel` added; a faded card fades by colour; the Cost Summary 464 wide and never wraps; the ChangeList keeps each value on one line and takes the full width of the slim proposal. 2026-12-08: a faded card's status dot keeps its own tone. 2026-12-08, second pass (owner, ledger F-32 and F-33): `photo` draws a wide thumbnail before the name, 180 × 100 where the card has room, on every variant; a proposal is a full itinerary card; `changes` is drawn at the foot of the card, under the facts and costs. 2026-12-08, third pass (owner, ledger F-36): a proposal has an option's colours; the ChangeList's title is a FoldToggle and its rows start folded. 2026-12-10 (owner; spec 004): a Travelers line, a Cost Summary that folds, a chip on the picture (PROVISIONAL), a Booking Team line (`bookingTeam`), no facts box when no facts are passed, and a stay that is not confirmed marked by a lighter name and an amber warning icon (`notConfirmed`), in place of the Flag. 2026-12-10, fifth pass (owner, ledger F-63 and F-64): the picture is as tall as the name's column beside it, still 180 wide and never shorter than 9 : 5; the folded Cost Summary's figure is set exactly as its title. 2026-12-16 (owner; spec 006, linked proposals): `foot`, a place at the end of the card, and the two parts that go in it, `ProposalFoot` and `ProposalList`; all by adding. 2026-12-17 (owner, ledger F-75; spec 006, Revision 2): `favorite`, the card's 1 px edge in the kit's orange in place of grey, at rest and on hover, faded with the card; by adding. 2026-12-17 (owner, ledger F-78; spec 006, Revision 3, rows R12 and R13): the words of a `ProposalFoot`'s row and of a `ProposalList` are 12 px, the size of the Cost Summary's title row, where they were 14; weights, colours, icons, pictures and gaps as they were; no token and no prop changed. 2026-12-17, spec 007 (ledger F-81), words only: the example of a ProposalFoot's unseen words reads "See Changes" / "Hide Changes", as the app (row C13); the status pill on the card is 24 px, from Status (row C6). 2026-12-23 (owner, ledger F-89; spec 008, section 10): `conflict`, the words a screen reader hears for an itinerary confirmed for the same dates as another; given, the card has a 2 px amber edge in place of its 1 px line, drawn so that nothing moves, and on a favorite it takes the orange's place. By adding only Later that day (ledger F-92; spec 008, row 10g): the same card is filled with a very light yellow, `--color-surface-conflict`, three parts white to one part the amber flag fill (made lighter the same day, ledger F-93), in place of white; no prop was added; the share is the lead's figure. Also 2026-12-23 (owner, ledger F-94; spec 010): the card's own "Inactive" tag is a Tag/Grey, and on a faded card the status pill and the tags keep their full colours; no prop changed |
| `Facts/` | A list of names and values | `Facts/Pairs`, `/Panel` (each in one or two columns), `/Table`; kept: `/Inline`, `/Line`, `/Rows` | changed: Pairs and Panel added. 2026-12-04: one fixed width for the name column. 2026-12-05: in two columns a name and a value never wrap, and the columns can fall to one |
| `EmptyState/` | Nothing here yet, and how to start | `EmptyState/Block`, `EmptyState/Slim` | changed: the kit's dashed empty section. 2026-12-17, spec 007, row C4 (the lead's judgment, ledger F-81): the action is an outlined button, Button/Outline, where it was a text button, which the kit draws; no code changed, the page passes the button |
| `Menu/` | A button that opens a short list | `Menu/Actions`, `Menu/Pick`; button icon, outline or text; `Menu/Item/Default`, `/Destructive`, `/Unavailable`, `/Current` | changed: the kit's look; destructive items last under a divider. 2026-12-08: the icon button shows its name as the browser's hover tip |
| `Dialog/` | A small window over the page, with its `ChoiceList` part | `Dialog/Confirm`, `/Failed`, `/Create`, `/ChooseLead` | restyled through the tokens. 2026-12-08: the close control is a round icon button with the cross, not the word "Close". 2026-12-17, spec 007, row C2 (the lead's judgment, ledger F-81), its page and samples only: the main button beside Cancel is Button/Primary/Medium, 34 px; `Dialog.tsx` did not change, the page passes the buttons. 2026-12-23, spec 009, its page only: the last button of a confirm that cannot be taken back is Button/Destructive/Medium, red, with focus starting on the outlined button before it |
| `Field/` | A labelled place to type or choose | `Field/Text/Medium`, `Field/Text/Large`, `Field/Select`, `Field/ReadOnly`; error, disabled | restyled through the tokens |
| `Notice/` | A message that something was done, with Undo | `Notice/Window` (was Notice/Fixed), `Notice/Column`, `Notice/Inline`; with or without a close button | restyled through the tokens. 2026-12-04: the close button and Notice/Column added. 2026-12-23 (owner: "Yes, drop them below"; spec 008, row 11e): when the longest word and the buttons do not fit side by side, the buttons go under the words, at the end side; if the two buttons are wider than the notice, the close button goes under the action; where they fit nothing changed; `Notice.css` only, no prop |

### Added for spec 008 (the changelog's filter chips), 2026-12-22

The owner agreed to it by approving spec 008 that day (`project/decisions.md`, 2026-12-22: "The changelog gets filter chips at the top: pressing one shows only that kind of entry"). By adding only: no token was added or changed, and no other component was touched except `Icon`, which gained two names.

| Folder | What it is | Named variants | On 2026-12-22 |
|---|---|---|---|
| `FilterChip/` | One chip in a row of filters, and the row that holds them. A real toggle button (`aria-pressed`) with an optional number after its words. The row is one line that scrolls sideways, with no scroll bar; a chip that is cut off by an end of the row fades out there (the owner, 2026-12-22, ledger F-88; as first built that day it wrapped) | `FilterChip/Off`, `FilterChip/On`; each with or without a number; `FilterChipGroup` (the row) | new, for the row under the "Changelog" heading (spec 008, section 6). Why neither SegmentedControl nor Button fits is on its page. Drawn 32 px tall; each chip answers a press over 44 px of height and its own width. The row takes 32 px of the page's height and its box is 44 px, so the press areas and the focus rings are whole inside it; a page can let it run out to the edge of its container with `--ds-filter-chips-run-end` |

### Added for spec 006, Revision 2 (the banner above the list), 2026-12-17

For the owner's choice of that day (ledger F-76; `project/decisions.md`, 2026-12-17; spec 006, row 6d and row R10). By adding only: no token and no other component was touched except `Icon`, which gained one name.

| Folder | What it is | Named variants | On 2026-12-17 |
|---|---|---|---|
| `Banner/` | A block as wide as its place, in the kit's amber flag colours: an info icon, then a line of words that can hold a Button/Inline. No title, no menu, no action button | `Banner/Amber` | new, for the line above an opportunity's cards. Later the same day, spec 007, row C7 (the lead's judgment, ledger F-81): its corners are 14, as the cards under it (`--radius-card`), where they were 8; the owner's picture has about 6. And row C10: its info icon is in the system's 1.8 line |

### Added for spec 003 (the Client Details subpage), 2026-12-08

For the owner's decision of that day (ledger F-37). Nothing that spec 002 uses changed its look or its props.

| Folder | What it is | Named variants | On 2026-12-08 |
|---|---|---|---|
| `Field/` | Three more form pieces, in the field's look | `Field/TextArea`, `Field/Date`, `Field/CheckboxGroup`; error, disabled | new: `TextAreaField`, `DateField`, `CheckboxGroup`. `TextField` takes two optional props, `type` (`text`, `email`, `tel`) and `inputMode` |
| `Panel/` | An outlined box with a serif heading and a body: one section of a page, in the look of the Recent Activity box | one | new |
| `SaveBar/` | A bar at the foot of the scrolling area: a message, Cancel and Save, shown while there are unsaved changes | one | new. 2026-12-17, spec 007, row C2 (the lead's judgment, ledger F-81): Save is Button/Primary/Medium, 34 px, as tall as the outlined Cancel; it was Button/Primary, 44 px |
| `Button/` | The back control "Back to Opportunities" | `Button/Text` with the `chevron-left` icon | nothing added: the use is written on Button's page |

### Kept from before round 2, files untouched

They read the same tokens, so they show the kit's fonts and values. Their pages still describe them as built in phase 5.

Since 2026-12-17 (spec 007, row C9; the lead's judgment, ledger F-81) the five that have rounded boxes, OpportunityRow, ItineraryRow, KeptRoom, Skeleton and FailedState, have 14 px corners where they had 12: the legacy token they read, `--radius-medium`, now follows `--radius-card`. Their files were not touched. None is on a built screen.

| Folder | What it is | Named variants |
|---|---|---|
| `Tabs/` | The sections of the client page | `Tabs/Tab/Default`, `Tabs/Tab/Current` |
| `OpportunityRow/` | One opportunity in the narrow list, and the list that holds the rows | `OpportunityRow/Default`, `/Showing`, `/Past`, `/Empty` |
| `ItineraryRow/` | An itinerary as a short row with a fold, and the list that lines the rows up | `ItineraryRow/Active`, `/Inactive`, `/NewCopy` |
| `KeptRoom/` | A dashed box that keeps room for what is not designed yet | one |
| `Skeleton/` | A loading block | `Skeleton/Row`, `Skeleton/Panel` |
| `FailedState/` | Could not load, with Try Again | one |

Class names in the style files start with `ds-`.
