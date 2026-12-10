# 10. Start a change from the confirmed lead

**Journey:** the client has a confirmed trip and wants it changed. The designer starts the change from the confirmed lead's card, leaves this page to make it, and comes back to find either a changed lead or a change proposal under it.

**From:** the client's brief of 5 December, use case U04 ("How does the designer start the change?"), rule 2 ("A change proposal only starts from the confirmed lead (Copy to Builder or Edit Itinerary). A trip built from scratch is a plain itinerary") and rule 3 with U03 ("Adding a stay at the start or end of a confirmed trip cancels nothing, so it goes straight on the lead. Changing or removing a booked stay, including new dates or a different room, needs a change proposal"). Feedback notes F-19, F-20. Earlier: the 24 November meeting (facts #141, #147) and walkthrough U03 (fact #42).

**Reference, not the spec:** the brief names the two ways in and nothing between the click and the result.

**Where this map stops:** at the click. Edit Itinerary and the builder are **outside this page**; so is everything U03 asks (how the designer knows an added night goes straight on the lead), because that is decided inside them. The map picks up again when the designer is back.

Read `08-tell-the-four-kinds-apart.md` for how maps 08 to 16 are written, and `00-overview.md` for the legend.

## The map

```mermaid
flowchart TD
  s10_1["10.1 On the confirmed lead's card"] --> q1{"Which way in?<br/>(UNKNOWN which is for what, UN-35)"}
  q1 -->|"the pencil"| e1[["LEAVES PAGE 10.2 Edit Itinerary<br/>(outside this page)"]]
  q1 -->|"menu: Copy to Builder"| e2[["LEAVES PAGE 10.3 the builder,<br/>with the trip loaded<br/>(outside this page)"]]
  q1 -->|"menu: Duplicate Itinerary"| s10_4("SAD 10.4 A plain copy is made:<br/>an option, not a proposal")
  s10_4 --> de13{{"DEAD END 10.5 (DE-13) The copy can't become<br/>a proposal and can't be deleted.<br/>Partial way out: make it inactive,<br/>start again"}}
  e1 --> q2{"What was done there?"}
  e2 --> q2
  q2 -->|"a stay added at the<br/>start or end (U03)"| s10_6["10.6 Back: the lead itself has changed.<br/>No proposal<br/>(UNKNOWN what it shows, UN-38)"]
  q2 -->|"a booked stay changed<br/>or removed (U04)"| s10_7["10.7 Back: a proposal is under the lead<br/>(UNKNOWN when it came to exist, UN-36)"]
  q2 -->|"left without finishing"| s10_8(["MICRO 10.8 Nothing changed<br/>(depends on UN-36)"])
  s10_7 --> m11["Go to map 11"]

  n1["10.9 The same two actions, pressed on<br/>something that is not the confirmed lead"] --> s10_10["UNKNOWN 10.10 What each one makes<br/>(UN-37)"]
  n2["10.11 The confirmed lead is an Africa trip"] --> de14{{"DEAD END 10.12 (DE-14) Changing it<br/>is not part of this.<br/>Way out unknown (UN-39)"}}
  s10_1 --> s10_13(["MICRO 10.13 A proposal is already open:<br/>a second one may be started"])
  s10_13 --> m14["Go to map 14"]

  classDef unknown stroke-dasharray: 5 5
  class s10_10 unknown
```

## Steps

