# 06. Copy a trip

**Journey:** a designer copies an itinerary, and sees on the client page where the copy went.

**From:** brief flow 6 (fact #19: "Copy to Builder and Duplicate land in the same opportunity automatically. The designer should see where the copy went"); fact #139.

**Scope:** the decision of 2026-11-27 keeps this project to the client details page, so this map covers the copy only as far as it shows on that page. The copy actions themselves exist today in Edit Itinerary's menu, as "Copy to Builder" (tagged "beta") and "Duplicate Itinerary" (fact #117). The builder is outside.

**Reference, not the spec:** production screen 5, the menu (fact #117); production screen 3, the card's "more edit itinerary options" button, whose contents the capture does not show (fact #99).

Read `00-overview.md` first for the legend, the names and the full lists.

## The map

```mermaid
flowchart TD
  s6_1["UNKNOWN 6.1 Start a copy:<br/>from this page's itinerary menu,<br/>or only from Edit Itinerary? (UN-24)"]
  s6_1 -->|"Duplicate Itinerary,<br/>on this page"| s6_2(["MICRO 6.2 Working:<br/>a second press is ignored"])
  s6_2 --> q1{"Did it go through?"}
  q1 -->|"failed"| s6_11("SAD 6.11 Nothing is added;<br/>says so; Try Again")
  q1 -->|"yes"| s6_3["6.3 The copy is in the same opportunity<br/>(UNKNOWN its name and state, UN-24)"]
  s6_3 --> s6_4["6.4 The designer sees where it went:<br/>the copy is in view and marked,<br/>and a notice names the opportunity"]
  s6_1 -->|"Copy to Builder"| s6_5[["LEAVES PAGE 6.5<br/>the builder, with everything preloaded"]]
  s6_5 -->|"quote generated"| s6_6["6.6 Back with the copy:<br/>as 2.12, then 6.4"]
  s6_5 -->|"left without finishing"| s6_15(["MICRO 6.15 Nothing was made"])
  s6_7[["6.7 The copy was started<br/>in Edit Itinerary (outside)"]] --> s6_8(["MICRO 6.8 Arriving later:<br/>no notice; the copy's row<br/>says what it is a copy of"])
  s6_3 --> q2{"Is the opportunity<br/>in Past?"}
  q2 -->|"yes"| s6_9{{"DEAD END 6.9 (DE-02)<br/>The copy lands in the old opportunity<br/>and can't be moved.<br/>Partial way out only"}}
  s6_4 --> s6_13{{"DEAD END 6.13<br/>The designer wanted it in another<br/>opportunity. It can't be moved.<br/>No way out (DE-01)"}}

  classDef unknown stroke-dasharray: 5 5
  class s6_1 unknown
```

## Steps

| # | Step | Kind | What happens | Source |
|---|---|---|---|---|
| 6.1 | Start a copy | Unknown | Both copy actions are in Edit Itinerary's menu today (fact #117). Whether they are also in the itinerary's menu on the client page is not shown by any source: **UN-24** | Facts #99, #117 |
| 6.2 | Duplicate, working | Micro | If started on this page: the menu closes, the itinerary shows that a copy is being made, and a second press does nothing (7.2) | Nobody described it; folk flow in `00-overview.md` |
| 6.3 | The copy is in the same opportunity | Happy, with unknowns | The copy belongs to the opportunity of the itinerary it was made from, with no question asked (fact #19). Its name, and whether it arrives as active, are open: **UN-24** | Facts #19, #139 |
| 6.4 | The designer sees where it went | Happy | Three things make it plain. The copy's row is brought into view inside its opportunity, and the opportunity is open. The row carries a word for this visit, "New copy" (SAMPLE). A notice names the opportunity it went to and offers a way to open the copy. The notice is shown here because the list has changed under the designer's hand (7.9) | Fact #19 "should see where the copy went"; Airtable flow in `00-overview.md` |
| 6.5 | Copy to Builder | Leaves page | Goes to the builder. No source walks through Copy to Builder itself; the meeting describes going "back to the builder with everything preloaded" to change a trip and quote it again (fact #147). On that reading, the copy does not exist on the client page until the quote is generated | Facts #19, #147 |
| 6.6 | Back with the copy | Happy | When the designer returns after generating the quote, the copy is in the same opportunity (2.12), and 6.4 applies | Facts #19, #152 |
| 6.7 | The copy was started in Edit Itinerary | Leaves page (starts outside) | The designer duplicates from Edit Itinerary, as today, and reaches the client page later | Fact #117 |
| 6.8 | Finding the copy later | Micro | There is no notice any more. The copy has to be findable without one: it sits in the same opportunity as its original, near the top of the active list (UN-12), and its row says what it is a copy of (part of UN-24) | Fact #19; flow designer's judgment |
| 6.9 | A copy made from a past opportunity | Dead end, partial way out (DE-02) | A designer reuses last year's trip as the start of a new one. The copy lands in last year's opportunity (fact #19) and can't be moved (fact #23). If its dates are in the future, that opportunity comes back to Current (5.20). The notice in 6.4 has to say so. The designer can rename the opportunity (5.1), but the old trip and the new one now share it | Facts #19, #23, #24 |
| 6.10 | A copy of the lead | Micro | The copy is not the lead. The original keeps the word (part of UN-24) | Fact #11 |
| 6.11 | The copy failed | Sad | Nothing is added to the opportunity. A message says the copy was not made, with Try Again (7.3) | Nobody described it |
| 6.12 | The copy actions are unavailable | Micro | In the capture, "Copy to Builder" and "Duplicate Itinerary" are both unavailable on the itinerary shown (fact #117). No source says when or why. Wherever they appear on this page, an unavailable action gives its reason | Fact #117 |
| 6.13 | The designer wanted the copy somewhere else | Dead end, no way out (DE-01) | The copy can only be in the original's opportunity. Nothing on the page can change that under the fixed rule | Fact #23 |
| 6.14 | Pressed twice | Micro | One copy is made (7.2) | Nobody described it |
| 6.15 | The builder was left without finishing | Micro | Nothing was copied, and the opportunity is as it was | Nobody described it |

## Unknown steps, with directions

### UN-24. Copying on the client page (steps 6.1 to 6.4, 6.8, 6.10)

Four things no source gives.

**Where a copy starts.**

- **A. Also from the itinerary's menu on this page.** Trade-off: a designer comparing versions can copy without opening one; the page takes on two more actions.
- **B. Only from Edit Itinerary, as today.** This page shows the result. Trade-off: nothing to add here; "see where the copy went" then only ever happens on a later visit (6.8), with no notice.

**The copy's state.** It arrives as active and is never the lead (6.10). The other possibility, that a copy takes over as the lead, would change "the version that counts" as a side effect.

**The copy's name.**

- **A. The original's name, unchanged.** Trade-off: no made-up wording; two rows read the same.
- **B. The original's name with a mark, such as "(copy)".** Trade-off: tells the two apart at once (Pipedrive, folk and Productboard all do this); the mark stays until someone renames the itinerary.

Either way, the copy's row can say which itinerary it was copied from, which keeps it findable later (6.8).

**Where the designer lands after Duplicate on this page.**

- **A. Stays on the client page,** with the copy in view and the notice of 6.4. Trade-off: this is what the brief asks for, seeing where it went; one more click to start editing the copy.
- **B. Goes straight into the copy's Edit Itinerary.** Trade-off: the usual reason to copy is to change the copy; the designer does not see where it sits until they come back.

**I would pick:** A (also on this page), active and not the lead, B (a mark on the name), and A (stay on the page). Three questions go to the client: what the card's menu holds today, what a duplicate is named today, and where Duplicate leaves the designer today. The owner decides.

## What the client's version left out

- "See where the copy went" is the whole of the brief's requirement. It does not say where the copy starts, what it is called, what state it arrives in, or where the designer is standing when it appears (UN-24).
- A copy started in Edit Itinerary is seen on the client page only later, when any notice is long gone (6.8).
- Copying is how a designer reuses an old trip. With "lands in the same opportunity" and "can't be moved" together, that reuse ends up in the old opportunity (DE-02). The client should be asked whether a copy could be made into a new opportunity at the moment of copying: that would be creating it there, not moving it.
- Nothing covers a failed copy, a double press, or an unavailable copy action (6.11, 6.14, 6.12).
