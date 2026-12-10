# 12. Make a paid proposal the lead

**Journey:** the client has paid for a change proposal, or the designer has confirmed it by hand, and the new stay is booked. The designer is asked whether to make the proposal the lead, sees what that carries over, adds and cancels, does it, and afterwards sees the old lead as a canceled itinerary.

**From:** the client's brief of 5 December, use case U06 ("The client pays the proposal, or the designer confirms it manually. Z is booked. How is the designer asked to make the proposal the lead? … How do they cancel Y, and what does the old lead look like afterwards?"), rule 1 ("The lead never changes on its own. The designer always chooses it"), rule 4 ("Replaced stays are cancelled one at a time, and the designer sees each cancellation fee first") and rule 6 ("A canceled itinerary can't be paid, and still shows what was booked"). Feedback notes F-21, F-24.

**Decision this map follows:** 2026-12-08, "When a proposal is paid, the designer is asked whether to make it the lead. This replaces 'no prompt, dragging only' (2026-12-03) for a paid proposal; dragging and the menu action stay. How the prompt looks waits for the flow map." The options for the look are UN-44.

**Reference, not the spec:** the brief; walkthrough U05, "Making the change live" (fact #44), which adds two things the brief dropped: each old booking is "cancelled or kept", and "a new hotel that failed to book".

**Where this map stops:** the payment happens in the client portal and confirming by hand in Edit Itinerary; both are **outside this page**. Whether a stay is cancelled on this page or in Edit Itinerary is unknown (UN-47) and is drawn both ways.

Read `08-tell-the-four-kinds-apart.md` for how maps 08 to 16 are written, and `00-overview.md` for the legend.

## The map

```mermaid
flowchart TD
  e0[["12.1 The client pays in the portal,<br/>or the designer confirms by hand<br/>(outside this page)"]] --> s12_2["12.2 On this page the proposal's status<br/>and Invoiced amount have changed"]
  s12_2 --> q0{"Is every new stay booked?"}
  q0 -->|"a new stay failed to book"| s12_3["UNKNOWN 12.3 Paid, but not all booked:<br/>is the designer still asked? (UN-48)"]
  q0 -->|"yes"| s12_4["12.4 The designer is asked:<br/>make this proposal the lead?<br/>(UNKNOWN how it looks, UN-44)"]
  s12_4 -->|"not now"| s12_5(["MICRO 12.5 Nothing changes.<br/>The question stays findable"])
  s12_5 --> s12_6["UNKNOWN 12.6 The way back to the question<br/>later (UN-45)"]
  s12_4 -->|"yes"| s12_7["12.7 Review before it happens:<br/>carried over, new, to be cancelled with fees,<br/>and what else changes"]
  s12_7 -->|"Cancel, Esc or close"| s12_5
  s12_7 -->|"confirm"| s12_8(["MICRO 12.8 Working:<br/>a second press is ignored"])
  s12_8 --> q1{"Did it go through?"}
  q1 -->|"failed"| s12_9("SAD 12.9 Nothing changed; says so;<br/>Try Again")
  q1 -->|"someone else did it first"| s12_10("SAD 12.10 Says who and what;<br/>shows the opportunity as it is now")
  q1 -->|"yes"| s12_11["12.11 The proposal is the lead:<br/>top card, the word Lead"]
  s12_11 --> s12_12["12.12 Each replaced stay still has to be<br/>cancelled, one at a time, fee shown first<br/>(UNKNOWN where, and 'keep', UN-47)"]
  s12_12 -->|"cancel this stay"| s12_13(["MICRO 12.13 The fee for this stay, now,<br/>then confirm"])
  s12_13 --> q2{"Did the cancellation<br/>go through?"}
  q2 -->|"failed"| s12_14("SAD 12.14 The stay is still booked;<br/>says so; Try Again")
  q2 -->|"yes"| s12_15["12.15 That stay is cancelled;<br/>its fee is recorded (map 13)"]
  s12_15 --> q3{"Any replaced stay left?"}
  q3 -->|"yes"| s12_12
  q3 -->|"no"| s12_16["12.16 The old lead is a canceled itinerary<br/>(UNKNOWN from which moment, UN-46)"]
  s12_12 -->|"the designer leaves<br/>before finishing"| de15{{"DEAD END 12.17 (DE-15) A replaced stay<br/>is still booked and nothing says so.<br/>Way out: a lasting sign, if the owner accepts it"}}
  s12_3 --> de16{{"DEAD END 12.18 (DE-16) The old stay is cancelled<br/>and the new one never booked.<br/>Way out: none unless a rule prevents it"}}
  s12_11 --> s12_19(["MICRO 12.19 Undo<br/>(UNKNOWN how long it holds, UN-49)"])
  s12_16 --> m13["Go to map 13: the fee on both sides"]
  s12_11 --> m14["Go to map 14: the other open proposals"]

  d1["12.20 An unpaid proposal is to be<br/>made the lead by hand"] --> s12_6
  d2("SAD 12.21 An option is dragged above<br/>a confirmed lead: the lead changes at once<br/>(UNKNOWN, UN-51)")

  classDef unknown stroke-dasharray: 5 5
  class s12_3,s12_6 unknown
```

## Steps

| # | Step | Kind | What happens | On the page today | Source |
|---|---|---|---|---|---|
| 12.1 | The proposal is paid, or confirmed by hand | Leaves page (starts outside) | Outside this page. "The client pays the proposal, or the designer confirms it manually. Z is booked." | Not on this page | Brief U06 |
| 12.2 | What the designer finds on this page | Happy | The proposal's card shows a new status and a new Invoiced amount. The original trip is still the lead: nothing has moved (rule 1). If the page was already open, it is out of date until it refreshes (7.5). What the status word is, is open (map 11, step 11.16) | New | Brief rule 1; O-70 |
| 12.3 | Paid, but a new stay failed to book | Unknown | The page already has the state "1 of 4 stays not confirmed" for a paid itinerary where a stay failed (F-08), and the walkthrough lists "a new hotel that failed to book" for this very step. The brief assumes "Z is booked". Whether the designer is asked at all in this state: **UN-48** | Needs an answer | F-08; fact #44 |
| 12.4 | The designer is asked | Happy, with an unknown | The decision of 2026-12-08. It names the proposal, says it is paid, and offers to make it the lead or leave it. How it looks, where it sits and who sees it: **UN-44** | New | Decision 2026-12-08; brief U06 |
| 12.5 | Not now | Micro | The designer may have a reason to wait: the client is still deciding between two paid changes, or a colleague owns the trip. Nothing changes and nothing is lost. The question must not vanish for good | New | Flow designer's judgment |
| 12.6 | The way back to the question | Unknown | Today a proposal has no handle and its menu holds only Copy to Builder, so once the question is closed there is no way on the page to make a proposal the lead: **UN-45** | Needs an answer; dead end DE-17 without it | Decision 2026-12-08 ("until the owner decides how a proposal becomes the lead") |
| 12.7 | Review before it happens | Happy | One step that tells the designer what making it the lead does. It holds the three lists of map 11 (carried over, new, to be cancelled with each fee and their total), and what else changes: the client portal will open on the new lead and it is the one invoiced (brief, "Lead"); the old lead will become a canceled itinerary that "can't be paid"; and any other open proposal that is affected (map 14, step 14.7). Two buttons: Cancel, and one that says what it does (label SAMPLE). This is a confirmation that earns its place: it shows consequences, and part of what follows cannot be taken back. Dialog rules as 7.8 | New | Brief U06, rules 5, 6; map 03's note on the confirmation |
| 12.8 | Working | Micro | As 7.2 | New | Map 07 |
| 12.9 | It failed | Sad | The step stays open, says the lead was not changed, offers Try Again and Cancel. The page behind still shows the old lead (7.3) | New | Map 07 |
| 12.10 | Someone else did it first | Sad | Another designer already made it the lead, or made a different proposal the lead. The step says who and what, and shows the opportunity as it is now (7.5). The question in 12.4 is gone for everyone once it is answered | New | Fact #9; map 07 |
| 12.11 | The proposal is the lead | Happy, with unknowns | It takes the top place with the word "Lead" and the dark handle strip, and is no longer drawn as a proposal. The changelog gains "[name] was made the lead". The side menu item follows the new lead's status. What the new lead keeps of its life as a proposal (its Booking Reference, its name, the "Changes from" part, the money paid on the old lead): **UN-50** | New (the lead tag, top place and changelog line exist for options) | Decision 2026-12-03; F-15; F-33 |
| 12.12 | Each replaced stay still has to be cancelled | Happy, with an unknown | Making the proposal the lead and cancelling the old bookings are two things in the brief: U06 asks first how the designer is asked, then "How do they cancel Y". Rule 4: one at a time, the fee seen first. Whether that happens here in the same sitting or in Edit Itinerary, and whether a booking may be kept: **UN-47** | Needs an answer | Brief rule 4; fact #44 ("cancels or keeps each old booking") |
| 12.13 | The fee for this stay, now | Micro | Shown at the moment of cancelling, for this one stay, before the button. If it differs from the figure the proposal showed (map 11, UN-41), it says so. A stay with no fee says there is none | New | Brief rule 4 |
| 12.14 | A cancellation fails | Sad | The stay is still booked and is shown as still booked; nothing is recorded as cancelled until it is (7.3). Try Again. The other stays can still be cancelled | New | Map 07 |
| 12.15 | That stay is cancelled | Happy | It reads as cancelled on the old lead, and its fee is recorded on both sides (map 13). There is no Undo: a cancelled booking is not brought back by this page | New | Brief rules 4, 5 |
| 12.16 | The old lead afterwards | Happy, with an unknown | A canceled itinerary, drawn as the cancelled card (map 08, step 8.8): faded, the status "Cancelled", its eye unavailable, no "Make This the Lead". It still shows its dates, stays, facts and costs. It "can't be paid": on this page that means nothing on its card offers or implies payment; in the portal it is outside this page. Where it sits is UN-29. From which moment it counts as canceled: **UN-46** | Exists as a card; the moment needs an answer | Brief rule 6; decision 2026-12-08 |
| 12.17 | The designer leaves before every replaced stay is cancelled | Dead end (DE-15) | The new lead is in place and Y is still booked: the client holds both Y and Z, and Y's fee may grow with every day. Nothing on the page says so unless the old lead keeps a sign such as a count of stays still to cancel (wording SAMPLE), repeated wherever UN-28 puts signs. With that sign, the way out is to come back and finish. Without it there is none | Way out only if accepted | Brief rule 4; nobody described it |
| 12.18 | The old stay cancelled, the new one never booked | Dead end (DE-16) | If the designer is asked while a new stay has failed to book (12.3), makes the proposal the lead and cancels Y, the client has neither Y nor Z. The only way out is a rule that stops it: no cancelling of a replaced stay until its replacement is booked. That rule is the client's to give (UN-48) | No way out | Fact #44; F-08 |
| 12.19 | Undo | Micro, with an unknown | Changing the lead by a drag has Undo today. Here the change can be taken back only until the first stay is cancelled: **UN-49** | Needs an answer | Decision 2026-12-03 |
| 12.20 | An unpaid proposal made the lead by hand | Happy, with an unknown | On 24 November the client said that if the client does not pay, "the agent should be able to manually promote it" (fact #148), and the brief's "the designer confirms it manually" covers a proposal confirmed without a payment. A proposal that is neither paid nor confirmed: may it be made the lead at all? On 1 December the client said "anything could be the lead" (fact #207). The route is **UN-45**; the rule is asked in `brief-questions.md` | Needs an answer | Facts #148, #207 |
| 12.21 | An option is dragged above a confirmed lead | Sad, with an unknown | Dragging and the menu action stay (decision 2026-12-08). So a quoted option can be dropped at the top and becomes the lead at once, with a notice and Undo and no question. Since the brief now says the portal opens on the lead and the lead is invoiced, an instant change away from a confirmed, part-paid lead carries more than it did: **UN-51** | Exists | Decision 2026-12-03; brief, "Lead" |
| 12.22 | Two proposals are paid | Sad | See map 14, step 14.9 | Needs an answer | Brief rule 7 |

## Unknown steps, with directions

### UN-44. How the designer is asked (step 12.4). For the owner

The default for "ask the user" is a dialog that opens by itself. It is the weakest fit here: the payment happens somewhere else and at another time, so the dialog would open on whoever loads the page next, in the middle of whatever they came to do.

- **A. A dialog on arrival.** The first time the opportunity is opened after the payment, the review step of 12.7 opens by itself. Trade-off: cannot be missed; interrupts a designer who came for something else, lands on whichever colleague opens the page first, and once closed needs a second way in anyway (UN-45).
- **B. A bar on the proposal's card.** A notice fixed to the top of the paid proposal's card says it is paid and asks the question, with one button that opens the review step and one that puts the question away for now. It stays until answered, for every designer. Trade-off: tied to the thing it is about, never blocks, can be answered when the designer is ready; it is below the lead, so on a long list it may be out of sight, and it can be left unanswered for days while the portal still opens on the old trip.
- **C. The bar, and a sign in the side menu.** As B, and the opportunity's item in the side menu is marked while the question is open (UN-28, direction C), so it is seen from any other opportunity of the client. Trade-off: reaches the designer wherever they are on the page; the side menu was kept to a dot and a count on purpose.

**I would pick C.** The bar is the question; the sign is how the designer learns there is one. Whether the designer is also told away from this page (an email, a notification) is the client's and is outside this page. The owner decides.

### UN-45. The way back to the question, and the route for a proposal with no payment (steps 12.6, 12.20). For the owner

- **A. "Make This the Lead" in the proposal's menu.** The same words as on an option. On a proposal it opens the review step of 12.7 instead of acting at once. Trade-off: one name for one action, always there; the same label behaves in two ways (instant on an option, a review on a proposal).
- **B. The bar of UN-44 comes back.** Putting the question away only folds it to a small line on the card; it never leaves until the proposal is the lead, inactive or closed. Trade-off: no new menu entry; it covers only paid proposals, so an unpaid one (12.20) still has no route.
- **C. A handle on the proposal.** It can be dragged to the top like an option. Trade-off: one way to change the lead for every kind; it undoes "it has no handle and moves with its parent", and a drag cannot show a review step before it lands.

**I would pick A, with B for the paid case.** The owner decides.

### UN-46. The moment the old lead becomes a canceled itinerary (steps 12.12, 12.16). For the client

The brief defines a canceled itinerary as "a former lead that a change proposal replaced". Between "replaced" and "every replaced stay cancelled" the former lead still holds live bookings: X, which the new lead carries over, and Y until it is cancelled. Is it a canceled itinerary from the moment it is replaced, or only once nothing of its own is left to cancel? What does its status read in between? And X: the brief says a carried-over stay "is still confirmed". On the old lead's card, does X then read as booked, as moved to the new lead, or as cancelled? "Still shows what was booked" does not say. Not guessed.

### UN-47. Where a replaced stay is cancelled, and whether it may be kept (step 12.12). For the client, then the owner

- **A. On this page, as the last part of the same step.** After the proposal is made the lead, the step lists the replaced stays, each with its fee and its own button. Trade-off: one sitting from "paid" to "old lead cleared"; a booking is cancelled from the client page, which has never changed a booking before.
- **B. In Edit Itinerary.** This page ends at 12.11 and points to the old lead, where each stay is cancelled from its own menu (the walkthrough's "Cancelling one stay" starts from "stay More actions menu", fact #45). Trade-off: one place in the product cancels a stay; the designer has to open the old lead and find each stay, and the gap in 12.17 is wider.
- **C. Either.** The step offers the list, and the stay menus work too. Trade-off: nothing is forced; two places to keep in agreement.

**I would pick A,** because rule 4's "one at a time, the fee first" is easiest to keep in one list, and 12.17 is the costliest gap in this journey. It needs the client's yes. The owner decides.

"Keep" is the walkthrough's word and is absent from the brief: may the designer leave a replaced booking in place (the client wants both rooms; a refundable booking is held a little longer)? If yes, a kept stay needs a home, since its itinerary is canceled. In the comparable flows seen on Mobbin, the choice beside the cancel button is always named as keeping ("Keep booking" at Expedia, "Keep trip" at Turo).

### UN-48. Paid, but a new stay failed to book (steps 12.3, 12.18). For the client

Is the designer asked to make the proposal the lead while one of its new stays is not booked? If so, may a replaced stay be cancelled before its replacement is confirmed? The map's own pick, if the client leaves it open: the question is asked, the review step says in words which stay is not booked, and the replaced stay it stands for cannot be cancelled until it is.

### UN-49. Undo (step 12.19). For the client

Can making a proposal the lead be taken back, and until when? The map's reading: yes until the first replaced stay is cancelled, and never after, because the old trip no longer exists as it was; from then on the way back is a new proposal. The notice should say which case applies. Needs the client's answer, because it depends on what else happens when the lead changes (invoices, the portal).

### UN-50. What the new lead keeps (step 12.11). For the client

- Its Booking Reference. The owner has decided a proposal has its own (2026-12-08, F-33). On 1 December the client was designing toward a proposal as "a child" of "that main booking reference number" (F-15), and on 24 November spoke of merging the two into an updated lead (fact #148; O-70). Which reference does the new lead carry, and does the designer need to see the old one on it?
- The money. The old lead's card shows an Invoiced amount. Does what the client already paid move to the new lead, stay on the canceled itinerary, or show on both?
- Its name, and the "Changes from" part: gone once it is the lead, or kept as the record of what changed?

### UN-51. Dragging an option above a confirmed lead (step 12.21). For the owner

- **A. As built:** at once, with a notice and Undo. Trade-off: one behaviour everywhere, and it can be taken back; a slip changes what the client's portal opens on and what is invoiced, for as long as nobody presses Undo.
- **B. A confirmed lead asks first.** Moving anything above a lead that is confirmed opens a short step saying what changes for the client; a lead that is only quoted changes at once as today. Trade-off: the pause is kept for the one case with consequences; the same gesture behaves in two ways.
- **C. A confirmed lead can only be replaced by its own proposal.** Options cannot be placed above it. Trade-off: the safest; it contradicts the client's "anything could be the lead… so that they're not blocked" (fact #207).

**I would pick B.** The old lead in this case is not a canceled itinerary: it is a confirmed option. The owner decides.

## Comparable flows drawn on

Found with Mobbin `search_flows` (web) on 2026-12-08. Previews only; none was clicked through.

| Flow | What was taken from it | Used in |
|---|---|---|
| [Expedia, Canceling a reservation](https://mobbin.com/flows/1edc7509-d3cc-42da-8066-8a3f9ee70392) | The confirm step states what the cancellation costs ("The property won't charge you") directly above the button, and the other choice is named "Keep booking". Afterwards the reservation keeps its details under a "Canceled" tag | 12.13, UN-47, 12.16 |
| [Navan, Canceling booking](https://mobbin.com/flows/79d1f5ba-dfbf-4e3e-855c-c72249c20f8a) | After cancelling, the booking stays in the trip with the word "Canceled" across its top and on its line in the trip list; its details stay readable and the actions that no longer apply are shown as unavailable | 12.16 |
| [Turo, Cancelling a trip](https://mobbin.com/flows/5cd0ca91-8653-456e-8784-5c04d207897d) | The other choice at every step is "Keep trip". The cancelled trip keeps its page, titled as cancelled, with a link to the receipt | UN-47, 12.16 |

## Behaviour checklist used

From the Slop Patterns behaviour list, read on 2026-12-08. The entries that changed a step in maps 08 to 16:

| Pattern | What it made the maps add |
|---|---|
| Surprise at Checkout; Silent Mutation | The review step lists everything that making a proposal the lead sets off, including the effect on other proposals (12.7, 14.7); a drag away from a confirmed lead is questioned (UN-51) |
| The Confirm Reflex; Confirm Everything | Only two steps in maps 08 to 16 ask first: making a proposal the lead and cancelling a stay. A move between opportunities gets Undo, not a question (16.9) |
| No Undo; Sticky Side Effects; Broken Undo | Undo is offered only while it can really undo; after a cancellation the notice says it cannot (UN-49) |
| Silent Success; The Optimistic Delete; The Spinner That Never Fails | A stay reads as cancelled only once it is; every action has a failed state (12.9, 12.14, 16.11) |
| The Lost Confirmation | The fee the designer agreed to is the fee shown again at the moment of cancelling, and a difference is said (12.13) |
| Colour-Only Status | Carried over, new, to be cancelled, the party flag and "needs a new quote" are words (11.18, 14.6, 15.3) |
| Toast For Everything | The paid-proposal question and the party flag stay on the card; they are not passing notices (UN-44, UN-63) |
| The Inert Button; Coming Soon Navigation | Every exit says where it leads; a flag with nothing the designer can do is listed as a dead end (15.6) |
| Blank Page, No Instructions | An empty changes fold and an opportunity emptied by a move say what they are (11.11, 16.8) |
| Reason Code Salad | The party flag has to say what is wrong in the designer's words, not an ID (UN-62) |
| Arrangements That Forget | A moved itinerary's place in the designer's order is asked about, not assumed (16.7) |

## Where this map departs from the brief

- The brief's U06 runs as one line: paid, asked, see, cancel, done. The map splits it at the point where the designer can walk away with the new lead in place and the old bookings still live (12.12, 12.17).
- "Keep" and "a new hotel that failed to book" come from the client's earlier walkthrough, not from the brief (UN-47, UN-48).
- The brief asks only how the designer is asked. The map adds the answer "not now" and the way back (12.5, UN-45).

## What the brief left out

- Saying no for now, and finding the question again (12.5, 12.6).
- A proposal that is paid while a new stay has failed to book (12.3, 12.18).
- Leaving with replaced stays still booked (12.17).
- A cancellation that fails, and a fee that has changed since the proposal was quoted (12.13, 12.14).
- Undo, and its limit (UN-49).
- The state of the old lead between "replaced" and "cleared", and what a carried-over stay reads as on it (UN-46).
- What happens to the money already paid on the old lead, and to the Booking Reference (UN-50).
- Whether the designer hears of the payment when they are not on this page (UN-44).
