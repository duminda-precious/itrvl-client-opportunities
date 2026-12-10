Status: built
Flow step: Map 02 steps 2.1 to 2.8 (Work inside an opportunity); Map 03 (Change the lead); Map 01 step 1.10 (No opportunities yet); Map 04 step 4.14 (A new, empty opportunity)
Wireframe: v4/01-client-opportunities.html (the nearest wireframe; round 2 departs from it, see "Where this departs from the wireframe")

# Spec 002: the client page after round 2 of feedback

The client page as the client's second round of feedback asks for it (ledger F-01 to F-17), in the look of the client's ROW components kit. It changes the page that spec 001 and the presentation build of 2026-11-27 and 2026-11-28 made. It does not start a new page.

**Approval.** The owner waived reading this spec before the build (decision 2026-12-03, "No gates"; open item O-74). Lines marked **LEAD'S JUDGMENT** are not the owner's choice and the owner can overrule any of them. Everything else is the owner's answer of 2026-12-03 or the client's own words.

**It is a prototype.** Controls are drawn and can be pressed. Only what "What works" lists does anything; the rest are placeholders that say where they would lead.

## What to build

Three columns, the full width of the window, as now: the side menu on the left, the opened opportunity in the middle, the changelog on the right, folded to a strip.

### The client header

