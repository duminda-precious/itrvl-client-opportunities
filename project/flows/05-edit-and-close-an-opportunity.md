# 05. Edit and close an opportunity

**Journey:** the designer renames an opportunity, changes its Assigned Agent, and deals with an opportunity that is finished, dropped or made by mistake.

**From:** brief "Open for you to decide" (fact #21): "(1) how a designer creates, edits and closes an opportunity", "(3) how an opportunity shows its owner, and how ownership is changed", "(4) how current and past opportunities are separated"; the meeting's open question on creating, editing and deleting (fact #131); walkthrough U01 "Renaming a group" (fact #39); fixed rule, fact #24; decision 2026-11-27 ("How an opportunity is closed, and the researcher's questions O-21 to O-27, are settled in phase 3 Flows").

**Reference, not the spec:** production screen 1, the agent menu (fact #89); research 03.

Read `00-overview.md` first for the legend, the names and the full lists.

## The map

```mermaid
flowchart TD
  subgraph rn["Rename"]
    s5_1["5.1 Rename, from the<br/>opportunity's menu"] --> s5_2["5.2 The name becomes a field,<br/>in place"]
    s5_2 -->|"Enter or Save"| q1{"Is the name<br/>usable and new?"}
    s5_2 -->|"Esc"| s5_2x(["MICRO The old name stays"])
    q1 -->|"empty"| s5_4(["MICRO 5.4 Not saved;<br/>the field says why"])
    q1 -->|"unchanged"| s5_5(["MICRO 5.5 Nothing is saved"])
    q1 -->|"yes"| q2{"Saved?"}
    q2 -->|"yes"| s5_3["5.3 The new name shows<br/>everywhere"]
    q2 -->|"failed"| s5_6("SAD 5.6 The field stays open<br/>with the typed name; Try Again")
  end

  subgraph ag["Change the Assigned Agent"]
    s5_9["5.9 Press the Assigned Agent<br/>on the opportunity"] --> q3{"Did the list<br/>of agents load?"}
    q3 -->|"failed"| s5_13("SAD 5.13 Says so; Try Again")
    q3 -->|"yes"| s5_10["UNKNOWN 5.10 Pick an agent:<br/>at once, or confirmed (UN-20)"]
    s5_10 -->|"same agent, or closed<br/>without picking"| s5_12(["MICRO 5.12 Nothing changes"])
    s5_10 --> q4{"Saved?"}
    q4 -->|"yes"| s5_11["5.11 The new name shows;<br/>notice with Undo"]
    q4 -->|"failed"| s5_14("SAD 5.14 The old agent stays;<br/>says so")
    s5_11 --> s5_17["UNKNOWN 5.17 Is the new agent<br/>told? (UN-20)"]
    s5_18{{"DEAD END 5.18 (DE-11)<br/>The Assigned Agent no longer<br/>works here. Way out only if<br/>anyone may reassign (UN-22)"}}
  end

  subgraph cl["Past, close and delete"]
    s5_19["5.19 Becomes Past by itself<br/>when its last trip ends"] --> s5_20["5.20 Comes back to Current by itself<br/>when it gets a future itinerary"]
    s5_21["UNKNOWN 5.21 Close by hand<br/>(UN-02)"] --> s5_22["UNKNOWN 5.22 Reopen<br/>(UN-02)"]
    s5_23{{"DEAD END 5.23 (DE-05)<br/>A dropped trip stays in Current<br/>until its dates pass.<br/>No way out without UN-02"}}
    s5_24["UNKNOWN 5.24 Delete<br/>(UN-21)"] --> q5{"Does it hold<br/>itineraries?"}
    q5 -->|"yes"| s5_25(["MICRO 5.25 Delete is not available;<br/>the reason is shown"])
    q5 -->|"no"| s5_24b["It is removed;<br/>notice with Undo"]
    s5_26["UNKNOWN 5.26 Is a past<br/>opportunity locked? (UN-23)"]
  end

  classDef unknown stroke-dasharray: 5 5
  class s5_10,s5_17,s5_21,s5_22,s5_24,s5_26 unknown
```

## Steps

### Rename

| # | Step | Kind | What happens | Source |
|---|---|---|---|---|
| 5.1 | Start | Happy | "Rename" (SAMPLE label) in the opportunity's menu (2.26). Whether the name can also be pressed directly is a wireframe matter | Fact #17 "can be renamed"; fact #39 |
| 5.2 | Edit the name | Happy | The name turns into a field where it stands, holding the current name, selected. Enter or a Save button keeps it; Esc drops the edit and the old name stays. No dialog: the name is one line and the change can be made again at any time | Twenty and Plain flows in `00-overview.md`; flow designer's judgment |
| 5.3 | Saved | Happy | The new name shows in the row, in the open opportunity, and anywhere else the opportunity is named. No notice: the changed name is the feedback (7.9) | Flow designer's judgment |
| 5.4 | Empty name | Micro | An empty name, or only spaces, is not saved. The field says a name is needed and stays open | Nobody described it |
| 5.5 | Unchanged | Micro | Enter with the same name closes the field and saves nothing | Nobody described it |
| 5.6 | It failed | Sad | The field stays open with what was typed, says the name was not saved, and offers Try Again. The row still shows the old name (7.3) | Nobody described it |
| 5.7 | The same name as another | Unknown | Follows UN-19 (4.9) | |
| 5.8 | The name never changes by itself | Micro | Once an opportunity has a name, nothing renames it: not a new lead, not a new itinerary, not new dates. The one possible exception is direction C of UN-18 | Flow designer's judgment |

### Change the Assigned Agent

| # | Step | Kind | What happens | Source |
|---|---|---|---|---|
| 5.9 | Start | Happy | The Assigned Agent on the opportunity (2.15) is pressed and opens a list of agents. Today's client-level control is the same kind of menu, listing six agents (fact #89) | Facts #21, #86, #89, #125 |
| 5.10 | Pick an agent | Unknown | Whether the change is saved at once or after a confirmation: **UN-20** | O-27 |
| 5.11 | Saved | Happy | The opportunity and its row show the new agent. A notice names the new agent and offers Undo (7.10) | HubSpot flow in `00-overview.md`; flow designer's judgment |
| 5.12 | Same agent, or no pick | Micro | Picking the agent already assigned, pressing Esc, or clicking away closes the list and changes nothing | Nobody described it |
| 5.13 | The list of agents does not load | Sad | The list says so and offers Try Again. The current agent stays | Nobody described it |
| 5.14 | It failed | Sad | The opportunity still shows the old agent, and a message says the change was not saved (7.3) | Nobody described it |
| 5.15 | A long list | Micro | The captures list six test agents. A real agency may have many more, so the list has a search box above it. The number at which it appears is SAMPLE (more than 8) | Fact #89; Twenty flow in `00-overview.md` |
| 5.16 | An opportunity always has an Assigned Agent | Micro | The list has no "nobody" choice. One product in the references allows an empty owner (Twenty); here the brief gives every opportunity an owner | Fact #21; flow designer's judgment |
| 5.17 | Is the new agent told | Unknown | Part of **UN-20** | O-27 |
| 5.18 | The Assigned Agent no longer works here | Dead end (DE-11) | The opportunity shows the name of someone who can't act on it. If anyone who can open the client may reassign it (UN-22), 5.9 is the way out. If only the Assigned Agent may, there is none | Nobody described it |

### Past, close and delete

| # | Step | Kind | What happens | Source |
|---|---|---|---|---|
| 5.19 | Becomes Past by itself | Happy | "An opportunity stays active while any of its itineraries is in the future" (fact #24). When that stops being true, it moves from Current to Past with no action from anyone. Which itineraries and which date count is UN-01 | Fact #24 |
| 5.20 | Comes back to Current by itself | Happy | A past opportunity that gets an itinerary with future dates, built inside it (2.11) or copied (6.9), is current again by the same rule | Fact #24 |
| 5.21 | Close by hand | Unknown | The brief asks how a designer "closes" an opportunity (fact #21). Whether there is a manual close at all: **UN-02** | Fact #21; O-21 |
| 5.22 | Reopen | Unknown | Exists only if 5.21 does: **UN-02** | O-21 |
| 5.23 | A dropped trip stays in Current | Dead end (DE-05) | The client gives up a trip. Its quotes are dated in the future, so by the fixed rule the opportunity stays in Current until those dates pass. Without a manual close, or direction B of UN-01, the designer can only make its itineraries inactive and wait | Fact #24 |
| 5.24 | Delete | Unknown | The meeting asked how opportunities are deleted and by whom (fact #131): **UN-21**. This is also the way out for an opportunity created by mistake (DE-04) | Fact #131; O-27 |
| 5.25 | Delete is not available | Micro, depends on UN-21 | An opportunity that holds itineraries can't be deleted, because every itinerary must belong to one (fact #22) and can't be moved to another (fact #23). The menu item is shown as unavailable with that reason, so it does not look broken | Facts #22, #23 |
| 5.26 | Is a past opportunity locked | Unknown | **UN-23** | Fact #24 |
| 5.27 | Delete failed | Sad | The opportunity is still there, and a message says it was not deleted. It is not removed from view until it has really been removed (7.3) | Nobody described it |

## Unknown steps, with directions

### UN-02. Can a designer close an opportunity by hand, and reopen it (steps 5.21, 5.22; open item O-21)

The fixed rule already moves an opportunity to Past by date. The question is what a designer does with a trip that was dropped before it happened.

- **A. No manual close.** Past happens by date only. Trade-off: nothing new to design, and the fixed rule is untouched; a dropped trip stays in Current until its dates pass (DE-05), and the brief's "closes an opportunity" is answered with "it closes itself".
- **B. Closing means making everything in it inactive.** This needs direction B of UN-01 (only itineraries still in play keep an opportunity current). The opportunity then moves to Past by itself once all its itineraries are inactive, and a "Close" action could do that in one step, listing the itineraries it will set aside. Reopening is making one of them active again. Trade-off: no new state, and it can always be reversed; it depends on the client agreeing that inactive itineraries don't count.
- **C. Closed is a state of its own.** A "Close" action moves the opportunity to Past whatever its dates, with a confirmation that says what stops and that it can be reopened, and a "Reopen" action on it afterwards. Trade-off: the familiar CRM answer (Pipedrive and Productboard archive this way), and clear to the designer; it overrides a rule the client called fixed, adds a third kind of opportunity (current, past by date, closed by hand), and needs a rule for a closed opportunity that gets a new future itinerary.

**I would pick A for the first wireframe,** with Delete for empty opportunities (UN-21), and put B to the client as the cleaner long-term answer. The owner decides.

### UN-20. Changing the Assigned Agent (steps 5.10, 5.17; open item O-27)

- **A. Picked from the list and saved at once, with Undo.** Trade-off: as light as today's control, and a wrong pick is one click to take back; the new agent finds out only by looking, unless the client's system tells them.
- **B. Picked, then confirmed in a small dialog** with a tick box to tell the new agent (Salesforce does this for a lead's owner). Trade-off: handing a trip to a colleague is deliberate, and they are told; one more dialog, and it promises a message the client's system may not send.
- **C. As A, and the change is also listed in Recent Activity** (UN-26). Trade-off: a record of who handed what to whom; depends on the client recording it.

**I would pick A.** A question goes to the client: is an agent told when an opportunity becomes theirs? The owner decides.

### UN-21. Deleting an opportunity (step 5.24; open item O-27)

- **A. No delete.** Trade-off: nothing can be lost; an opportunity made by mistake stays in Current for good (DE-04).
- **B. Delete only when it holds no itineraries.** It is removed at once, and a notice offers Undo. Trade-off: the one delete that loses nothing and breaks no fixed rule; an opportunity with even one inactive itinerary can't be removed.
- **C. Delete anything, behind a strong confirmation, for some roles only.** Trade-off: full control; deleting an opportunity that holds itineraries either deletes them or leaves them without an opportunity, and the second breaks a fixed rule (fact #22).

**I would pick B.** It is kept apart from closing: delete is for a mistake, close is for a trip that ended or was dropped. The owner decides.

### UN-23. Is a past opportunity locked (step 5.26)

- **A. No.** Past is a grouping, not a lock. A past opportunity can be renamed, reassigned and built in, and its lead can be changed. Trade-off: one set of rules for every opportunity; an old record can be altered.
- **B. Read-only, except Build New Itinerary and copying,** which bring it back to Current (5.20). Trade-off: old records are safe; the page needs a second, reduced version of every opportunity and a reason for each missing action.
- **C. Locked until "Reopen".** Trade-off: explicit; it only makes sense with a manual close (direction C of UN-02).

**I would pick A.** The owner decides.

## What the client's version left out

- The brief leaves create, edit and close "open for you to decide" and gives no steps. This map supplies them, and marks as unknown every one that is a behaviour the owner has to choose.
- "Closes" and "deletes" appear in two different sources as if they were one thing (facts #21, #131). The map keeps them apart.
- The fixed date rule has no answer for a trip dropped early (DE-05).
- Nothing covers an empty name, a failed save, a failed agent list, or an Assigned Agent who has left (5.4, 5.6, 5.13, 5.18).
