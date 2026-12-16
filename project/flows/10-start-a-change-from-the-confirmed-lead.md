# 10. Start a change from a confirmed itinerary

Revised 2026-12-16 for Version A (F-74; spec 006)

(File name kept: `10-start-a-change-from-the-confirmed-lead.md`. "The confirmed lead" is history: under Version A a proposal can be made from any confirmed itinerary.)

**Journey:** the client has a confirmed trip and wants it changed. The designer starts the change from that confirmed itinerary's card, leaves this page to make it, and comes back to find either the itinerary itself changed, or a change proposal in the list that names it as its original.

**What Version A changes here, in short.** The start is any confirmed itinerary, not only the lead (decision 2026-12-16; this departs from the brief's rule 2). The proposal that comes back is a card of its own, linked both ways to its original; it is not drawn under it (10.7). **Creating a proposal is out of scope of spec 006** and is not built: Duplicate Itinerary on a confirmed itinerary "is still a plain copy; waiting on the owner". So this map is revised only where Version A changes what the designer finds; the making of a proposal stays as unknown as it was.

**From:** decision 2026-12-16 (Version A: "a proposal can be made from any confirmed itinerary and can sit anywhere"; this "replaces … proposals only from the lead (F-19)"); feedback notes F-67, F-74. The client's brief of 5 December, use case U04 ("How does the designer start the change?"), rule 2 ("A change proposal only starts from the confirmed lead (Copy to Builder or Edit Itinerary). A trip built from scratch is a plain itinerary") and rule 3 with U03 ("Adding a stay at the start or end of a confirmed trip cancels nothing, so it goes straight on the lead. Changing or removing a booked stay, including new dates or a different room, needs a change proposal"). Feedback notes F-19, F-20. Earlier: the 24 November meeting (facts #141, #147) and walkthrough U03 (fact #42).

**Reference, not the spec:** the brief names the two ways in and nothing between the click and the result.

**Where this map stops:** at the click. Edit Itinerary and the builder are **outside this page**; so is everything U03 asks (how the designer knows an added night goes straight on the lead), because that is decided inside them. The map picks up again when the designer is back.

Read `08-tell-the-four-kinds-apart.md` for how maps 08 to 16 are written, and `00-overview.md` for the legend.

## The map

```mermaid
flowchart TD
  s10_1["10.1 On a confirmed itinerary's card,<br/>the lead or any other"] --> q1{"Which way in?<br/>(UNKNOWN which is for what, UN-35)"}
  q1 -->|"the pencil"| e1[["LEAVES PAGE 10.2 Edit Itinerary<br/>(outside this page)"]]
  q1 -->|"menu: Copy to Builder"| e2[["LEAVES PAGE 10.3 the builder,<br/>with the trip loaded<br/>(outside this page)"]]
  q1 -->|"menu: Duplicate Itinerary"| s10_4("SAD 10.4 A plain copy is made:<br/>an option, not a proposal<br/>(waiting on the owner)")
  s10_4 --> de13{{"DEAD END 10.5 (DE-13) The copy can't become<br/>a proposal and can't be deleted.<br/>Partial way out: make it inactive,<br/>start again"}}
  e1 --> q2{"What was done there?"}
  e2 --> q2
  q2 -->|"a stay added at the<br/>start or end (U03)"| s10_6["10.6 Back: the itinerary itself has changed.<br/>No proposal<br/>(UNKNOWN what it shows, UN-38)"]
  q2 -->|"a booked stay changed<br/>or removed (U04)"| s10_7["10.7 Back: a proposal is in the list,<br/>naming this itinerary as its original<br/>(UNKNOWN when it came to exist, UN-36)"]
  s10_7 --> s10_16["UNKNOWN 10.16 Where in the list<br/>the new proposal lands (UN-73)"]
  q2 -->|"left without finishing"| s10_8(["MICRO 10.8 Nothing changed<br/>(depends on UN-36)"])
  s10_7 --> m11["Go to map 11"]

  n1["10.9 The same two actions, pressed on<br/>an itinerary that is not confirmed"] --> s10_10["UNKNOWN 10.10 What each one makes<br/>in the cases still open (UN-37)"]
  n3["10.17 The same two actions,<br/>pressed on a proposal"] --> s10_10
  n2["10.11 The confirmed itinerary is an Africa trip"] --> de14{{"DEAD END 10.12 (DE-14) Changing it<br/>is not part of this.<br/>Way out unknown (UN-39)"}}
  s10_1 --> s10_13(["MICRO 10.13 A proposal is already open:<br/>a second one may be started"])
  s10_13 --> m14["Go to map 14"]

  classDef unknown stroke-dasharray: 5 5
  class s10_10,s10_16 unknown
```

## Steps

| # | Step | Kind | What happens | On the page today | Source |
|---|---|---|---|---|---|
| 10.1 | On a confirmed itinerary's card | Happy | **Changed 2026-12-16.** Any card whose status is "Confirmed": the lead, wherever it sits, or another confirmed itinerary. It has three round buttons: the eye, the pencil, and the three dots. Before: only the confirmed lead, which was the top card | Exists (the card) | Spec 002; decisions 2026-12-08 (UX round 1), 2026-12-16 |
| 10.2 | The pencil: Edit Itinerary | Leaves page | Outside this page. The button is named "Edit [itinerary name]" for a screen reader and on hover. The brief names it as one of the two ways to start a change proposal, and in the 24 November meeting swapping a room or an accommodation were "atomic change flows" that happen within the itinerary (fact #147); that this means Edit Itinerary is the map's reading, asked in UN-35. Adding a stay at the end (U03) also happens here by the 1 December meeting ("through the add accommodation flow", fact #193) | Exists, as a placeholder | Brief rule 2; facts #147, #193 |
| 10.3 | Copy to Builder | Leaves page | Outside this page. In the card's three-dot menu. The meeting places new start dates and moved accommodations here: "back to the builder with everything preloaded" (fact #147) | Exists, as a placeholder | Brief rule 2; fact #147 |
| 10.4 | Duplicate Itinerary, on a confirmed itinerary | Sad, with an unknown | The third action in the same menu. As built before spec 006 it makes a plain copy in the same opportunity, named with "(copy)", with no Booking Reference; spec 006 leaves that as it is ("still a plain copy; waiting on the owner") and keeps the item off a proposal's menu. Two recorded statements now pull against it: the glossary of 2026-12-14 says a copy of a confirmed itinerary is a proposal, and the changelog writes "Proposal created" only for one made as a proposal (spec 005). A designer who wants to try a change may reach for Duplicate, because it is the one copy action that stays on the page. Where the copy lands in the list under Version A: **UN-73** | Exists | `ItineraryList.tsx`, `changes.ts`; brief rule 2; spec 006, section 8 and Out of scope; glossary 2026-12-14 |
| 10.5 | The copy can't become a proposal | Dead end, partial way out (DE-13) | The designer works on the copy and then learns it is an option: it carries no "Proposal" tag and no "Proposal for" row at its foot, the original does not list it, and no source says an option can be turned into a proposal (the client said the reverse cannot happen, F-15). The cards have no Delete. The way out today is to make the copy inactive with the eye and start again with one of the two named ways. Whether the menu should say what each action makes on a confirmed itinerary is part of **UN-35** | Partial way out | F-15; `ItineraryList.tsx` |
| 10.6 | Back: the itinerary itself has changed | Happy, with an unknown | U03. A stay was added at the start or end, so nothing was cancelled and no proposal was made. The confirmed itinerary's card now shows the new dates, nights, stays and costs. The brief says this of the lead ("it goes straight on the lead"); whether it holds for a confirmed itinerary that is not the lead is part of UN-37. If the itinerary already has open proposals, their comparison with it goes out of date (map 11, step 11.12). What its status reads while the added stay is quoted but not yet booked, and whether the change leaves a trace: **UN-38** | New | Brief rule 3, U03 |
| 10.7 | Back: a proposal is in the list | Happy, with unknowns | **Changed 2026-12-16.** U04. A new card with the tag "Proposal", the status "Quoted", its own facts and costs, its own handle, and at its foot "Proposal for [the original]", "Go to Original" and the summary of what changed (map 11, step 11.19). The original's card has not changed, except that its foot now lists the new proposal and its count goes up by one ("1 open proposal"); the line above the list counts it too. The changelog gains "Proposal created", with "Made from [name]". At what moment the proposal came to exist: **UN-36**. Where in the list it lands: **UN-73**. Before: it sat directly under the lead with "Changes from [lead's name]" folded at its foot | Exists in the sample (drawn; the arrival is not built) | Spec 006, sections 4, 5, 6; spec 005, section 3; decision 2026-12-16 |
| 10.8 | Left without finishing | Micro | If a proposal exists only once it is quoted, nothing was made and the page is as it was. If it exists from the first change, an unfinished proposal is waiting in the list, already counted as open on its original, and must look unfinished. Depends on **UN-36** | Needs an answer | Nobody described it |
| 10.9 | Not a confirmed itinerary | Happy | The pencil is on every card and Copy to Builder is in every card's menu, a proposal's included. On an itinerary that was never confirmed, both make or edit "a plain itinerary" (rule 2), as today: a copy of it is "just another itinerary", with no tag and no connection to the first (decision 2026-12-14). **Changed 2026-12-16:** a confirmed itinerary that is not the lead is no longer in this step; it starts a proposal as the lead does (10.1) | Exists | Brief rule 2; spec 002, "Menus now"; decisions 2026-12-14, 2026-12-16 |
| 10.10 | The cases still open | Unknown | **Settled 2026-12-16:** a confirmed itinerary that is not the lead makes a proposal. Still open: a proposal (10.17); a cancelled itinerary; a confirmed itinerary that is inactive; one with a stay that failed to book ("1 of 4 stays not confirmed"); one in a past opportunity; and one that is tagged "Replaced by": **UN-37** | Needs an answer | F-19; brief rule 2; decision 2026-12-16 |
| 10.11 | An Africa trip | Happy up to the click | The page serves Africa and Rest of World trips alike (fact #13) and no longer shows the region on the card (parked, decision 2026-12-05). So a confirmed Africa itinerary looks the same and has the same pencil and menu | Exists | Fact #13; decision 2026-12-05 |
| 10.12 | Changing a confirmed Africa trip | Dead end (DE-14) | "Changing a confirmed Africa trip isn't part of this" (brief, Out of scope). What the two actions do on such an itinerary, and whether the designer is told before leaving the page: **UN-39**. Until answered there is no way out to draw | No way out known | Brief, Out of scope |
| 10.13 | A proposal is already open | Micro | "A lead can have several change proposals open at once" (rule 7); under Version A, so can any original. Starting again from the same itinerary makes a second one. **Changed 2026-12-16:** something now says one is already open, before the designer leaves the page: the original's foot lists its open proposals with a count. Nothing should stop a second one. See map 14 | Being built (spec 006) for the list | Brief rule 7; spec 006, 5a |
| 10.14 | Two designers start a change at once | Sad | Different designers may work on one client (fact #9). Each gets a proposal; both are listed at the original's foot (rule 7), and may carry the same name (map 11, step 11.28). No clash to resolve on this page | New | Fact #9; rule 7 |
| 10.15 | Coming back | Micro | The same opportunity is open at the same place (7.7). If something new arrived, it is in its place; whether a notice names it follows map 06, step 6.4. Under Version A "its place" for a new proposal is not known (10.16), so the new card may be out of view; the original's list and the changelog's "Go to Proposal" both lead to it | New | Map 07; spec 005, section 3; spec 006, 5b |
| 10.16 | Where the new proposal lands | Unknown | Before Version A a new proposal had one possible place: directly under its original. Now it can sit anywhere, and no source says where it arrives: spec 006 leaves creating a proposal out of scope. The same is open for a plain copy made with Duplicate Itinerary, which used to land directly after the lead when the lead was the top card. One place has a consequence: the top, where the new card would become the favorite without the designer choosing it: **UN-73** | Needs an answer | Spec 006, Out of scope; nobody described it |
| 10.17 | The same two actions on a proposal | Unknown | A proposal's card has the pencil, and its menu holds Copy to Builder (not Duplicate Itinerary). A proposal is not a confirmed itinerary until the client says yes; once it is Confirmed, or is the lead, it is one. What Copy to Builder then makes (a proposal of the proposal, a second proposal of the same original, or a plain itinerary) is not drawn in the design file and is out of scope of spec 006: **UN-37** | Needs an answer | Spec 006, section 8 and Out of scope; `linking-proposals-versions.md`, "Not drawn in either version" |

## Unknown steps, with directions

### UN-35. Which way in is for which change, and whether the page names the start (steps 10.1 to 10.5). For the client, then the owner

The brief names two ways in and does not say when a designer uses which. From the 24 November meeting it looks as if Edit Itinerary is for a change to one stay and the builder for a change to the shape of the trip (fact #147), but the brief does not repeat that, so it is asked, not assumed. On this page the two ways in are a pencil and an item of the three-dot menu; neither says "change this booked trip". Under Version A that menu is longer: Make This the Lead, Move to Top (Favorite), Move Up, Move Down, Duplicate Itinerary, Copy to Builder.

- **A. As built.** The pencil and Copy to Builder stay as they are on every card. The designer learns what kind of change it is after leaving. Trade-off: nothing new on the page and nothing to teach for options; on a confirmed itinerary, the three actions (the pencil, Copy to Builder, Duplicate Itinerary) lead to three different results and none says which.
- **B. A named start on a confirmed itinerary.** Its menu gains one action that says what it does, starting a change to the booked trip (label SAMPLE), which goes to wherever the client says a change starts. The pencil and the copy actions stay. Trade-off: "How does the designer start the change?" has one answer that can be found; a fourth action on one kind of card, and it needs the client to say where it leads.
- **C. The menu says what each action makes.** No new action; on a confirmed itinerary each of the three carries a short second line: one makes a proposal, one a separate option (wording SAMPLE). Trade-off: closes the Duplicate trap (10.5) without adding an entry; menu items with two lines are heavier, and the line is only true if the client confirms which actions make a proposal. The owner's pending answer on Duplicate Itinerary (10.4) decides one of the three lines.

**I would pick C,** and B only if the client says the proposal is created at the click. The owner decides.

### UN-36. When the proposal comes to exist (steps 10.7, 10.8). For the client

At the click, at the first change to a booked stay, or when the new quote is generated? It decides what the designer finds on this page after giving up halfway: nothing, or an unfinished proposal. If unfinished proposals can exist, they need a state of their own on the card, and that state has no name in any source. Under Version A an unfinished proposal would also be counted in "[N] open proposals" on its original and in the line above the list. Not guessed.

### UN-37. Starting from something other than an active, fully confirmed itinerary (steps 10.10, 10.17). Settled in part; the rest for the client

Two recorded statements disagreed (set out in `brief-questions.md`, part b): on 1 December the client said a proposal can come from "a lead or an option" as long as it is confirmed; the brief says "only from the confirmed lead". **Settled 2026-12-16 by the client's choice of Version A:** a proposal can be made from any confirmed itinerary. The choice is taken as agreeing; it has not been confirmed in words against rule 2 (O-128). What these make is still open:

| Pressed on | Possible readings |
|---|---|
| A confirmed itinerary that is not the lead | **Settled:** a proposal of that itinerary |
| A proposal | A proposal of the proposal; a second proposal of the same original; or a plain itinerary. Not drawn in the design file. The proposal's menu holds Copy to Builder |
| A cancelled itinerary | A plain itinerary, as a way to bring a cancelled trip back; or nothing. Its menu holds both copy actions today |
| A confirmed itinerary that is inactive | As any confirmed itinerary; or blocked until it is active |
| A confirmed itinerary where a stay failed to book | Whether it counts as "confirmed" |
| A confirmed itinerary in a past opportunity | Whether a trip that has ended can still be changed |
| A confirmed itinerary tagged "Replaced by" | A further proposal of the replaced itinerary; or blocked, since another itinerary has taken its place |
| A stay added straight on a confirmed itinerary that is not the lead (U03) | Whether rule 3's "straight on the lead" holds for it |

### UN-73. Where a new proposal, or a copy, lands in the list (steps 10.4, 10.16). For the owner

- **A. Directly after the itinerary it was made from.** Trade-off: the new card is next to its original at the moment the designer comes back, which is when they compare the two; the designer can move it afterwards. It can never land at the top.
- **B. At the end of the list.** Trade-off: nothing above it shifts; the new card may be far out of view, found only through the original's list or the changelog.
- **C. At the top.** Trade-off: the newest work is seen first; it becomes the favorite by itself, so the client would see an unfinished or unsent proposal first, and the favorite changes without the designer choosing.

**I would pick A.** The owner decides. Whichever is chosen, the page should not make a new card the favorite by itself.

### UN-38. What the confirmed itinerary shows after a stay was added straight on it (step 10.6). For the client

Three things nobody has described: the itinerary's status while the added stay is quoted and not yet paid or booked (the page has "Confirmed" and "1 of 4 stays not confirmed", the second meaning a failed booking); whether the added stay is marked on the stays line until it is booked; and whether an open proposal made before the addition still compares correctly (map 11, step 11.12). The changelog has no entry for "this itinerary was changed"; whether it should is the owner's.

### UN-39. A confirmed Africa itinerary (steps 10.11, 10.12). For the client

Do Edit Itinerary and Copy to Builder behave as they do today on a confirmed Africa trip, with no proposal? If so the designer will see two confirmed itineraries that look the same on this page and behave differently after the click. Whether the page should say so before the click (the region label is parked) is then the owner's.

## Where this map departs from the brief

- **Version A, 2026-12-16:** a proposal can start from any confirmed itinerary. Rule 2 says "A change proposal only starts from the confirmed lead" (`differences.md`, V2).
- The brief treats U03 and U04 as two use cases. On this page they are one journey with one start and two possible results (10.6, 10.7); the fork is outside the page.
- The brief lists two ways to start a proposal. The map adds the third action that sits beside them, Duplicate Itinerary, because it is where a designer can go wrong (10.4).
- Rule 2 was not treated as settled on 2026-12-08, because it disagreed with the client's own words of 1 December. Version A has since gone with the 1 December reading (UN-37).

## What the brief left out

- When a designer uses Edit Itinerary and when Copy to Builder (UN-35).
- Giving up halfway (10.8, UN-36).
- Every starting point other than an active, fully confirmed Rest of World itinerary (UN-37, UN-39).
- What the itinerary looks like between "a night was added" and "the night is booked" (UN-38).
- A change started when a proposal is already open (10.13).
- Under Version A: where a new proposal arrives in a list that has no fixed places (UN-73).
