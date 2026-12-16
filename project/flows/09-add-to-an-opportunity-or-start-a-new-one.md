# 09. Add to an opportunity, or start a new one

Revised 2026-12-16 for Version A (F-74; spec 006): one sentence in UN-33 only. The rest of this map was not revised.

**Journey:** a returning client already has one current opportunity. The designer is about to build a new itinerary and has to put it in the right place: in that opportunity, or in a new one.

**From:** the client's brief of 5 December, use case U02 (feedback note F-26): "How does the designer choose between adding to that opportunity and starting a new one?" Earlier: walkthrough U02, "Every new itinerary has to land in the right group, without slowing the designer down" (fact #40).

**Reference, not the spec:** the brief gives the question only.

**Where this map stops:** the builder and the import screen are **outside this page**. Starting a trip from inside the builder, with its own client and opportunity pick, is parked (open item O-17) and not mapped.

Read `08-tell-the-four-kinds-apart.md` for how maps 08 to 16 are written, and `00-overview.md` for the legend.

## The map

```mermaid
flowchart TD
  s9_1["9.1 On the client page,<br/>about to build a new itinerary"] --> q1{"Is it the same trip<br/>as an opportunity here?"}
  q1 -->|"yes: another option<br/>for that trip"| s9_2["9.2 Open that opportunity<br/>in the side menu"]
  s9_2 --> s9_3["9.3 Build New Itinerary,<br/>in the opened opportunity's heading<br/>(UNKNOWN how the choice is shown, UN-32)"]
  s9_3 --> lb[["LEAVES PAGE 9.4 the builder,<br/>with the client and the opportunity known<br/>(outside this page)"]]
  q1 -->|"no: a different trip"| s9_5["9.5 New Opportunity,<br/>in the side menu"]
  s9_5 --> s9_6["9.6 Name it, Create:<br/>an empty opportunity opens"]
  s9_6 --> s9_7["9.7 Build New Itinerary,<br/>in its empty state"]
  s9_7 --> lb
  q1 -->|"not sure"| s9_8("SAD 9.8 Nothing on the page says<br/>what belongs in one opportunity")
  lb -->|"quote generated"| s9_9["9.9 Back: the new itinerary<br/>is in that opportunity<br/>(UNKNOWN its place, UN-33)"]
  lb -->|"left without finishing"| s9_10(["MICRO 9.10 Nothing was made"])
  s9_10 --> s9_11{{"DEAD END 9.11 An empty opportunity<br/>is left over.<br/>Way out: Delete, in its menu"}}
  s9_3 --> s9_12("SAD 9.12 The wrong opportunity was open<br/>when Build New Itinerary was pressed")
  s9_12 --> s9_13{{"DEAD END 9.13 (DE-12) It was built in the wrong<br/>opportunity and can't be moved.<br/>Way out only if map 16 gives one"}}
  s9_2 --> s9_14["UNKNOWN 9.14 The only fitting opportunity<br/>is a past one (UN-34)"]
  s9_1 --> s9_15[["LEAVES PAGE 9.15 The designer starts<br/>in the builder instead<br/>(outside this page; parked, O-17)"]]
  s9_1 --> s9_16(["MICRO 9.16 Import Booking, Duplicate Itinerary<br/>and Copy to Builder make the same choice<br/>by where they are pressed"])

  classDef unknown stroke-dasharray: 5 5
  class s9_14 unknown
```

## Steps

