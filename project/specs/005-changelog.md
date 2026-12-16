Status: built
Flow step: Map 12 step 12.4 (The designer is asked) and map 11 step 11.4 (What changed, old against new)
Wireframe: v4/01-client-opportunities.html (nearest; as specs 002 and 004, this departs from it)

# Spec 005: the changelog you can act on

From ledger F-69. The reasons and the sources are in `project/research/05-changelog-you-can-act-on.md`.

**Approval:** the owner asked on 2026-12-14 for research, a rationale, the update and the tests in one go ("Based on that, update the change log"). That is taken as the go-ahead to build. **Every design choice below is the LEAD'S JUDGMENT** unless it names the owner; the owner can overrule any of them.

## What to build

Only the changelog panel, its folded strip, and what its buttons need on the page. The cards, their menus, the side menu and the header do not change how they look or work.

### 1. The panel

Same place, same fold control. 368 px wide (23rem), up from 320 (owner, Revision 2). The same behaviour under 1440 px. From the top:

- **1a.** The heading row, as now: "Changelog", the count of entries, the fold arrow.
- **1b.** The **history**, grouped by day, newest day first and newest entry first in a day. The day is a heading: "Today", "Yesterday", then "Nov 24, 2026".

The heading row holds still; the history scrolls.

**It opens by itself** when an opportunity with something to do (section 2) comes up, at the first load or from the side menu. Otherwise it starts folded. (Owner, Revision 4.) The rest of this rule is the lead's judgment:

- Opening by itself never moves keyboard focus.
- It opens with the entry that has something to do in view.
- Folded by the designer, or by a press on a card it covers, it does not open by itself again for that opportunity until the page is loaded again.
- Opened by itself, it folds again when the designer goes to an opportunity with nothing to do. Opened by hand, it stays open, as before.
- Something that becomes to do while the opportunity is on screen does not open it: the strip says so.

### 2. Something to do

There is one kind: **the client confirmed an itinerary that is not the lead.** It has no card or heading of its own (owner, Revision 4). Its "Client confirmed" entry stands in its place in the history and gets:

- the quiet line "The lead is [name]. Make this one the lead instead? It will move to the top.";
- **Make This the Lead**, the one dark button in the panel, the size of "See Changes" (owner, Revision 5), at its own width, before "Go to Itinerary" (or "Go to Proposal").

**When.** All of these are true: the itinerary's status is Confirmed; it is not the lead; the opportunity is current; this is the last time the client confirmed it; and the client did not confirm the present lead after it.

**What answers it**

