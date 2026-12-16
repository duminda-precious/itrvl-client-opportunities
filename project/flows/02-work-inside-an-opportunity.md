# 02. Work inside an opportunity

Revised 2026-12-16 for Version A (F-74; spec 006): steps 2.3, 2.4 and 2.16, and UN-12, only. The rest of this map is as written on 2026-11-27 and still describes round 1 in places (open item O-76).

**Journey:** the designer opens one opportunity, sees its lead itinerary and the other versions, and uses the actions that used to sit on the client: Assigned Agent, Share Client Portal, Import Booking and Build New Itinerary.

**From:** brief flow 2 (fact #15); meeting decision "client-level actions move to the opportunity level" (facts #125, #151); facts #11, #12 (lead, active, inactive).

**Reference, not the spec:** production screen 3, the itinerary cards (facts #98 to #100).

**Where this map stops:** Edit Itinerary, the builder, the import screen and the client portal are other screens. The map goes up to the click and picks up again when the designer is back.

Read `00-overview.md` first for the legend, the names and the full lists.

## The map

```mermaid
flowchart TD
  s2_1["2.1 Open the opportunity"] --> s2_2["2.2 Its heading: name,<br/>Assigned Agent, three actions,<br/>a menu"]
  s2_2 --> q1{"What does it hold?"}
  q1 -->|"nothing"| s2_17(["MICRO 2.17 No itineraries yet"])
  q1 -->|"one itinerary"| s2_18(["MICRO 2.18 One itinerary:<br/>it is the lead"])
  q1 -->|"only inactive ones"| s2_19(["MICRO 2.19 No lead<br/>(UNKNOWN, UN-15)"])
  q1 -->|"several"| s2_3["2.3 The lead: the word Lead<br/>and its strip, wherever it sits"]
  s2_3 --> s2_4["2.4 The other active itineraries<br/>(UNKNOWN order, UN-12)"]
  s2_4 --> s2_5["2.5 Inactive itineraries,<br/>kept apart"]
  s2_3 --> s2_6["2.6 What each itinerary shows<br/>(UNKNOWN statuses, UN-13)"]
  s2_18 --> s2_6
  s2_6 --> s2_7[["LEAVES PAGE 2.7<br/>Edit Itinerary"]]
  s2_6 --> s2_8["2.8 The itinerary's menu"]
  s2_8 -->|"Make this the lead"| m03["Go to map 03, step 3.1"]
  s2_8 -->|"Make inactive"| s2_9["UNKNOWN 2.9 Make inactive<br/>by hand (UN-11)"]
  s2_9 -->|"it was the lead"| m039["Go to map 03, step 3.9"]
  s2_5 -->|"Make active"| s2_10["2.10 Make active again"]
  s2_8 -->|"copy actions"| m06["Go to map 06, step 6.1"]
  s2_2 -->|"Build New Itinerary"| s2_11[["LEAVES PAGE 2.11<br/>the builder, with client<br/>and opportunity known"]]
  s2_17 -->|"Build New Itinerary"| s2_11
  s2_11 -->|"quote generated"| s2_12["2.12 Back with a new itinerary<br/>(UNKNOWN lead rule, UN-10)"]
  s2_11 -->|"left without finishing"| de10{{"DEAD END DE-10<br/>Way out: nothing was made;<br/>the opportunity is as it was"}}
  s2_2 -->|"Import Booking"| s2_13["UNKNOWN 2.13<br/>Import Booking (UN-09)"]
  s2_17 -->|"Import Booking"| s2_13
  s2_2 -->|"Share Client Portal"| s2_14["UNKNOWN 2.14<br/>Share Client Portal (UN-08)"]
  s2_2 -->|"Assigned Agent"| m05["Go to map 05, step 5.9"]
  s2_2 -->|"menu"| s2_26["2.26 Rename, Delete:<br/>go to map 05"]
  s2_3 --> s2_20{{"DEAD END 2.20<br/>The lead is cancelled.<br/>Way out: the opportunity<br/>says so and offers the next step"}}
  s2_6 --> de01{{"DEAD END 2.25 (DE-01)<br/>Built in the wrong opportunity.<br/>It can't be moved. No way out"}}
  s2_3 --> s2_16["OUT 2.16 Room for change<br/>proposals next to the lead,<br/>and what changed"]

  classDef unknown stroke-dasharray: 5 5
  class s2_9,s2_13,s2_14 unknown
```

## Steps

| # | Step | Kind | What happens | Source |
|---|---|---|---|---|
| 2.1 | Open the opportunity | Happy | From a row in the list (1.6). How it opens is a wireframe direction | Fact #39 |
| 2.2 | The opportunity's heading | Happy, with an unknown | Shows the opportunity's name, its Assigned Agent, and the three actions that moved here: Build New Itinerary, Import Booking, Share Client Portal. A menu holds what is used less: Rename and Delete (2.26). The client header keeps the client's name and email. Whether it keeps anything about agents is open: **UN-07** | Facts #15, #86, #125, #151 |
| 2.3 | The lead (was "The lead, first") | Happy | **Changed 2026-12-16.** The lead carries the word "Lead" and the dark strip, wherever it sits in the list. It is no longer the first thing by rule: the first card is the favorite, the itinerary the client sees first, and the lead can be any card (map 03; map 08, steps 8.5, 8.17). Before: the lead itinerary was the first thing inside the opportunity, and the word "Lead" replaced today's "Featured Itinerary" label. Under Version A it is the favorite, not the lead, that takes over what "featured" did ("The first one is the featured or the favorite itinerary", F-66) | Facts #11, #98; decisions 2026-11-27, 2026-12-16 |
| 2.4 | The other active itineraries | Happy, with an unknown order | **Changed 2026-12-16:** listed in the designer's order, above or below the lead (before: "listed after the lead"); UN-12 is settled. As written on 2026-11-27: each with the word "Active". The order is open, and today's cards carry a drag handle whose purpose no source explains: **UN-12** | Fact #12; production screen 3 |
| 2.5 | Inactive itineraries, kept apart | Happy | Itineraries set aside by hand or cancelled sit after the active ones, folded to one line with a count ("Inactive (3)"). Each carries the word "Inactive"; a cancelled one also carries its booking status | Fact #12; folding is the flow designer's judgment |
| 2.6 | What each itinerary shows | Happy, with an unknown | What today's card shows stays available here: name, dates, the line of stays, booking status, Booking Reference, Travelers, Nights, Booking Agent and the Cost Summary (Supplier Cost, My Margin, Sell Price, Invoiced). How much of it shows before the itinerary is opened is a wireframe matter. The list of booking statuses, and what today's status button does when pressed, are open: **UN-13** | Facts #99, #100 |
| 2.7 | Edit Itinerary | Leaves page | The existing page, outside this project. Its "Client Details" link brings the designer back (1.20) | Facts #99, #111 |
| 2.8 | The itinerary's menu | Happy | Today each card has a button "more edit itinerary options"; the capture does not show what it holds (fact #99). The map puts here: Make this the lead (3.1), Make inactive or Make active (2.9, 2.10), and the copy actions if the client confirms they belong here (6.1). The lead's own menu has no "Make this the lead" | Fact #99; decision 2026-11-27 |
| 2.9 | Make inactive, by hand | Unknown | The brief says an itinerary can be "set aside by hand" (fact #12) but no source says where or how: **UN-11**. If the itinerary is the lead, continue at 3.9 | Fact #12 |
| 2.10 | Make active again | Happy, depends on UN-11 | An itinerary made inactive by hand can be put back in play from the inactive group. A cancelled itinerary has no such action; whether a cancellation can ever be reversed is outside this page | Fact #12 |
| 2.11 | Build New Itinerary | Leaves page | Goes to the builder. The client and the opportunity are already known from where the button was pressed, so the builder's own pick (brief flow 5, parked as O-17) is not needed on this route | Facts #15, #129; walkthrough U02 "Picking the group from the client page" (fact #40) |
| 2.12 | Back with a new itinerary | Happy, with an unknown | When the quote is generated, the new itinerary belongs to this opportunity. It appears in the active list. If it is the opportunity's first, whether it becomes the lead by itself is open: **UN-10**. If the designer leaves the builder without finishing, nothing is created and the opportunity is as it was (DE-10) | Facts #22, #140, #152 |
| 2.13 | Import Booking | Unknown | No source shows what Import Booking opens today: **UN-09**. Whatever it is, the imported booking lands in this opportunity and follows 2.12 | Facts #86, #125 |
| 2.14 | Share Client Portal | Unknown | No source shows what the action does today, and "clients never see opportunities" (fact #25) makes its meaning inside one opportunity unclear: **UN-08** | Facts #25, #86, #125 |
| 2.15 | Assigned Agent | Happy | Shown on the opportunity, as a name with the label. Changing it is map 05, step 5.9 | Facts #21, #125 |
| 2.16 | Room for what comes next | Out | "Change proposals show next to the lead, and the page will summarise what changed between versions" (fact #20). The wireframes leave a place beside or under the lead. Nothing is mapped. **History since 2026-12-08:** change proposals are mapped in maps 08 to 16. Since 2026-12-16 (Version A) a proposal is a card of its own anywhere in the list, linked to its original by name; it is not placed beside or under the lead (map 11, step 11.1) | Fact #20; decisions 2026-11-27, 2026-12-16 |
| 2.17 | No itineraries yet | Micro (empty state) | A new opportunity, or one whose builder visit was abandoned. It says it has no itineraries yet and offers Build New Itinerary and Import Booking. There is no lead and no inactive group. Share Client Portal follows UN-08 | Flow designer's judgment |
| 2.18 | One itinerary | Micro | The single itinerary is the lead and carries the word. There is no "other versions" heading, no inactive group and no "Make this the lead" anywhere. The opportunity should not look like a group built around one item | Flow designer's judgment; Blue Apron flow in `00-overview.md` |
| 2.19 | Only inactive itineraries | Micro, with an unknown | Every itinerary has been set aside or cancelled. Whether an opportunity may have no lead, and what it then shows, is **UN-15** | Fact #11 |
| 2.20 | The lead is cancelled | Dead end with a way out (DE-07) | The lead was cancelled somewhere else. The opportunity says so in words. If other active itineraries exist, it points to "Make this the lead" on them. If none exist, it offers Build New Itinerary and Import Booking. What the lead label does meanwhile is **UN-15** | Fact #12 |
| 2.21 | Many versions | Micro | An opportunity can gather many itineraries, since every copy lands in it (fact #19). The inactive group is folded, and the active list keeps one order (UN-12) | Fact #19 |
| 2.22 | A past opportunity, opened | Micro | Shows the same content. Whether anything is locked is **UN-23** (5.26) | Fact #24 |
| 2.23 | An action here fails | Sad | Make inactive, make active, or a change of agent did not go through. See 7.3 | Nobody described it |
| 2.24 | The itineraries do not load | Sad | If an opportunity's itineraries load when it is opened, that load can fail by itself. The opportunity says so and offers Try Again; the rest of the page still works | Nobody described it |
| 2.25 | Built in the wrong opportunity | Dead end, no way out (DE-01) | An itinerary can't be moved to another opportunity (fact #23). The only workaround is to build it again in the right one and make this one inactive. Listed as an open item | Fact #23; decision 2026-11-27 |
| 2.26 | The opportunity's menu | Happy | Rename (5.1) and Delete (5.24). Close, if the owner wants it, would sit here (5.21) | Fact #21 |

## Unknown steps, with directions

### UN-07. What stays in the client header once Assigned Agent moves (step 2.2)

Today the header reads "Assigned Agent: Test agent Zero", with a menu of agents (facts #86, #89). The brief moves the assigned agent to the opportunity (fact #125). It does not say whether the client keeps an agent of its own.

- **A. Nothing about agents stays in the header.** Each opportunity shows its own. Trade-off: follows the brief to the letter; a client with no opportunities shows no responsible person at all.
- **B. The header lists the agents of the current opportunities, read-only.** Trade-off: "who is looking after this client" is answered at the top; it repeats what the rows already show.
- **C. The client keeps a main agent of its own.** Trade-off: someone is always responsible; it is a second "Assigned Agent" next to the one on each opportunity, and the decision of 2026-11-27 already pre-fills a new opportunity with the current agent, not the client's.

**I would pick A.** A question goes to the client: does a client still have an agent of its own? The owner decides.

### UN-08. What Share Client Portal does, and what it shares from inside one opportunity (step 2.14)

- **A. The same as today, placed in each opportunity.** Only the position moves. Trade-off: no new behaviour to invent; the designer may expect it to share only this trip.
- **B. It shares the portal opened on this opportunity's lead.** Trade-off: fits "the version that counts"; it is a new behaviour for the client's developers and nobody has asked for it.
- **C. It is unavailable until the opportunity has an itinerary the client can see,** with the reason shown. Trade-off: no empty share; needs the client to say what "visible to client" means here (fact #112 shows such a control in Edit Itinerary).

**I would pick A** and map the step up to the click only. Questions go to the client: what does the action open today, and does the client see anything different per opportunity? The owner decides.

### UN-09. What Import Booking opens (step 2.13)

No source shows it. The map assumes only that the action is pressed inside an opportunity, that it leaves this page or opens over it, and that the booking that comes back belongs to this opportunity.

- **A. Kept exactly as today,** with the opportunity passed along. Trade-off: nothing to design now; the wireframe shows the click and the result only.
- **B. Redrawn as part of this project.** Trade-off: one consistent page; it is work nobody has asked for, on a flow no source describes.

**I would pick A.** A question goes to the client: what does Import Booking ask for, and can an import fail or match a booking that already exists? The owner decides.

### UN-10. Does the first itinerary in an opportunity become the lead by itself (step 2.12; open item O-24)

- **A. Yes.** The first itinerary to arrive, built or imported, is the lead; later ones arrive as active. Trade-off: an opportunity with an itinerary always has a lead, which is what "each opportunity has one lead itinerary" says (fact #11); the designer did not choose it, though there was nothing else to choose.
- **B. No.** Nothing is the lead until the designer says so. Trade-off: the lead is always a deliberate choice; every new opportunity starts in a "no lead" state that has to be designed and explained.

**I would pick A.** HubSpot and the quote system in research 02 both guarantee one primary. The owner decides.

### UN-11. Where an itinerary is made inactive or active by hand, and what the action is called (step 2.9)

- **A. On the itinerary's menu on this page, at once, with Undo.** "Make inactive" moves it to the inactive group and a notice offers Undo; "Make active" brings it back. Trade-off: quick and can be taken back; if making an itinerary inactive also hides it from the client, the notice has to say so, and no source says whether it does.
- **B. On the menu, behind a confirmation.** Trade-off: a pause before a change the client might notice; one more dialog for an action that can be reversed in one click.
- **C. Not on this page.** It is done in Edit Itinerary, and this page only shows the result. Trade-off: nothing to build here; tidying an opportunity with many versions means opening each one.

On the name: the status word is "Inactive" (fact #12), so the action is "Make inactive", which also sits beside "Make this the lead". "Set aside" is the brief's description, not a label. Both labels are SAMPLE.

**I would pick A.** A question goes to the client: does the client stop seeing an itinerary when it is made inactive? The owner decides.

### UN-12. The order of itineraries inside an opportunity (step 2.4; open item O-25)

**Settled, as direction C.** The order is the designer's own, set by the handle (decision 2026-12-03) and, since 2026-12-16, also by "Move Up", "Move Down" and "Move to Top (Favorite)" in each card's menu. Under Version A the order has one meaning: the top card is the favorite, the itinerary the client sees first. It no longer says which card is the lead (map 03, part B). The text below is as written on 2026-11-27.

Today's cards each carry a drag handle (production screen 3), and the featured itinerary is first. No source says what the drag order is used for. The decision of 2026-11-27 leaves dragging out of the wireframe.

- **A. Lead, then active by most recently changed, then inactive, folded.** Trade-off: the newest version is next to the lead; the order moves by itself as work is done.
- **B. Lead, then active by travel date.** Trade-off: stable; versions of one trip usually share their dates, so the order would look arbitrary.
- **C. By hand, as today.** Trade-off: the designer's own order; it brings dragging back, against the decision.

**I would pick A.** A question goes to the client: does today's order matter anywhere, for example in the client portal? The owner decides.

### UN-13. The booking statuses, and today's status button (step 2.6)

The captures show one status, "Quoted", as a button with an icon (fact #99). The meeting speaks of trips being confirmed and cancelled. No source lists the statuses or says what the button does.

- **A. Show the status as a word only on this page.** Trade-off: clear and safe; if the button changes the status today, that shortcut is lost here.
- **B. Keep today's button as it is.** Trade-off: nothing is lost; the wireframe would carry a control whose behaviour nobody on this project has seen.

**I would pick A,** using Quoted, Confirmed and Cancelled as SAMPLE statuses. A question goes to the client. The owner decides.

## What the client's version left out

- The brief lists the four actions that move, but not what the client header keeps (UN-07), nor what a client with no opportunities can press (1.10).
- "Set aside by hand" has no control anywhere (UN-11).
- "Clients never see opportunities" and "Share Client Portal moves to the opportunity" pull against each other (UN-08).
- Three states have no description: an opportunity with no itineraries (2.17), with one (2.18), and with only inactive ones (2.19).
- The fixed rule that an itinerary can't be moved leaves a mistake with no fix (DE-01).
- Nothing says what comes back from the builder, or what happens if the designer gives up halfway (2.12).
