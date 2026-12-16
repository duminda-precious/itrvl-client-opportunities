# 12. The client says yes to a proposal, and it becomes the lead

Revised 2026-12-16 for Version A (F-74; spec 006)

(File name kept: `12-make-a-paid-proposal-the-lead.md`.)

**Journey:** the client says yes to a change proposal. Either the client confirms it in the portal, or the designer records the yes with "Mark as Confirmed" in the proposal's menu. The changelog then asks whether to make the proposal the lead. The designer does it, or leaves it. The proposal becomes the lead where it stands; its original stays as it is and is tagged "Replaced by".

**From:** the client's brief of 5 December, use case U06 ("The client pays the proposal, or the designer confirms it manually. Z is booked. How is the designer asked to make the proposal the lead? … How do they cancel Y, and what does the old lead look like afterwards?"), rule 1 ("The lead never changes on its own. The designer always chooses it"), rule 4 ("Replaced stays are cancelled one at a time, and the designer sees each cancellation fee first") and rule 6 ("A canceled itinerary can't be paid, and still shows what was booked"). Feedback notes F-21, F-24, F-69, F-74.

**Decisions this map follows**

- 2026-12-08: "When a proposal is paid, the designer is asked whether to make it the lead."
- 2026-12-14 (spec 005): the asking is done in the changelog. A "Client confirmed" entry for an itinerary that is not the lead carries the question and the button "Make This the Lead".
- 2026-12-16: "'Mark as Confirmed' is in a proposal's menu: it sets the status to Confirmed and logs 'Client confirmed'; the changelog then offers Make This the Lead, as for any confirmed itinerary. No notice asking 'Make it the lead?'"
- 2026-12-16: "When a proposal becomes the lead, its original stays as it is, Confirmed with its invoice, tagged 'Replaced by [booking reference]', and its list says '1 accepted, now the lead'; the proposal's card says 'Made from' in place of 'Proposal for'."
- 2026-12-16: "Any itinerary can be the lead, confirmed or not, as today."

**What Version A changes here, in short.** The proposal no longer moves to the top when it becomes the lead (the top is the favorite; map 03). The old lead is no longer drawn as a canceled itinerary (step 12.16 is replaced by 12.24). The question is asked in the changelog, not by a notice or a bar (12.4). Cancelling the replaced stays (12.12 to 12.15) is not part of Version A and is not built: it stays mapped as it was, with its unknowns.

