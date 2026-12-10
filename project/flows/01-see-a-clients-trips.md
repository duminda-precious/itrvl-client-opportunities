# 01. See a client's trips

**Journey:** a travel designer opens a client and sees that client's opportunities, current and past, and what each one shows at a glance.

**From:** brief flow 1 (fact #14: "Starts with a client who has no trips yet"); walkthrough U01 (fact #39); decision 2026-11-27 ("Opportunities are listed in the main column of the client page as a list or table, in two groups: Current, then Past").

**Reference, not the spec:** production screens 1 and 3 (facts #84 to #88, #97 to #101).

Read `00-overview.md` first for the legend, the names and the full lists of unknown steps and dead ends.

## The map

```mermaid
flowchart TD
  s1_1["1.1 Arrive at the client page"] --> s1_2(["MICRO 1.2 Loading:<br/>header first, then the list"])
  s1_2 --> q1{"Did the client<br/>and the list load?"}
  q1 -->|"client not found,<br/>or not allowed"| s1_17{{"DEAD END 1.17<br/>Way out: message<br/>and a way back"}}
  q1 -->|"list failed"| s1_16{{"DEAD END 1.16<br/>Way out: Try Again;<br/>header and Client Details<br/>still work"}}
  s1_16 -->|"Try Again"| s1_2
  q1 -->|"yes"| s1_3["1.3 The list tab is showing<br/>(UNKNOWN name, UN-05)"]
  s1_3 --> q2{"How many<br/>opportunities?"}
  q2 -->|"none"| s1_10(["MICRO 1.10 No opportunities yet<br/>(UNKNOWN first step, UN-06)"])
  q2 -->|"only past ones"| s1_11(["MICRO 1.11 Nothing current;<br/>Past is open"])
  q2 -->|"some current"| s1_4["1.4 Two groups:<br/>Current, then Past<br/>(UNKNOWN what makes Past, UN-01)"]
  s1_4 --> s1_5["1.5 Each row at a glance<br/>(UNKNOWN which facts, UN-04)"]
  s1_4 --> s1_7["1.7 Past group<br/>(UNKNOWN open or folded, UN-03)"]
  s1_11 --> s1_5
  s1_5 --> s1_6["1.6 Open an opportunity"]
  s1_7 --> s1_6
  s1_6 --> m02["Go to map 02, step 2.1"]
  s1_10 -->|"New Opportunity"| m04["Go to map 04, step 4.1"]
  s1_10 -->|"Build New Itinerary"| lb[["LEAVES PAGE<br/>the builder"]]
  s1_3 --> s1_22["1.22 New Opportunity,<br/>next to the list heading"]
  s1_22 --> m04
  s1_3 --> s1_8(["MICRO 1.8 Client Details tab<br/>and back (unchanged)"])
  s1_3 --> s1_9(["MICRO 1.9 Recent Activity<br/>(unchanged)"])
  s1_4 --> s1_21["UNKNOWN 1.21 How today's<br/>itineraries were grouped<br/>on day one (UN-25)"]
  s1_21 --> de03{{"DEAD END DE-03<br/>A wrong grouping<br/>can't be corrected.<br/>No way out"}}

  classDef unknown stroke-dasharray: 5 5
  class s1_21 unknown
```

## Steps

| # | Step | Kind | What happens | Source |
|---|---|---|---|---|
| 1.1 | Arrive at the client page | Happy | The designer gets here from the top bar's client button, from the "Client Details" link at the top of Edit Itinerary, from a saved link, or by coming back from the builder | Facts #85, #111 |
| 1.2 | Loading | Micro | The client's name and email show first. The list area shows that it is loading, in the shape of rows. Nothing can be pressed in the list until it has loaded. See 7.1 | Nobody described it; flow designer's judgment |
| 1.3 | The list tab is showing | Happy, with an unknown name | The page opens on the tab that lists the client's trips. Today the tab is "Itineraries" and the heading is "Client Itineraries" (fact #87). The list now holds opportunities, so both names are open: **UN-05** | Fact #87 |
| 1.4 | Two groups: Current, then Past | Happy, with an unknown rule | Current opportunities first, past ones after. Each group heading carries a count, for example "Current (2)". The rule that sorts an opportunity into Past is only partly given: **UN-01** | Decision 2026-11-27; fact #24; research 01 suggestion 1 |
| 1.5 | Each row at a glance | Happy, with unknown content | One row per opportunity. Which facts it shows is open: **UN-04**. Every status in the row is a word (7.12) | Fact #14 "what each one shows at a glance"; O-23 |
| 1.6 | Open an opportunity | Happy | The designer opens a row to see its itineraries. How it opens (in place, side by side, or its own page) is a wireframe direction, not settled here. Continues at 2.1 | Fact #39 "Open a group to see its versions" |
| 1.7 | The Past group | Happy, with an unknown default | Whether Past is open or folded when the page opens: **UN-03** | O-22 |
| 1.8 | Client Details tab and back | Micro | The second tab is unchanged and not redrawn. It has its own "You have unsaved changes" bar with Cancel and Save (fact #92). Coming back to the list tab shows the list as it was left (7.7) | Facts #87, #91 to #96 |
| 1.9 | Recent Activity | Micro, with an unknown | The section stays on the page, at client level, as today: "No Activity Found", or entries such as "Client logged in" (facts #88, #101). Whether it also records opportunity events is open: **UN-26** | Facts #88, #101 |
| 1.10 | No opportunities yet | Micro (empty state); way out of DE-06 | The client has no opportunities. The two group headings are not shown. The list area says so in one line and carries the next step. Today the page says "No itineraries found." with a text button "Create one" (fact #87). Which step is offered is open: **UN-06** | Facts #14, #87 |
| 1.11 | Nothing current, some past | Micro (empty state) | Current shows one line saying there are no current opportunities, with New Opportunity beside it. Past is open, whatever UN-03 settles, so the page is not blank | Flow designer's judgment; Upwork flow in `00-overview.md` |
| 1.12 | Nothing past | Micro | The Past group and its heading are not shown at all. No empty "Past (0)" box | Fact #51 "If a value is missing, hide the section" |
| 1.13 | Exactly one opportunity | Micro | The most common case for a new client. If opportunities open in place, the single one is already open on arrival, so the designer does not have to open the only thing there is | Flow designer's judgment |
| 1.14 | A row for an opportunity with no itineraries | Micro | The row shows its name and Assigned Agent, and "No itineraries yet" where the lead's facts would be. It sits in Current (UN-01). Opening it leads to 2.17 | Flow designer's judgment |
| 1.15 | It moved to Past by itself | Micro | A trip ended since the designer's last visit, so its opportunity is now under Past. The count in the Past heading is the only signal. No notice is shown: nothing went wrong | Fact #24 |
| 1.16 | The list does not load | Dead end with a way out (DE-08) | The list area says the opportunities could not be loaded, with Try Again. The client's name, email and the Client Details tab still work. See 7.3 | Nobody described it |
| 1.17 | The client can't be opened | Dead end with a way out (DE-09) | The client does not exist, or this agent may not open it. A full-page message says which, and offers the way back the app already has (the top bar's client button and search, fact #85) | Nobody described it |
| 1.18 | The connection drops while the page is open | Sad | See 7.4 | Nobody described it |
| 1.19 | A long list | Micro | A client of many years may have many past opportunities. Past shows the most recent first; beyond a sensible number it offers "Show all". The number is SAMPLE (10) | Nobody described it; flow designer's judgment |
| 1.20 | Coming back to the page | Micro | Back from Edit Itinerary or the builder: the same opportunity is open and the page is at the same place. See 7.7 | Nobody described it |
| 1.21 | How today's itineraries were grouped on day one | Unknown; leads to DE-03 | Every itinerary has to belong to an opportunity (fact #22), so the flat lists of today (fact #98) must be sorted into opportunities before this page can show them. No source says how: **UN-25** | Facts #22, #23, #98 |
| 1.22 | New Opportunity, next to the list heading | Happy | The action is always in the same place, whether the list is empty or full. Continues at 4.1. The label is SAMPLE; the brief's own words are "Start a new opportunity" | Research 01 suggestion 3; fact #17 |

## Unknown steps, with directions

### UN-01. Which itineraries, and which date, keep an opportunity in Current (step 1.4; open item O-21)

The fixed rule is "An opportunity stays active while any of its itineraries is in the future" (fact #24). It does not say whether an inactive or cancelled itinerary counts, whether "in the future" means the trip has not started or has not ended, or where an opportunity with no itineraries goes.

- **A. The rule as written, counted on the end date.** Any itinerary, in any state, that ends today or later keeps the opportunity in Current. Trade-off: it is exactly the client's rule and a trip under way stays in Current, but a dropped trip whose quotes are dated next year stays in Current until then (DE-05).
- **B. Only itineraries still in play count.** Only the lead and active itineraries keep it in Current. Trade-off: Current stays clean with no extra control, and making every itinerary inactive is then a way to close an opportunity (UN-02). It reads more into the fixed rule than it says, so it needs the client's yes.
- **C. Counted on the start date.** The opportunity moves to Past the day the trip starts. Trade-off: simplest to explain, but the opportunity disappears from Current while the client is travelling, which is when the designer is most likely to be called.

In every direction, an opportunity with no itineraries stays in Current until it gets one or is deleted.

**I would pick A** for the first wireframe, because it is the fixed rule as the client wrote it, and ask the client about B. The owner decides.

### UN-03. Is the Past group open or folded on arrival (step 1.7; open item O-22)

- **A. Always open.** Both groups are listed in full, Current above Past. Trade-off: nothing is hidden, but a client with many old trips makes a long page and pulls the eye away from current work.
- **B. Folded to one line with a count.** "Past (4)" opens on a click, and the page remembers it for this visit. It is open by itself when nothing is current (1.11). Trade-off: current work stays on the first screen; one click more to reach an old trip.
- **C. The three most recent, then "Show all".** Trade-off: the last trip is usually the one wanted, but it is a third pattern on the page and the number is arbitrary.

**I would pick B.** Research 01 found that every product it opened keeps closed deals off the first screen, behind a link or a filter. The owner decides.

### UN-04. Which facts an opportunity row shows, and whether they follow the lead (step 1.5; open items O-23, O-24)

Today each itinerary card carries a photo, name, dates, a line of stays, a status, a booking reference, travellers, nights, booking agent and a four-line cost summary (facts #99, #100). The research found that a deal row elsewhere stops at three to seven facts (research 01, section 3). The itinerary cards do not go away: they sit inside the opportunity (2.6).

- **A. Lean.** Name; the lead's travel dates; the lead's booking status; Assigned Agent; number of itineraries. Trade-off: easiest to scan and compare across rows; no money in view.
- **B. Lean, with one money figure.** As A, plus the lead's Sell Price. Trade-off: answers "how big is this trip" without opening it; one more column to keep lined up.
- **C. Rich.** As B, plus travellers, nights and the lead's booking reference. Trade-off: fewer reasons to open a row, but the row starts to repeat the card inside it.

In every direction the row's dates, status and money are the lead's, and they change when the lead changes ("the version that counts", fact #11). A row with no lead shows "No itineraries yet" (1.14) or says there is no lead (2.19).

**I would pick B.** The owner decides.

### UN-05. What the tab, the list and the responsible person are called (step 1.3)

Today: tab "Itineraries", heading "Client Itineraries", label "Assigned Agent" (facts #86, #87). The brief says "opportunities", and for the person both "assigned agent" and "owner" (facts #15, #21). The walkthrough says "trips" and "trip groups" (fact #47).

- **A. "Opportunities" for the tab and the heading; "Assigned Agent" for the person.** Trade-off: the client's own word for the new thing and the label designers already know; "opportunity" is a sales word some designers may not use.
- **B. "Trips" for the tab and the heading.** Trade-off: the plainest word and the walkthrough's, but the brief, the meeting and every later brief say "opportunity", so the page and the team would use two words for one thing.
- **C. Keep "Itineraries".** Trade-off: nothing to relearn, but the tab would be named after what is one level down.

**I would pick A.** The owner decides.

### UN-06. How a client with no opportunities starts the first one (step 1.10)

Build New Itinerary and Import Booking move into the opportunity (fact #125), so a client with no opportunities has no button that starts a trip (DE-06). The client also said "when you build your first itinerary, it creates your first opportunity" (fact #140).

- **A. New Opportunity only.** The empty state opens the dialog of map 04; the designer then builds inside the new, empty opportunity. Trade-off: one way in, all of it on this page; two steps before any building starts.
- **B. Both: Build New Itinerary and New Opportunity.** Build New Itinerary goes to the builder, and the first opportunity is made by the builder when the quote is generated (fact #140). Trade-off: matches what the client described and today's "Create one"; the automatic name and the arrival back on this page depend on the builder, which is outside this project.
- **C. Build New Itinerary only.** Trade-off: no empty opportunities are ever made from here; but a designer cannot set up and name a trip before quoting it.

**I would pick B.** Import Booking for a client with no opportunities is the same question and would follow the same answer. The owner decides.

### UN-25. How today's itineraries are grouped on day one (step 1.21)

A question for the client, not a design choice. It is on the map because the answer decides what designers see first, and because an itinerary can't be moved afterwards (fact #23).

- **A. One opportunity per existing itinerary.** Trade-off: never wrong, but versions of one trip are split across opportunities for good.
- **B. One opportunity per client, holding everything.** Trade-off: versions stay together, but unrelated trips share an opportunity for good.
- **C. Either of the above, plus a one-time tidy-up** in which a designer may merge or re-sort, as an exception to the fixed rule. Trade-off: the only direction that can end up right; it is new work for the client and bends a rule they called fixed.

**I would raise C with the client.** The first wireframe uses sample clients that are already grouped. The owner decides what to ask.

### UN-26. Does Recent Activity record opportunity events (step 1.9; open item O-27)

- **A. It stays as it is:** the client's own activity, such as logins. Trade-off: nothing to design; a change of lead or of Assigned Agent leaves no trace on the page.
- **B. It also lists opportunity events:** created, renamed, lead changed, Assigned Agent changed. Trade-off: answers "who changed this"; needs the client to record those events, and may overlap the coming "summary of what changed" (fact #20).

**I would pick A** for the first wireframe. The owner decides.

## What the client's version left out

- The brief names one empty state, "a client who has no trips yet". The map has four: no opportunities (1.10), nothing current (1.11), nothing past (1.12), and an opportunity with no itineraries (1.14).
- With the actions moved into opportunities, a client with none has no way to start (DE-06).
- Nothing says what loading or a failed load looks like (1.2, 1.16, 1.17).
- Nothing says how the existing flat lists become opportunities (1.21).
- "Current and past" has a rule (fact #24), but the rule leaves three cases open (UN-01).