| # | Step | Kind | What happens | On the page today | Source |
|---|---|---|---|---|---|
| 10.1 | On the confirmed lead's card | Happy | The top card, with the word "Lead" and the status "Confirmed". It has three round buttons: the eye, the pencil, and the three dots | Exists | Spec 002; decision 2026-12-08 (UX round 1) |
| 10.2 | The pencil: Edit Itinerary | Leaves page | Outside this page. The button is named "Edit [itinerary name]" for a screen reader and on hover. The brief names it as one of the two ways to start a change proposal, and in the 24 November meeting swapping a room or an accommodation were "atomic change flows" that happen within the itinerary (fact #147); that this means Edit Itinerary is the map's reading, asked in UN-35. Adding a stay at the end (U03) also happens here by the 1 December meeting ("through the add accommodation flow", fact #193) | Exists, as a placeholder | Brief rule 2; facts #147, #193 |
| 10.3 | Copy to Builder | Leaves page | Outside this page. In the card's three-dot menu. The meeting places new start dates and moved accommodations here: "back to the builder with everything preloaded" (fact #147) | Exists, as a placeholder | Brief rule 2; fact #147 |
| 10.4 | Duplicate Itinerary, on the confirmed lead | Sad | The third action in the same menu. It makes a plain copy in the same opportunity, named with "(copy)", as the first option, with no Booking Reference. The brief does not list Duplicate as a way to start a change, so by rule 2 this copy is "a plain itinerary". A designer who wants to try a change may reach for it, because it is the one copy action that stays on the page | Exists | `ItineraryList.tsx`, `changes.ts`; brief rule 2 |
| 10.5 | The copy can't become a proposal | Dead end, partial way out (DE-13) | The designer works on the copy and then learns it is an option: it is not drawn under the lead, it carries no "Changes from", and no source says an option can be turned into a proposal (the client said the reverse cannot happen, F-15). The cards have no Delete. The way out today is to make the copy inactive with the eye and start again with one of the two named ways. Whether the menu should say what each action makes on a confirmed lead is part of **UN-35** | Partial way out | F-15; `ItineraryList.tsx` |
| 10.6 | Back: the lead itself has changed | Happy, with an unknown | U03. A stay was added at the start or end, so nothing was cancelled and no proposal was made. The lead's card now shows the new dates, nights, stays and costs. What its status reads while the added stay is quoted but not yet booked, and whether the change leaves a trace: **UN-38** | New | Brief rule 3, U03 |
| 10.7 | Back: a proposal is under the lead | Happy, with an unknown | U04. A new card sits directly under the lead with the word "Proposal", the status "Quoted", its own facts and costs, and "Changes from [lead's name]" folded at its foot. The changelog gains "Proposal created from [lead's name]". The lead's card has not changed. At what moment the proposal came to exist: **UN-36** | Exists in the sample (drawn; the arrival is not built) | Decisions 2026-12-05, 2026-12-08; spec 002 |
| 10.8 | Left without finishing | Micro | If a proposal exists only once it is quoted, nothing was made and the page is as it was. If it exists from the first change, an unfinished proposal is waiting under the lead and must look unfinished. Depends on **UN-36** | Needs an answer | Nobody described it |
| 10.9 | Not the confirmed lead | Happy | The pencil is on every card and Copy to Builder is in every card's menu, a proposal's included. On an option that was never confirmed, both make or edit "a plain itinerary" (rule 2), as today | Exists | Brief rule 2; spec 002, "Menus now" |
| 10.10 | The cases rule 2 does not settle | Unknown | A confirmed option that is not the lead; a proposal; a canceled itinerary; a lead that is confirmed but inactive; a lead with a stay that failed to book ("1 of 4 stays not confirmed"); a past opportunity's lead: **UN-37** | Needs an answer | F-19; brief rule 2 |
| 10.11 | An Africa lead | Happy up to the click | The page serves Africa and Rest of World trips alike (fact #13) and no longer shows the region on the card (parked, decision 2026-12-05). So an Africa confirmed lead looks the same and has the same pencil and menu | Exists | Fact #13; decision 2026-12-05 |
| 10.12 | Changing a confirmed Africa trip | Dead end (DE-14) | "Changing a confirmed Africa trip isn't part of this" (brief, Out of scope). What the two actions do on such a lead, and whether the designer is told before leaving the page: **UN-39**. Until answered there is no way out to draw | No way out known | Brief, Out of scope |
| 10.13 | A proposal is already open | Micro | "A lead can have several change proposals open at once" (rule 7). Starting again from the lead makes a second one. Nothing warns that one is already open, and nothing should stop it. See map 14 | New | Brief rule 7 |
| 10.14 | Two designers start a change at once | Sad | Different designers may work on one client (fact #9). Each gets a proposal; both appear under the lead (rule 7). No clash to resolve on this page | New | Fact #9; rule 7 |
| 10.15 | Coming back | Micro | The same opportunity is open at the same place (7.7). If something new arrived, it is in its place; whether a notice names it follows map 06, step 6.4 | New | Map 07 |

## Unknown steps, with directions

### UN-35. Which way in is for which change, and whether the page names the start (steps 10.1 to 10.5). For the client, then the owner

The brief names two ways in and does not say when a designer uses which. From the 24 November meeting it looks as if Edit Itinerary is for a change to one stay and the builder for a change to the shape of the trip (fact #147), but the brief does not repeat that, so it is asked, not assumed. On this page the two ways in are a pencil and the second item of a menu; neither says "change this booked trip".

- **A. As built.** The pencil and Copy to Builder stay as they are on every card. The designer learns what kind of change it is after leaving. Trade-off: nothing new on the page and nothing to teach for options; on a confirmed lead, the three actions (the pencil, Copy to Builder, Duplicate Itinerary) lead to three different results and none says which.
- **B. A named start on a confirmed lead.** Its menu gains one action that says what it does, starting a change to the booked trip (label SAMPLE), which goes to wherever the client says a change starts. The pencil and the copy actions stay. Trade-off: "How does the designer start the change?" has one answer that can be found; a fourth action on one kind of card, and it needs the client to say where it leads.
- **C. The menu says what each action makes.** No new action; on a confirmed lead each of the three carries a short second line: one makes a proposal, one a separate option (wording SAMPLE). Trade-off: closes the Duplicate trap (10.5) without adding an entry; menu items with two lines are heavier, and the line is only true if the client confirms rule 2 covers these actions as read.

**I would pick C,** and B only if the client says the proposal is created at the click. The owner decides.

### UN-36. When the proposal comes to exist (steps 10.7, 10.8). For the client

At the click, at the first change to a booked stay, or when the new quote is generated? It decides what the designer finds on this page after giving up halfway: nothing, or an unfinished proposal. If unfinished proposals can exist, they need a state of their own on the card, and that state has no name in any source. Not guessed.

### UN-37. Starting from something that is not the confirmed lead (step 10.10). For the client

Two recorded statements disagree (set out in `brief-questions.md`, part b): on 1 December the client said a proposal can come from "a lead or an option" as long as it is confirmed; the brief says "only from the confirmed lead". Until that is settled the map cannot say what these make:

| Pressed on | Possible readings |
|---|---|
| A confirmed option that is not the lead | A proposal under that option (1 December); or a plain option (the brief) |
| A proposal | A second proposal of the same lead; or a plain option. The proposal's menu holds Copy to Builder today |
| A canceled itinerary | A plain option, as a way to bring a cancelled trip back; or nothing. Its menu holds both copy actions today |
| A confirmed lead that is inactive | As any confirmed lead; or blocked until it is active |
| A lead where a stay failed to book | Whether it counts as "confirmed" for rule 2 |
| A past opportunity's lead | Whether a trip that has ended can still be changed |

### UN-38. What the lead shows after a stay was added straight on it (step 10.6). For the client

Three things nobody has described: the lead's status while the added stay is quoted and not yet paid or booked (the page has "Confirmed" and "1 of 4 stays not confirmed", the second meaning a failed booking); whether the added stay is marked on the stays line until it is booked; and whether an open proposal made before the addition still compares correctly (map 11, step 11.12). The changelog has no entry for "the lead was changed"; whether it should is the owner's.

### UN-39. A confirmed Africa lead (steps 10.11, 10.12). For the client

Do Edit Itinerary and Copy to Builder behave as they do today on a confirmed Africa trip, with no proposal? If so the designer will see two confirmed leads that look the same on this page and behave differently after the click. Whether the page should say so before the click (the region label is parked) is then the owner's.

## Where this map departs from the brief

- The brief treats U03 and U04 as two use cases. On this page they are one journey with one start and two possible results (10.6, 10.7); the fork is outside the page.
- The brief lists two ways to start a proposal. The map adds the third action that sits beside them, Duplicate Itinerary, because it is where a designer can go wrong (10.4).
- Rule 2 is not treated as settled, because it disagrees with the client's own words of 1 December (UN-37).

## What the brief left out

- When a designer uses Edit Itinerary and when Copy to Builder (UN-35).
- Giving up halfway (10.8, UN-36).
- Every starting point other than an active, fully confirmed Rest of World lead (UN-37, UN-39).
- What the lead looks like between "a night was added" and "the night is booked" (UN-38).
- A change started when a proposal is already open (10.13).