- **Make This the Lead** does exactly what "Make This the Lead" in a card's menu does, for a proposal too: the same change, the same notice, the same Undo. The entry stays where it is and loses the line and the button; "Made the lead" is added at the top.
- **Becoming the lead any other way** (dragging, the arrow keys, the card's menu) answers it too.
- **It comes back when the lead is put back by hand.**

There is no "Not Now": a designer who wants to wait leaves the entry alone, and the strip keeps saying "1 to do". (Revision 4.)

### 3. A history entry

An icon in a small round mark, then, in this order of weight:

1. **What happened**, heaviest. The time, small, at the right on the same line.
2. **The itinerary's name**, on its own line.
3. The detail, quiet: one or two short lines (table below).
4. The buttons.

| What happened | Icon | Detail | Buttons |
|---|---|---|---|
| Itinerary created | tabler-plus | dates · nights · Sell Price amount | Go to Itinerary |
| Proposal created | tabler-git-branch, orange | "Made from [name]", then the plain-words line | See Changes, Go to Proposal |
| Client confirmed | tabler-check | none; with something to do, the line of section 2 | Go to Itinerary; with something to do, Make This the Lead before it |
| Made the lead | tabler-chevron-up on solid dark green, as the lead's strip | before → after in place of the name: the old lead, quiet, and on the next line "→" and the new lead, heavier (owner, Revision 2; always two lines, Revision 3). When the old lead is not known, only the name | Go to Itinerary |
| Made inactive | tabler-eye-off | none | Go to Itinerary |
| Made active | tabler-eye | none | Go to Itinerary |

- **Only a copy of a confirmed itinerary is a proposal.** A copy of any other is an itinerary of its own with no connection to the first: it reads "Itinerary created" with its own dates, nights and Sell Price, without "Made from" and without See Changes. The word "Option" is not used. (Owner, Revision 4.)
- The icons are the ones of the A/B drawing the owner was shown on 2026-12-14, all from that one set (Tabler, outline), in the round marks as now. (Owner, Revision 4.)
- "See Changes" is an outlined button. "Go to …" is a text button with a small arrow after its words.
- An entry about an itinerary that is a proposal today says "Go to Proposal"; every other says "Go to Itinerary".
- A proposal that has become the lead still reads "Proposal created" in the history. The entry says what it was then.
- An exact copy has no plain-words line and no "See Changes".

### 4. What changed

- **The plain-words line** names only what differs, in this order, joined by " · ": "2 nights longer" / "1 night shorter"; "New dates" only when the dates differ and the nights do not; "1 stay added"; "2 stays removed"; "New travelers"; "$7,080.00 more" / "$12,960.00 less".
- **See Changes** opens the rows under the button and turns into "Hide Changes". The rows are the same as on the proposal's card, in what they say (`changeRows`) and in how they look (the design system's own table, Revision 2): the label at the left, and beside it old → new, with the price difference after the new price. In this narrow column the labels take less room than on the card, and a change that does not fit on one line breaks before its arrow, never inside a date or an amount.
- Starts folded. Each entry folds on its own.

### 5. Going to the card

"Go to Itinerary", "Go to Proposal" and "Make This the Lead" all end with the card in view:

- The middle column scrolls until the card is at the top, or as near to it as the end of the list allows; smoothly, or at once when the device asks for less motion.
- The card gets a dark green ring. It stays for as long as the card holds keyboard focus, and goes when focus moves on: at Tab, or at a press somewhere else. So a slow reader does not miss it, and focus is never without a mark. Going to another window and back does not end it. (Revision 1.)
- Each time one of these buttons is pressed the ring settles in once, from a little wider, so a press shows even when the card was already in view with its ring. Not with less motion. (Revision 1.)
- Keyboard focus goes to the card, so Tab goes on from there and a screen reader says its name.
- Under 1440 px, where the panel lies over the cards, the panel folds so the card can be seen.

### 6. The folded strip

- With something to do: a solid dark green pill with the words "1 to do", written down the strip like "Changelog", above that word. Nothing else on the strip changes.
- With nothing to do: as now.
- Its name for a screen reader: "Show changelog (7), 1 to do".

### 7. The data

- A new event, `confirmed`: the client confirmed the itinerary.
- A `confirmed` event remembers no answer. Section 2 is worked out from who is the lead and when the client confirmed. (Revision 4: "not now" goes.)
- A `created` event remembers the itinerary it was made from only when it was made as a proposal. (Revision 4.)
- A `lead` event remembers which itinerary was the lead before it. (Revision 2.)

## Components used

Button (primary, soft, outline, text, icon), Icon (chevron-right, chevron-left, and for the entries the six tabler icons added on 2026-12-14), Notice. All exist. The panel's own parts are made in `app/` from tokens, as the panel is now.

**Changed in the design system** (owner, 2026-12-14, Revision 2; O-117): the rows of `ItineraryCard/ChangeList` can be used on their own, without its fold row, and have a form for a narrow column. The changelog uses them; nothing is drawn a second time in `app/`. The part is called `ChangeRows`. `--layout-changelog-panel` goes from 20rem to 23rem, and one token is added for the narrow labels, `--size-change-label-narrow` (60 px).

## Copy

Title Case on buttons, as the client's labels are (decision 2026-12-08).

