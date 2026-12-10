Status: built
Flow step: Map 02 steps 2.1 to 2.8 (Work inside an opportunity)
Wireframe: v4/01-client-opportunities.html (nearest; as spec 002, this departs from it)

# Spec 004: the client page after the call of 2026-12-10

Changes to the page that spec 002 built, from ledger F-47 to F-54. Only what is named here changes. Lines marked **LEAD'S JUDGMENT** are not the owner's choice; the owner can overrule any of them. Questions the owner must answer before approval are at the end.

## What to build

### 1. The itinerary card, cleaned up (F-47 to F-50)

- **1a. Top line:** picture, name, tags, status, eye, Edit, More: as now.
- **1b. Booking Reference** leaves the facts panel and sits as a chip on the top right corner of the picture, like the builder's cards (F-48). Look waits on the client's screenshot (O-99). A proposal shows its own booking reference, as decided 2026-12-08.
- **1c. Dates line:** the dates, then the nights on the same line, for example `12–24 Mar 2027 · 12 nights` (F-49). **LEAD'S JUDGMENT** on the separator.
- **1d. Travelers** on its own line under the dates (F-49).
- **1e. The facts panel** keeps only the people: Assigned Booking Team (see 3).
- **1f. Cost Summary folds** (F-50; decision 2026-12-10). An accordion inside the existing Cost Summary panel, like the proposal's Changes section. Folded, the panel's heading row reads `Cost Summary` with one figure at its right: `Sell Price $X` or `Invoiced $X`, Sell Price while the itinerary has no invoiced amount, Invoiced once it has one (decision 2026-12-10). A small arrow folds and opens it; opened, the full summary (Supplier Cost, My Margin, Sell Price, Invoiced). Starts folded on every load; each card folds on its own (lead's judgment, as the Changes section).

### 2. The client header (F-51, F-52)

- **2a.** The Client Details button on the right of the header is removed. The top bar's orange CLIENT DETAILS block is not touched and still opens Client Details (decision 2026-12-10). In the header: An edit icon button sits right after the client's name; it opens the Client Details subpage (spec 003).
- **2b.** An edit icon button sits after the Assigned Agent's name. It opens a small dialog: title, one dropdown of agents (SAMPLE names), Cancel and Save. Save changes the name in the header; Cancel leaves it.

### 3. Agent roles on the card (F-53)

- Each itinerary card shows two separate roles: **Assigned Agent** (one person, always present) and **Booking Team** (one or more names, such as an ops person). The same person may appear in both. The client header keeps the client's Assigned Agent.
- Sample data gains an agent per itinerary; at least one itinerary's agent differs from the client's, and one has an ops person on its booking team. SAMPLE.

### 3b. Branch mark on a proposal (F-57)

- On a proposal card, the heading of its folding "Changes from [parent's name]" part gets a branching icon before the label, for example: [branch icon] `Changes from Japan for Christmas`. Nothing else in that part changes; it still folds as now.
- The proposal is still drawn under its parent with its line.

### 4. Polish pass (F-54)

Spacing, alignment and type on the card and header after the changes above, inside existing tokens. The lead lists every polish change in the change receipt.

### 5. Facts box removed (F-58, decision 2026-12-10)

- The facts box leaves the card. Assigned Agent leaves the card; the client header's Assigned Agent stands for all itineraries. The itineraries' own agents leave the sample data.
- Booking Team gets its own line under the places line (after dates and travelers), with its names; when empty, `None yet` and the Edit text button, as built.
- This replaces section 3 and row 1e.

### 6. Unconfirmed stay (F-59, decision 2026-12-10)

- On the stays line, an unconfirmed stay shows no "Not confirmed" chip. Its name is drawn in a lighter colour (not opacity), followed by a small yellow warning-triangle icon. Hidden words for screen readers: "not confirmed".
- Needs a new `warning` icon (system keeper).

### 7. Layout and card polish from the preview (F-61 to F-64, decisions 2026-12-10)

- 7a. The opened opportunity has no maximum width: it fills the middle column.
- 7b. The gap between the three columns is 48 px (`--space-12`), up from 32.
- 7c. The card's picture grows to the height of the text beside it, 180 px wide (design system).
- 7d. The folded Cost Summary figure is set like its "Cost Summary" title (design system).

### 8. Card head as one row (F-65)

- 8a. Top row: name and tag left; status, eye, Edit, More right; one row, centred on the name. Under it, stacked rows: dates, travelers, places, Booking Team, evenly spaced. The status group never drops under the stays.

## Components used

ItineraryCard (changed: booking chip, dates line, travelers line, Booking Team line, folding Cost Summary, unconfirmed stay mark; no facts box) · Tag (booking chip, provisional) · FoldToggle · Icon `edit`, `branch`, `warning` (added 2026-12-10) · token `--color-icon-warning` (added) · Button · Dialog · Field (select) · Status (unchanged).

No new component expected. If the booking chip on the picture needs a new variant, the builder stops and reports it.

## Copy

- `Sell Price $X` · `Invoiced $X` (folded chip) · `12 nights` / `1 night`
- Edit buttons' hidden labels: `Edit client details` · `Change assigned agent`
- Dialog: title `Change Assigned Agent`, field `Agent`, buttons `Cancel` · `Save`. **LEAD'S JUDGMENT**, for the copy reviewer.
- Booking Team line: `Booking Team` · `None yet` (no facts box, section 5)

## States and edge cases

- No invoiced amount → Sell Price shown; invoiced amount of 0 counts as none. **LEAD'S JUDGMENT**
- No sell price yet → chip reads `Cost Summary` with no figure. **LEAD'S JUDGMENT**
- Booking Team empty → `None yet` with the Edit text button.
- Cancelled card: chip and fold work; eye stays off (decision 2026-12-10).
- Agent dialog: Save is off until a different agent is picked; Escape closes as Cancel.

## Out of scope

status chip look (O-102); the proposal line (O-102); favourites and ordering (O-100); moving itineraries between opportunities (O-101); the top bar.

## Done looks like

A card shows, top to bottom: picture with the booking chip, name and status, dates with nights, travelers, Booking Team, and a folded cost chip with the right figure. Pressing the chip opens the full summary. The header has no Client Details button; both edit icons work as described.

## Questions for the owner

Answered 2026-12-10: Q1 the header button becomes the edit icon, the top bar is untouched; Q2 accordion inside the panel; Q4 two roles; Q5 branch icon added. Q3 falls away with Q2; Q6 sell price until there is an invoiced amount.

No questions left. The spec waits for the owner's approval.

## Proof sheet

Added after the build is checked.
