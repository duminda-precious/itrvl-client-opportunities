Status: verified
Flow step: No new step. The client page (map 01) and the changelog (maps 11 and 12), as they stand; how their chips look
Wireframe: v4/01-client-opportunities.html (nearest; the owner's picture of six chips, sent in session on 2026-12-23, is what this follows)

# Spec 010: the chips take the owner's six colours

From ledger F-94 (which also answers F-56, a status chip without the dot).

**Approval:** the owner asked for the update and for questions first, then answered eight questions on 2026-12-23. The answers are in `decisions.md` of that day.

**Whose choice.** (O) is the owner's. (LJ) is the lead's judgment, open to change.

"Chip" in this spec means the status in its pill (Status/Pill) and the tags (Tag/Outline, Tag/Solid, Tag/Favorite). It does not mean the changelog's filter buttons (FilterChip), which do not change (O).

## What to build

### 1. The colours

Every chip is a fully round pill: a fill, a 1 px edge drawn inside it, and words. The values are read off the owner's picture and match the client's own palette mixed with white or black, as the last column says.

| Look | Fill | Edge | Words | Made from |
|---|---|---|---|---|
| Sand | #F0ECE9 | #D8D4D2 | #070606 | Sand 80; its edge is 10% black |
| Green | #DBEEE0 | #3E884E | #0F2214 | #4DAA62: 80% white, 20% black, 80% black |
| Yellow | #FFF3D9 | #D59918 | #4A3200 | the kit's amber flag, as it is |
| Red | #F3DADA | #9C3939 | #752B2B | #C34747: 80% white, 20% black, 40% black |
| Grey | #D3D2D2 | #BDBCBC | #4E4C4D (LJ) | #221F20: 80%, 70% and 20% white. The picture's words are #A7A5A6, 1.62 : 1; the owner chose darker words, and #4E4C4D measures 5.65 : 1 |
| Dark | #123438 | #123438 | #D0D6D7 | Dark green; the words are Green soft, 9.07 : 1 (white until now) |
| Orange | #FFE2CC (O) | #CC5800 (O) | #331600 (LJ) | #FF6E00: 80% white, 20% black, 80% black, the same recipe |

### 2. Which chip takes which look

| Chip | From | To |
|---|---|---|
| Quoted | sand pill, no edge, sand dot | Sand, no dot (O) |
| Confirmed | sand pill, green dot | Green, no dot (O) |
| "1 of 4 stays not confirmed" | sand pill, amber dot | Yellow, no dot (O) |
| Cancelled | sand pill, red dot | Red, no dot (O) |
| Lead | dark green, white words | Dark (O) |
| Proposal, "Replaced by ...", the booking reference on the photo | white, sand edge, green words | Sand (O) |
| Inactive | white, sand edge, green words | Grey (O) |
| Favorite | pale orange #FFF1E6, edge #FF6E00, dark green words | Orange (O). The star keeps #FF6E00 |

### 3. Sizes

No size changes (O: "No need to change sizes. Keep the size in the current system."). 24 px tall; status words 12, tag words 11.5; side padding as today. The status chip gets narrower by its dot and the gap after it. The picture's second, larger size is not added.

### 4. On a faded card

The chips keep their full colours, words included (O). Everything else on a faded card stays faded as today.

## What does not change

- FilterChip, SegmentedControl, count badges.
- The bare status dot in the left menu (Status without its pill), with its colours and rings.
- Tag/Label (the region, small capitals, no pill).
- Flag, Banner, the changelog's amber cards, the favorite card's orange border, the conflict border and tint. No value they read may change.
- Any word, and which chip shows when.

## Components used

Status, Tag, ItineraryCard (all exist). **Missing, agreed by the owner's answers:** colour tokens for the looks above that have none, and a grey look for Tag.

## Copy

None changes.

## States and edge cases

- The meaning is never colour alone: the word is always in the chip. With the dot gone this still holds.
- Quoted and Proposal look the same apart from the word. The owner was told and chose it.
- The card being dragged shows the same chips.

## Proof sheet (verifier, 2026-12-23)

18 passes, 0 fails, 3 not checked. Read from the files and from static scratch pages that load the real components and stylesheets; the app and the preview were not started. Row 13 failed twice (outdated descriptions of the old chips, nothing on screen) and passed on the third check.

| # | Row | Result | Evidence |
|---|---|---|---|
| 1 | Eight chips, right look, live card | pass | fill, edge and words measured, all equal table 1 |
| 2 | Order of the stylesheets | pass | reversed order gives the same readings |
| 3 | Chips on a faded card | pass | same values as row 1; also on a card in conflict |
| 4 | The rest of a faded card still faded | pass | nothing outside the chips changed, 8,551 elements compared before and after |
| 5 | No dot in the pill; left-menu dot unchanged | pass | `Status.tsx:38`; the bare dot reads the same before and after |
| 6 | Sizes unchanged | pass | every chip 24 px; tag widths identical; the status 15 px narrower (its dot and gap) |
| 7 | "What does not change" list | pass | no change; no existing token value changed. The changelog's amber cards not drawn: their file is identical |
| 8 | Every use in `app/` | pass | cards, dragged card, changelog's Lead, left menu |
| 9 | Overrides, or styles relying on the dot | pass | none recolours a chip |
| 10 | Copy | pass | no word changed |
| 11 | Contrast of the words | pass | 5.65 to 17.23 (4.5 needed). Settled and recorded: edges of Sand 1.25, Yellow 2.27, Grey 1.26; the star 2.27 |
| 12 | Raw values | pass | none in `Status.css`, `Tag.css` |
| 13 | Docs and comments true to the code | pass | nine lines corrected on the way |
| 14 | Compiles and lints | pass | both exit 0 |
| 15 | Scope | pass | 13 files in `design-system/`; in `app/src` three comments only |
| 16 | Accessibility, from code | pass | the word is always in the chip |
| 17 | Usability and hierarchy | pass | scratch page only |
| 18 | Slop Patterns | pass | none fired (104 patterns tested) |
| 19 | Layout on the real client page | not checked | the preview was not started |
| 20 | Text at 200%, screen reader | not checked | need the running page |
| 21 | A real phone, motion | not checked | the owner's to judge |