- Panel: `Changelog` · `Today` · `Yesterday`
- Strip: `1 to do`, `2 to do`
- What happened: `Itinerary created` · `Proposal created` · `Client confirmed` · `Made the lead` · `Made inactive` · `Made active`
- Detail: `Made from [name]`
- Something to do: `The lead is [name]. Make this one the lead instead? It will move to the top.`
- Buttons: `Make This the Lead` · `Go to Itinerary` · `Go to Proposal` · `See Changes` · `Hide Changes`
- For a screen reader each button also says which itinerary: `Go to Itinerary: [name]`, `See Changes: [name]`, `Make This the Lead: [name]`
- Plain-words line: `2 nights longer` · `1 night shorter` · `New dates` · `1 stay added` · `2 stays removed` · `New travelers` · `$7,080.00 more` · `$12,960.00 less`

## Sample content

SAMPLE, the lead's choice, so both of the owner's examples can be seen:

- **Claire Whitman Botswana:** "Botswana Adventure with Victoria Falls" (a2) becomes Confirmed, with "Client confirmed" on 2026-12-11 at 9:30 AM. It is not the lead, so this opportunity has something to do.
- "Client confirmed" is added for the leads that are Confirmed today: Japan for Christmas 2026-11-19 at 2:25 PM; Italian Lakes and Amalfi 2026-11-05 at 11:15 AM; A Wildlife Odyssey 2026-11-02 at 4:50 PM; Cape Town and the Winelands 2025-04-10 at 10:20 AM; Botswana Adventure (March 2020) 2020-01-14 at 3:30 PM. A proposal is only made from a confirmed itinerary, so each comes before its proposals.
- Only the entries of the three proposals name the itinerary they were made from.
- The lead before: Claire Whitman Botswana, "Botswana Adventure, shorter stay" before "Botswana Adventure" (2026-10-14); Cape Town, "Cape Town and the Garden Route" before "Cape Town and the Winelands" (2025-04-08). (Revision 2.)

## States and edge cases

- An opportunity with no entries: no strip and no panel, as now.
- A past opportunity: nothing to do and no "Make This the Lead".
- A cancelled itinerary never gets "Make This the Lead". An inactive one can.
- Several to do: each entry has its own line and button; the strip says "2 to do".
- Long names wrap; no name is cut.
- Undo puts back the itineraries and the changelog together.
- 200% text: nothing is cut off or overlaps; buttons may wrap to a second line.
- Focus is never lost when a pressed button leaves the panel.
- A double press in the changelog counts as one, on the strip and on every button in the panel: the second press does nothing, also when the panel has folded and something else now stands under the pointer. (Revision 3.)

## Out of scope

- The lead apart from the favourite, and how a proposal shows its original (F-66 to F-68, the other session). Here "the lead" is still the top card, so "Make This the Lead" moves the itinerary to the top. Both buttons use the page's one function, so when that changes they change with it.
- A mark in the side menu for an opportunity with something to do.
- Entries for payments, stays that could not be booked, cancellations, or who did what. No data for them.
- The review step of map 12 (12.7) and cancelling replaced stays.
- The panel's name.

## Done looks like

- A travel designer can say, from the panel alone, what happened, to which itinerary, when, and whether they need to do anything.
- Japan: "Proposal created" shows its changes, and "Go to Proposal" lands on the right card.
- Botswana: the strip says "1 to do"; "Make This the Lead" from the panel gives the same result as from the card's menu, and Undo takes both back.
- Every state above holds at 1280, 1440 and 1920 px, by mouse and by keyboard.
- No raw colour or size in the files, no console errors, type check and lint clean.

## Revision 1, 2026-12-14

From the verifier, the copy reviewer and the audit as a travel agent. All of it is the lead's judgment. The sections above are already corrected.

