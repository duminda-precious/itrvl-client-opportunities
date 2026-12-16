# Linking proposals to their original: how both versions work

Written 2026-12-14 from the [design file](https://claude.ai/artifact/LpAHSfAjq8vdemS9jwkgqm). Neither version is chosen yet, and neither is built. This is an outline, not an approved spec.

- **Version A, linked:** cards sit in any order. A proposal and its original each name the other.
- **Version B, kept together:** a proposal always sits under its original, in one box that moves as a group.

All names, dates and prices in the designs are SAMPLE content.

## At a glance

| | Version A: linked | Version B: kept together |
|---|---|---|
| Where a proposal sits | Anywhere in the list | Always under its original |
| What shows the connection | Words, a photo and a link on both cards | One shared box with a heading |
| Moving a proposal | On its own | Not possible; it has no handle |
| Moving an original | On its own; its proposals stay where they are | Its proposals move with it |
| Can a proposal be the favorite? | Yes, by moving it to the top | No, not on its own |
| Finding the other card | Press a link to jump to it | It is in the same box |
| Where you see what changed | At the foot of the proposal card | Under the proposal's name |
| Fits "the order can be anything" | Yes | Only for whole groups |

## The same in both versions

**Words**

- **Favorite:** the top card. The client sees it first. It changes when another card takes the top place.
- **Lead:** the itinerary that is happening. It can be any card in the list, and is not tied to the top place.
- **Proposal:** a changed copy of a confirmed itinerary that the client has not yet said yes to. It can be made from any confirmed itinerary, not only the lead. One original can have several.
- **Original:** the confirmed itinerary a proposal was made from.

**The line above the list** says what the client sees first, which itinerary is the lead, and how many proposals are open. In Version A, pressing the lead's name jumps to its card.

**Tags and marks on a card**

| Mark | Meaning |
|---|---|
| Star and "Favorite" | The top card |
| Green "Lead" tag and dark green strip on the left | The lead, wherever it sits |
| "Proposal" | Made from another itinerary |

**What changed** is summed up in one line: nights, price difference, and the original's price. Example: "3 fewer nights, −$9,360.00 on $50,760.00". An arrow beside it opens the details.

## Version A: linked

### What each card shows

- **A proposal** has a line at its foot: "Proposal for", the original's photo, name and booking reference, then "Go to Original". The arrow points up or down, to where the original is.
- **An original** lists its proposals at its foot, under a count such as "2 open proposals". Each one shows its photo, name, status, booking reference, nights, price difference, and an arrow to where it is.

### What the designer can do

| Action | What happens |
|---|---|
| Press "Go to Original" | The page moves to the original and outlines it for a moment |
| Press a proposal in the original's list | The page moves to that proposal, outlines it and opens its changes |
| Press the summary of changes | The details open: stays, nights and sell price. Pressing again closes them |
| Drag a card to the top | A line says "Drop here to make it the favorite". After the drop, a notice says the client sees it first, with Undo |
| Move a card elsewhere | Only the order changes. The lead and the links stay the same |
| Choose "Make This the Lead" | The card becomes the lead and stays where it is. The favorite does not change. A notice offers Undo |
| Choose "Mark as Confirmed" on a proposal | Its status becomes Confirmed, then a notice asks "Make it the lead?" with "Make It the Lead" and "Not Now" |

The three-dot menu holds Mark as Confirmed, Make This the Lead, Move to Top (Favorite), Move Up and Move Down. Only the ones that apply to that card appear.

"Mark as Confirmed" was added after the audit. It is the lead session's suggestion, not a rule from you or the client.

### Special cases drawn

| Case | What the cards show |
|---|---|
| The original is cancelled | The original fades and its eye is switched off. The proposal stays, with "Cancelled" beside the original's name |
| A proposal becomes the lead | "Proposal for" becomes "Made from". The original is tagged "Replaced by" with the new booking reference, and its count says "1 accepted, now the lead" |
| Four proposals on one original | The list runs in two columns |
| Two proposals with the same name | The booking reference, nights and price tell them apart |

### Good and less good

- **Good:** works in any order, and a designer can put the proposal they are selling at the top.
- **Less good:** the two cards can be far apart, so the designer has to press a link to compare them. Cards are also taller.

## Version B: kept together

### What each card shows

- **The box** holds the original at the top, then a heading such as "2 proposals for Japan for Christmas", then the proposals.
- **A proposal** shows its changes directly under its name. It does not repeat the original's name or link to it, because the original is in the same box.
- **An itinerary with no proposals** is an ordinary card with no box.

### What the designer can do

| Action | What happens |
|---|---|
| Drag the original by its handle | The whole box moves. The card being dragged says "Moves with its proposal" |
| Drag the box to the top | A line says "Drop here to make Tokyo and Kyoto in Spring the favorite". The original becomes the favorite, not its proposals |
| Try to drag a proposal | Not possible; proposals have no handle |

### Good and less good

- **Good:** the connection is clear at a glance, with nothing to press.
- **Less good:** a proposal can't be put first for the client. An original with many proposals makes one very tall box.

### Not worked out yet

Version B has two screens and no working version. These are not drawn:

- A proposal becoming the lead, and whether it then leaves the box
- The client saying yes to a proposal
- A cancelled original
- The order of proposals inside a box
- What the three-dot menu offers
- The opened details of what changed

## What the working version does not do

The "Try it" screen covers Version A only.

- Cards move from the menu, or with the arrow keys on the handle. Real dragging is drawn but does not work.
- The eye, the pencil, Cost Summary, Changelog and the buttons above the list do nothing.
- If an unconfirmed proposal is made the lead, the original wrongly counts it as "accepted".

## Not drawn in either version

- Creating a proposal
- An original that is made inactive
- A proposal made from another proposal
- An original edited after its proposal was made

## Questions for you

1. May a proposal be moved away from its original? Yes means Version A, no means Version B.
2. What happens to the proposals when their original is cancelled or made inactive?
3. When a proposal becomes the lead, does its card keep naming the original? Version A does this now.
4. Does the count include only open proposals? Version A counts accepted ones separately.
5. When a proposal is accepted, what happens to the original and its invoice?
6. Can an unconfirmed itinerary be the lead? The working version allows it.

**To raise with the client:** they said on 2026-12-10 that the lead is also the favorite, and their brief allows proposals only from the confirmed lead. Both versions depart from both points.

## Where the rest is

- The research: [04-linking-proposals-to-originals.md](research/04-linking-proposals-to-originals.md)
- The open questions: O-113 to O-115 in [open-items.md](open-items.md)
- Your notes: F-66 to F-68 and F-70 in [feedback-ledger.md](feedback-ledger.md)
