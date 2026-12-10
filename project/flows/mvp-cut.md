# MVP cut (proposed)

Which steps of maps 01 to 07 are in the first working wireframe, and which are out, each with its reason. Written 2026-11-27 by the flow designer. **This is a proposal. The owner decides the cut, together with the maps, at the Flow gate.**

## What the cut is measured against

- **There is no delivery date.** The brief says so: "No delivery date is set in any source" (`project/brief.md`, blank 8; fact #34). The client's 10 December milestone is for the builder's MVP, not for this page (fact #132), and the walkthrough tags this piece "Next release" (fact #37).
- **The yardstick is the owner's stated priority:** "To deliver first: a working wireframe; visual polish comes later" (brief blank 8; decision 2026-11-27). And what the client asked for back: "rough is fine. Flows and the key screens or states. Show two directions where there's a real choice" (fact #6).
- So a step is **in** when the wireframe cannot tell the story of brief flows 1 to 4 and 6 without it, or when leaving it out would leave a person stuck. A step is **out** when it is a behaviour for the build and not a screen, when it depends on an answer only the client has, or when it is rare enough to wait.
- **Nothing that is out is dropped.** Every out line stays in its map and in this list, and goes into the first build spec that touches it.

## What the cut assumes

Unknown steps are drawn as the pick written beside each one in its map, and labelled in the wireframe as a pick, so the owner can overrule it. If the owner chooses another direction, the lines marked "pick" below change with it. The ones that would change the most:

| If the owner chooses | Then |
|---|---|
| UN-02, direction B or C (a manual close) | 5.21 and 5.22 come in, with a confirmation and a "closed" word on the row |
| UN-11, direction C (make inactive is not on this page) | 2.9, 2.10 and 3.9 go out |
| UN-21, direction A (no delete) | 5.24 and 5.25 go out, and an opportunity made by mistake has no way out (DE-04) |
| UN-24, direction B (copies start only in Edit Itinerary) | 6.1 and 6.2 go out; only the arrival of a copy is drawn |
| UN-06, direction A (New Opportunity only) | The empty state in 1.10 has one action, not two |

## The cut in short

**In:** the client page with its list of opportunities in two groups; the row at a glance; one opportunity opened, with its lead, its other versions and its inactive ones; the four actions that moved, as far as the click; changing the lead, with its confirmation, cancel, one failure and Undo; creating an opportunity in the small dialog; renaming it; changing its Assigned Agent; deleting an empty one; the arrival of a copy; and the states that keep a person from being stuck: a client with no opportunities, a client with only past ones, an opportunity with no itineraries, an opportunity with one itinerary, one loading state and one failed load.

**Out, and listed:** the builder's set-up pick (brief flow 5, O-17); change proposals and the summary of what changed; dragging; a manual close and reopen; "Create And Add Another"; clashes between two agents; a lost connection; permission variants; long lists; the rarer lead cases (a cancelled lead, an opportunity with only inactive itineraries); every second and third drawing of the same failure; and anything that is a rule for the build with no screen of its own.

**About 18 page states** come out of the In lines, many of them the same page with different sample data.

## Map 01. See a client's trips

| # | Step | Cut | Reason |
|---|---|---|---|
| 1.1 | Arrive at the client page | In | The start of every journey |
| 1.2 | Loading | In | One state, drawn once. The brief's own format asks for "key screens or states" |
| 1.3 | The list tab is showing | In, pick | Named as the owner settles UN-05 |
| 1.4 | Two groups: Current, then Past | In, pick | Decided 2026-11-27. Sample data is sorted by the pick in UN-01 |
| 1.5 | Each row at a glance | In, pick | The centre of brief flow 1. Drawn with the facts picked in UN-04 |
| 1.6 | Open an opportunity | In | The step every other journey needs. How it opens is what the wireframe versions should differ in |
| 1.7 | The Past group | In, pick | Part of the decided two-group list. Drawn as picked in UN-03 |
| 1.8 | Client Details tab and back | Out | The tab label is drawn; the tab's content is unchanged and not redrawn. Outside the layer being designed |
| 1.9 | Recent Activity | In | As a block, unchanged, because it shares the page and affects the layout. No new behaviour (UN-26 pick) |
| 1.10 | No opportunities yet | In, pick | The brief: "Starts with a client who has no trips yet." Also the way out of DE-06 |
| 1.11 | Nothing current, some past | In | Named in the task; a page that looks empty when it is not |
| 1.12 | Nothing past | In | Costs nothing: the group is simply not there |
| 1.13 | Exactly one opportunity | In | The most common state for a new client |
| 1.14 | A row with no itineraries | In | It is what a new opportunity looks like the moment it is created (4.6) |
| 1.15 | It moved to Past by itself | Out | A rule, not a screen. Shown well enough by sample data |
| 1.16 | The list does not load | In | The one page-level failure, drawn once |
| 1.17 | The client can't be opened | Out | A single message on an existing app pattern; goes to the build spec |
| 1.18 | The connection drops | Out | A build behaviour (7.4) |
| 1.19 | A long list | Out | Sample data stays short. "Show all" goes to the build spec |
| 1.20 | Coming back to the page | Out | A build behaviour (7.7); a wireframe page can't show it |
| 1.21 | How today's itineraries were grouped | Out | Not a screen. A question for the client (UN-25, DE-03) |
| 1.22 | New Opportunity, next to the heading | In | The entry to brief flow 4 |

## Map 02. Work inside an opportunity

| # | Step | Cut | Reason |
|---|---|---|---|
| 2.1 | Open the opportunity | In | Brief flow 2 |
| 2.2 | The opportunity's heading | In, pick | Where the four moved actions live. The client header is drawn as picked in UN-07 |
| 2.3 | The lead, first | In | Decided 2026-11-27 |
| 2.4 | The other active itineraries | In, pick | "The other versions" in brief flow 2. Order as picked in UN-12 |
| 2.5 | Inactive itineraries, kept apart | In | The third state the brief names (fact #12) |
| 2.6 | What each itinerary shows | In, pick | Today's card facts, with sample numbers. Status as a word (UN-13 pick) |
| 2.7 | Edit Itinerary | In, as a stand-in | The link is drawn and leads to a page that says the journey leaves here |
| 2.8 | The itinerary's menu | In | Where the change of lead starts |
| 2.9 | Make inactive | In, pick | Without it nothing in the wireframe can become inactive. Depends on UN-11 |
| 2.10 | Make active again | In, pick | The way back from 2.9 |
| 2.11 | Build New Itinerary | In, as a stand-in | The button is drawn; pressing it leads to a page that says the journey leaves for the builder |
| 2.12 | Back with a new itinerary | In, by sample data | No screen of its own: an opportunity that holds a new itinerary is the result. The abandoned visit has nothing to draw |
| 2.13 | Import Booking | In, as a stand-in | The button is drawn. What it opens is unknown (UN-09) |
| 2.14 | Share Client Portal | In, as a stand-in | The button is drawn. What it does is unknown (UN-08) |
| 2.15 | Assigned Agent | In | Brief flow 2 |
| 2.16 | Room for what comes next | Out | Outside this project (decision 2026-11-27). Each wireframe version's notes say where the room is |
| 2.17 | No itineraries yet | In | Named in the task; the state a new opportunity starts in |
| 2.18 | One itinerary | In | Named in the task |
| 2.19 | Only inactive itineraries | Out | Rare, and depends on UN-15 |
| 2.20 | The lead is cancelled | Out | The cancellation happens outside this page, and the answer depends on UN-15 and on the client |
| 2.21 | Many versions | Out | Sample data holds three or four itineraries |
| 2.22 | A past opportunity, opened | In, pick | No extra screen under the pick in UN-23: it looks like any other |
| 2.23 | An action here fails | Out here | The failure pattern is drawn once, at 3.6 |
| 2.24 | The itineraries do not load | Out | A second copy of 1.16 |
| 2.25 | Built in the wrong opportunity | Out | No screen. An open item for the client (DE-01) |
| 2.26 | The opportunity's menu | In | Holds Rename and Delete |

## Map 03. Change the lead

| # | Step | Cut | Reason |
|---|---|---|---|
| 3.1 | Start | In | Brief flow 3 |
| 3.2 | The short confirmation | In, pick | Decided 2026-11-27. Wording as picked in UN-14 and UN-17 |
| 3.3 | Working | Out | A build behaviour (7.2) |
| 3.4 | It worked | In | The result of brief flow 3, including the row following the lead |
| 3.5 | Cancel | In | Named in the task |
| 3.6 | It failed | In | Named in the task: "an action that fails". This is the one place the pattern of 7.3 is drawn |
| 3.7 | Someone else changed it first | Out | Real, since agents share clients, but a build behaviour (7.5) |
| 3.8 | The itinerary is inactive | Out | A small variant of 3.2; added once UN-16 is settled |
| 3.9 | The lead is made inactive by hand | In, pick | If 2.9 is in, pressing it on the lead has to do something. Drawn as the pick in UN-15 |
| 3.10 | The lead is cancelled somewhere else | Out | With 2.20 |
| 3.11 | Notice with Undo | In | Cheap to draw, and it is why the other small changes need no confirmation |
| 3.12 | A paid change proposal becomes the lead | Out | Outside this project (decision 2026-11-27). O-25 stays open |
| 3.13 | Dragging | Out | Decision 2026-11-27 |
| 3.14 | One itinerary | In | Nothing to draw: the action is absent in 2.18 |
| 3.15 | The lead of a past opportunity | In, pick | No extra screen (UN-23) |

## Map 04. Start a new opportunity

| # | Step | Cut | Reason |
|---|---|---|---|
| 4.1 | Start | In | Brief flow 4; in scope by the decision of 2026-11-27 |
| 4.2 | The dialog opens | In, pick | Decided 2026-11-27. The starting name as picked in UN-18 |
| 4.3 | Type or edit the name | In | |
| 4.4 | Change the Assigned Agent in the dialog | In | The same list as 5.9; no extra drawing |
| 4.5 | Create | In | |
| 4.6 | Created | In | Where the designer lands is the half of flow 4 the brief does not describe |
| 4.7 | The next step | In | Leads into 2.11 and 2.13 |
| 4.8 | No name | In | One line on the dialog |
| 4.9 | The same name as another | Out | The pick in UN-19 is a note that can wait |
| 4.10 | Cancel | In | Named in the task |
| 4.11 | A click outside the dialog | Out | A build behaviour |
| 4.12 | It failed | Out here | The same pattern as 3.6. The build spec carries the rule that the typed name is kept |
| 4.13 | No connection | Out | A build behaviour (7.4) |
| 4.14 | Created by mistake | In, by 5.24 | The way out is Delete |
| 4.15 | Create And Add Another | Out | Not in the decision carried forward |
| 4.16 | The other way a first opportunity appears | In, by sample data | No screen: an opportunity with a builder-style name is in the sample data |
| 4.17 | A long name | Out | A build behaviour (7.11) |
| 4.18 | Where it sits before it has an itinerary | In | No screen: it is in Current in 4.6 |

## Map 05. Edit and close an opportunity

| # | Step | Cut | Reason |
|---|---|---|---|
| 5.1 | Start renaming | In | Named in the task; walkthrough U01 "Renaming a group" |
| 5.2 | Edit the name | In | |
| 5.3 | Saved | In | |
| 5.4 | Empty name | In | One line |
| 5.5 | Unchanged | Out | Nothing to draw |
| 5.6 | Rename failed | Out here | The pattern of 3.6 |
| 5.7 | The same name as another | Out | With 4.9 |
| 5.8 | The name never changes by itself | In | A rule, no screen |
| 5.9 | Start changing the Assigned Agent | In | Named in the task; brief open item 3 |
| 5.10 | Pick an agent | In, pick | Drawn as picked in UN-20 |
| 5.11 | Saved, with Undo | In | |
| 5.12 | Same agent, or no pick | Out | Nothing to draw |
| 5.13 | The list of agents does not load | Out | A second copy of the failure pattern |
| 5.14 | The change failed | Out here | The pattern of 3.6 |
| 5.15 | A long list | Out | The sample list is today's six agents |
| 5.16 | Always an Assigned Agent | In | A rule, no screen |
| 5.17 | Is the new agent told | Out | A question for the client |
| 5.18 | The Assigned Agent no longer works here | Out | Rare; depends on UN-22 |
| 5.19 | Becomes Past by itself | In, by sample data | The rule is the client's (fact #24) |
| 5.20 | Comes back to Current by itself | Out | A rule, no screen |
| 5.21 | Close by hand | Out, pick | The pick in UN-02 is no manual close in the first wireframe. This is the largest thing left out, and the brief does ask "how a designer closes an opportunity": the owner may well want it in |
| 5.22 | Reopen | Out, pick | With 5.21 |
| 5.23 | A dropped trip stays in Current | Out | No screen. An open item (DE-05) |
| 5.24 | Delete | In, pick | The only way out of an opportunity made by mistake (DE-04). Drawn as picked in UN-21 |
| 5.25 | Delete is not available | In | One menu state, with its reason |
| 5.26 | Is a past opportunity locked | In, pick | No extra screen under the pick in UN-23 |
| 5.27 | Delete failed | Out here | The pattern of 3.6 |

## Map 06. Copy a trip

| # | Step | Cut | Reason |
|---|---|---|---|
| 6.1 | Start a copy | In, pick | Drawn as an item on the itinerary's menu (UN-24). Goes out if copies start only in Edit Itinerary |
| 6.2 | Duplicate, working | Out | A build behaviour (7.2) |
| 6.3 | The copy is in the same opportunity | In, pick | Brief flow 6 |
| 6.4 | The designer sees where it went | In | The one thing brief flow 6 asks for |
| 6.5 | Copy to Builder | In, as a stand-in | A menu item that leads to a page saying the journey leaves for the builder |
| 6.6 | Back with the copy | In, by 6.4 | The same arrival state |
| 6.7 | The copy was started in Edit Itinerary | Out | Starts outside this page |
| 6.8 | Finding the copy later | In | No extra screen: the copy's row says what it is a copy of |
| 6.9 | A copy made from a past opportunity | Out | A question for the client (DE-02) |
| 6.10 | A copy of the lead | In | A rule, visible in 6.3 |
| 6.11 | The copy failed | Out here | The pattern of 3.6 |
| 6.12 | The copy actions are unavailable | Out | Nobody knows when they are unavailable |
| 6.13 | The designer wanted the copy somewhere else | Out | No screen. An open item (DE-01) |
| 6.14 | Pressed twice | Out | A build behaviour (7.2) |
| 6.15 | The builder was left without finishing | Out | Nothing to draw |

## Map 07. Shared states

| # | State | Cut | Reason |
|---|---|---|---|
| 7.1 | Loading the page | In | Drawn once, at 1.2 |
| 7.2 | An action in progress | Out | A build behaviour |
| 7.3 | An action fails | In | Drawn twice only: the page (1.16) and a dialog (3.6) |
| 7.4 | The connection is lost | Out | A build behaviour |
| 7.5 | The page is out of date | Out | A build behaviour. It matters, because agents share clients, and belongs in the first build spec |
| 7.6 | Not allowed | Out, pick | Nothing to draw under the pick in UN-22, apart from 5.25 |
| 7.7 | Leaving and coming back | Out | A build behaviour |
| 7.8 | Dialogs | In | Rules the two drawn dialogs follow; no extra screen |
| 7.9 | Feedback after a change | In | A rule the drawn states follow |
| 7.10 | Undo | In | Drawn where it appears (3.11, 5.11, 5.24) |
| 7.11 | Long names and long lists | Out | A build behaviour |
| 7.12 | Words, not colour | In | A rule every page follows. It is also the only way a grey wireframe can show a status at all |
| 7.13 | Signed out | Out | The app's own pattern |
| 7.14 | Acting as another agent | Out | A question for the client |

## Whole journeys that are out

| What | Why | Where it is kept |
|---|---|---|
| Brief flow 5, "Start a trip in the builder": pick the client, then the opportunity | Decision 2026-11-27: not in scope now, kept as a to-do | Open item O-17; step 2.11 covers the route that starts on the client page |
| Change proposals next to the lead; the summary of what changed between versions | Decision 2026-11-27: the change-handling pieces are outside this project for now. The brief asks only that room is left (fact #20) | Steps 2.16 and 3.12 |
| Walkthrough pieces U09, U08, U03, U04, U05, U06, U07 | Decision 2026-11-27 | `project/decisions.md` |
| The Client Details tab | Unchanged by the brief | Step 1.8 |
| Edit Itinerary, the builder, the import screen, the client portal | Other screens. The maps stop at the click | Steps 2.7, 2.11, 2.13, 2.14, 6.5 |