| # | Where | From | To | Why |
|---|---|---|---|---|
| R1 | To Do, when it shows | A replaced lead is never asked about again | It comes back when the lead is put back by hand; not when the new lead was confirmed later | Audit: a slow undo through the card's menu lost the reminder for good |
| R2 | To Do, the line | "It is not the lead yet. The lead is [name]." | "The lead is [name]. Make this one the lead instead? It will move to the top." | Audit and copy review: "yet" scolds, and nothing said what the button does |
| R3 | Not Now, the notice | "[name] is still the lead." | the same, then "You can change this later in the changelog." | Audit: nothing said where the reminder went |
| R4 | Make This the Lead in the history | soft button | outlined button | Audit: the pale one looked switched off |
| R5 | Detail | "From [name]" | "Made from [name]" | Audit: read as "travelling from"; copy review agrees |
| R6 | The ring on the card | goes at the next press or key | stays while the card holds focus | Verifier: focus could sit on the card with nothing showing it |
| R7 | Going to a card already in view | nothing seems to happen | the ring settles in at each press | Audit: pressed twice, "still nothing" |
| R8 | Opening the panel with something to do | at the old scroll place | at the top | Verifier: the strip said "1 to do" but the card was out of sight |

Not taken up: "Client confirmed this itinerary" in the To Do (the audit understood "Client confirmed" at once); "Sell Price" before "$7,080.00 more" (understood as it is, and the rows name it).

## Revision 2, 2026-12-14

From ledger F-71. The owner: "we can increase the width a bit, and all the changes and updates can look a bit similar to how the changes are shown in the proposal item list. Like before versus after". Shown two versions and asked, the owner chose B: the rows stay behind "See Changes".

| # | Where | From | To |
|---|---|---|---|
| R9 | The panel | 320 px wide | 368 px wide. The widest that keeps the lead's status beside its name at 1440 px (tried: 384 drops it to the next line) |
| R10 | The rows under "See Changes" | the label, and under it old → new | as on the proposal's card: the label at the left, old → new beside it |
| R11 | Those rows | drawn a second time in `app/` | the design system's own rows |
| R12 | "Made the lead" | the name | the old lead → the new lead |

Unchanged on purpose: the plain-words line, "See Changes" / "Hide Changes", and that it starts folded (version B). "Itinerary created" keeps its own dates, nights and price: there is no "before". "Client confirmed", "Made inactive" and "Made active" get no rows: the title already says what changed.

## Revision 3, 2026-12-14

From the second travel agent walk-through and the verifier's second proof sheet. The lead's judgment.

| # | Where | From | To | Why |
|---|---|---|---|---|
| R13 | Every press in the changelog | at 1280 the second press of a double press lands on the card behind the folded panel | the second press of a double press does nothing | It opened the wrong trip's pencil and took the notice with Undo away; low-tech users double-press |
| R14 | "Made the lead" | the arrow starts the second line with some names and sits in the middle of a line with others | always the old lead on one line, "→ new lead" on the next | The new name broke in two on Rwanda |

## Revision 4, 2026-12-14

From ledger F-72 and the owner's two answers.

| # | Where | From | To | Whose |
|---|---|---|---|---|
| R15 | The panel | starts folded | opens by itself when something is to do (section 1) | owner; the finer rules are the lead's |
| R16 | The To Do card | a card above the history, with Not Now | gone; its line and button stand in the "Client confirmed" entry (section 2) | owner; dropping Not Now is the lead's |
| R17 | The entries' icons | the page's own set | the set of the A/B drawing | owner; check, chevron-up and the eyes from the same set are the lead's, since the drawing showed only plus and git-branch |
| R18 | "Option created" | a copy of an unconfirmed itinerary, with "Made from" and See Changes | "Itinerary created", as any other | owner: "just another itinerary… no connection whatsoever" |

The proposal card's own branch icon is not changed.

## Revision 5, 2026-12-14

R19 is the owner's (ledger F-73). R20 and R21 answer the two fails of the verifier's third sheet; both are only about text at 200%.

| # | Where | From | To |
|---|---|---|---|
| R19 | "Make This the Lead" in an entry | the main button's size: 44 px tall, text 14 | the size of "See Changes": 34 px tall, text 13, the same space at its sides. Still the dark button, still answering a press over 44 px. "Go to Itinerary" stands beside it when both fit |
| R20 | The panel with larger text | at 1440 px and 200% text it keeps a column of its own and leaves the cards 36 px | the panel lies over the cards, as under 1440 px, whenever its own column would squeeze them. At normal text size the switch stays at 1440 px |
| R21 | Focus under the open panel | the panel folds only for controls in the middle column | it folds for any control on the page that it covers when focus comes to it, the side menu's included |

