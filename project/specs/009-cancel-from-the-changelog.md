Status: built
Flow step: Map 12 steps 12.12 (Each replaced stay still has to be cancelled) and 12.13 (The fee, now, then confirm)
Wireframe: v4/01-client-opportunities.html (nearest; the sketch of option A shown in session on 2026-12-23 is what the owner picked)

# Spec 009: resolve a double booking by cancelling from the changelog

From ledger F-90, F-91 and F-95 (section 6). It changes section 4b of spec 008; what it does not name stays as spec 008 has it.

**Whose choice.** (O) is the owner's. (LJ) is the lead's judgment, open to change.

## What to build

### 1. The double-booking card (O, F-90)

- **1a.** Each itinerary in the clash has its own outlined button under its facts: **Cancel Itinerary**. The row itself still goes to that itinerary's card.
- **1b.** Under the list: "Next: Cancel the one you don't need, or keep both if that's the plan." and one outlined button, **Keep Both**, which works as today.
- **1c.** Promote to Lead and Go to Original leave this card, and with them its two steps. The card looks the same whichever of the two is the lead; the sentence and the "Lead" tag say which (spec 008, 4b and 11a). Promote to Lead stays on a card with no clash (spec 008, 4a) and in the three-dot menu, and does what it does today.
- **1d.** Three or more in the clash: a Cancel Itinerary button on each; "Next: Cancel the ones you don't need, or keep all 3 if that's the plan."; Keep All 3. The card asks until no clash is left (LJ).

### 2. The confirm window (O)

It opens on Cancel Itinerary, from the design system's Dialog.

- Title: "Cancel this itinerary?"
- The itinerary's name, dates, nights and Booking Reference.
- One line: "Cancellation fee" and the amount, or "No fee".
- What happens to the other: "**[other]** stays confirmed and stays the lead." or "**[other]** stays confirmed and becomes the lead." Then: "A cancelled booking can't be brought back."
- Buttons: **Go Back** (outlined; focus starts here, LJ) and **Cancel Itinerary** (red). The cross and Esc do what Go Back does: nothing changes.

### 3. What cancelling does

- **3a.** The whole itinerary becomes Cancelled at once (the lead's reading of the owner's words; O-231). Its card looks as a cancelled card does today and stays where it is.
- **3b.** The itinerary that is left becomes the lead, if it was not already (O). With two or more left, the lead changes only if the cancelled one was the lead; it then goes to the one the client said yes to on this card, or else to the one confirmed last. The window names it (LJ).
- **3c.** If the cancelled card was the favorite, the itinerary that is the lead after it moves to the top, since a cancelled card cannot be there (spec 006, 1d). Otherwise no card moves (LJ).
- **3d.** The yellow edges and the "1 to do" go when no clash is left.
- **3e.** The amber card turns plain where it stands: title "Conflict resolved", "You cancelled **[name]**. **[other]** is the lead.", the list with the one that is left, no Next and no button (O, as in the sketch).
- **3f.** A new entry, "Itinerary cancelled", stands at the top under Today: "You cancelled **[name]**." with a quiet line "Cancellation fee $1,250.00" or "No fee". Its chip is Other (LJ).
- **3g.** A notice says "[name] is cancelled." It has no Undo, as the window has said so (LJ).
- **3h.** Focus goes to the card that has just been resolved (LJ).

### 4. "Also confirmed, no clash" is a section of its own (O, F-91)

- It leaves the white container of the clash. It stands below the buttons, with its heading on the card and its itineraries in a white container of their own.
- A clash that belongs to another entry stands there too, above it, in a container of its own (LJ).
- On a card with no clash (spec 008, 4a) it stands in the same place (LJ).

### 5. Sample fees, all SAMPLE

Japan for Christmas: $1,250.00. Japan for Christmas, with Naoshima: no fee. Any other itinerary that can be confirmed gets a SAMPLE fee or none.

### 6. The banner above the list mentions the conflict (O, 2026-12-23, F-95)

The owner: "If there's a conflict or double confirmation, it should be mentioned in this notification banner." Of three sketches the owner picked the mention at the end of the same line.

