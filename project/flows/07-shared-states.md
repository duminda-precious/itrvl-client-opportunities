# 07. Shared states

Revised 2026-12-16 for Version A (F-74; spec 006): steps 7.8 and 7.10 only. No step here said the top card is the lead. The rest is as written on 2026-11-27.

**What this is:** the small flows that every journey on the page shares: loading, an action in progress, a failure, a lost connection, a page that has gone out of date, permissions, coming back, dialogs, notices and Undo. Maps 01 to 06 point here instead of repeating them.

**From:** no source describes any of these. The brief, the walkthrough and the production captures show only pages that loaded and actions that worked. Everything here is the map's addition, and is the flow designer's judgment unless marked unknown. The style sheet's rules are followed where they apply (facts #51, #56, #57).

Read `00-overview.md` first for the legend, the names and the full lists.

## The map

```mermaid
flowchart TD
  a["Any action that changes something:<br/>create, rename, reassign, make inactive,<br/>change the lead, copy, delete"] --> p{"May this agent<br/>do it?"}
  p -->|"UNKNOWN who may (UN-22)"| s7_6["UNKNOWN 7.6 Not allowed:<br/>the action is absent,<br/>or unavailable with a reason"]
  p -->|"yes"| s7_2(["MICRO 7.2 Working:<br/>the control shows it;<br/>a second press is ignored"])
  s7_2 --> q{"What came back?"}
  q -->|"it worked"| s7_9(["MICRO 7.9 The change itself is the feedback;<br/>a notice only if it is out of view<br/>or can be undone"])
  s7_9 --> s7_10(["MICRO 7.10 Undo, for a short time,<br/>on changes that can be taken back"])
  q -->|"it failed"| s7_3("SAD 7.3 Nothing is shown as changed.<br/>Typed text is kept.<br/>A plain message and Try Again")
  s7_3 -->|"Try Again"| s7_2
  q -->|"no connection"| s7_4("SAD 7.4 Says the connection is lost;<br/>what is on screen can still be read")
  s7_4 -->|"connection back"| r["The page refreshes itself"]
  q -->|"someone else changed it"| s7_5("SAD 7.5 Says what changed;<br/>shows it as it is now;<br/>nothing is overwritten")
  q -->|"signed out"| s7_13("SAD 7.13 Sign in again,<br/>then back to this page")

  l["Opening the page"] --> s7_1(["MICRO 7.1 Loading:<br/>header first, list as rows"])
  b["Leaving and coming back"] --> s7_7(["MICRO 7.7 The same opportunity<br/>is open, at the same place"])
  d["Any dialog"] --> s7_8(["MICRO 7.8 Titled; focus moves in;<br/>Esc closes; focus returns"])

  classDef unknown stroke-dasharray: 5 5
  class s7_6 unknown
```

## Steps

