# 04. Start a new opportunity

**Journey:** the designer creates an opportunity from the client page.

**From:** brief flow 4 (fact #17: its name "defaults to the first itinerary's month and countries, for example 'Claire Whitman Botswana', and can be renamed"); decision 2026-11-27 ("A new opportunity is created in a small dialog with the name as the main editable line and the owner pre-filled as the current agent"); decision 2026-11-27 (creating one from the client page is in scope now).

**Reference, not the spec:** research 03, option B; production screen 1, the "Create one" text button (fact #87).

Read `00-overview.md` first for the legend, the names and the full lists.

## The map

```mermaid
flowchart TD
  s4_1["4.1 New Opportunity:<br/>next to the list heading,<br/>or in the empty state"] --> s4_2["4.2 A small dialog opens:<br/>the name as the main line<br/>(UNKNOWN starting name, UN-18),<br/>Assigned Agent pre-filled,<br/>the client shown"]
  s4_2 --> s4_3["4.3 Type or edit the name"]
  s4_2 --> s4_4(["MICRO 4.4 Change the<br/>Assigned Agent here"])
  s4_3 --> q1{"Is there a name?"}
  q1 -->|"no"| s4_8(["MICRO 4.8 Create is not available;<br/>the name line says why"])
  s4_8 --> s4_3
  q1 -->|"yes, same as another"| s4_9["UNKNOWN 4.9 Two opportunities<br/>with one name (UN-19)"]
  s4_9 --> s4_5
  q1 -->|"yes"| s4_5["4.5 Create<br/>(working: a second press is ignored)"]
  s4_5 --> q2{"Did it go through?"}
  q2 -->|"failed"| s4_12("SAD 4.12 The dialog stays,<br/>the name is kept,<br/>Try Again")
  s4_12 -->|"Try Again"| s4_5
  q2 -->|"yes"| s4_6["4.6 The dialog closes.<br/>The new opportunity is first<br/>in Current, open and empty"]
  s4_6 --> s4_7["4.7 Next: Build New Itinerary<br/>or Import Booking<br/>(map 02, steps 2.11 and 2.13)"]
  s4_2 -->|"Cancel, Esc or close"| s4_10(["MICRO 4.10 Nothing is created"])
  s4_12 -->|"Cancel"| s4_10
  s4_6 --> s4_14{{"DEAD END 4.14 (DE-04)<br/>Created by mistake.<br/>Way out: Delete, map 05 step 5.24,<br/>if the owner accepts it"}}
  s4_15["OUT 4.15 Create And Add Another"]
  s4_16(["MICRO 4.16 The other way in:<br/>building the first itinerary<br/>creates the first opportunity"])

  classDef unknown stroke-dasharray: 5 5
  class s4_9 unknown
```

## Steps

| # | Step | Kind | What happens | Source |
|---|---|---|---|---|
| 4.1 | Start | Happy | "New Opportunity" (SAMPLE label) is next to the list heading at all times (1.22), and in the empty state of a client with none (1.10) | Fact #17; research 01 suggestion 3 |
| 4.2 | The dialog opens | Happy, with an unknown | A small dialog over the page, titled for what it does. It holds three things. The name, as the main editable line, with the cursor in it; what it starts with is open: **UN-18**. The Assigned Agent, already set to the agent who is creating it. The client, shown and not editable, so it is plain whose opportunity this is. Buttons: Cancel and Create. The dialog follows 7.8 | Decision 2026-11-27; research 03 (folk, Zoho "Connected To") |
| 4.3 | Type or edit the name | Happy | The designer writes the name. The brief's example is "Claire Whitman Botswana" (fact #17) | Fact #17 |
| 4.4 | Change the Assigned Agent in the dialog | Micro | Optional. The same list of agents as in 5.9. If the list can't be loaded, the pre-filled agent stays and the opportunity can still be created | Decision 2026-11-27; fact #89 |
| 4.5 | Create | Happy | The button shows it is working, and a second press or a second Enter does nothing, so only one opportunity is made (7.2) | Nobody described it |
| 4.6 | Created | Happy | The dialog closes. The new opportunity is the first row in Current, already open, showing "No itineraries yet" with its two actions (2.17). Keyboard focus is on it. No notice is shown: the new row is the feedback (7.9) | Flow designer's judgment |
| 4.7 | The next step | Happy | Build New Itinerary (2.11) or Import Booking (2.13), inside the new opportunity | Facts #15, #125 |
| 4.8 | No name | Micro | Create is unavailable while the name is empty or only spaces. Pressing Enter anyway makes the name line say a name is needed. The message is tied to the field | Nobody described it |
| 4.9 | The same name as another | Unknown | A client may well have two trips to the same place: **UN-19** | Nobody described it |
| 4.10 | Cancel | Micro | Cancel, the Esc key or the close button shuts the dialog and nothing is created. A typed name is discarded without a question: it is one short line | Brief task: "cancelling a dialog" |
| 4.11 | A click outside the dialog | Micro | Closes it only if nothing has been typed. Once the name has been edited, a click outside does nothing, so a slip of the mouse does not lose it | Flow designer's judgment |
| 4.12 | It failed | Sad | The dialog stays open with the name and agent as they were, says the opportunity was not created, and offers Try Again and Cancel (7.3) | Nobody described it |
| 4.13 | No connection | Sad | As 4.12, with the message of 7.4 | Nobody described it |
| 4.14 | Created by mistake | Dead end; way out depends on UN-21 (DE-04) | A wrong click, or a trip that never happened, leaves an empty opportunity in Current for good (UN-01). The way out is Delete (5.24) | Nobody described it |
| 4.15 | Create And Add Another | Out | Research 03's option B included it, for a client planning two trips at once (fact #9). The decision carried forward the small dialog, the name line and the pre-filled owner; it did not name this button. Listed so it is not lost | Research 03, option B |
| 4.16 | The other way a first opportunity appears | Micro | "When you build your first itinerary, it creates your first opportunity" (fact #140). That happens in the builder. On this page the designer finds a new opportunity already holding its first itinerary (2.12), with a name the builder gave it from the itinerary's month and countries (fact #17). It can be renamed (5.1) | Facts #17, #140 |
| 4.17 | A long name | Micro | The name line accepts a long name; rows cut it short with the full name available on hover and when open (7.11). The limit is SAMPLE (80 characters) | Flow designer's judgment |
| 4.18 | Where it sits before it has an itinerary | Micro | In Current (UN-01) | Fact #24 |

## Unknown steps, with directions

### UN-18. The name of a new opportunity before any itinerary exists (step 4.2; open item O-26)

The brief says the name "defaults to the first itinerary's month and countries" (fact #17). An opportunity started from the client page has no itinerary yet. The brief's own example, "Claire Whitman Botswana", has the client's name and a country, and no month.

- **A. Empty, and required.** The name line opens empty with a hint, and Create waits for a name. Trade-off: nothing is made up; the designer types the whole name every time.
- **B. Pre-filled with the client's name, cursor at the end.** The designer adds the place: "Claire Whitman" becomes "Claire Whitman Botswana". Trade-off: one or two words to type, and the result has the shape of the brief's example; if the designer types nothing more, the opportunity is named after the client alone.
- **C. A stand-in name now, replaced when the first itinerary arrives.** For example "Claire Whitman, new trip" (SAMPLE), which changes to the month-and-countries default once an itinerary exists, unless the designer has edited it. Trade-off: follows the brief's rule exactly; a name that changes by itself is a surprise, and the page has to remember whether it was edited.

**I would pick B.** A question goes to the client: is the default "month and countries", or "client name and country" as in the example? The owner decides.

### UN-19. Two opportunities with the same name (step 4.9)

- **A. Allowed, silently.** Trade-off: nothing to build; two rows that read the same are told apart only by their dates.
- **B. Allowed, with a note under the name line** saying this client already has an opportunity with this name. Trade-off: the designer can add a year or keep it; one more message to write.
- **C. Not allowed.** Trade-off: every row is unique; a repeat trip to the same place, which is ordinary for these clients, is blocked for no good reason.

**I would pick B,** and leave the note out of the first wireframe. The owner decides.

## What the client's version left out

- The default name needs an itinerary that does not exist yet (UN-18), and the brief's rule and its example do not match.
- There are two ways a first opportunity comes to exist, this dialog and the builder (4.16), and the brief describes them in different places without joining them.
- Nothing covers an empty name (4.8), a repeated name (4.9), a cancelled dialog (4.10), a failure (4.12) or a double press (4.5).
- An opportunity created by mistake has no way out in any source (DE-04).