**Reference, not the spec:** the brief; walkthrough U05, "Making the change live" (fact #44); the design file, boards A5 and A6.

**Where this map stops:** a payment happens in the client portal; it is **outside this page**. Whether a stay is cancelled on this page or in Edit Itinerary is unknown (UN-47).

**Marked (LJ):** the lead's judgment in spec 006, mapped with that label (open item O-127).

Read `08-tell-the-four-kinds-apart.md` for how maps 08 to 16 are written, and `00-overview.md` for the legend.

## The map

```mermaid
flowchart TD
  e0[["12.1 The client says yes in the portal<br/>(outside this page)"]] --> s12_2["12.2 The proposal's status reads Confirmed;<br/>the changelog says Client confirmed.<br/>Nothing has moved"]
  h0["12.23 The client said yes another way:<br/>the designer picks Mark as Confirmed<br/>in the proposal's menu"] --> s12_2
  h0 -->|"Undo, while the notice shows"| u0(["MICRO The status and the changelog<br/>are as they were"])
  h0 --> s12_29["UNKNOWN 12.29 What it stands for beyond this page:<br/>a booking, a payment (UN-74)"]
  h0 --> de24{{"DEAD END 12.28 (DE-24) Marked by mistake,<br/>found after the notice has gone.<br/>No way back on this page"}}
  s12_2 --> q0{"Is every new stay booked?"}
  q0 -->|"a new stay failed to book"| s12_3["UNKNOWN 12.3 Confirmed, but not all booked:<br/>is the designer still asked? (UN-48)"]
  q0 -->|"yes"| s12_4["12.4 The designer is asked, in the changelog:<br/>The lead is [name].<br/>Make this one the lead instead?"]
  s12_4 -->|"leaves it"| s12_5(["MICRO 12.5 Nothing changes.<br/>The folded strip keeps saying 1 to do"])
  s12_5 --> s12_6["12.6 The way back: the entry stays,<br/>and the proposal's menu<br/>holds Make This the Lead"]
  s12_4 -->|"Make This the Lead"| s12_8(["MICRO 12.8 Working:<br/>a second press is ignored"])
  s12_6 --> s12_8
  d1["12.20 A proposal the client has not said yes to:<br/>its menu, Make This the Lead"] --> s12_8
  d1 --> s12_26("SAD 12.26 Its original then says<br/>1 accepted, now the lead,<br/>though nobody accepted (UN-76)")
  s12_8 --> q1{"Did it go through?"}
  q1 -->|"failed"| s12_9("SAD 12.9 Nothing changed; says so;<br/>Try Again")
  q1 -->|"someone else did it first"| s12_10("SAD 12.10 Says who and what;<br/>shows the opportunity as it is now")
  q1 -->|"yes"| s12_11["12.11 The proposal is the lead, where it stands:<br/>Lead in place of Proposal,<br/>Made from in place of Proposal for"]
  s12_11 --> s12_24["12.24 Its original stays as it is:<br/>Confirmed, with its invoice,<br/>tagged Replaced by"]
  s12_11 --> s12_19(["MICRO 12.19 Notice with Undo"])
  s12_24 --> s12_12["12.12 NOT BUILT. Each replaced stay still has to be<br/>cancelled, one at a time, fee shown first<br/>(UNKNOWN where, and 'keep', UN-47)"]
  s12_12 -->|"cancel this stay"| s12_13(["MICRO 12.13 The fee for this stay, now,<br/>then confirm"])
  s12_13 --> q2{"Did the cancellation<br/>go through?"}
  q2 -->|"failed"| s12_14("SAD 12.14 The stay is still booked;<br/>says so; Try Again")
  q2 -->|"yes"| s12_15["12.15 That stay is cancelled;<br/>its fee is recorded (map 13)"]
  s12_15 --> q3{"Any replaced stay left?"}
  q3 -->|"yes"| s12_12
  q3 -->|"no"| s12_46["UNKNOWN What the original reads now:<br/>still Confirmed and Replaced by,<br/>or cancelled? (UN-46)"]
  s12_12 -->|"the designer leaves<br/>before finishing"| de15{{"DEAD END 12.17 (DE-15) A replaced stay<br/>is still booked and nothing says so.<br/>Way out: a lasting sign, if the owner accepts it"}}
  s12_3 --> de16{{"DEAD END 12.18 (DE-16) The old stay is cancelled<br/>and the new one never booked.<br/>Way out: none unless a rule prevents it"}}
  s12_24 --> s12_25["12.25 Later, another card is made the lead:<br/>Replaced by goes; Made from turns back<br/>into Proposal for (LJ; UN-76)"]
  s12_24 --> m13["Go to map 13: the fee on both sides"]
  s12_11 --> m14["Go to map 14: the other open proposals"]

  classDef unknown stroke-dasharray: 5 5
  class s12_3,s12_29,s12_46 unknown
```

Not drawn: 12.7 (the review step: not in Version A, not built), 12.16 (replaced by 12.24), 12.21 (replaced by map 03, steps 3.17 and 3.22).

## Steps

| # | Step | Kind | What happens | On the page today | Source |
|---|---|---|---|---|---|
| 12.1 | The client says yes in the portal | Leaves page (starts outside) | Outside this page. "The client pays the proposal, or the designer confirms it manually. Z is booked." The other way the yes arrives is on this page: 12.23 | Not on this page | Brief U06 |
| 12.2 | What the designer finds on this page | Happy | The proposal's card shows the status "Confirmed", and the changelog has a "Client confirmed" entry for it. The lead has not changed and no card has moved (rule 1). The proposal is still listed as open on its original, with "Confirmed" in its line: "open" means not cancelled and not the lead. If the page was already open when the client confirmed, the changelog panel does not open by itself; the folded strip says "1 to do". Whether a payment shows as a new Invoiced amount, and whether "paid" and "Confirmed" are two words, is still open (map 11, step 11.16) | Exists for the changelog (spec 005); the rest being built (spec 006) | Brief rule 1; spec 005, sections 1, 2; spec 006, 5a, 5b; O-70 |
| 12.3 | Confirmed, but a new stay failed to book | Unknown | The page already has the state "1 of 4 stays not confirmed" for a paid itinerary where a stay failed (F-08), and the walkthrough lists "a new hotel that failed to book" for this very step. The brief assumes "Z is booked". Today the changelog asks whenever the status is Confirmed (spec 005, section 2). Whether it should ask in this state: **UN-48** | Needs an answer | F-08; fact #44; O-122 |
| 12.4 | The designer is asked | Happy | **Settled 2026-12-14 and 2026-12-16; UN-44 is closed.** The "Client confirmed" entry in the changelog carries the quiet line "The lead is [name]. Make this one the lead instead?" and the one dark button "Make This the Lead", before "Go to Proposal". The panel opens by itself when the opportunity comes up with something to do; the folded strip says "1 to do". It is asked when: the status is Confirmed; the itinerary is not the lead; the opportunity is current; and the client did not confirm the present lead after it. After "Mark as Confirmed" there is no notice asking "Make it the lead?": the changelog is the one place that asks (this departs from board A6 of the design file, by the owner's choice). **Changed 2026-12-16:** the line loses "It will move to the top." | Exists (spec 005); the wording being built (spec 006) | Spec 005, section 2; spec 006, 3d, 9b, 9d; decisions 2026-12-14, 2026-12-16 |
| 12.5 | Not now | Micro | There is no "Not Now" button. A designer who wants to wait leaves the entry alone; nothing changes and nothing is lost. The folded strip keeps saying "1 to do" | Exists | Spec 005, section 2 |
| 12.6 | The way back to the question | Happy (was Unknown) | **Settled; UN-45 is closed, and DE-17 has its way out.** The entry keeps its line and its button until the proposal is the lead. The proposal's own menu also holds "Make This the Lead", confirmed or not. If the lead is later put back by hand, the question comes back | Exists (spec 005); the menu item being built (spec 006) | Spec 005, section 2; spec 006, 3c, section 8 |
| 12.7 | Review before it happens | Not in Version A; not built | This map proposed one step that tells the designer what making the proposal the lead does: what is carried over, what is new, what will be cancelled with each fee, and which other open proposals are affected. Version A does not have it: "Make This the Lead" acts at once, for a proposal too, with a notice and Undo (spec 006, 3b; spec 005 lists the review step as out of scope). Under Version A less happens at that moment, because the original stays as it is (12.24). The step is kept here, not built, because the cancelling of replaced stays (12.12) and the warning to other proposals (map 14, step 14.7) hang on it. Whether it is dropped for good is a question for the owner | Not built | Brief U06, rules 5, 6; spec 005, Out of scope |
| 12.8 | Working | Micro | As 7.2 | New | Map 07 |
| 12.9 | It failed | Sad | A message says the lead was not changed, with Try Again. The page still shows the old lead (7.3). Not built: the prototype has no server | New | Map 07 |
| 12.10 | Someone else did it first | Sad | Another designer already made it the lead, or made a different card the lead. A message says who and what, and the opportunity is shown as it is now (7.5). The question in 12.4 goes for everyone once the proposal is the lead | New | Fact #9; map 07 |
| 12.11 | The proposal is the lead | Happy | **Changed 2026-12-16.** The card stays where it is. It carries the tag "Lead" and the dark green strip, and shows "Lead" and not "Proposal". At its foot "Proposal for" becomes "Made from"; the link to its original and the summary of what changed stay. The favorite does not change. The changelog gains "Made the lead" with the old lead and the new one; its older entry still reads "Proposal created". The side menu's row and the line above the list follow the new lead. A notice says "[name] is now the lead." with Undo (12.19). This settles part of UN-50: the new lead keeps its own name and Booking Reference, and keeps the record of what changed. Before: it took the top place and was no longer drawn as a proposal | Being built (spec 006) | Spec 006, 3a, 3b, 4a, 4c; spec 005, section 3; decision 2026-12-16 |
| 12.12 | Each replaced stay still has to be cancelled | Happy, with an unknown; not built | Not part of Version A. Making the proposal the lead and cancelling the old bookings are two things in the brief: U06 asks first how the designer is asked, then "How do they cancel Y". Rule 4: one at a time, the fee seen first. Whether that happens on this page or in Edit Itinerary, and whether a booking may be kept: **UN-47**. Under Version A there is one more thing: the original reads "Confirmed" the whole time (12.24), so nothing on the page shows that some of its stays are to be cancelled | Needs an answer | Brief rule 4; fact #44 ("cancels or keeps each old booking") |
| 12.13 | The fee for this stay, now | Micro | Shown at the moment of cancelling, for this one stay, before the button. If it differs from the figure the proposal showed (map 11, UN-41), it says so. A stay with no fee says there is none | New | Brief rule 4 |
| 12.14 | A cancellation fails | Sad | The stay is still booked and is shown as still booked; nothing is recorded as cancelled until it is (7.3). Try Again. The other stays can still be cancelled | New | Map 07 |
| 12.15 | That stay is cancelled | Happy | It reads as cancelled on the original, and its fee is recorded on both sides (map 13). There is no Undo: a cancelled booking is not brought back by this page | New | Brief rules 4, 5 |
| 12.16 | The old lead afterwards | Replaced | **Replaced by 12.24.** Before: the old lead became a canceled itinerary, drawn as the cancelled card. Decision 2026-12-16: the original stays as it is, Confirmed, with its invoice, tagged "Replaced by". The brief still defines a canceled itinerary as "a former lead that a change proposal replaced" (`differences.md`, V4). When, if ever, the replaced original becomes cancelled: **UN-46** | Replaced | Decision 2026-12-16; brief rule 6 |
| 12.17 | The designer leaves before every replaced stay is cancelled | Dead end (DE-15) | The new lead is in place and Y is still booked: the client holds both Y and Z, and Y's fee may grow with every day. Under Version A the original's card reads "Confirmed" and "Replaced by"; neither says a stay is waiting to be cancelled. The way out is a lasting sign on the original, such as a count of stays still to cancel (wording SAMPLE), if the owner accepts it. Without it there is none | Way out only if accepted | Brief rule 4; nobody described it |
| 12.18 | The old stay cancelled, the new one never booked | Dead end (DE-16) | If the designer is asked while a new stay has failed to book (12.3), makes the proposal the lead and cancels Y, the client has neither Y nor Z. The only way out is a rule that stops it: no cancelling of a replaced stay until its replacement is booked. That rule is the client's to give (UN-48) | No way out | Fact #44; F-08 |
| 12.19 | Undo | Micro, with an unknown | "[name] is now the lead." with Undo, as for any card. Undo puts the lead back, takes "Replaced by" and "1 accepted, now the lead" off the original, turns "Made from" back into "Proposal for", and takes the changelog entry away. The notice goes when another change is made. Once a replaced stay has been cancelled (12.15), the lead can be put back but the booking cannot: **UN-49** | Being built (spec 006) | Spec 006, 3b, States; spec 005, States |
| 12.20 | A proposal the client has not said yes to is made the lead | Happy, with a sad path | **Settled 2026-12-16:** "Any itinerary can be the lead, confirmed or not, as today." The route is the proposal's own menu (UN-45 is closed). It happens at once, with the notice and Undo. What the original then says is 12.26 | Being built (spec 006) | Decision 2026-12-16; facts #148, #207; spec 006, 3c |
| 12.21 | An option is dragged above a confirmed lead | Replaced | **Replaced by map 03, steps 3.17 and 3.22.** Dragging no longer changes the lead. What is left of this case is two separate things: a card that is not confirmed made the lead by its menu while the lead is confirmed (3.17: allowed, at once; UN-51 is settled as built), and a card dragged to the top, which now changes the favorite, what the client sees first (3.22) | Replaced | Spec 006, 1c; decision 2026-12-16 |
| 12.22 | Two proposals are confirmed | Sad | See map 14, step 14.9 | Needs an answer | Brief rule 7 |
| 12.23 | Mark as Confirmed | Happy | In the three-dot menu of a proposal whose status is not Confirmed and not Cancelled; it is the first item. It sets the proposal's status to "Confirmed" and writes "Client confirmed" in the changelog, as when the client confirms. A notice says "[name] is marked as confirmed." with Undo (LJ). Undo puts the status back and takes the changelog entry away. The journey goes on at 12.2. The item is not on a plain itinerary, only on a proposal. The outline of the design file notes that this action "is the lead session's suggestion, not a rule from you or the client"; the owner has since decided it (2026-12-16) | Being built (spec 006) | Spec 006, section 8, 9a to 9d; decision 2026-12-16 |
| 12.24 | The original after its proposal is the lead | Happy | The original stays as it is: its status "Confirmed", its invoice and everything else. It carries the tag "Replaced by [the proposal's Booking Reference]"; with no Booking Reference, "Replaced by [the proposal's name]" (LJ). At its foot the proposal is listed under its own heading, "1 accepted, now the lead", after the open ones (LJ on the order). It does not move and is not faded. If the original was the lead, it has also lost the "Lead" tag and the strip. **This step replaces 12.16** | Being built (spec 006) | Spec 006, 5d; decision 2026-12-16 |
| 12.25 | Later, another card is made the lead | Micro, with an unknown | If the lead moves on to another card, the tag "Replaced by" and the heading "1 accepted, now the lead" go from the original, and "Made from" turns back into "Proposal for" (LJ). The proposal that was the lead then shows "Proposal" again and counts as open again, even if its status is Confirmed. Nothing but the changelog says it was once the lead: **UN-76** | Being built (spec 006) | Spec 006, 5d |
| 12.26 | The original says "accepted" for a proposal nobody accepted | Sad, with an unknown | A proposal that is only quoted can be made the lead (12.20). Spec 006, 5d puts it under "1 accepted, now the lead" and tags the original "Replaced by" whenever one of its proposals is the lead; it sets no condition on the proposal's status. The outline of the design file names this as a fault of its working version ("the original wrongly counts it as 'accepted'"). The way out today is Undo, or making another card the lead. What the cards should say: **UN-76** | Being built (spec 006) | Spec 006, 5d; `linking-proposals-versions.md`, "What the working version does not do" |
| 12.27 | The proposal's original was not the lead | Micro, with an unknown | A proposal can be made from any confirmed itinerary (decision 2026-12-16). When such a proposal becomes the lead, its original is tagged "Replaced by", though it was never the lead; the card that was the lead only loses its tag and strip, and nothing on it says what took its place except the changelog's "Made the lead". Whether "Replaced by" is the right word on an original that was not the lead: **UN-76** | Being built (spec 006) | Spec 006, 5d; decision 2026-12-16 |
| 12.28 | Marked as confirmed by mistake, and found later | Dead end, no way out (DE-24) | Two proposals can carry the same name (map 11, step 11.28), and "Mark as Confirmed" is the first item of the menu. Undo is there while the notice shows. After that the item is gone from the menu (it shows only while the status is not Confirmed), and nothing on this page sets a status back. The changelog says "Client confirmed" and offers to make it the lead. Whether Edit Itinerary can change the status back is outside this page and not known. Listed as an open item; directions in **UN-74** | No way out known | Spec 006, section 8, 9c |
| 12.29 | What "Mark as Confirmed" stands for beyond this page | Unknown | The brief's sentence is "the designer confirms it manually. Z is booked." On this page the action changes a word and writes a changelog entry. No source says whether it books the new stay, raises an invoice, or changes what the client sees in the portal: **UN-74** | Needs an answer | Brief U06; spec 006, 9a |
| 12.30 | "Client confirmed", written by the designer's press | Micro | The changelog entry reads "Client confirmed" whether the client confirmed in the portal or the designer pressed "Mark as Confirmed" (decision 2026-12-16). The changelog has no data on who did what (spec 005, Out of scope), so the two cannot be told apart later. Not reopened here; noted so it is known | Being built (spec 006) | Decision 2026-12-16; spec 005, Out of scope |
| 12.31 | Where "Mark as Confirmed" is offered | Unknown | Spec 006's menu table shows it on "a proposal whose status is not Confirmed and not Cancelled" and sets no other condition. So it reads as offered on: an inactive proposal; a proposal whose original is cancelled or inactive (map 14, steps 14.18, 14.19); and a proposal in a past opportunity, where the changelog would then not ask (spec 005 asks only in a current opportunity). None of the three is described: **UN-74** and, for the past opportunity, **UN-78** (map 03) | Needs an answer | Spec 006, section 8; spec 005, section 2 |
| 12.32 | "Mark as Confirmed" fails, or is pressed twice | Sad | A second press does nothing (7.2). If it fails, the status still reads as before and no changelog entry is written; a message says so with Try Again (7.3). Not built: the prototype has no server | New | Map 07 |

## Unknown steps, with directions

### UN-44. How the designer is asked (step 12.4). Settled

**Settled 2026-12-14 and 2026-12-16:** in the changelog, on the "Client confirmed" entry (spec 005, section 2), with the panel opening by itself and the strip saying "1 to do". None of the three directions offered here on 2026-12-08 (a dialog on arrival; a bar on the proposal's card; the bar and a sign in the side menu) was taken. A sign in the side menu stays out (spec 005, Out of scope). Whether the designer is also told away from this page (an email, a notification) is the client's, and outside this page.

### UN-45. The way back to the question, and the route for a proposal with no yes (steps 12.6, 12.20). Settled

**Settled:** direction A, "Make This the Lead" in the proposal's menu (spec 006, 3c), together with the changelog entry that stays (spec 005). On a proposal the action is instant, as on any card: there is no review step (12.7).

### UN-46. When, if ever, the replaced original becomes a canceled itinerary (steps 12.12, 12.16, 12.24). For the client

Revised 2026-12-16. The brief defines a canceled itinerary as "a former lead that a change proposal replaced" and says it "can't be paid". Version A, by the owner's decision, keeps the replaced original "as it is, Confirmed with its invoice", tagged "Replaced by". Not guessed:

1. Is a replaced original ever shown as cancelled: at once, once every replaced stay is cancelled, or never?
2. While it reads "Confirmed" and "Replaced by", can it still be paid? Rule 6 says a canceled itinerary can't.
3. Its invoice: does the money already paid stay on the original, move to the new lead, or show on both (was part of UN-50)?
4. A stay the new lead carries over (X): on the original's card, does X read as booked, as moved to the new lead, or as cancelled?

The client picked Version A, which draws the original as Confirmed with "Replaced by". Their choice is taken as agreeing to that picture; it has not been confirmed in words against rule 6 (O-128).

### UN-47. Where a replaced stay is cancelled, and whether it may be kept (step 12.12). For the client, then the owner

Unchanged by Version A.

- **A. On this page, as a list on the original's card or in the step that follows making the proposal the lead.** Each replaced stay with its fee and its own button. Trade-off: one sitting from "confirmed" to "old bookings cleared"; a booking is cancelled from the client page, which has never changed a booking before.
- **B. In Edit Itinerary.** This page ends at 12.11 and points to the original, where each stay is cancelled from its own menu (the walkthrough's "Cancelling one stay" starts from "stay More actions menu", fact #45). Trade-off: one place in the product cancels a stay; the designer has to open the original and find each stay, and the gap in 12.17 is wider.
- **C. Either.** Trade-off: nothing is forced; two places to keep in agreement.

**I would pick A,** because rule 4's "one at a time, the fee first" is easiest to keep in one list, and 12.17 is the costliest gap in this journey. It needs the client's yes. The owner decides.

"Keep" is the walkthrough's word and is absent from the brief: may the designer leave a replaced booking in place? In the comparable flows seen on Mobbin, the choice beside the cancel button is always named as keeping ("Keep booking" at Expedia, "Keep trip" at Turo). Version A's original, which stays Confirmed, would be a natural home for a kept stay; no source says so.

### UN-48. Confirmed, but a new stay failed to book (steps 12.3, 12.18). For the client

Is the designer asked to make the proposal the lead while one of its new stays is not booked? If so, may a replaced stay be cancelled before its replacement is confirmed? The map's own pick, if the client leaves it open: the question is asked, it says in words which stay is not booked, and the replaced stay it stands for cannot be cancelled until it is. The copy reviewer raised the same case on the built changelog (O-122).

### UN-49. Undo (step 12.19). For the client

Making a proposal the lead can be taken back with Undo, and later by making the old lead the lead again; both are built or being built. What cannot be taken back is a cancelled stay. The map's reading: once the first replaced stay is cancelled, the notice should say that the lead can be put back but the booking cannot. Needs the client's answer, because it depends on what else happens when the lead changes (invoices, the portal).

### UN-50. What the new lead keeps (step 12.11). Settled in part

- **Settled by Version A:** it keeps its own Booking Reference (the original is tagged "Replaced by" with that reference), its name, and the record of what changed, behind "Made from".
- **Still for the client:** the money. See UN-46, point 3.

### UN-51. A card that is not confirmed made the lead over a confirmed one (steps 12.20, 12.21; map 03, step 3.17). Settled

**Settled 2026-12-16 as built:** allowed, at once, with a notice and Undo ("Any itinerary can be the lead, confirmed or not, as today"). The case by dragging no longer exists. What the change means for the confirmed trip's invoice and for the client is in UN-17 (map 03).

### UN-74. "Mark as Confirmed": what it stands for, where it is offered, and taking it back (steps 12.23, 12.28, 12.29, 12.31). For the client, then the owner

For the client, not guessed:

1. In your product, is a proposal confirmed by hand on the client page, or only in Edit Itinerary? When a designer does it, is the new stay booked, and is anything invoiced?
2. Can a confirmation be withdrawn? If so, where?
3. May a proposal be confirmed when its original is cancelled or inactive, when the proposal itself is inactive, or when the trip is in a past opportunity?

For the owner, on taking it back (12.28):

- **A. Undo only, as spec 006 has it (LJ).** Trade-off: nothing more to build; a wrong press found a minute later has no fix on this page.
- **B. The menu item has an opposite** while the proposal is Confirmed and not the lead (label SAMPLE). Trade-off: a way back that is always there; it puts a second way to change a booking status by hand on a page that had none, and needs the client's answer to question 2.
- **C. Say what it does before it happens.** Trade-off: a wrong press is caught first; one more question on a page that has just lost its only confirmation dialog. Bonsai's "Mark Proposal Accepted", seen on Mobbin, does this and adds that the proposal "cannot be edited further".

**I would pick A for the build and ask the client question 2 before choosing between B and C.** The owner decides.

### UN-76. "Accepted", "Replaced by" and "Proposal for" where they may not fit (steps 12.25, 12.26, 12.27). For the owner

Spec 006, 5d ties three wordings to one fact, "one of this original's proposals is the lead". Three cases strain it:

1. **The proposal was never confirmed** (12.26). The original says "1 accepted, now the lead".
   - A. As spec 006 is written. Trade-off: one rule; the card states something that did not happen.
   - B. "Accepted" and "Replaced by" appear only when the proposal that is the lead is also Confirmed; otherwise the proposal stays among the open ones, marked as the lead. Trade-off: the words stay true; two looks for "my proposal is the lead".
   - **I would pick B.**
2. **The original was never the lead** (12.27). It is tagged "Replaced by" all the same. Is that what the owner means, or is the tag for a replaced lead only?
3. **The lead moves on** (12.25). The earlier proposal goes back to "Proposal for" and is counted as open (LJ), though the client had said yes to it. Should it keep a trace?

The owner decides all three.

## Comparable flows drawn on

Found with Mobbin `search_flows` (web). Previews only; none was clicked through.

| Flow | Looked | What was taken from it | Used in |
|---|---|---|---|
| [Expedia, Canceling a reservation](https://mobbin.com/flows/1edc7509-d3cc-42da-8066-8a3f9ee70392) | 2026-12-08 | The confirm step states what the cancellation costs ("The property won't charge you") directly above the button, and the other choice is named "Keep booking". Afterwards the reservation keeps its details under a "Canceled" tag | 12.13, UN-47 |
| [Navan, Canceling booking](https://mobbin.com/flows/79d1f5ba-dfbf-4e3e-855c-c72249c20f8a) | 2026-12-08 | After cancelling, the booking stays in the trip with the word "Canceled" across its top; its details stay readable and the actions that no longer apply are shown as unavailable | UN-46 |
| [Turo, Cancelling a trip](https://mobbin.com/flows/5cd0ca91-8653-456e-8784-5c04d207897d) | 2026-12-08 | The other choice at every step is "Keep trip". The cancelled trip keeps its page, titled as cancelled, with a link to the receipt | UN-47 |
| [Bonsai, Marking as accepted](https://mobbin.com/flows/dbd79e74-5828-41a3-90c0-8789f93f5222) | 2026-12-16 | A proposal that was "Sent" is marked accepted by hand: a small dialog titled "Mark Proposal Accepted" says the proposal "will appear accepted in your account and cannot be edited further", with one button, "Mark Accepted". Afterwards the status reads "Accepted" with the date | 12.23, 12.28, UN-74 |
| [Xero, Quotes](https://mobbin.com/flows/db6c310c-0585-490c-844a-ccfd46385024) | 2026-12-16 | The list of quotes has a tab per status with a count (Draft, Sent, Declined, Accepted, Invoiced); an accepted quote's page offers "Create invoice" as its next step | 12.2, 12.4 |

## Behaviour checklist used

From the Slop Patterns behaviour list, read on 2026-12-08 and again on 2026-12-16. The entries that changed a step in maps 08 to 16:

| Pattern | What it made the maps add |
|---|---|
| Surprise at Checkout; Silent Mutation | The review step (12.7) listed everything that making a proposal the lead sets off; Version A has no such step, and the map says what is then not shown (12.12, 12.17). A change of favorite says what it means for the client (map 03, step 3.22) |
| The Confirm Reflex; Confirm Everything | Under Version A nothing on this page asks first. Cancelling a stay, if it comes to this page, still should (12.13) |
| No Undo; Sticky Side Effects; Broken Undo | Undo is offered only while it can really undo; Undo of "Mark as Confirmed" takes the changelog entry away too (12.23); after a cancellation the notice says the booking cannot come back (UN-49) |
| Words Put in Your Mouth | The changelog says "Client confirmed" for a press by the designer (12.30) |
| Wrong Target | Two proposals with one name, and an action with no way back after its notice (12.28, DE-24) |
| Silent Success; The Optimistic Delete; The Spinner That Never Fails | A stay reads as cancelled only once it is; every action has a failed state (12.9, 12.14, 12.32, 16.11) |
| The Lost Confirmation | The fee the designer agreed to is the fee shown again at the moment of cancelling, and a difference is said (12.13) |
| Colour-Only Status | Carried over, new, to be cancelled, the party flag and "needs a new quote" are words (11.18, 14.6, 15.3) |
| Toast For Everything | The question about the lead stays in the changelog entry; it is not a passing notice (12.4, 12.5) |
| The Inert Button; Coming Soon Navigation | Every exit says where it leads; a flag with nothing the designer can do is listed as a dead end (15.6) |
| Blank Page, No Instructions | An empty changes part and an opportunity emptied by a move say what they are (11.11, 16.8) |
| Reason Code Salad | The party flag has to say what is wrong in the designer's words, not an ID (UN-62) |
| Arrangements That Forget | A moved itinerary's place in the designer's order is asked about, not assumed (16.7; map 03, step 3.34) |

## Where this map departs from the brief

- **Version A, 2026-12-16:** the old lead is not turned into a canceled itinerary when a proposal replaces it. It stays Confirmed, with its invoice, tagged "Replaced by" (12.24). The brief's rule 6 and its "Words to know" say otherwise (`differences.md`, V4).
- **Version A:** the yes can be recorded on this page, with "Mark as Confirmed" (12.23). The brief says "the designer confirms it manually" and does not say where; the map of 2026-12-08 took it to happen outside this page (`differences.md`, V6).
- **Version A:** the proposal that becomes the lead need not have been made from the lead (12.27). Brief rule 2 allows proposals only from the confirmed lead.
- The brief's U06 runs as one line: paid, asked, see, cancel, done. The map splits it at the point where the designer can walk away with the new lead in place and the old bookings still live (12.12, 12.17).
- "Keep" and "a new hotel that failed to book" come from the client's earlier walkthrough, not from the brief (UN-47, UN-48).
- The brief asks only how the designer is asked. The map adds leaving the question alone and the way back (12.5, 12.6).

## What the brief left out

- Leaving the question for later, and finding it again (12.5, 12.6).
- A proposal that is confirmed while a new stay has failed to book (12.3, 12.18).
- Leaving with replaced stays still booked (12.17).
- A cancellation that fails, and a fee that has changed since the proposal was quoted (12.13, 12.14).
- Undo, and its limit (UN-49).
- The state of the original between "replaced" and "cleared", and what a carried-over stay reads as on it (UN-46).
- What happens to the money already paid on the original (UN-46).
- A yes recorded by hand on the wrong proposal (12.28), and what recording it by hand sets off (UN-74).
- A proposal that becomes the lead without a yes (12.26), and one whose original was not the lead (12.27).