| # | Step | Kind | What happens | On the page today | Source |
|---|---|---|---|---|---|
| 9.1 | About to build | Happy | The designer is on the client page. It opened on the first current opportunity | Exists | Spec 002 |
| 9.2 | Open the opportunity the itinerary belongs to | Happy | From the side menu. With one current opportunity it is already open | Exists | Spec 002 |
| 9.3 | Build New Itinerary, inside the opportunity | Happy, with an unknown | The button sits in the opened opportunity's heading, beside Import Booking and Share Client Portal. Where it is pressed is the choice: the itinerary goes into the opportunity that is open. The button does not name that opportunity. Whether place alone is enough: **UN-32** | Exists, as a placeholder that says where it would lead | Fact #125; map 02, step 2.11 |
| 9.4 | The builder | Leaves page | Outside this page. The client and the opportunity are already known, so the builder's own pick is not needed on this route | Placeholder | Fact #40; O-17 |
| 9.5 | New Opportunity | Happy | The button is in the side menu, above the list, at all times | Exists | Map 04 |
| 9.6 | Name it, Create | Happy | The small window of map 04: the name, the client shown and fixed, Cancel and Create. The new opportunity is added to Current and opened, showing "No itineraries yet" | Exists | Map 04; spec 002 |
| 9.7 | Build New Itinerary, in the empty state | Happy | The empty opportunity's one action. Its line says the first itinerary "becomes the lead" | Exists, as a placeholder | Spec 002 |
| 9.8 | Not sure which | Sad | The question the designer has to answer is "is this the same trip?". Nothing on the page says what an opportunity is for: one trip with all its versions. A designer who has only ever seen a flat list may add a second trip to the open opportunity because the button is there. The way out is in the choice of **UN-32** | Needs an answer | Brief, Goal ("Today a client's itineraries are a flat list") |
| 9.9 | Back with the new itinerary | Happy, with an unknown | The new itinerary belongs to the opportunity it was started from. Where it lands in the order, and whether the first one in an empty opportunity becomes the lead by itself: **UN-33** | New: the return is not built, because the builder is a placeholder | Facts #22, #140; brief rule 1 |
| 9.10 | The builder was left without finishing | Micro | Nothing is created. The opportunity is as it was | New | Map 02, DE-10 |
| 9.11 | An empty opportunity is left over | Dead end with a way out | If New Opportunity was pressed first and the builder was then abandoned, an empty opportunity stays in Current. Its menu has Delete, which is available only while it is empty | Exists | Map 05, step 5.24; `OpportunityPanel.tsx` |
| 9.12 | The wrong opportunity was open | Sad | With several current opportunities, the page opens on the first. A designer who presses Build New Itinerary without changing it builds in that one. The more current opportunities a client has, the more likely this is | Exists, as a risk | Flow designer's reading of the page |
| 9.13 | Built in the wrong opportunity | Dead end (DE-12, the same trap as DE-01) | "An itinerary can't be moved to another opportunity" (decision 2026-11-27). Today the only workaround is to build it again and make the wrong one inactive. The brief's U10 asks how a designer fixes a wrong grouping: if moving is allowed there (map 16), this dead end gets its way out | No way out today | Decision 2026-11-27; brief U10 |
| 9.14 | The only fitting opportunity is a past one | Unknown | A client comes back to a trip that has ended, or was dropped and has slipped into Past. Building inside a past opportunity would bring it back to Current under the date rule (map 05, step 5.20). Whether that is meant, or a new opportunity should be started: **UN-34** | Needs an answer | Fact #24 |
| 9.15 | Starting in the builder instead | Leaves page | Outside this page, and parked: the builder's own "pick the client, then the opportunity" step (O-17). The same choice has to be offered there, and the two should use the same words | Not on this page | Fact #18; O-17 |
| 9.16 | The other ways an itinerary arrives | Micro | Import Booking is beside Build New Itinerary and makes the same choice by place. Duplicate Itinerary and Copy to Builder are on a card's menu and always land in that card's opportunity (fact #19): there is no choice to make, and no way to start a new opportunity from a copy | Exists (Duplicate works; the other two are placeholders) | Fact #19; map 06 |
| 9.17 | A client with no opportunities | Micro | The empty client state offers New Opportunity only. There is nothing to choose between | Exists | Spec 002 |
| 9.18 | Pressed twice, a failure, no connection | Micro, Sad | As map 07 (7.2, 7.3, 7.4) | As map 07 | Map 07 |

## Unknown steps, with directions

### UN-32. How the choice is put to the designer (steps 9.3, 9.8, 9.12). For the owner

The default for this kind of step is a chooser: press "New", then pick an existing group or make one. Comparable products mostly do the opposite and let place decide: in Render's "Add new" menu, seen on Mobbin, "Project" is simply one more entry beside the things that go into a project. The page as built also lets place decide.

- **A. As built: place is the choice.** Build New Itinerary inside the opportunity adds to it; New Opportunity in the side menu starts a new one. Trade-off: no extra step, which is what the walkthrough asked for ("without slowing the designer down"); the button does not say where the itinerary will go, and a mistake cannot be undone today (9.13).
- **B. Place is the choice, and the target is named.** The same two buttons, but the one inside the opportunity says which opportunity it adds to, on the button or in a line beside it, and the builder repeats it on arrival with a way to change it (that part is outside this page). Wording SAMPLE. Trade-off: one glance confirms the target, still no extra step; a long opportunity name makes a long button, and the builder's half depends on the client.
- **C. A question at the moment of pressing.** One "Build New Itinerary" for the client opens a short list: each current opportunity, and "New opportunity". Trade-off: the choice cannot be skipped, and it teaches what an opportunity is; one more step on every build, also for a client with a single opportunity (no source says how common that is), and it moves the button out of the opportunity, against fact #125.

**I would pick B.** If map 16 ends with moving allowed, A becomes acceptable, because a wrong landing can then be fixed. The owner decides.

### UN-33. Where the new itinerary lands (step 9.9). For the client, then the owner

- In an opportunity that already has a lead: the brief's rule 1 says "The lead never changes on its own", so the new itinerary is not the lead. No source says where in the order it arrives. Duplicate Itinerary, as built before 2026-12-16, put the copy directly after the lead, which was then the top card. Under Version A the lead has no fixed place and the top card is the favorite, so that rule no longer gives a place; where a new card lands is asked in map 10, UN-73.
- In an empty opportunity: the page says the first itinerary "becomes the lead". That is the lead being set without the designer choosing it, which sits oddly beside rule 1, though there is nothing else to choose. The brief's own U10 sets a lead automatically at launch ("the confirmed itinerary, else the newest"). Whether the first itinerary is the lead by itself is asked in `brief-questions.md`.

### UN-34. Adding to a past opportunity (step 9.14). For the client

Not guessed. The question: when a designer builds a new itinerary inside a past opportunity, does that opportunity become current again, and is that what the client wants, or should a returning trip always be a new opportunity?

## Comparable flows drawn on

Found with Mobbin `search_flows` (web) on 2026-12-08. Previews are a few spaced screens of demo accounts; none was clicked through.

| Flow | What was taken from it | Used in |
|---|---|---|
| [Render, Adding a project](https://mobbin.com/flows/cc5eeffb-e191-49d5-95ce-b5bbf79d0cd2) | The "Add new" menu lists the group ("Project") as one more thing to add, beside the items that go into it. No chooser step asks "into which project?" | UN-32, direction A |

## Where this map departs from the brief

- The brief treats U02 as one moment of choosing. The map shows the choice is made twice on the page already, by where two buttons sit, and that the weak point is not the choice but a wrong landing that cannot be corrected (9.13).
- Import Booking and the copy actions are added: they put an itinerary into an opportunity too, and the brief does not mention them.

## What the brief left out

- A wrong choice and how it is put right (9.12, 9.13).
- An abandoned start (9.10, 9.11).
- A returning client whose only matching opportunity is past (9.14).
- Starting from the builder for a returning client, which is where many itineraries begin (9.15; parked).
- A copy of an old trip meant as the start of a new one lands in the old opportunity (map 06, DE-02), and there is no "copy into a new opportunity".
