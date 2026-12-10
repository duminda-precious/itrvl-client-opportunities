# 03. Change the lead

**Journey:** the designer makes a different itinerary the lead of an opportunity.

**From:** brief flow 3 (fact #16: "Later, a paid change proposal becomes the lead the same way"); fact #11 ("Each opportunity has one lead itinerary, the version that counts. It takes over from today's 'featured' itinerary"); decision 2026-11-27 ("The lead itinerary is marked with a word label and is changed by a menu action 'Make this the lead' with a short confirmation. Dragging is not in the wireframe").

**Reference, not the spec:** production screen 3, the "Featured Itinerary" label (fact #98); research 02.

Read `00-overview.md` first for the legend, the names and the full lists.

## The map

```mermaid
flowchart TD
  s3_1["3.1 On an itinerary that is not the lead,<br/>open its menu: Make this the lead"] --> q0{"Is it active?"}
  q0 -->|"inactive by hand"| s3_8["UNKNOWN 3.8 Make an inactive<br/>itinerary the lead (UN-16)"]
  q0 -->|"cancelled"| x1(["MICRO The action is not offered"])
  q0 -->|"active"| s3_2["3.2 Short confirmation:<br/>new lead, old lead,<br/>what the old one becomes<br/>(UNKNOWN, UN-14 and UN-17)"]
  s3_8 --> s3_2
  s3_2 -->|"Cancel, Esc or close"| s3_5(["MICRO 3.5 Nothing changes"])
  s3_2 -->|"confirm"| s3_3(["MICRO 3.3 Working:<br/>a second press is ignored"])
  s3_3 --> q1{"Did it go through?"}
  q1 -->|"yes"| s3_4["3.4 The word Lead moves.<br/>The new lead is first.<br/>The opportunity's row follows it"]
  q1 -->|"failed"| s3_6("SAD 3.6 The dialog stays,<br/>says it failed, offers Try Again.<br/>Nothing changed")
  s3_6 -->|"Try Again"| s3_3
  s3_6 -->|"Cancel"| s3_5
  q1 -->|"someone else changed<br/>this opportunity"| s3_7("SAD 3.7 Says what changed,<br/>shows the opportunity as it is now")
  s3_4 --> s3_11(["MICRO 3.11 Notice with Undo"])
  s3_11 -->|"Undo"| s3_4b["The old lead is the lead again"]

  l1["2.9 Make inactive, pressed on the lead"] --> s3_9["UNKNOWN 3.9 The lead is made<br/>inactive by hand (UN-15)"]
  l2["The lead is cancelled<br/>somewhere else"] --> s3_10["UNKNOWN 3.10 A cancelled lead<br/>(UN-15)"]
  s3_10 --> s2_20["Go to map 02, step 2.20"]

  s3_12["OUT 3.12 A paid change proposal<br/>becomes the lead the same way"]
  s3_13["OUT 3.13 Dragging to change the lead"]

  classDef unknown stroke-dasharray: 5 5
  class s3_8,s3_9,s3_10 unknown
```

## Steps

| # | Step | Kind | What happens | Source |
|---|---|---|---|---|
| 3.1 | Start | Happy | On any itinerary that is not the lead, the menu (2.8) holds "Make this the lead". The lead's own menu does not. An opportunity with one itinerary shows the action nowhere (3.14) | Decision 2026-11-27 |
| 3.2 | The short confirmation | Happy, with unknowns | A small dialog over the page. It names the itinerary that will become the lead and the one that is the lead now, and says what the old one becomes: **UN-14**. Whether it also says what the client will see is **UN-17**. Two buttons: Cancel, and one that repeats the action ("Make Lead", SAMPLE). The dialog follows 7.8 | Decision 2026-11-27; research 02 suggestion 4 |
| 3.3 | Working | Micro | After confirming, the button shows it is working and a second press does nothing (7.2). The page behind does not change yet | Nobody described it |
| 3.4 | It worked | Happy | The dialog closes. The word "Lead" is on the new itinerary and it is now first. The old lead has its new word (UN-14). The opportunity's row shows the new lead's dates, status and money (UN-04). Nothing else on the page moves: the opportunity's name does not change, and it stays in the same group | Fact #11; research 02 suggestion 8 |
| 3.5 | Cancel | Micro | Cancel, the Esc key or the close button shuts the dialog. Nothing changes, and no notice is shown | Brief task: "cancelling a dialog" |
| 3.6 | It failed | Sad | The dialog stays open and says the lead was not changed, with Try Again and Cancel. The page behind still shows the old lead, because nothing was shown as changed before it had changed (7.3) | Nobody described it |
| 3.7 | Someone else changed it first | Sad | Different agents work on the same client (fact #9). If the lead, or the itinerary being promoted, changed while the dialog was open, the dialog says what changed and the opportunity is shown as it is now. The designer decides again from there (7.5) | Fact #9; nobody described it |
| 3.8 | The itinerary is inactive | Unknown | Whether an inactive itinerary can be made the lead in one step: **UN-16**. A cancelled itinerary is never offered the action | Fact #12 |
| 3.9 | The lead is made inactive by hand | Unknown | The designer presses "Make inactive" (2.9) on the lead itself. What becomes the lead, and whether the opportunity may have none: **UN-15** | O-24 |
| 3.10 | The lead is cancelled somewhere else | Unknown | The lead's booking is cancelled outside this page. What the page shows and what becomes the lead: **UN-15**. The state itself is 2.20 | O-24; fact #12 |
| 3.11 | Notice with Undo | Micro | A notice names the new lead and offers Undo for a short time. Undo makes the old lead the lead again, with no second confirmation. The notice is shown because the change can be taken back, and because the list has just reordered itself (7.9, 7.10) | Flow designer's judgment; research 02 found no undo in any product it opened |
| 3.12 | A paid change proposal becomes the lead | Out | "Later, a paid change proposal becomes the lead the same way" (fact #16), by itself on payment or by the agent's hand (fact #148). Outside this project (decision 2026-11-27). The confirmation in 3.2 is drawn so a heavier version of it could carry that case. Whether it is the same control stays open as O-25 | Facts #16, #148 |
| 3.13 | Dragging | Out | "Dragging was mentioned as one idea" (fact #21). Not in the wireframe (decision 2026-11-27) | Decision 2026-11-27 |
| 3.14 | One itinerary | Micro | It is the lead (2.18). There is nothing to change, so the action does not appear, not even greyed out | Flow designer's judgment |
| 3.15 | The lead of a past opportunity | Micro | Follows UN-23: if a past opportunity is not locked, its lead can be changed like any other | Fact #24 |

## Unknown steps, with directions

### UN-14. What the old lead becomes (step 3.2; open item O-24)

- **A. Active.** It stays in play, next in the list, and the confirmation says so. Trade-off: nothing is put away without being asked; an opportunity that has been through many changes keeps a long active list until someone tidies it.
- **B. Inactive, by itself.** The new lead takes over and the old one is set aside. Trade-off: the active list stays short; a designer who only wanted to try another version as the lead finds the first one put away, and if "inactive" hides it from the client, that happens without being asked.
- **C. The designer chooses in the confirmation,** with a tick box to also make the old lead inactive. Trade-off: no surprise either way; the "short confirmation" grows a decision.

**I would pick A.** In research 02, HubSpot keeps the old primary in the list and only removes the label. The owner decides.

### UN-15. The lead is made inactive, or is cancelled (steps 3.9, 3.10; open item O-24)

Made inactive by hand:

- **A. Not allowed while it is the lead.** "Make inactive" is unavailable on the lead, with the reason: make another itinerary the lead first. Trade-off: there is never a moment without a lead; two steps to do one thing, and it has no answer when the lead is the only itinerary.
- **B. Ask for the new lead in the same step.** Pressing "Make inactive" on the lead opens the confirmation of 3.2 with a list of the active itineraries to choose from. If there are none, the designer is told the opportunity will have no lead, and can go ahead. Trade-off: one step, and the designer chooses; a slightly bigger dialog.
- **C. The page chooses.** The most recently changed active itinerary becomes the lead, and a notice with Undo says so. Trade-off: fastest; the page decides which version "counts", which is the one thing the lead exists to let a person decide.

Cancelled somewhere else: in every direction except C, nothing is promoted by itself. The cancelled itinerary keeps the word "Lead" beside its cancelled status, the opportunity says in words that its lead is cancelled, and it points to the next step (2.20).

May an opportunity have no lead? In every direction, only when it has no active itinerary left (2.19).

**I would pick B** for the change by hand, and "flag it, promote nothing" for a cancellation. The owner decides.

### UN-16. Can an inactive itinerary be made the lead in one step (step 3.8)

- **A. Yes.** "Make this the lead" is also on itineraries made inactive by hand. The confirmation says it will become active and the lead. Trade-off: one step to bring back an earlier version; the confirmation has one more thing to say.
- **B. No.** It has to be made active first. Trade-off: each action does one thing; two steps, and the reason has to be explained on the page.

**I would pick A.** The owner decides.

### UN-17. What the client sees when the lead changes (step 3.2)

Today's featured itinerary "only shows first in the client portal" (fact #136), and the lead "takes over" from it (fact #11). So a change of lead may change what the client sees first. No source confirms it, and "the version that counts" may count for more than order.

- **A. The confirmation says only what changes on this page:** the new lead, and what the old one becomes. Trade-off: nothing is claimed that might be wrong; a designer may change what the client sees without knowing.
- **B. The confirmation also says what the client will see.** Trade-off: no surprise; it needs the client's answer first, and the wording is theirs to confirm.

**I would pick A now and move to B as soon as the client answers.** The question for the client: when the lead changes, what changes for the traveller in the portal? The owner decides.

## A note on the confirmation

The owner decided the change has "a short confirmation", and the map keeps it. Because the change can be undone, the dialog earns its place by what it tells the designer (which itinerary, what happens to the old one, and later what the client sees), not by asking "are you sure". The other small changes on this page (make inactive, rename, a change of Assigned Agent) are mapped with Undo and no dialog, so that this confirmation is not one of many.

## What the client's version left out

- The brief's flow is one sentence. It does not say what the old lead becomes (UN-14), what happens when the lead itself is set aside or cancelled (UN-15), or whether a set-aside version can come straight back as the lead (UN-16).
- Nothing covers cancelling the dialog (3.5), a failure (3.6), or two agents changing the same opportunity (3.7).
- Nothing says that the opportunity's row has to follow the new lead (3.4).
- The link between the lead and what the client sees is implied by "featured" and never stated (UN-17).
