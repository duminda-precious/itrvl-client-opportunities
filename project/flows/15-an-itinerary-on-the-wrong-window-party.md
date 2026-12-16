# 15. An itinerary on the wrong Window party

Revised 2026-12-16 for Version A (F-74; spec 006): one clause in step 15.2 only. The rest of this map was not revised.

**Journey:** Window has put an itinerary on a different party ID than its opportunity's. The itinerary stays in its opportunity and is flagged. The designer sees the flag on the client page and has to know what it means and what to do.

**From:** the client's brief of 5 December, use case U09: "Window puts an itinerary on a different party ID than its opportunity's. It stays in its opportunity and is flagged. How is this flagged, and to whom?" Feedback note F-28.

**Reference, not the spec:** the brief's three sentences. Nothing else in the sources describes this case.

**What the sources say about Window, and no more:** it is the system an itinerary "has to go through" to get a booking reference, and it matters "for accounting purposes and for some of the finance flows" (fact #203, the 1 December meeting; fact #130). The brief puts "Window calls" out of the design scope. No source says what a party is, what a party ID stands for in a designer's words, why Window would choose a different one, or what goes wrong when it does. This map therefore has more unknown steps than any other, and none is guessed.

**Where this map stops:** the cause is in Window and so, very likely, is the cure; both are **outside this page**.

Read `08-tell-the-four-kinds-apart.md` for how maps 08 to 16 are written, and `00-overview.md` for the legend.

## The map

```mermaid
flowchart TD
  e0[["15.1 Window puts the itinerary on a<br/>different party (outside this page)"]] --> s15_2["15.2 The itinerary stays in its opportunity,<br/>in its place in the list"]
  s15_2 --> s15_3["15.3 Its card carries a flag, in words<br/>(UNKNOWN how it is drawn, UN-63)"]
  s15_3 --> s15_4["UNKNOWN 15.4 What the flag says is wrong,<br/>in the designer's words (UN-62)"]
  s15_3 --> s15_5["UNKNOWN 15.5 Who is shown the flag,<br/>and who is told (UN-64)"]
  s15_4 --> q1{"Can the designer<br/>do something about it?<br/>(UNKNOWN, UN-65)"}
  q1 -->|"yes, somewhere else"| e1[["LEAVES PAGE 15.7 The place where<br/>it is put right (outside this page)"]]
  q1 -->|"no"| de21{{"DEAD END 15.6 (DE-21) A flag with<br/>nothing the designer can do.<br/>Way out: it must name who can"}}
  e1 --> s15_8["15.8 Window is put right:<br/>the flag goes by itself"]
  de21 --> s15_8
  s15_3 --> s15_9["UNKNOWN 15.9 What is held back<br/>while it is flagged (UN-66)"]
  s15_8 --> s15_10(["MICRO 15.10 Out of date: the page still shows<br/>a flag that has cleared, until it refreshes"])
  s15_2 --> s15_11(["MICRO 15.11 Several flagged at once"])

  classDef unknown stroke-dasharray: 5 5
  class s15_4,s15_5,s15_9 unknown
```

## Steps

| # | Step | Kind | What happens | On the page today | Source |
|---|---|---|---|---|---|
| 15.1 | Window puts the itinerary on a different party | Leaves page (starts outside) | Outside this page. Nothing on the client page causes it, as far as the sources say | Not on this page | Brief U09 |
| 15.2 | It stays in its opportunity | Happy | The itinerary does not move, disappear or change kind. A lead stays the lead; a proposal stays a proposal, linked to its original (revised 2026-12-16 for Version A, F-74, spec 006: before, "a proposal stays under its lead") | Exists (nothing moves) | Brief U09 |
| 15.3 | Its card carries a flag | Happy, with an unknown | The flag is on the itinerary's own card, in words, and stays for as long as the mismatch does. It is not a passing notice: the designer may open the page long after it happened. The page has two things it could be built from: the small amber flag used for "Not confirmed" beside a stay, and the notice bar. How it is drawn, and whether the opportunity and the side menu repeat it: **UN-63** | New | Brief U09; fact #57 |
| 15.4 | What the flag says | Unknown | "Party" and "party ID" are Window's words. Whether a designer knows them, and what the mismatch means for the trip, is not in any source: **UN-62**. The flag cannot be worded until it is | Needs an answer | Brief U09 |
| 15.5 | Who is shown it, who is told | Unknown | The brief asks "to whom". On this page the answer can only be "whoever opens this client". Whether someone is also told away from the page, and who: **UN-64** | Needs an answer | Brief U09 |
| 15.6 | Nothing the designer can do | Dead end (DE-21) | If a designer cannot put it right, the flag is a warning with no next step, on a card they are responsible for. A flag like that is either ignored or reported again and again. The way out the map can give without the client's answer is small: the flag names who can put it right, and says the designer need do nothing if that is the case | Way out depends on UN-65 | Nobody described it |
| 15.7 | The place where it is put right | Leaves page | Outside this page, and unknown: Window itself, a support request, or an action in Edit Itinerary. If moving an itinerary to another opportunity (map 16) is ever the cure, the flag should lead there. No source says | Not on this page | Nobody described it |
| 15.8 | The flag goes by itself | Happy | When the parties match again, the flag is gone the next time the page loads. The designer cannot dismiss it by hand: a flag that can be closed while the problem stands hides the problem from the next designer. Whether it clears by itself is the client's to confirm (UN-65) | New | Flow designer's judgment |
| 15.9 | What is held back while flagged | Unknown | May a flagged itinerary be made the lead, paid, invoiced, changed by a proposal, or moved? The brief says the lead "is invoiced", and Window is tied to finance: **UN-66** | Needs an answer | Brief, "Lead"; fact #203 |
| 15.10 | Out of date | Micro | The flag is only as fresh as the last load. The page refreshes when the designer comes back to it (7.5) | New | Map 07 |
| 15.11 | Several flagged at once | Micro | After the automatic grouping at launch (map 16) there may be many. Each card carries its own flag. Whether the opportunity says how many it holds is part of **UN-63** | New | Brief U10 |
| 15.12 | Any kind can be flagged | Micro | A lead, an option, a proposal or a canceled itinerary. A proposal has its own Booking Reference (decision 2026-12-08), so it goes through Window by itself and could land on a different party than its lead. Whether that is the usual way this happens is asked with UN-62 | New | Decision 2026-12-08; fact #203 |
| 15.13 | The other party | Micro, with an unknown | If the other party is another client of the agency, the flag must not show that client's name to a designer who may not be allowed to open them. Whether the itinerary then also shows on the other client's page is asked with UN-62 | Needs an answer | Old UN-22 |
| 15.14 | Words, not colour | Micro | The flag is a word or a short phrase; a tint may go with it (7.12). A screen reader hears it with the itinerary's name | New | Fact #57 |

## Unknown steps, with directions

### UN-62. What is wrong, in the designer's words (steps 15.4, 15.12, 15.13). For the client

Not guessed. What is a party in Window: the client, the paying traveller, the travelling group? Why would Window put an itinerary on a different one? What goes wrong for the trip, the client or finance while it is so? Does a designer know the word "party", or is there a word they would use? May the flag name the other party? Does the itinerary also appear under the other party's client?

### UN-63. How the flag is drawn (steps 15.3, 15.11). For the owner

- **A. A small flag on the card,** after the name or beside the status, in the form the page already uses for "Not confirmed". Its reason is given on hover and to a screen reader. Trade-off: quiet, and made from what exists; a problem that may touch invoicing gets the same weight as a single stay that failed to book, and a reason on hover is easy to miss.
- **B. A bar across the top of the card.** One sentence saying what is wrong and what to do or whom to ask. Trade-off: says the two things a designer needs without a hover; a loud card in a calm list, for something the designer may not be able to act on.
- **C. A small flag on the card, and one line at the top of the opportunity** when any of its itineraries is flagged, with the count; the side menu item is marked too (UN-28, direction C). Trade-off: found from anywhere on the page, with the detail on the card; three places to keep in step.

**I would pick B if the designer has something to do, and A if they do not.** The choice waits on UN-65. The owner decides.

### UN-64. To whom (step 15.5). For the client

The brief's own question, and only the client can answer the half that is not about this page: is someone told when it happens (the Assigned Agent, the itinerary's Booking Team, finance, support), and how? For this page the map's reading is that everyone who can open the client sees the flag, because no rule narrower than that is known (old UN-22).

### UN-65. What the designer can do, and how it clears (steps 15.6 to 15.8). For the client

Can a designer put it right, and where? If not, who does, and does the designer need to do anything at all? Does the flag clear by itself once Window is corrected? Is moving the itinerary to the opportunity of the other party ever the answer?

### UN-66. What is held back while flagged (step 15.9). For the client

While an itinerary is flagged, can it still be made the lead, shared, paid, invoiced, or used to start a change proposal? If some of these are blocked, the page has to say why at the control that is blocked.

## Where this map departs from the brief

- The brief asks how it is flagged and to whom. The map adds the two questions a flag always raises: what do I do, and when does it go away (15.6 to 15.8).
- The brief treats the flag as an outcome. The map treats a flag the designer can do nothing about as a dead end (DE-21).

## What the brief left out

- What a party is, in words a designer uses (UN-62).
- Whether the designer can act (UN-65).
- What is blocked meanwhile (UN-66).
- How the flag clears, and that it should not be dismissible by hand (15.8).
- Many flags at once, after launch (15.11).
- A proposal flagged while its lead is not (15.12).
- The other client's privacy (15.13).