## Proof sheet

The present build, with Revisions 4 and 5. From the verifier's third sheet and its supplement, 2026-12-14.

| # | Row | Result | Evidence |
|---|---|---|---|
| 1 | Spec match | pass | R15 to R21 checked one by one, each pass. Opening on first load, "2 to do", a lead confirmed later, a cancelled and an inactive one on altered data only |
| 2 | Copy | pass | Every entry of all six opportunities compared with "Copy" |
| 3 | Design-system drift | pass | The one raw value is the 87rem of the page's own width rule |
| 4 | Compiles | pass | Type check, lint; the lead also ran the production build |
| 5 | Layout at 1280, 1440, 1920 | pass | At 100%, 150% and 200% text, open and folded: no sideways scroll, the fold arrow inside the window |
| 6 | Contrast | pass | Make This the Lead 13.34, quiet text 5.32. Below 3, with words beside it: the orange proposal icon 2.39 |
| 7 | Accessibility | **fail, one point, older than this spec** | At 150% and 200% text at 1280, and 200% at 1440, the buttons above the cards (Import Booking, Share Client Portal, the three dots) are cut off. Same code as the last commit; parked by the owner on 2026-12-08 (O-81, O-125). Everything else in this row passes |
| 8 | Usability | findings only | The confirmed trip and what to do are found at once without the card. At 1280 the open panel covers the cards' statuses, and folds before a keyboard user reaches it (O-123, O-124) |
| 9 | Slop Patterns | pass | One false alarm (A66); the tool covers about 100 of 575 |
| 10 | Scope | pass | Only what Revisions 4 and 5 ask for |
| 11 | What cannot be judged here | not checked | The feel in the hand and the motion's timing (O-121) |

The status stays `built`, not `verified`, because of row 7.

**The older sheet below is for the build before Revision 4.**


From the verifier's second proof sheet and its supplement, 2026-12-14, on the build with Revisions 1, 2 and 3. The first sheet, before Revision 1, had two fails (rows 3 and 7); both are cleared. The supplement checked R13 and R14 and confirmed that every row below still stands.

| # | Row | Result | Evidence |
|---|---|---|---|
| 1 | Spec match | pass | R1 to R14 checked one by one, each pass. "New lead confirmed later", several to-dos, a cancelled one and an unknown old lead were checked on altered data, because the sample has none |
| 2 | Copy | pass | Every string compared with `words.ts` and the screen. "2 to do", "New dates" and "New travelers" from the code only |
| 3 | Design-system drift | pass | No second drawing of the rows; no raw value but the 1440px media query; no undefined token |
| 4 | Compiles | pass | Type check and lint, no findings |
| 5 | Layout at 1280×800, 1440×900, 1920×1080 | pass | Panel 368 px at all three; no sideways scroll; the page stays as tall as the window with all changes open on all six opportunities |
| 6 | Contrast | pass | Main text 20.24 / 18.81, quiet text 5.32 / 4.95, arrow 3.71 / 3.45 (on white / on the To Do card). Below 3, with words beside them that say the same: the orange proposal icon 2.39, the outlined buttons' edge 1.66, the To Do card's fill 1.08 |
| 7 | Accessibility | pass, for what a browser can show | Reading order, a visible ring on every stop, press areas of 44 px or more, names that include the itinerary, focus never lost |
| 8 | Usability | findings only, no blocker | At 200% text at 1280×800, "Make This the Lead" has to be scrolled to |
| 9 | Slop Patterns | pass | One pattern fired (A66, animating layout properties), read as a false alarm: the card's size and place do not change. The tool covers 101 of 575 |
| 10 | Scope | pass | Only what the spec and its revisions ask for |
| 11 | What cannot be judged here | not checked | The feel in the hand and the motion's timing. See O-121 |

