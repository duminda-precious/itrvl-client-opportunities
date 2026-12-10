Status: approved
Flow step: Map 01 steps 1.1, 1.3 to 1.7, 1.9, 1.22 (See a client's trips); Map 02 steps 2.1 to 2.6, 2.8, 2.15, 2.26 (Work inside an opportunity)
Wireframe: v2/01-client-opportunities.html

# Spec 001: the client page with its opportunities

The first piece of the prototype: the client page as it looks on arrival, with nothing yet changed by the agent. It shows and it switches. Every action that changes something (a new lead, inactive, rename, a new opportunity, a copy, a change of agent) is a later spec.

Lines marked **PROPOSED** are not yet the owner's choice. They come from the copy review (O-41, O-42) or are the lead's wording. Approving this spec approves them. The owner approved this spec, and with it every PROPOSED line, on 2026-11-27.

## What to build

One page, drawn for 1440 px wide, in two columns.

**Above the columns**

- The client header: the client's name, and the email address under it. No "Email:" word and no "Client Details" link above the name.
- Two tabs: Opportunities (current) and Client Details. Client Details is not built; see Out of scope.

**Left column, 360 px: the list**

- The heading "Opportunities" with the button New Opportunity beside it.
- One line of help under the heading.
- A group "Current (2)", open, with one row per opportunity, the soonest trip first.
- A group "Past (2)", folded on arrival. Pressing its heading opens and folds it.
- Each row shows: the opportunity's name; the lead itinerary's travel dates; the lead's status and Sell Price; the Assigned Agent and the number of itineraries.
- The row of the opportunity that is showing on the right carries the word "Showing" and the showing look.
- Pressing a row shows that opportunity on the right. The list does not move.
- Under the list: Recent Activity, as the client's page has it today.

**Right column: the opportunity that is showing**

On arrival this is the first current opportunity.

- Its name, with the word Current or Past beside it.
- "Assigned Agent" in the caption style, beside the agent's name on one line, with no colon. The name opens a list of agents with the current one marked. Choosing another does nothing yet (spec to come).
- Its actions: Build New Itinerary, Import Booking, Share Client Portal, and a More menu holding Rename and Delete. Delete is shown as unavailable, with its reason.
- The lead itinerary as a full card: the word Lead, its name, dates, places stayed, its facts (Status, Booking Reference, Travelers, Nights, Booking Agent), the Cost Summary (Supplier Cost, My Margin, Sell Price, Invoiced), the button Edit Itinerary and a More menu.
- Beside the lead card, the dashed "kept room" box.
- "Other itineraries (n)": each other active itinerary as a short row with the word Active, its name, dates, nights, status and Sell Price, Edit Itinerary, a More menu, and a fold that shows the rest of its facts.
- "Inactive (n)": folded on arrival; the same short rows with the word Inactive.
- An opportunity with only a lead shows no "Other itineraries" and no "Inactive" group.

**Button looks and heading sizes** (decision 2026-11-27)

- Build New Itinerary is the one primary button on the page. New Opportunity, Import Booking and Share Client Portal are outline buttons. Edit Itinerary is a text button. Every More is an outline button. The agent's name is a text button.
- The client's name and the opened opportunity's name are serif 24. "Opportunities" and "Recent Activity" are serif 19.

**Folds are remembered.** During a visit, each opportunity keeps its folds as they were left: if Inactive or a row's details were opened, they are still open when the agent comes back to that opportunity.

**What works in this spec:** pressing a row in the list; opening and folding Past, Inactive and each row's details; opening and closing every menu, by mouse and by keyboard. Nothing else is wired. A menu item or button that belongs to a later spec is drawn, and pressing it only closes its menu or does nothing.

## Components used

All from `design-system/components/`, with tokens from `design-system/tokens.css`. The four page layout tokens set the page width, gutter, list column and kept-room column.

| Part | Component |
|---|---|
| Tabs | Tabs |
| The list and its rows | OpportunityList, OpportunityRow |
| Current, Past, Other itineraries, Inactive | Group |
| Lead card | ItineraryCard |
| Short rows | ItineraryRows, ItineraryRow |
| Names and values | Facts |
| Lead, Active, Inactive, Current, Past, Showing | Label |
| Booking status | Status |
| More menus, the agent list | Menu (`actions` and `pick`) |
| Buttons | Button |
| Kept room | KeptRoom |

**Missing**, for the owner to decide before the build:

1. **The client header and the white panel around the opened opportunity and around Recent Activity.** No component exists. PROPOSED: the builder makes them as parts of this page inside `app/`, from existing tokens only, with no new design-system component.
2. **The top bar** (wireframe: "Top bar as today, not wired"). No component, and its 56 px height has no token. PROPOSED: left out of the prototype for now.
3. **Icons.** The decision of 2026-11-27 adds Material Outlined icons "at the build", which means installing a package. PROPOSED: spec 001 is built without icons, and icons come in as one small spec of their own once the owner agrees to the install.
4. **The page background.** `app/src/index.css` sets white where the sheet's page colour is `--color-surface-page`. PROPOSED: the builder changes that one line in this spec.

## Copy

Buttons and tabs are in Title Case (decision 2026-11-27). Menu actions keep the decided sentence-case wording. Labels marked "client's" are from the client's page today. Everything else is sample content.

**Page**

- Tabs: `Opportunities` · `Client Details`
- Heading: `Opportunities`
- Button: `New Opportunity` (PROPOSED: kept as drawn)
- Help line: `Travel dates, status and Sell Price are the lead itinerary's.`
- Groups: `Current` · `Past`, each with its count drawn as a badge (`2`), without brackets
- The showing row: `Showing`
- Row lines, for example: `Claire Whitman Botswana` / `12 Mar to 22 Mar 2027` / `Quoted` and `Sell Price $30,450` as two items, without a comma / `Test agent Two, 4 itineraries`
- `Recent Activity` (client's) / `Client logged in` / `2 Nov 2026 at 1:09 PM` (PROPOSED: today's page writes "11/2 at 1:09:00PM") / `IP Address: 127.0.0.1`

**The opened opportunity**

- Beside its name: `Current` or `Past`
- `Assigned Agent` (decided), then the agent's name
- In the agent list, the current agent: `Test agent Two` with `Current` (PROPOSED: was "(assigned now)")
- Buttons (client's): `Build New Itinerary` · `Import Booking` · `Share Client Portal`
- `More`. Its name for a screen reader: `More actions for [opportunity name]` (PROPOSED, lead's wording)
- In it: `Rename` · `Delete`
- Under Delete, unavailable: `Not available: this opportunity holds itineraries. Only an empty opportunity can be deleted.`

**Itineraries**

- Labels: `Lead` · `Active` · `Inactive`
- Fact names (client's): `Status` · `Booking Reference` · `Travelers` · `Nights` · `Booking Agent` · `Cost Summary` · `Supplier Cost` · `My Margin` · `Sell Price` · `Invoiced`. The name sits above the value (decision 2026-11-27).
- Button (client's): `Edit Itinerary`
- `More`. Its name for a screen reader: `More actions for [itinerary name]` (PROPOSED, lead's wording)
- In the lead's menu: `Make inactive` · `Duplicate Itinerary` · `Copy to Builder`
- In an active itinerary's menu: `Make this the lead` · `Make inactive` · `Duplicate Itinerary` · `Copy to Builder`
- In an inactive itinerary's menu: `Make active` · `Duplicate Itinerary` · `Copy to Builder`. A cancelled one has no `Make active`, as drawn.
- Group headings: `Other itineraries` (PROPOSED: was "Other versions") · `Inactive`, each with its count drawn as a badge, without brackets
- The fold on a short row: `Show Details` / `Hide Details` (PROPOSED: was "All facts")
- Kept-room box: `Room kept for what comes next.` This is scaffolding for the prototype, not product copy (PROPOSED).

**Formats:** dates as `12 Mar to 22 Mar 2027`; money as `$30,450`, no cents; nights as `10 Nights`, `1 Night`.

**Sample content.** The client, the four opportunities and their itineraries are exactly those on the wireframe page: Claire Whitman Botswana (4 itineraries), August 2027 Rwanda, South Africa, Seychelles (1), Claire Whitman Cape Town (3), March 2020 Botswana (1), with the names, dates, places, references and prices drawn there. They live in one data file in `app/`, marked `SAMPLE` at its top. PROPOSED: the page carries one small line at its foot, `SAMPLE content: names, dates and prices are examples.`, in place of the wireframe's tag beside each item.

## States and edge cases

Built in this spec:

- A current opportunity with other itineraries and an inactive one (Claire Whitman Botswana).
- A current opportunity with only a lead (August 2027 Rwanda, South Africa, Seychelles).
- A past opportunity showing, reached by opening Past (both past ones).
- Past folded and open; Inactive folded and open; a short row's details folded and open.
- Every menu closed and open; Delete unavailable with its reason.
- A long opportunity name wraps inside the list row; it is not cut off.
- Keyboard: every row, fold, menu and button can be reached and worked with the keyboard, with a visible focus mark. Esc closes an open menu.

Not in this spec, each a spec to come: loading (1.2); the list failing to load (1.16); a client with no opportunities (1.10); a client with only past opportunities (1.11); a client with one opportunity (1.12, 1.13); a new, empty opportunity (4.14).

## Out of scope

- Every action that changes something: New Opportunity, Rename, Delete, changing the Assigned Agent, Make this the lead, Make inactive, Make active, Duplicate Itinerary.
- Everything that leaves the page: Build New Itinerary, Import Booking, Share Client Portal, Edit Itinerary, Copy to Builder, and the Client Details tab.
- Notices and Undo.
- The top bar, icons, and motion.
- Any screen width other than 1440 px.
- The wireframe's grey note strip and its "Go to" links.

## Done looks like

- At 1440 px the page matches the layout of `v2/01-client-opportunities.html`: list on the left, the first current opportunity on the right, the lead as a card with the kept-room box beside it, the other itineraries as short rows.
- Pressing each of the four rows shows that opportunity, and the "Showing" mark moves with it.
- Past and Inactive start folded and open on a press.
- Every word on the screen is in the Copy section above, word for word.
- No raw colour, size or duration in the page's files: tokens and design-system components only.
- The type check and lint pass.

## Proof sheet

Added by the lead from the verifier's report once the build is checked.