- The client's name, the email under it, and **`Assigned Agent`** with the agent's name on one line beside the email (F-11: each client has one assigned agent, as on today's page).
- The button Client Details, as now.

### The side menu

- New Opportunity, the groups "Current Opportunities" and "Past Opportunities", Recent Activity: as now.
- Each opportunity's item: its title with the lead's status dot after it, as now. The small line under it shows **only the number of itineraries** ("5 itineraries", "1 itinerary", "No itineraries yet"). The Assigned Agent's name leaves the line (F-12).
- **A three-dot menu button appears at the right end of an item when the item is hovered, and when the item or the button has keyboard focus.** It is not seen otherwise. Pressing it opens no menu: it shows the notice in Copy. The item and the menu button are two separate controls side by side, not one inside the other.

### The opened opportunity: its header

- Its name with Current or Past beside it, and the four controls (Build New Itinerary, Import Booking, Share Client Portal, the three-dot More menu with Rename and Delete): as now.
- **The "Assigned Agent" line is removed** (F-12).

### The opened opportunity: its itineraries

One list of cards. No short rows, no "Show Details" (F-05).

1. **The heading "Lead Itinerary"**, and under it one line that teaches the drag (see Copy), shown only when the opportunity has two or more active itineraries that can be moved.
2. **The lead's card**: the top card of the list. Its handle strip is in the soft dark green, so the lead reads differently from the options without relying on the heading alone.
3. **The lead's proposals**, if it has any: each an indented card directly under the lead, joined to it by a short line down its left side (a "tail", like a reply in a thread).
4. **The heading "Options" with its count**, shown only when there are options.
5. **One card per option**, in the agent's order, each followed by its own proposals in the same indented way.
6. **"Inactive" with its count**, folded on arrival as now. Opened, it holds the inactive itineraries as the same full cards, without a handle. An inactive itinerary's proposals go with it.

**What a card shows** (every card: lead, option, proposal, inactive):

- On the left, the full height of the card: **the handle** (a grip of dots), on lead and option cards only.
- A small picture tile, 52 px, with a picture icon in it. There are no photographs in the sources, so the tile is a placeholder.
- The itinerary's name (serif), and after it its tags: **`Africa` or `Rest of World`** on every card (F-07), and **`Proposal`** on a proposal.
- The travel dates with a calendar icon.
- The stays with a place icon, as a list of names. A stay that failed to book has the amber flag `Not confirmed` after its name (F-08).
- At the right of the top line: the status (dot with a ring and the word, in the sand pill), the button Edit Itinerary, and the three-dot More menu.
- A line across, then two blocks side by side, as on today's page:
  - the facts: Booking Reference, Travelers, Nights, **Booking Team** (F-13). Booking Team lists the names on the itinerary's team, with a small text button Edit after them.
  - the Cost Summary: Supplier Cost, My Margin, Sell Price, Invoiced, in two columns of two.
- **On a proposal only**, between the top line and the facts: one line that says what it changes, worked out from the sample data by comparing it with its parent (travelers, nights, dates, stays added and removed, Sell Price and the difference). A proposal shows no Booking Reference of its own: it shares its parent's (F-15).

**Statuses** (F-07, F-08). Each is a dot plus words, never colour alone:

| Status | Tone | Where it is used in the sample |
|---|---|---|
| Quoted | neutral | options, proposals |
| Provisional hold | amber | one Africa option |
| Confirmed | green | leads that are booked |
| 1 of 4 stays not confirmed | amber | the paid Rest of World lead where one stay failed |
| Cancelled | red | one inactive itinerary |

"Awaiting payment" is no longer used by any sample itinerary. **LEAD'S JUDGMENT:** a proposal is "Quoted" until the client says yes, since the client named only Quoted and Confirmed.

### Changing the lead by dragging (decision 2026-12-03)

- Pressing and dragging a card's handle moves the whole card, with its proposals, up or down the list of active itineraries.
- While a card is dragged, it is dimmed where it was, and a line shows where it will land. The landing place at the very top carries the words in Copy.
- **Dropping a card at the top makes it the lead**, at once: the notice says so and offers Undo, and the changelog gains the entry. The card that was the lead becomes the first option. Nothing else changes the lead.
- Dropping a card anywhere else only changes the order of the options. No notice.
- **Keyboard:** the handle is a button. With it in focus, the up and down arrow keys move the card one place; the new place is read out. Moving a card to the top by keyboard makes it the lead in the same way.
- **The menu action "Make this the lead" stays** in an option's More menu and does the same thing at once, with the notice and Undo. The confirmation window that asked first is no longer used. **LEAD'S JUDGMENT**, so the change is the same whichever way it is made.
- The handle is not drawn when an opportunity has only one active itinerary (nothing to move), on a proposal, or on an inactive card.

### The two empty states (F-10)

- **An opportunity with no itineraries:** the kit's dashed empty section in place of the list, with one button.
- **A client with no opportunities:** the side menu shows New Opportunity and Recent Activity and no group headings; the middle shows the dashed empty section with one button; there is no changelog strip. It is reached from the sample switch below.

### The foot of the page

- The SAMPLE line, as now.
- **A sample switch** beside it, a prototype tool and not part of the product: two choices, the client with opportunities (on arrival) and a client with none. **LEAD'S JUDGMENT.**

### The New Opportunity window

- The Assigned Agent field is removed (F-12). It keeps the name field, the client shown as fixed text, Create and Cancel.

### The changelog

- As now (a panel on the right that folds to a strip with its count), in the kit's side panel look.
- **No version numbers.** Each entry names the itinerary by its name.

### No version numbers anywhere (decision 2026-12-03)

"V1" to "V5" leave the cards, the menus, the notices and the changelog. The sample data may keep the number, unseen.

### What works

Pressing an opportunity in the side menu; folding Past and Inactive; every menu opening and closing by mouse and keyboard; dragging and the arrow keys on the handle; "Make this the lead", "Make inactive", "Make active", "Duplicate Itinerary" with their notices and Undo, as now; New Opportunity, Rename, Delete of an empty opportunity, as now; the changelog strip; the sample switch.

Placeholders that only show a notice: Build New Itinerary, Import Booking, Share Client Portal, Edit Itinerary, Copy to Builder, Client Details, Open Copy, the Booking Team's Edit, the side menu item's menu button.

## Components used

All from `design-system/`, tokens from `design-system/tokens.css`. The owner agreed on 2026-12-03 to take the kit's look, so the parts below marked **new** or **changed** are agreed and go to the system keeper before the build.

| Part of the page | Component | State |
|---|---|---|
| Colours, type, radii, spacing, motion | `tokens.css` | **changed** to the kit's values. Kept: muted text #76695C. Fonts: Hanken Grotesk and Crimson Pro as the kit's stand-ins |
| Every icon | Icon | **new**. Material Symbols Outlined, as the kit says. Icons needed: the handle grip, calendar, place, picture, three dots, chevrons, add, edit |
| Buttons | Button | **changed** to the kit's sizes and shapes: solid 44 px fully round, soft 32, outline 34, text 32, round icon 32 |
| Booking status | Status | **changed**: 7 px dot with a soft ring plus the word; bare, or in the sand pill; tones neutral, amber, green, red |
| `Not confirmed` on a stay | Flag | **new**: the kit's pale pill with a border, amber and red |
| `Africa`, `Rest of World`, `Proposal` | Tag | **new**: the kit's tag |
| "Lead Itinerary", "Options", "Inactive" | SectionHeading, Group | **new** SectionHeading (heading, muted count, context line; the sub heading with a rule). Group keeps the fold for Inactive, in the new look |
| Itinerary cards | ItineraryCard | **changed**: one card for lead, option, proposal and inactive, with the handle slot, picture tile, tags, status, actions, the proposal's "changes" line, the facts panel and the Cost Summary. Variants: Lead, Option, Proposal (indented, with its tail), Inactive; and the dragged and landing looks |
| Names and values on a card | Facts | **changed** to the kit's look |
| The two empty states | EmptyState | **changed** to the kit's dashed empty section, one action |
| More menus | Menu | **changed** to the kit's look |
| Current, Past | Label | as now, in the kit's look |
| New Opportunity window, its field | Dialog, Field | as now, in the kit's look |
| Notices | Notice | as now, in the kit's look |
| The sample switch | SegmentedControl | **new**: the kit's segmented control |

No longer used by this page: ItineraryRow, OpportunityRow, Tabs, KeptRoom. They stay in the design system untouched.

Made inside `app/` from tokens, as now: the client header, the side menu and its items, Recent Activity, the changelog panel and its strip, the page's columns.

## Copy

Buttons and headings are in Title Case; menu actions keep their sentence case; every label below marked "client's" is from today's page. Everything else is the lead's wording until the copy review.

**Client header:** the name · the email · `Assigned Agent` (client's) and the name · `Client Details`

**Side menu**

- `New Opportunity` · `Current Opportunities` · `Past Opportunities` · `Recent Activity` (as now)
- An item's small line: `3 itineraries` · `1 itinerary` · `No itineraries yet`. The count is the lead plus the options; proposals and inactive itineraries are not counted (audit, 2026-12-04, lead's judgment)
- The item's menu button, for a screen reader: `More actions for [opportunity name]`
- Its notice: `The opportunity menu is not part of this prototype.` (copy review, 2026-12-04)

**The opened opportunity**

- `Current` · `Past` · `Build New Itinerary` · `Import Booking` · `Share Client Portal` (client's) · More, named for a screen reader `More actions for this opportunity`: `Rename` · `Delete`, with the same reason under an unavailable Delete as now
- Headings: `Lead Itinerary` · `Options` · `Inactive`
- Under "Lead Itinerary": `The top itinerary is the lead. Drag a card by its handle to change it.` (copy review, 2026-12-04)

**A card**

- Tags: `Lead` on the lead card (audit, 2026-12-04) · `Proposal` · and the region as a small capitals label: `Africa` · `Rest of World`
- Statuses: `Quoted` · `Provisional hold` · `Confirmed` · `Cancelled` · `1 of 4 stays not confirmed` (the client's example wording; the numbers come from the data)
- On a stay: `Not confirmed`
- Fact names: `Booking Reference` · `Travelers` · `Nights` (client's) · `Booking Team` · `Cost Summary` · `Supplier Cost` · `My Margin` · `Sell Price` · `Invoiced` (client's)
- After the team's names: `Edit`. For a screen reader: `Edit booking team for [itinerary name]`. Its notice: `Edit opens the Booking Team modal. Not part of this prototype.`
- `Edit Itinerary` (client's) · the More menu, for a screen reader: `More actions for [itinerary name]`
- The lead's menu: `Make inactive` · `Duplicate Itinerary` · `Copy to Builder`
- An option's menu: `Make this the lead` · `Make inactive` · `Duplicate Itinerary` · `Copy to Builder`
- A proposal's menu: `Copy to Builder`
- An inactive itinerary's menu: `Make active` · `Duplicate Itinerary` · `Copy to Builder` (a cancelled one has no `Make active`, as now)
- A proposal's line: `Changes from [parent's name]:` then the differences joined by semicolons, for example `4 Adults (was 2 Adults); Sell Price $44,650.00 (+$14,200.00)`; stays as `added stays [name] and [name]`, `removed stays [name]`
- The handle, for a screen reader: `Move [itinerary name]. Drag it, or use the up and down arrow keys.`
- The landing place at the top, while dragging: `Drop here to make it the lead`
- Read out after a move by keyboard: `[itinerary name] moved to place 2 of 3.` At the top: `[itinerary name] moved to place 1 of 3. It is now the lead.`

**Notices:** `[itinerary name] is now the lead.` with `Undo` · the others as now

**Empty opportunity:** `No itineraries yet` / `Add the first one with Build New Itinerary or Import Booking. It becomes the lead.` / button `Build New Itinerary`

**Client with no opportunities:** `No opportunities yet` / `Create one to start adding itineraries.` / button `New Opportunity`

**New Opportunity window:** `New Opportunity` · `Opportunity name` · `Client` · `Create` · `Cancel` · `Enter a name for this opportunity.`

**Foot:** `SAMPLE content: names, dates and prices are examples.` · the switch, named `Sample client`: `Client with opportunities` · `Client with no opportunities`

**Changelog:** `Changelog`, its two control names as now. Entries name itineraries: `Itinerary created`, `Option created from [name]`, `Proposal created from [name]`, `[name] was made the lead`, `[name] was made inactive`, `[name] was made active`, with the differences after a colon as now.

**Formats:** dates `Mar 12 – Mar 22, 2027` (a range across two years gives both years); money `$30,450.00`, always with cents; nights `10 Nights`, `1 Night`; changelog and Recent Activity times month first (`Oct 3, 2026, 10:12 AM`).

**Sample content.** One data file in `app/`, marked `SAMPLE` at its top. Every name, date, place, reference, team and price is an example.

The client: Claire Whitman, claire.whitman@example.com, Assigned Agent Test agent Two. The second sample client, with no opportunities: James Okafor, james.okafor@example.com, Assigned Agent Test agent Four.

Current, soonest trip first:

1. **Claire Whitman Botswana** (the client's own example in the 1 December meeting: a confirmed lead with a proposal)
   - Lead: Botswana Adventure · Africa · Mar 12 – Mar 22, 2027 · 10 Nights · Abu, Wilderness King's Pool, Wilderness Little Mombo · **Confirmed** · 274567 · 2 Adults · team Test agent Two, Test agent One · 24,300 / 6,150 / 30,450 / invoiced 7,612.50
     - Proposal under it: Botswana Adventure, 4 travelers · Africa · same dates and stays · **Quoted** · 4 Adults · team as its parent · 35,632 / 9,018 / 44,650 / 0
   - Option: Botswana Adventure with Victoria Falls · Africa · Mar 12 – Mar 25, 2027 · 13 Nights · Matetsi Victoria Falls, Abu, Wilderness King's Pool, Wilderness Little Mombo · **Provisional hold** · 773978 · 2 Adults · team Test agent Two · 31,900 / 8,050 / 39,950 / 0
   - Option: Botswana Adventure, shorter stay · Africa · Mar 14 – Mar 21, 2027 · 7 Nights · Abu, Wilderness Little Mombo · **Quoted** · 774014 · 2 Adults · team Test agent Two · 17,400 / 4,400 / 21,800 / 0
   - Inactive: Botswana Adventure, first draft · Africa · Mar 12 – Mar 20, 2027 · 8 Nights · Abu, Wilderness King's Pool · Quoted · 111AAA · 2 Adults · team Test agent One · 21,000 / 5,300 / 26,300 / 0
2. **August 2027 Rwanda, South Africa, Seychelles**: as now, one lead, Africa, Confirmed, team Test agent One.
3. **Claire Whitman Japan** (new; Rest of World)
   - Lead: Japan for Christmas · Rest of World · Dec 18 – Dec 30, 2027 · 12 Nights · Aman Tokyo, Hoshinoya Kyoto, Benesse House Naoshima (not confirmed), Park Hyatt Niseko · **1 of 4 stays not confirmed** · 881204 · 2 Adults, 2 Children · team Test agent Three, Test agent Two · 48,200 / 9,640 / 57,840 / invoiced 14,460
   - Option: Japan for Christmas, Tokyo and Kyoto · Rest of World · Dec 18 – Dec 27, 2027 · 9 Nights · Aman Tokyo, Hoshinoya Kyoto · **Quoted** · 881207 · 2 Adults, 2 Children · team Test agent Three · 31,500 / 6,300 / 37,800 / 0

Past: **Claire Whitman Cape Town** and **March 2020 Botswana**, as now, each itinerary tagged Africa, with a team of the agent it has today.

The changelog of each opportunity keeps its entries, re-worded without version numbers. Claire Whitman Japan gets entries for its two itineraries.

## States and edge cases

Built in this spec:

- An opportunity with a lead, a proposal under it, two options and an inactive itinerary (Claire Whitman Botswana).
- An opportunity with only a lead: no "Options" heading, no handle, no drag line (August 2027 Rwanda).
- A paid Rest of World lead with a stay that failed to book, and one option (Claire Whitman Japan).
- A past opportunity, reached by opening Past.
- An opportunity with no itineraries (made with New Opportunity).
- A client with no opportunities (the sample switch).
- Dragging: a card picked up; over each landing place; dropped at the top; dropped elsewhere; dropped back where it was (nothing changes, no notice); the drag given up with Esc.
- A lead with a proposal dragged down: the proposal goes with it and stays under it.
- Inactive folded and open; every menu closed and open.
- A long itinerary name and a long list of stays wrap inside the card. Nothing is cut off.
- Keyboard: every control reached and worked, with a visible focus mark; Esc closes a menu.
- Widths: the page holds together from a 1280 px window to a 1920 px one, with the changelog folded and open. Below about 760 px of middle column the facts and the Cost Summary stack; on very wide windows the list is capped in width (audit, 2026-12-04).

Not in this spec: loading; the page failing to load; a client with only past opportunities; closing an opportunity by hand (parked, O-73); the Booking Team modal; how a proposal is accepted or withdrawn (a question for the client, O-70); publishing and unpublishing an itinerary; motion beyond what dragging needs.

## Where this departs from the wireframe

`v4/01-client-opportunities.html` draws: a list of opportunity rows with dates, status and Sell Price; the Assigned Agent on each opportunity; the lead as a card and the other itineraries as short rows with a fold; "Make this the lead" as a menu action with a confirmation window. Round 2 replaces each of these as described above, on the client's feedback and the owner's answers of 2026-12-03. No new wireframe version was drawn (O-74).

## Out of scope

- The menu behind the side menu item's button, and closing an opportunity by hand.
- The Booking Team modal.
- Accepting, declining or withdrawing a proposal.
- The prompt the client asked for when a non-lead itinerary is confirmed or paid (F-04, declined by the owner).
- Everything that leaves the page.
- Real photographs.
- Screens under 1280 px wide, and phones.
- Publishing: nothing is committed, pushed or deployed.

## Done looks like

- The lead is the top card under "Lead Itinerary"; the options follow under "Options"; a proposal is an indented card under its parent with its tail and its "Changes from" line.
- Every card shows all its facts and its Cost Summary without a click. The words "Show Details" and "Hide Details" are nowhere.
- Dragging an option to the top by its handle makes it the lead, with the notice and Undo; the arrow keys on the handle do the same.
- "Assigned Agent" appears once, in the client header. Nowhere on an opportunity, a side menu item or the New Opportunity window. Each card shows "Booking Team"; "Booking Agent" is nowhere.
- No "V" number anywhere.
- The five statuses, the three tags and the `Not confirmed` flag appear as the sample content says.
- The side menu item's menu button shows on hover and on keyboard focus.
- Both empty states can be reached and match the copy.
- Every word on the screen is in Copy above, word for word.
- No raw colour, size or duration in the page's files: tokens and design-system components only.
- The type check and lint pass.

## Simplification of 2026-12-05 (this section wins over anything above it)

Owner, 2026-12-05: "Active/inactive should be toggled with the eye icon, as shown in the existing UIs. When it's inactive, instead of moving into a different section, the entire cards become faded." And, to the lead's plan to simplify: "Build all together".

**One list, one lead mark.** No "Lead Itinerary" heading, no "Options" heading, no help line. One list of cards. The top card is the lead: it carries the solid tag `Lead` after its name and the dark green handle strip (also when there is nothing to drag). Options are plain cards.

**The eye.** Every lead and option card has a round eye button between its status and Edit Itinerary. Pressed, the itinerary becomes inactive: the whole card fades where it is and the eye shows as crossed out; pressed again it is active. A notice says so with Undo. The card keeps its place, its handle and its lead tag; its proposals fade with it. No "Inactive" section, no "Make inactive" or "Make active" in any menu, no window asking for a new lead. A cancelled itinerary is in the list, faded, with its red status, and its eye is unavailable.

- Eye, for a screen reader: `Make [itinerary name] inactive` / `Make [itinerary name] active`. Unavailable, on a cancelled one: `Not available: this itinerary is cancelled.`
- Notices, as before: `[name] is now inactive.` / `[name] is now active.` with `Undo`.

**Slim proposal.** A proposal card shows only: its name, the tag `Proposal`, its status, the line `Changes from [parent's name]: …`, Edit Itinerary and More. No dates, stays, facts, Cost Summary or eye.

**The changes table (owner, 2026-12-05, layout A).** On a proposal card, under the name: the heading `Changes from [parent's name]`, then one row per thing that changed, and only those: the name of what changed (`Travelers`, `Nights`, `Dates`, `Stays`, `Sell Price`), the old value, an arrow, the new value. A stay is a `Stays` row reading `added [name]` or `removed [name]`. The `Sell Price` row ends with the difference in heavier text, for example `+$14,200.00`. For a screen reader each row reads "[name]: was [old], now [new]". This replaces the one-line sentence of changes wherever this spec mentions it.

**The proposal's place (owner, 2026-12-05, final).** A proposal is a child card under its parent, joined by the bent line, and set in by the width of the parent's handle strip only (32 px): its left edge is the inner edge of that strip, so its text starts at the same left position as the parent's text. The line runs down from under the handle strip and turns into the proposal card. The proposal has no handle and no strip of its own, and moves with its parent. This replaces every other indent value in this spec.

**Lighter card.** No region label, no picture tile, no `Edit` after the Booking Team's names. The four facts and the four costs stay.

**Menus now.** Lead: `Duplicate Itinerary` · `Copy to Builder`. Option: `Make this the lead` · `Duplicate Itinerary` · `Copy to Builder`. Proposal: `Copy to Builder`.

**Statuses in the sample:** Quoted, Confirmed, Cancelled, and the count of stays not confirmed. Provisional hold is parked.

**The side menu count** is the active lead and options only.

**The sample switch** is not on the page. The client with no opportunities opens at the address ending `?client=empty`.

**A past opportunity** has no handles; its lead keeps the tag and the strip.

**Sample content**, in this order in the side menu (the first shows on arrival):

1. **Claire Whitman Japan** (Rest of World)
   - Lead: Japan for Christmas · Dec 18 – Dec 30, 2027 · 12 Nights · Aman Tokyo, Hoshinoya Kyoto, Park Hyatt Niseko · **Confirmed** · 881204 · 2 Adults, 2 Children · team Test agent Three, Test agent Two · 42,300 / 8,460 / 50,760 / invoiced 12,690
     - Proposal under it: Japan for Christmas, with Naoshima · Quoted · adds the stay Benesse House Naoshima; Dec 18, 2027 – Jan 1, 2028; 14 Nights; Sell Price 57,840
   - Option: Japan for Christmas, Tokyo and Kyoto · Dec 18 – Dec 27, 2027 · 9 Nights · Aman Tokyo, Hoshinoya Kyoto · Quoted · 881207 · team Test agent Three · 31,500 / 6,300 / 37,800 / 0
   - Option, a different trip: South Korea in Winter · Dec 19 – Dec 29, 2027 · 10 Nights · Four Seasons Seoul, Park Hyatt Busan · Quoted · 881215 · team Test agent Three · 27,400 / 5,480 / 32,880 / 0
2. **Claire Whitman Italy** (Rest of World): one lead, Italian Lakes and Amalfi · Jun 5 – Jun 16, 2027 · 11 Nights · Grand Hotel Tremezzo, Hotel Splendido (not confirmed), Le Sirenuse, Hotel de Russie · **1 of 4 stays not confirmed** · 902118 · 2 Adults · team Test agent Two · 38,900 / 7,780 / 46,680 / invoiced 11,670
3. **Claire Whitman Botswana**: lead Botswana Adventure, **Quoted**, no proposal; options Botswana Adventure with Victoria Falls (Quoted) and Botswana Adventure, shorter stay (Quoted); Botswana Adventure, first draft is inactive (faded, last in the list). Other details as above.
4. **August 2027 Rwanda, South Africa, Seychelles**: as above.

Past: as above; Cape Town's cancelled itinerary is in its list, faded.

**Done looks like, added:** no heading above the cards; the eye fades a card in place and brings it back; no "Inactive" section anywhere; a proposal card has no dates, facts or costs; no region word, picture tile or Booking Team `Edit` on any card; the page opens on Claire Whitman Japan.

## UX round 1 of 2026-12-08 (this section wins over anything above it)

Owner's decision of 2026-12-08 (F-30). A change list: only what is named here changes.

| # | Where | Element | Property | From → to | Who |
|---|---|---|---|---|---|
| 1 | Every card and the proposal card, top right | Edit Itinerary | kind of button | soft button with pencil and the words "Edit Itinerary" → round icon button with the pencil (Button `icon` variant, Icon `edit`), the same size as the eye and the three dots; order stays status, eye, edit, three dots | builder |
| 1a | same | Edit Itinerary | name for screen readers and on hover | "Edit Itinerary" → "Edit [itinerary name]" | builder |
| 2a | Faded (inactive) lead and option cards | word after the name | none → "Inactive" (the card's existing `inactiveLabel`) | builder |
| 2b | Side menu, each opportunity's count line | words | "3 itineraries" → "3 itineraries · 1 inactive" when at least one is inactive; unchanged when none is | builder |
| 2c | Card three-dot menu on a past opportunity's cards and on a cancelled itinerary | "Make this the lead" | offered → not offered | builder |
| 2d | Changelog panel, window narrower than 1440 px | placement | pushes the cards narrower → lies over the page's right side; at 1440 px and wider unchanged | builder |
| 3 | Opportunity with no changelog entries | changelog rail | shown → not shown | builder |
| 4 | Card and opportunity three-dot menus | casing of actions | mixed → Title Case: "Make This the Lead", "Duplicate Itinerary", "Copy to Builder", "Rename", "Delete" (lead's judgment; owner may overrule) | builder |
| 5 | Faded card with a status | status dot colour | turns sand → keeps its own tone (red for Cancelled, green, amber) | system keeper |
| 6 | Any unavailable round icon button | icon colour | same as an available one (#928272) → visibly lighter, from an existing token | system keeper |
| 7 | New Opportunity window (Dialog), top right | close control | the word "Close" → round icon button with the cross (Icon `close`), accessible name "Close" | system keeper |
| 8 | Every icon-only button on the page (eye, edit, three dots, chevrons, close, handle if it is a Button) | hover name | none → the browser's own plain tip, same words as the accessible name (Button gains a `title` pass-through) | system keeper adds it, builder uses it |

Left alone on purpose: everything else on the page, including the audit's items 8 to 16 (changelog format, Current/Past, Recent Activity, Import Booking, card height, group headings, past-opportunity buttons).

## Proof sheet

Added by the lead from the verifier's report once the build is checked.

### Proof sheet: UX round 1 of 2026-12-08 (verifier, three passes; the last one on screen)

24 pass · 2 fail · 2 not checked. Built: rows 1, 1a, 2a, 2c, 3, 4, 5, 6, 7 and row 8 except the handle. Held for the owner: rows 2b, 2d, the handle's hover tip.

- Pass, seen on screen at 1440 x 900 and 1280 x 800: rows 1, 1a, 2a, 2c, 3, 4, 5, 6, 7, 8 on every card kind (lead, option, proposal, faded, cancelled, past, new empty opportunity, ?client=empty); layout (three 32 px buttons in line, "Inactive" beside "Lead", no sideways scrollbar); keyboard walk of one card, a menu and the New Opportunity window with visible focus; copy; no raw values; tsc and lint; contrast figures from tokens; held rows unchanged.
- Fail 7c: the three round buttons are 4 px apart, so their 44 px press areas overlap; pressing the last 2 px of the eye opens Edit (ItineraryCard.css line 303). Owner to choose the gap.
- Fail 7d, not caused by this round: at 200% the opportunity header buttons are cut off (already O-81).
- Not checked: a full before-and-after of the rest of the page (no earlier copy); feel on a real device; a screen reader; real browser zoom.

## UX round 1, addition of 2026-12-08: Recent Activity folds (this section wins over anything above it)

Ledger F-31. Decision of 2026-12-08.

| Row | Where | Element | Property | From → to |
|---|---|---|---|---|
| 9a | Side menu, Recent Activity box | Heading "Recent Activity" | Behaviour | plain heading → the whole heading row is a button that folds and unfolds the events; a small down arrow sits at the right end of the row and turns when open, as in Group/Foldable. Same serif type, size and colour as now. Keyboard: Tab reaches it, Enter or Space folds. `aria-expanded` and `aria-controls` set. |
| 9b | Same | The three events | Visibility | always shown → shown when open, removed from the page (not reachable) when folded |
| 9c | Same | Start state | | open |
| 9d | Same | The box when folded | | outline, corners and padding unchanged; holds only the heading row |
| 9e | Side menu | Opportunity list above | Height | grows into the space the folded box frees; nothing else moves |

Left alone: the events' content and look, the box's outline and padding, everything else on the page. The fold is not remembered after a reload.

## Proof sheet: Recent Activity fold, 2026-12-08

Verifier, on the running page at 1440 × 900 and 1280 × 800: 16 pass · 0 fail · 3 not checked (screen reader, real browser zoom, feel on a real device). Starts open; pressing the heading folds and unfolds; folded box 50.3 px with 14.8 px above and below the heading; the list area grows by the 171.6 px freed and nothing else moves; Tab, Enter and Space work with the focus ring whole; press area 44 px. Finding: hover shows only the hand pointer.

## Thumbnails and the full proposal card, 2026-12-08 (this section wins over anything above it)

Ledger F-32 and F-33. Decisions of 2026-12-08.

| Row | Where | Element | Property | From → to |
|---|---|---|---|---|
| 10a | Every itinerary card (lead, option, proposal; active, inactive, cancelled) | Picture thumbnail | Presence | none → a picture at the left of the card's top part, before the name |
| 10b | Same | Thumbnail | Shape and size | wide, about 9 : 5, as on today's client page (about 180 × 100 px there); tall enough to span the name and the lines under it (dates, places); corner radius `--radius-tile`; the picture fills and is cropped, never stretched. The exact size is the system keeper's, from existing tokens where possible |
| 10c | Same | Thumbnail | Content | a SAMPLE stock photo per itinerary from `app/public/sample/` (see `CREDITS.md` there); empty `alt` (decorative: the name is beside it) |
| 10d | Inactive or cancelled card | Thumbnail | Look | faded with the card |
| 10e | Dragged card (the bar that follows the pointer) | Thumbnail | | builder keeps today's dragged bar as it is; no thumbnail needed there |
| 11a | Proposal card | Content | slim (name, tag, status, changes table, Edit, More) → a full itinerary card: thumbnail, name, "Proposal" tag, dates, places, status, eye, Edit, More, the facts (Booking Reference, Travelers, Nights, Booking Team) and the Cost Summary, each its own values |
| 11b | Proposal card | Table "Changes from [parent]" | Place | under the name → at the foot of the card, under the facts and costs |
| 11c | Proposal card | Eye | none → its own eye; it makes only the proposal inactive ("Inactive" word, faded). Making the parent inactive no longer fades the proposal |
| 11d | Proposal card | Indent, bent joining line, no handle, moves with its parent | | unchanged |
| 11e | Sample data | Each proposal | | gets its own SAMPLE booking reference, dates, places, travelers, nights, team and costs, consistent with its changes table (the new Sell Price in the table equals the card's Sell Price) |
| 11f | Side menu count line | | | unchanged |

Left alone: how a proposal becomes the lead; the handle; everything not named.

| Row | Where | Element | Property | From → to |
|---|---|---|---|---|
| 9c (amended 2026-12-08, F-34) | Side menu, Recent Activity box | Start state | | open → folded, on every load |

## Top bar, 2026-12-08 (this section wins over anything above it)

Ledger F-35. Decision of 2026-12-08. Reference: the owner's capture of today's bar.

| Row | Where | Element | Property | From → to |
|---|---|---|---|---|
| 12a | Top of the client page, above the client header | Top bar | Presence | none → a full-width bar, edge to edge, about 64 px high, dark green (`--color-dark-green` family), white content |
| 12b | Bar, left | Menu icon button, then the logo | | menu icon (lines); the itrvl logo the owner sent on 2026-12-08, in white (`itrvl-logo-white.png`), about 40 px high; alt text "itrvl" |
| 12c | Bar, right, in this order | "Masquerade" button with its icon; round light search button; client button "Client: Claire Whitman"; "CLIENT DETAILS" block | | Masquerade and the client button: grey-green fill on the dark bar, white words, rounded; search: round, light fill, dark icon; CLIENT DETAILS: an orange (`--color-orange`) block the full height of the bar at its right end, a people icon above small capitals underlined words |
| 12d | Every control in the bar | Behaviour | | can be focused and pressed; does nothing (placeholder). No notice needed |
| 12e | Page layout | Height | | the page below the bar gets shorter by the bar's height; nothing else moves. The page's own "Client Details" button stays |

## Proposal colours and folding changes, 2026-12-08 (this section wins over anything above it)

Ledger F-36. Decision of 2026-12-08.

| Row | Where | Element | Property | From → to |
|---|---|---|---|---|
| 13a | Proposal card | Card fill, facts panel, Cost Summary panel | Colour | page-colour card with white panels → the same as an option card: white card, sand panels. Outline, indent, bent line, "Proposal" tag unchanged |
| 13b | Proposal card, foot | "Changes from [parent]" | Behaviour | heading with the table always shown → the heading row is a button (FoldToggle, small arrow at the right end of the row) that shows and hides the table; `aria-expanded`, `aria-controls` |
| 13c | Same | Start state | | folded, on every load, for every proposal. Each proposal folds on its own |

## Round 1 leftovers and brief samples, 2026-12-08 (this section wins over anything above it)

Decisions of 2026-12-08. Rows 2b and 2d of "UX round 1" are released as written there, with these answers: 2b reads "1 inactive" alone when every itinerary is inactive, and a cancelled itinerary is not counted as inactive; 2d may carry the one width figure (1440 px) in the page's stylesheet, the panel has a shadow from an existing token, and a notice sits above it.

| Row | Where | Element | Property | From → to |
|---|---|---|---|---|
| 14a | Every card | The handle | Hover name | none → "Move" |
| 14b | Every card | Eye, pencil, three dots | Gap | 4 px → 12 px (`--space-3`), in ItineraryCard (system keeper) |
| 15a | Sample, Japan opportunity | Itineraries | | lead, its proposal, two options → the same plus one canceled itinerary (status Cancelled, SAMPLE), drawn as the existing cancelled card, last in the list |
| 15b | Sample, another current opportunity whose lead is confirmed | Proposals | | none → two open proposals under its lead, each a full itinerary with its own SAMPLE values and a changes table that agrees with them |

## Proof sheet: page changes of 2026-12-08 (rows 2b, 2d, 9c, 10a to 15b)

Verifier, on the running page at 1440 × 900, 1280 × 800 and 1439 wide: 18 pass · 2 fail · 6 not checked.
Fail 9b: below 1440 px the open changelog covers 19 controls (Share Client Portal, the opportunity's three dots, every card's status, eye, pencil and three dots) and Tab still reaches them, with focus hidden under the panel. Fail 14a: white on the orange Client Details block is 2.81 : 1, as on the live bar.
Pass: top bar (64 px, five controls, no page scroll), thumbnails on all 18 cards (180 × 100; Italy lead 155.5 × 86.4 at 1440 with the changelog open), full proposal card with its own eye, folded changes on all three proposals, two proposals under the Rwanda lead, Japan's five cards, Recent Activity folded on load, count lines, 12 px button gap with no overlap, "Move" on handles, dragging, keyboard order, 200% text on the bar and a card, tsc and lint.
Not checked: which build each change came from, the middle of a drag, screen reader, real browser zoom, logo on a sharp screen, real device.

## After the proof sheet, 2026-12-08 (this section wins over anything above it)

Decision of 2026-12-08 (O-93).

| Row | Where | Element | Property | From → to |
|---|---|---|---|---|
| 16a | Changelog panel, window narrower than 1440 px, open | Behaviour | | stays open while focus goes under it → folds by itself when keyboard focus moves to, or a press lands on, a control outside the panel that it covers; so focus is never hidden under it. At 1440 px and wider unchanged |
| 16b | A cancelled itinerary | Becoming the lead | | possible by dragging its handle to the top or by the arrow keys → not possible: it cannot be moved to the top place. Its handle otherwise stays as it is |
| 16c | Sample photos | | | several cards in one opportunity share a picture → no two cards in the same opportunity share one (new files in `app/public/sample/`, credits added) |
| 17a | Client page, the three columns (side menu, cards, changelog strip or panel) | Gap between columns | 16 px (`--space-4`) → 32 px (`--space-8`, new token, owner 2026-12-08). The cards get 32 px narrower in total; nothing else moves. Below 1440 px the overlaid changelog keeps its own placement |

## Proposal handle and outside line, 2026-12-09 (trial, page only; this section wins over anything above it)

Ledger F-39. Decision of 2026-12-09. Built in `app/` only, as page overrides; the design system is not changed until the owner confirms. Not verified, at the owner's word.

| Row | Where | Element | Property | From → to |
|---|---|---|---|---|
| 18a | Proposal card | Handle | none → a handle strip on its left, the same as an option's (sand strip, grip, hover name "Move"); the card at the same left edge and full width as other cards (indent removed) |
| 18b | Proposal card | Line to its parent | bent line inside the indent → a line in the column gap to the left of the cards, running down along their left edge from the parent's middle-left to the proposal's middle-left, with short ticks into each card's edge; for two proposals the line runs on to the second |
| 18c | Proposal handle | Behaviour | none → dragged to the top it becomes the lead (its parent becomes an option, notice and Undo as for any new lead); dropped anywhere else it returns under its parent; arrow keys the same |