The proposal's card, which now shares its table, measured the same as the last commit: 152 measurements at each of the three widths, no differences. Faded and folded was not compared.

Two walk-throughs by an AI in the part of a travel agent: the first before Revision 1, the second before Revision 3. In the second, no task of the eight failed. What they left for the owner: O-111, O-116, O-118, O-120.

## Revision 6, 2026-12-17

R22 is the owner's (ledger F-80; audit point 1, open item O-162). **Approval:** the owner chose option A of four, "A, changelog only", on 2026-12-17 (decisions.md of that day). Asked again by the builder, the owner approved the revision for building and chose 34 px in every entry, including those where Go to is the only button, which grow 2 px: "Approve, build A" (2026-12-17; O-184, O-185). Line 1 was `built` before this revision.

| # | Where | From | To |
|---|---|---|---|
| R22 | "Go to Itinerary" and "Go to Proposal" in an entry | Button/Text at its one size, 32 px tall, beside "See Changes" and "Make This the Lead" at 34 px (the 2 px shows only on hover) | Button/Text/Medium: 34 px tall, as the buttons beside it. Everything else as Button/Text: words 13 px at 500 in dark green, 8 px at its sides, fully round, no fill or edge at rest, a Sand 80 fill on hover, an area that answers a press at least 44 px. Only these buttons change; every other Button/Text on every page stays 32 px |

**Components:** Button/Text gains a second size, Button/Text/Medium, 34 px tall (`--size-control-medium`), added by the system keeper before the build, as Button/Primary/Medium was for R19. Its side padding stays Button/Text's 8 px (decision 2026-12-17, "Keep 8 px").

### Proof sheet, Revision 6 (2026-12-17)

From the verifier, with the lead's look at the running page (the owner's server, port 5180) for row 7.

| # | Row | Result | Evidence |
|---|---|---|---|
| 1 | Spec match (R22) | pass | Changelog.tsx 273–278: GoTo passes `size="medium"`, no condition; both labels; every entry |
| 2 | 34 px, otherwise Button/Text; press area | pass, by calculation | Button.css 135–137 sets only the height (34); 8 px sides, 13 / 500, round, Sand 80 hover from the text rule; press area 44 × 44 at least |
| 3 | Scope | pass | Changelog.tsx diff is the GoTo props only; no other Button/Text in `app/` has `size`; no token changed |
| 4 | Type check and lint | pass | tsc exit 0; oxlint 0 warnings, 0 errors (app/src only) |
| 5 | Docs name the source | pass | Button README, components page specimen, components README, design-system README, logs |
| 6 | Type refuses medium on other variants | pass | compiled check: soft, outline, icon, inline refused |
| 7 | On screen | pass in part (lead) | Every Go to measured 34 px on the open page, on the same centre line as See Changes; hovered, the Go to Proposal pill is as tall as See Changes. Not seen: Make This the Lead beside it (no entry offers it in the sample now), wrap at 368 px, focus ring at 34, 200% text |
| 8 | Copy | pass | words.ts 263–264 unchanged |
| 9 | Design-system drift | pass | tokens only |
| 10 | Contrast | pass | words 13.34 : 1 on Paper, 11.36 : 1 on Sand 80; focus ring 13.34 : 1 |
| 11 | Accessibility (from code) | pass | press area, label in name, focus order and ring unchanged |
| 12 | Usability | findings only | the Go to hover fill starts about 4 px from See Changes (earlier work: the 8 px pull in a 12 px gap), asked of the owner (O-187) |
| 13 | Slop Patterns | pass | no codes fired (mechanical patterns only) |
| 14 | Feel on a phone, hover timing | not checked | needs a person and a device |

The status stays `built`: the older row 7 fail of the sheet above (O-81, O-125) was not re-checked.

Revision 6 (R22) accepted by the owner on 2026-12-17: "Accept both". The spec's status line stays `built` for the reason above; the acceptance is of this revision only.
