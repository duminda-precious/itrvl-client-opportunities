# Differences from what the client supplied

Every place the flow maps depart from the client's material, and why. Written 2026-11-27 by the flow designer, with maps 00 to 07.

Revised 2026-12-16 for Version A (F-74; spec 006): sections 4 to 6 were added at the end. Sections 1 to 3 are as written on 2026-11-27 and describe round 1; section 6 says which of their rows are now history. The differences of round 3 (maps 08 to 16, against the brief of 5 December) are in `brief-questions.md`, part b, and are not repeated here.

The client's material is the design brief (six flows, four fixed rules, four things left open), the ROW walkthrough (piece U01), the meeting of 24 Nov 2026, and the production captures of today's client page. They are references, never the spec (`project/rules.md`).

**The four fixed rules are not departed from anywhere** (facts #22 to #25, and the decision of 2026-11-27 that "an itinerary can't be moved to another opportunity" holds). Where a fixed rule leaves a person stuck, the maps say so and do not bend it.

Three kinds of difference are listed: things the maps **add** that the client did not describe; places where the maps **do not follow** the client's material; and places where the client's material **disagrees with itself** and the maps had to say so.

## 1. Added: what the client's flows left out

| # | The client's material | What the maps do | Why | Map step |
|---|---|---|---|---|
| A1 | Flow 1 names one empty state: "a client who has no trips yet" (fact #14) | Four empty states: no opportunities; nothing current but some past; nothing past; an opportunity with no itineraries | Each needs different words and a different next step | 1.10, 1.11, 1.12, 1.14, 2.17 |
| A2 | Build New Itinerary and Import Booking "move from the client level to the opportunity level" (fact #125) | The empty state of a client with no opportunities carries the way to start a first trip | Once the buttons move, a client with no opportunities has nothing to press (dead end DE-06) | 1.10, UN-06 |
| A3 | The same decision moves "assigned agent" to the opportunity | The maps ask what the client header keeps | The header reads "Assigned Agent: …" today (fact #86), and no source says whether a client still has an agent of its own | 2.2, UN-07 |
| A4 | The same decision moves "share client portal" to the opportunity | Mapped up to the click only, and marked unknown | "Clients never see opportunities" (fact #25), so what it shares from inside one opportunity is unclear, and no capture shows what the action does today | 2.14, UN-08 |
| A5 | Itineraries are "inactive (set aside by hand, or cancelled)" (fact #12) | A "Make inactive" and "Make active" action, offered as a direction | Setting aside by hand has no control in any source | 2.9, 2.10, UN-11 |
| A6 | Flow 3 is one sentence: "the designer makes a different itinerary the lead" (fact #16) | The confirmation's content, what the old lead becomes, cancel, failure, two agents at once, an inactive target, Undo | None is in the brief; each is a choice somebody has to make before it is built | 3.2 to 3.11, UN-14, UN-16 |
| A7 | "Each opportunity has one lead itinerary" (fact #11) | What happens when the lead is made inactive or cancelled, and when an opportunity has no active itinerary | The rule says there is one lead; it does not say what happens when that one goes away | 2.19, 2.20, 3.9, 3.10, UN-15 |
| A8 | Nothing says what an opportunity's row follows | The row's dates, status and money are the lead's and change with it | "The version that counts" has to count somewhere the designer can see | 3.4, UN-04 |
| A9 | Flow 4: "the designer creates one from the client page" (fact #17) | An empty name, a repeated name, cancel, a click outside, a failure, a double press, and an opportunity made by mistake | None is described | 4.8 to 4.14 |
| A10 | "The rules are set": an opportunity "stays active while any of its itineraries is in the future" (fact #24) | Three cases the rule does not cover: an opportunity with no itineraries, one whose itineraries are all inactive, and a trip that is under way | Each puts an opportunity in the wrong group if guessed wrong | 1.4, UN-01 |
| A11 | "How a designer creates, edits and closes an opportunity" is open (fact #21); the meeting says "delete" (fact #131) | Rename, close and delete are three separate things, each with directions | The two sources use "closes" and "deletes" as if they were one. One ends a trip's record, the other removes a mistake | Map 05; UN-02, UN-21 |
| A12 | "How an opportunity shows its owner, and how ownership is changed" is open (fact #21) | The change is mapped, with whether the new agent is told left unknown; and an Assigned Agent who has left | Trips are handed between agents (fact #9), and a hand-over nobody hears about is a sad path | 5.9 to 5.18, UN-20 |
| A13 | Flow 6: "The designer should see where the copy went" (fact #19) | Where the copy starts, its name and state, where the designer is standing, finding it on a later visit, a failed copy | The brief gives the outcome and none of the steps | Map 06; UN-24 |
| A14 | Flow 2 lists the actions; nothing says what comes back | The return from the builder: a new itinerary in place, whether the first becomes the lead, and what happens if the designer gives up | The client page is where the result of the builder shows up | 2.12, UN-10 |
| A15 | No source shows loading, a failed load, a failed action, a lost connection, two agents on one client, permissions or a return to the page | One shared map of these states | They apply to every journey; the client's flows show only the route where everything works | Map 07; UN-22 |
| A16 | No source says how today's flat lists of itineraries become opportunities | Marked unknown and raised for the client | "Every itinerary belongs to a client and an opportunity" (fact #22), so it must happen before this page can open for an existing client | 1.21, UN-25 |
| A17 | Each card has a status button reading "Quoted" (fact #99) | The maps say an itinerary now carries two separate words: its place (Lead, Active, Inactive) and its booking status | The brief adds the first without mentioning that the second is already there | `00-overview.md`; 2.6, UN-13 |

## 2. Not followed

| # | The client's material | What the maps do | Why | Map step |
|---|---|---|---|---|
| N1 | The meeting: opportunities might be "a tab that you just click on" (fact #140) | Opportunities are a list in the main column, in two groups | Decision 2026-11-27, from research 01: an opportunity carries more than a tab label can, and a tab row has no room for Current and Past | 1.4 |
| N2 | The brief: for changing the lead, "dragging was mentioned as one idea" (fact #21). Today's cards each carry a drag handle (production screen 3) | A menu action, "Make this the lead", with a short confirmation. No dragging | Decision 2026-11-27, from research 02: dragging was found only on photo galleries, and a paid proposal later needs a named action. A side effect is that today's hand-set order has no successor, which is asked in UN-12 | 3.1, 3.13 |
| N3 | Today's label "Featured Itinerary" (fact #98) | The word "Lead" | The brief: the lead "takes over from today's 'featured' itinerary" (fact #11) | 2.3 |
| N4 | The walkthrough's words "trip group", "group" and the "live" version (fact #47) | "Opportunity" and "lead" everywhere | The brief and the meeting use these, and one thing gets one name. The walkthrough's U01 is otherwise covered: the list of groups (map 01), versions inside a group (map 02), changing which is live (map 03), renaming a group (5.1), a client with no trips (1.10) | `00-overview.md` |
| N5 | The brief says both "assigned agent" and "owner" for the person responsible (facts #15, #21) | One name, "Assigned Agent", offered as the pick | It is the label on this page today (fact #86). The owner may choose otherwise | UN-05 |
| N6 | Today's tab "Itineraries" and heading "Client Itineraries" (fact #87) | The name is put to the owner, with "Opportunities" as the pick | The tab now lists opportunities | 1.3, UN-05 |
| N7 | The brief's flow 5, "Start a trip in the builder: pick the client, then the opportunity" (fact #18); walkthrough U02 | Not mapped. Listed as out | Decision 2026-11-27: the builder's set-up pick is parked (O-17). One part of U02 is covered: "picking the group from the client page" is pressing Build New Itinerary inside an opportunity | 2.11 |
| N8 | The meeting: "build a new itinerary inside an opportunity or link one to it" (fact #138) | Linking an existing itinerary to an opportunity is not mapped | Decision 2026-11-27: the fixed rule holds, an itinerary can't be moved | 2.25 |
| N9 | "Coming next, so leave room for them": change proposals next to the lead, and a summary of what changed (fact #20); "a paid change proposal becomes the lead the same way" (fact #16) | A place is reserved. Nothing is mapped | Decision 2026-11-27: the change-proposal pieces are outside this project for now | 2.16, 3.12 |
| N10 | Research 03's option B included a "Create and add another" button | Listed as out | The decision carried forward the small dialog, the name line and the pre-filled owner, and did not name this button | 4.15 |
| N11 | The style sheet: "Show only real data. If a value is missing, hide the section" (fact #51) | Followed for an empty Past group, which is not shown. Not followed where an empty area has to show the next step: a client with no opportunities, an opportunity with no itineraries | A hidden section can't tell a designer how to start. Sample content is the owner's decision of 2026-11-27 | 1.10, 1.12, 2.17 |
| N12 | A confirmation on the change of lead | Kept, as decided. The maps do not give the other small changes a confirmation of their own; they get Undo | So the one confirmation is read. Offered as directions, not settled (UN-11, UN-20, UN-21) | 3.2, 7.10 |

## 3. Where the client's material disagrees with itself

| # | One place says | Another place says | What the maps do | Map step |
|---|---|---|---|---|
| S1 | A new opportunity's name "defaults to the first itinerary's month and countries" (fact #17) | The same sentence's example is "Claire Whitman Botswana": a client name and a country, no month | Marked unknown; a question for the client | 4.2, UN-18 |
| S2 | Flow 4: the designer creates an opportunity from the client page, named from its first itinerary (fact #17) | The meeting: "when you build your first itinerary, it creates your first opportunity" (fact #140) | Both ways in are mapped. The first has no itinerary to take a name from | 4.2, 4.16, UN-06, UN-18 |
| S3 | "Copy to Builder and Duplicate land in the same opportunity automatically" (fact #19) | "An itinerary can't be moved to another opportunity" (fact #23), while copying is how an old trip is reused | The two rules together put a reused trip in last year's opportunity for good. Listed as a dead end with a question for the client | 6.9, DE-02 |
| S4 | "An opportunity stays active while any of its itineraries is in the future" (fact #24) | The brief asks how a designer "closes an opportunity" (fact #21) | A manual close would override the date rule. Directions are offered; the pick is no manual close in the first wireframe | 5.21, UN-02 |
| S5 | "Clients never see opportunities" (fact #25) | "Share client portal" moves to the opportunity (fact #125) | Marked unknown | 2.14, UN-08 |

## 4. Version A (2026-12-16): where it departs from what the client said

Version A is the client's own pick from the design file "Linking proposals to their original itinerary" (F-74; decision 2026-12-16). It departs from things the same client wrote or said earlier. Their pick is taken as agreeing; it has not been confirmed in words (open item O-128). Each row says what is still to be asked.

"The brief" below is the brief of 5 December, "opportunities and changing a confirmed ROW trip".

| # | The client's material | What Version A and the maps do | Why | Map step | Still to ask |
|---|---|---|---|---|---|
| V1 | The client, 2026-12-10: the lead itinerary is also the favorite, the featured itinerary on the client portal; separate favorite handling is not worked on now (F-40). The brief: "The client portal opens on [the lead]" | Two marks on two cards if the designer wants: the **favorite** is the top card, "the itinerary the client sees first"; the **lead** is any card, told by its tag and strip. Moving a card to the top changes the favorite and never the lead | The client picked Version A. The owner, 2026-12-14: "The first one is the featured or the favorite itinerary… any other itinerary can be selected as the lead itinerary" (F-66) | 3.19 to 3.27; 8.5, 8.17, 8.18; 16.20 | Which card the portal opens on and which is invoiced when the two differ (map 03, UN-17). O-128 |
| V2 | The brief, rule 2: "A change proposal only starts from the confirmed lead (Copy to Builder or Edit Itinerary)" (F-19) | A proposal can be made from any confirmed itinerary. This agrees with what the client said on 1 December: "within any itinerary, so it could be a lead or an option" (F-14) | The client picked Version A; the owner, 2026-12-14 (F-67). The decision of 2026-12-16 says it "replaces … proposals only from the lead (F-19)" | 10.1, 10.10; 11.4; 12.27; 14.22 | Rule 2 in words (O-128). The starting points still open (map 10, UN-37) |
| V3 | The client, 2026-12-10: keep a proposal as a child drawn under its parent (F-41) | A proposal is a card of its own, anywhere in the list, with its own handle. It and its original name each other at their foot, and each has a button that goes to the other. No joining line, no indent | The client picked Version A. The owner, 2026-12-14: the joining line "breaks down because now the order can be anything, and there can be multiple sets of proposals linked to different itineraries" (F-68) | 11.1, 11.19 to 11.23; 14.1, 14.20; 8.6 | **O-128 does not name this one.** It lists two departures (the favorite, and rule 2); F-41 is a third |
| V4 | The brief, Words to know: "Canceled itinerary: a former lead that a change proposal replaced, or a cancelled trip." Rule 6: "A canceled itinerary can't be paid, and still shows what was booked." | When a proposal becomes the lead, its original "stays as it is, Confirmed with its invoice", tagged "Replaced by [booking reference]". It is not drawn as a cancelled card | Decision 2026-12-16, the owner: "As drawn" | 12.16 (replaced), 12.24; 8.8, 8.20; 14.3 | When, if ever, the replaced original becomes cancelled, and whether it can still be paid meanwhile (map 12, UN-46; map 08, UN-29). Map 13 (the fee "on the canceled itinerary") still rests on the brief's reading and was not revised |
| V5 | The brief: "Lead: the one itinerary in an opportunity that is happening… it is invoiced." | Any itinerary that is not cancelled can be made the lead, confirmed or not; a confirmed lead can be replaced by one that is not | Decision 2026-12-16, the owner: "Yes, any card". Not new with Version A ("as today"); restated because the lead no longer has a place | 3.1, 3.17; 12.20; 16.3 | Nothing new. The original says "accepted" when an unconfirmed proposal is made the lead (map 12, UN-76) |
| V6 | The brief, U06: "The client pays the proposal, or the designer confirms it manually. Z is booked. How is the designer asked to make the proposal the lead?" It does not say where the designer confirms | "Mark as Confirmed" is in a proposal's menu on this page. It sets the status to Confirmed and writes "Client confirmed" in the changelog, which then offers "Make This the Lead". Nothing on this page books Z | Decision 2026-12-16, the owner: "Yes, via the changelog". The design file's outline calls the menu item "the lead session's suggestion" | 12.23, 12.28 to 12.31 | What confirming by hand sets off in the product, and whether it can be withdrawn (map 12, UN-74) |
| V7 | The brief, rule 7: "A lead can have several change proposals open at once. They stay open after one of them becomes the lead." | Proposals belong to their **original**, which may not be the lead. When one becomes the lead the others stay open, still named for and compared with the original, not the new lead | Decision 2026-12-16 (a proposal and its original name each other). The brief does not say what the others are compared with afterwards | 14.1, 14.4, 14.12 | What an open proposal should say against the trip that is now happening (map 14, UN-57, UN-59) |

**Not departed from:** rule 1, "The lead never changes on its own. The designer always chooses it." Version A makes it stricter: moving a card no longer changes the lead (3.24), and a confirmed proposal only raises a question in the changelog (12.4).

**Added by Version A, which the brief does not describe:**

| # | What | Map step |
|---|---|---|
| VA1 | A line above the list: "Client sees first … · Lead … · [N] open proposals" | 8.18; 3.19 |
| VA2 | Going from a proposal to its original and from an original to each of its proposals | 11.20 to 11.25 |
| VA3 | An original that is cancelled or made inactive while its proposals are open: they "stay as they are and keep their link, with the original's state beside its name" (decision 2026-12-16). What such a proposal is worth is not known | 14.18, 14.19; 11.26, 11.27; UN-75 |
| VA4 | Moving any card from its menu: "Move to Top (Favorite)", "Move Up", "Move Down" | 3.20 |
| VA5 | The side menu's count now includes proposals (the lead's judgment, O-127 c) | 8.3; 14.15 |

## 5. Where spec 006 departs from the design file

Taken from spec 006, "Departures from the design file". The maps follow spec 006. The design file's boards were not opened by the flow designer; this section rests on the spec and on `project/linking-proposals-versions.md`.

| # | The design file (Version A) | Spec 006, and the maps | Map step |
|---|---|---|---|
| D1 | After "Mark as Confirmed", a notice asks "Make it the lead?" (board A6) | No such notice. The changelog's "Client confirmed" entry asks, as for any confirmed itinerary. Decision 2026-12-16: "No notice asking 'Make it the lead?'" | 12.4, 12.23 |
| D2 | Its menus | The menus keep today's Duplicate Itinerary and Copy to Builder. Duplicate Itinerary is not on a proposal's menu, and on a confirmed itinerary it is still a plain copy ("waiting on the owner") | 10.3, 10.4, 10.17 |
| D3 | A simpler changelog panel, side menu and top bar | Today's are kept. The changelog is spec 005's, with one sentence changed: the question on a confirmed itinerary no longer says it will move to the top | 3.16; 12.4 |
| D4 | Cards drawn only as far as the idea needed | The cards keep today's look where the design file only copied it | 11.2 |

Not in the design file at all, and decided or judged since: an inactive original (decided with the cancelled one, 2026-12-16; 14.19); an inactive card at the top, and no changelog entry for the favorite (the lead's judgment; 3.26, 3.27). Not drawn and still out of scope: creating a proposal, a proposal from a proposal, and an original edited after its proposal was made (10.7, 10.16, 10.17; 11.12).

## 6. Rows above that are now history

Sections 1 to 3 were not rewritten. These rows no longer describe the maps:

| Row | What it says | What holds now |
|---|---|---|
| A6, N12 | A confirmation on the change of lead | Removed 2026-12-03: the change happens at once, with a notice and Undo (3.2 and 3.5 are marked replaced) |
| N2 | A menu action and no dragging | 2026-12-03: dragging a card to the top also made it the lead. 2026-12-16, Version A: the menu action (or the changelog's button) is again the only way to change the lead; dragging is back for the order, and the top place makes the favorite (map 03, part B) |
| A7 | What happens when the lead is made inactive | 2026-12-05: it fades in place and stays the lead (3.9) |
| N9 | Change proposals: a place is reserved, nothing is mapped | Mapped in maps 08 to 16 since 2026-12-08 |
| A17 | An itinerary's place is one of Lead, Active, Inactive | The marks are now Favorite, Lead, Proposal, "Replaced by" and the state Inactive (map 08, steps 8.15, 8.21) |

## What was not compared

- The picture on page 1 of the brief, "client, opportunities, itineraries - example", could not be viewed (open item O-07). If it shows a layout, the maps may differ from it without saying so.
- The five production screens were read as markup, not looked at as rendered pages (open item O-08). The drag handle on each itinerary card was found in the markup; what dragging does was not seen.
- Production screens 4 (trip builder) and 5 (Edit Itinerary) were used only for the names of the copy actions (fact #117).
- 2026-12-16: the design file's boards (A1 to A6) were not opened; Version A was read from spec 006 and `project/linking-proposals-versions.md`. The recording of the 2026-12-10 call was not re-read; F-40 and F-41 are quoted from the feedback ledger.