| # | State | Kind | What happens | Applies to |
|---|---|---|---|---|
| 7.1 | Loading the page | Micro | The client's name and email appear first. The list area shows it is loading, in the shape of the rows to come, so the page does not jump when they arrive. If an opportunity loads its itineraries only when opened, that small area shows the same. With reduced motion turned on, nothing pulses: it only fades (fact #56) | 1.2, 2.24 |
| 7.2 | An action in progress | Micro | The button or menu item that was pressed shows it is working and can't be pressed again. Two presses make one opportunity, one copy, one change. The rest of the page stays usable | 3.3, 4.5, 6.2, 6.14 |
| 7.3 | An action fails | Sad | Three rules. Nothing on the page shows the change until the change has really happened, so a failure never has to "undo" what the designer saw. Whatever was typed is still there. The message says, in plain words, what did not happen ("The name wasn't saved", SAMPLE), not a code, and sits next to the thing it is about with Try Again. A dialog that fails stays open | 1.16, 2.23, 3.6, 4.12, 5.6, 5.14, 5.27, 6.11 |
| 7.4 | The connection is lost | Sad | A line across the page says the connection is lost. What is already on screen can still be read and opened. An action that changes something says it can't be done right now and loses nothing typed. When the connection returns, the line goes and the list refreshes itself | 1.18, 4.13 |
| 7.5 | The page is out of date | Sad | Different agents may work on one client (fact #9), so an opportunity can change while someone else has the page open. The page does not need to update live. When an action meets a change made by someone else, it does not go through blindly: a message says what changed ("Test agent One made another itinerary the lead", SAMPLE), and the opportunity is shown as it is now. The page also refreshes when the designer comes back to the browser tab | 3.7; every action in maps 02 to 06 |
| 7.6 | Not allowed | Unknown | No source says who may do what: **UN-22**. Whatever the answer, an action a person may never do is not shown to them, and an action that is unavailable only for now (Delete on an opportunity that holds itineraries, 5.25) is shown as unavailable with its reason | 5.18, 5.25, 6.12 |
| 7.7 | Leaving and coming back | Micro | After Edit Itinerary, the builder, the Client Details tab, or the browser's Back: the same opportunity is open, Past is open or folded as it was left, and the page is at the same place. A dialog that was open is not reopened. A new itinerary that arrived meanwhile is in its place (2.12, 6.6) | 1.8, 1.20, 2.7, 2.12 |
| 7.8 | Dialogs | Micro | Only two dialogs are mapped: the new opportunity (4.2) and the change of lead (3.2). **Changed:** step 3.2 is replaced; since 2026-12-03 the lead changes at once with a notice and Undo, and Version A keeps that, so one dialog is left. Each has a title that says what it does. Keyboard focus moves into it when it opens, stays inside it, and goes back to the control that opened it when it closes. Esc and a close button always close it. The main button says what it does ("Create", "Make Lead"), never "OK" | 3.2, 4.2 |
| 7.9 | Feedback after a change | Micro | The change itself is the feedback when it happens where the designer is looking: a new row, a new name, the word Lead in a new place. A separate notice is used only when the change is out of view (a copy that landed in a folded group) or when it carries Undo. It stays long enough to read and to reach, and it is announced to screen readers | 3.11, 4.6, 5.3, 5.11, 6.4 |
| 7.10 | Undo | Micro | Offered on changes made by hand that can be taken back: an itinerary made inactive (2.9), a change of lead (3.11), a change of Assigned Agent (5.11), a deleted empty opportunity (5.24). **Added 2026-12-16:** a change of favorite (map 03, step 3.23) and "Mark as Confirmed" (map 12, step 12.23; the lead's judgment). Undo puts things back exactly as they were, with no second question. It is the reason these actions have no "are you sure" dialog. The time it stays is SAMPLE (about 8 seconds) | 2.9, 3.11, 5.11, 5.24 |
| 7.11 | Long names and long lists | Micro | A long opportunity or itinerary name is cut short in a row and shown in full on hover and when open. Past lists and agent lists follow 1.19 and 5.15 | 1.19, 4.17, 5.15 |
| 7.12 | Words, not colour | Micro | Lead, Active, Inactive, Current, Past and every booking status are written as words. A dot or a tint may go with the word, never in place of it | Fact #57; every map |
| 7.13 | Signed out | Sad | If the session has ended, the designer signs in again and is brought back to this client page. How the app handles this today is not shown by any source | Every map |
| 7.14 | Acting as another agent | Unknown, small | The top bar has a "Masquerade" button (fact #85). No source says whether the "current agent" pre-filled into a new opportunity (4.2) is then the agent being acted as. Part of **UN-22** | 4.2 |

## Unknown step, with directions

### UN-22. Who may see and change which opportunities (step 7.6; open item O-27)

The brief says different agents may handle different trips for one client (fact #9), and the meeting asked "who is responsible" for opportunities (fact #131). No source gives a rule.

- **A. Everyone who can open the client can do everything** to every opportunity. Trade-off: one version of the page, and a colleague can cover for an absent agent (the way out of DE-11); nothing stops an agent changing a trip that is not theirs.
- **B. Everyone sees every opportunity; only its Assigned Agent, and an administrator, can change it.** Other agents see it without the actions, and a line says who to ask. Trade-off: each trip is protected; the page needs a second, reduced state for every opportunity, and an absent agent blocks their colleagues.
- **C. Agents see only their own opportunities.** Trade-off: the simplest page for each agent; it removes the reason for the layer, which is to see all of a client's trips together.

**I would pick A for the first wireframe,** and ask the client what rule their system has. The owner decides.

## What the client's version left out

All of it. The supplied material has no loading state, no failure, no lost connection, no clash between two agents, no permissions and no return behaviour. These are cheap to decide now and costly to find in the build.