- **6a.** While a double booking waits to be settled, the banner's line ends with one more part: "… · 2 open proposals · **2 confirmed for the same dates**" (O). The number and words are those of the changelog card's title; "3 confirmed for the same dates" with three.
- **6b.** It is a button inside the line, underlined, as the lead's name is (O, as sketched). A press opens the changelog if it is folded and goes to that card, which takes keyboard focus. If a filter hides the card, the filter goes back to All (LJ).
- **6c.** It goes when the double booking is settled, by cancelling or by Keep Both, and comes back with Undo of Keep Both. One rule with the to-do (LJ).
- **6d.** Two or more separate double bookings to settle: "2 date conflicts", and a press goes to the newest (LJ).
- **6e.** Never in a past opportunity, nor for confirmed itineraries on other dates. The banner looks as it does otherwise: same colours, icon and size; the line wraps when it is long (LJ).
- **6f.** With no open proposals the part before it is left out, as today (spec 006, 6b).
- **6g.** The lead's name and the mention each keep a whole press area, 44 px tall, also when the line wraps and the mention stands right under the lead's name. Neither lies over the other, and nothing seen moves (O, 2026-12-23, O-264).
- **6h.** The dot before the mention shows only when the mention stands on the same line as the part before it. When the mention wraps, no dot is left at the end of the line above, and none starts the new line (O, 2026-12-23, O-264).

## Components used

Dialog, Button, Icon, Tag, Notice.

**Missing, for the system keeper before the build. Approving this spec agrees to it:** a **red main button**, medium, for an action that cannot be taken back, in the kit's own Danger red (`--color-danger`) with white words. Used only in the confirm window.

## States and edge cases

- Cancel Itinerary pressed twice cancels once.
- A past opportunity shows no Cancel Itinerary button.
- If the itinerary is no longer Confirmed when the window is answered, nothing changes.
- 200% text and long names: buttons and names wrap, nothing is cut.

## Out of scope

- Cancelling one stay, or anywhere but on this card; the three-dot menu does not change.
- Fees on the cards, the invoice and the Cost Summary (map 13).
- A cancellation that fails (12.14): the prototype has no real booking to fail.

## Replaces

- Spec 008, 4b's two steps and their buttons, 4c's "Settled with Go to Original", 4e, 4f, step 2 in 4i and 11b, and "Cancelling a stay, fees" in Out of scope, for this card only. Decision 2026-12-22 on Go to Original (F-85), by the owner's own change.

## Done looks like

- On Japan the designer resolves the clash in two presses, either way round, and sees the fee before the second.
- Go Back, the cross and Esc change nothing. Keep Both and its Undo work as before.
- "Also confirmed, no clash" can't be mistaken for part of the conflict.
- Holds at 1280, 1440 and 1920 px, by mouse and by keyboard. No raw colour or size; type check and lint clean.

## Proof sheet

**First check, 2026-12-23, by the verifier (with spec 008, 10g and 11e): 34 pass, 1 fail, 2 findings only, 1 not checked.**

- **Pass:** every row of sections 1 to 5, both ways round; the window's name, fee and outcome, which matched what then happened in all 11,928 made-up cancels; Go Back, cross, Esc; focus; double presses with a real mouse; no way back for a cancelled itinerary; three in a clash; Keep Both and Undo; the yellow tint; the notice at 1280 and 1440 with text up to 200%; the red button; contrast of words; layout at 1280, 1440 and 1920; type check, lint, scope.
- **Fail, low (row 25):** in windows of 853 and 1000 px with text at 150% or more, the notice has too little room and breaks (O-246). Outside the widths this spec names.
- **Findings only:** at 200% text the resolved card's title is above the view (O-251); an inactive or an outside itinerary as the lead (O-252, O-253).
- **Not checked:** a real phone and motion; a real screen reader, touch, Firefox, Safari, browser zoom, reduced motion; dragging a cancelled card with a real mouse. On made-up data only: a past opportunity with a double booking, "no longer Confirmed", four in a clash, chains.

**Second check, 2026-12-23, by the verifier: section 6 (the banner) and spec 008, 10g (the lighter tint, #FFFCF6): 28 pass, 1 fail, 1 findings only, 1 not checked.**

- **Pass:** 6a to 6f; the press with the changelog open, folded and filtered, by mouse, Enter and Space; Keep Both, Undo, and cancelling each way round; three on the same dates; two separate double bookings; never in another opportunity; banner and To Do chip agree at every step; double presses; layout at 1280, 1440 and 1920 px and at 200% text; the tint only on cards in conflict, words on it 4.95:1 or more; type check, lint, Slop Patterns.
- **Fail, low (row 15):** when the mention wraps to right under the lead's name, the lead's press area is 31 px tall, not 44 (O-264). Not so with the sample as it loads.
- **Findings only:** a dot is left at the end of the line above when the mention wraps (O-264); at 1360 px the open changelog covers the whole mention (O-262).
- **Not checked:** a real phone and motion; a real screen reader, touch, Firefox, Safari, browser zoom; a past opportunity with a double booking (read in the code only); three or more separate double bookings, four or more in one clash.

**6g and 6h (the fixes for O-264), built 2026-12-23: not checked.** Not seen in the app by anyone, nor by the verifier: the owner said "Not now" to the preview. Type check and lint pass; the builder tried the two rules on a hand-made copy of the banner only (O-265).
