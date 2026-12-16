Status: verified
Flow step: Map 03 steps 3.1 to 3.34, map 08 steps 8.17 to 8.22, map 11 steps 11.19 to 11.34, map 12 steps 12.23 to 12.32, map 14 steps 14.18 to 14.22 (all revised 2026-12-16 for Version A)
Wireframe: the design file "Linking proposals to their original itinerary", Version A: boards A1 to A6 and "Try it" (https://claude.ai/artifact/LpAHSfAjq8vdemS9jwkgqm)

# Spec 006: linked proposals (Version A)

From ledger F-74. The client picked Version A of the design file (F-70). The outline of both versions is in `project/linking-proposals-versions.md`; the research is `project/research/04-linking-proposals-to-originals.md`.

**Approval:** the owner asked on 2026-12-16: "Can we integrate those [flows] and those designs into our itinerary interactions and change the design and the flows accordingly?" That is taken as the go-ahead to build, as for spec 005. The owner answered four questions the same day (decisions 2026-12-16). **Everything else below that the design file does not draw is the LEAD'S JUDGMENT**, marked (LJ), and the owner can overrule any of it.

## What changes, in one paragraph

Today the top card is the lead, a proposal sits under its original joined by a line, and only the top place makes a lead. After this spec the top card is the **favorite** (what the client sees first); the **lead** can be any card, and only "Make This the Lead" changes it; a **proposal** is a card like any other that can sit anywhere, and it and its **original** name each other at their foot. A line above the list says who is the favorite, who is the lead and how many proposals are open.

## What to build

### 1. The list

- **1a.** One list of every itinerary in the agent's order, proposals included. No joining line, no indent, no gap that groups a proposal with its original.
- **1b.** Every card in a current opportunity has its handle and moves alone: by dragging, by the arrow keys on the handle, or from its menu (1e). Moving an original leaves its proposals where they are. Moving a proposal leaves its original and its link as they are.
- **1c.** Moving a card changes only the order. It never changes the lead, a status or a link.
- **1d.** A cancelled itinerary cannot take the top place, as today (spec 002, row 16b). It can move anywhere else. Any move that would leave a cancelled card at the top is refused and changes nothing, whichever card is moved: for example moving the top card down when the card under it is cancelled (LJ; map 03 step 3.30, UN-72, option A).
- **1e.** In a past opportunity no card has a handle or the move items in its menu, as today.

### 2. The favorite

- **2a.** The top card is the favorite. It carries the tag **"Favorite"** with a star. Exactly one card carries it, unless the list is empty. Since Revision 2 (F-75): the tag is a pale orange pill with a 1 px orange edge, an orange star and dark words (Tag/Favorite), and the favorite card's 1 px edge is orange (--color-orange) in place of grey, at rest and on hover; faded like any edge when the card is inactive.
- **2b.** While a card is dragged over the top place, the landing line says "Drop here to make it the favorite".
- **2c.** When another card takes the top place, by any means, a notice says "[name] is now the favorite. The client sees it first." with Undo. Undo puts the order back as it was.
- **2d.** The favorite is not written in the changelog. (LJ; open item.)
- **2e.** An inactive card may sit at the top, as today. (LJ; open item: what the client then sees.)

### 3. The lead

- **3a.** The lead carries the tag "Lead" (Tag/Solid) and the dark green strip on its left (the card's Lead variant), wherever it sits.
- **3b.** The lead is changed only by "Make This the Lead": in a card's menu, or the button in the changelog (spec 005). The card stays where it is. The favorite does not change. A notice says "[name] is now the lead." with Undo, as today. The changelog writes "Made the lead", as today.
- **3c.** "Make This the Lead" is offered on any card that is not the lead and not cancelled, a proposal included, confirmed or not (decision 2026-12-16), in a current opportunity. In a past opportunity it is not offered, as today (spec 002) (LJ, Revision 1).
- **3d.** The changelog's question loses its last sentence. It reads: "The lead is [name]. Make this one the lead instead?"
- **3e.** The side menu's row for the opportunity follows the lead, as today.

### 4. A proposal's card

- **4a.** Tags: "Proposal" (Tag/Outline), as today. A proposal that is the lead shows "Lead" and not "Proposal" (A5).
- **4b.** Its foot, under the Cost Summary, behind a thin line, is one row:
  - **Left, one button:** a small link icon, "Proposal for", the original's photo (small), the original's name (underlined), its booking reference (muted), then "Go to Original" with an arrow pointing up or down, to where the original is in the list.
  - When the original is cancelled or inactive, its state is written after its booking reference: "Cancelled" or "Inactive" (A5; decision 2026-12-16). The link still works.
  - Where the card is too narrow for both on one row, the summary goes under the link, at any text size; its words wrap inside the card and never run out of it (Revision 1).
  - **Right, one button:** the summary of what changed: "2 more nights, +$7,080.00" then, muted, "on $50,760.00" (the original's sell price), then a chevron. It opens and closes the before-and-after rows under the foot row: the same ChangeRows as today, with Stays, Nights and Sell Price. Each card keeps its own open or closed state. It starts closed.
- **4c.** When the proposal is the lead, "Proposal for" becomes "Made from" (A5; decision 2026-12-16).
- **4d.** The summary's words (LJ where not drawn):
  - Nights: "1 more night", "2 more nights", "1 fewer night", "3 fewer nights", or "Same nights".
  - Price: "+$7,080.00", "−$9,360.00", or "Same price".
  - Joined by a comma, then "on" and the original's sell price.
- **4e.** Today's ChangeList title row ("Changes from [name]", with the branch icon) is no longer drawn on the card: the foot row replaces it. ChangeList stays in the design system; the changelog may still use it.

### 5. An original's card

An itinerary with at least one proposal lists them at its foot, under the Cost Summary, behind a thin line.

- **5a.** A heading: "1 open proposal", "2 open proposals". Open means not cancelled and not the lead.
- **5b.** Then one button per proposal, in the order the proposals stand in the list: its photo (small), its name on one line (cut with "…" if too long), and under it "[status] · [booking reference] · [nights] · [price]", for example "Quoted · 881221 · 2 more nights · +$7,080.00". Then an arrow pointing up or down to where it is.
- **5c.** One proposal: one column. Two or more: two columns, one column when the card is too narrow (LJ on the narrow case).
- **5d.** When one of its proposals is the lead **and is Confirmed** (A5; decision 2026-12-16; "and is Confirmed" is LJ, map 12 step 12.26, UN-76):
  - The original carries the tag "Replaced by [the proposal's booking reference]" (Tag/Outline). With no booking reference, "Replaced by [the proposal's name]" (LJ).
  - That proposal is listed under its own heading, "1 accepted, now the lead", after the open ones (LJ on the order).
  - The original keeps its status, its invoice and everything else.
  - If the lead later moves to another card, the tag and the heading go, and "Made from" turns back into "Proposal for" (LJ).
- **5d2.** When one of its proposals is the lead but is not Confirmed (LJ): no "Replaced by" tag; the proposal is listed under its own heading "Now the lead"; its own card still says "Made from".
- **5e.** A cancelled or inactive proposal is still listed, with its status in its line, but is not counted as open (LJ).
- **5f.** No open proposals and none accepted (all cancelled): the heading reads "No open proposals" (LJ).

### 6. The line above the list

Between the opportunity's heading row and the first card:

"Client sees first **[favorite's name]** · Lead **[lead's name]** · **[N] open proposals**"

- **6a.** The lead's name is a button, underlined, that goes to the lead's card (7).
- **6b.** No lead: that part is left out. No open proposals: that part is left out. No cards: no line (LJ).
- **6c.** "1 open proposal", "2 open proposals". Counted over the whole opportunity, with 5a's meaning.
- **6d.** Since Revision 2 (F-76): the line sits in a banner, as the owner's picture (`project/sources/2026-12-17-F-76-banner-reference.png`): the kit's amber flag colours as a block (pale amber fill, 1 px amber edge), rounded, full width of the list, an info icon before the words. No title, no ⋮ menu, no action button. The words and the lead's link are as 6 and 6a. 6b still holds: no cards, no banner.

### 7. Going to a card

"Go to Original", a proposal in an original's list, and the lead's name in the line above (6a) all go to a card:

- **7a.** The page scrolls the card into view, outlines it, and moves keyboard focus to it, exactly as the changelog's "Go to" does today (spec 005, section 5: the outline stays while the card holds focus). Reuse that, do not build a second way.
- **7b.** Going to a proposal from its original's list also opens that proposal's changes (A2).
- **7c.** Less motion: no smooth scroll, the outline still shows.

### 8. A card's menu

The three dots hold, in this order, only the items that apply to that card:

| Item | Shown when |
|---|---|
| Mark as Confirmed | a proposal whose status is not Confirmed and not Cancelled |
| Make This the Lead | a current opportunity; the card is not the lead and not cancelled |
| Move to Top (Favorite) | a current opportunity; the card is not at the top and not cancelled |
| Move Up | a current opportunity; the card is not at the top, and the move would not put a cancelled card at the top |
| Move Down | a current opportunity; the card is not at the bottom |
| Duplicate Itinerary | as today (not on a proposal) |
| Copy to Builder | as today |

Move Up and Move Down behave as dragging does: no notice for a move that leaves the top card as it was (spec 002), the favorite notice (2c) when the top card changes. Move Down is not shown on the top card when the card under it is cancelled (1d).

### 9. Mark as Confirmed

(Decision 2026-12-16: "via the changelog".)

- **9a.** It sets the proposal's status to Confirmed and writes "Client confirmed" in the changelog, as when the client confirms.
- **9b.** The changelog then offers "Make This the Lead" on that entry, as for any confirmed itinerary that is not the lead (spec 005, section 2). Whether the panel opens follows spec 005: it does not open by itself while the opportunity is on screen; the folded strip says so.
- **9c.** A notice says "[name] is now confirmed." with Undo (LJ; Revision 1, R6). Undo puts the status back and takes the changelog entry away.
- **9d.** No notice asks "Make it the lead?" (departs from board A6, by the owner's choice).

### 10. Counts in the side menu

The number under each opportunity counts every active itinerary, proposals included, since a proposal is now a card of its own (LJ). The count of inactive ones does the same. Cancelled ones are counted as today.

### 11. The sample content

All SAMPLE. The Japan opportunity takes the design file's cards, in this order (A1):

| Place | Name | Kind | Status | Ref | Dates | Nights | Stays | Money |
|---|---|---|---|---|---|---|---|---|
| 1 | South Korea in Winter | favorite | Quoted | 881215 | as today | 10 | as today | Sell $32,880.00 |
| 2 | Japan for Christmas, with Naoshima | proposal for 881204 | Quoted | 881221 | Dec 18, 2027 – Jan 1, 2028 | 14 | Aman Tokyo, Hoshinoya Kyoto, Benesse House Naoshima, Park Hyatt Niseko | Sell $57,840.00 |
| 3 | Japan for Christmas | lead | Confirmed | 881204 | Dec 18 – Dec 30, 2027 | 12 | Aman Tokyo, Hoshinoya Kyoto, Park Hyatt Niseko | Sell $50,760.00, invoiced $12,690.00 |
| 4 | Tokyo and Kyoto in Spring | original | Confirmed | 881207 | Mar 28 – Apr 6, 2028 | 9 | Aman Tokyo, Hoshinoya Kyoto | Sell $37,800.00, invoiced $9,450.00 |
| 5 | Tokyo and Kyoto in Spring, with Hakone | proposal for 881207 | Quoted | 881233 | Mar 28 – Apr 8, 2028 | 11 | Aman Tokyo, Gora Kadan Hakone, Hoshinoya Kyoto | Sell $42,300.00 |
| 6 | Japan for Christmas, without Niseko | proposal for 881204 | Quoted | 881229 | Dec 18 – Dec 27, 2027 | 9 | Aman Tokyo, Hoshinoya Kyoto | Sell $41,400.00 |
| 7 | Japan for New Year | | Cancelled | 881196 | as today | | | as today |

Supplier cost and margin are worked out so they add up to the sell price. Photos from `app/public/sample/` (no new files). The Japan changelog's sample entries are kept in step with these cards. The other opportunities keep their cards; their order is as today.

## Components used

Existing: ItineraryCard (Lead and Option variants, its handle, landing line, `changes` slot), Tag (Outline, Solid), ChangeRows, FoldToggle, Menu, Notice, Icon, Button/Text.

**Missing, to be added by the system keeper before the build** (the owner's request to integrate the design is taken as the go-ahead):

1. **Icons:** a star (for Favorite), an arrow up and an arrow down (for "Go to"), a link (for "Proposal for"). Tabler, MIT, as the six added on 2026-12-14.
2. **Tag with an icon:** Tag can take an icon before its words ("Favorite").
3. **ItineraryCard/ProposalFoot:** the proposal's foot row (4b, 4c): the link button with its parts and arrow; the summary button with its chevron; the before-and-after rows it opens.
4. **ItineraryCard/ProposalList:** the original's foot (5a to 5f): one or more headings, and the buttons in one or two columns.
5. **A card's foot slot**, if `changes` cannot carry 3 and 4 as drawn (the keeper decides).
6. **Going to a card's outline**, if the page's current one (spec 005) is not in the design system (the keeper decides).

## Copy

New words, all as drawn in Version A unless marked:

- Favorite · Drop here to make it the favorite · [name] is now the favorite. The client sees it first. · Undo
- Client sees first · Lead · 1 open proposal / [N] open proposals
- Proposal for · Made from · Go to Original · on [price]
- 1 more night / [N] more nights / 1 fewer night / [N] fewer nights / Same nights (LJ) · Same price (LJ)
- 1 accepted, now the lead · Replaced by [ref] · No open proposals (LJ)
- Cancelled · Inactive (after the original's reference)
- Mark as Confirmed · Move to Top (Favorite) · Move Up · Move Down
- [name] is now confirmed. (LJ; Revision 1, R6)
- The lead is [name]. Make this one the lead instead?
- Screen reader names (LJ): the handle "Move [name]. Drag it, or use the up and down arrow keys."; Go to Original and a listed proposal: as Revision 1, row R4; the summary "Show what changed" / "Hide what changed".

Words that go: "Drop here to make it the lead"; "It will move to the top."; "It is now the lead." in the move notice; "Changes from [name]" on the card.

## States and edge cases

| Case | What shows |
|---|---|
| The original is cancelled (A5) | The original fades as a cancelled card does today. The proposal keeps its foot, with "Cancelled" after the reference |
| The original is made inactive | The same, with "Inactive" |
| A proposal becomes the lead (A5) | 4a, 4c, 5d |
| Four proposals on one original (A5) | Two columns, two rows |
| Two proposals with the same name (A5) | Told apart by reference, nights and price |
| Only one card | Favorite and Lead on the same card; the line says both |
| The lead is also the favorite | Both tags; the line names it twice |
| A proposal is the favorite (A4) | Favorite and Proposal tags; the original is unchanged |
| A proposal made inactive | Fades as today; still listed on its original |
| Arrow direction | Up when the other card is above, down when below; recomputed after every move |
| Text at 200% | The foot row wraps: the summary goes under the link. The list goes to one column |
| Undo after a later change | As today: the notice goes when another change is made |

## Out of scope

- Creating a proposal, and Duplicate Itinerary on a confirmed itinerary (still a plain copy; waiting on the owner).
- A proposal made from a proposal. An original edited after its proposal was made.
- Writing the favorite in the changelog (2d).
- Version B.
- The buttons above the cards cut off at large text (O-81, O-125).

## Departures from the design file

- No "Make it the lead?" notice after Mark as Confirmed (9d).
- Menus keep today's Duplicate Itinerary and Copy to Builder.
- The changelog panel, the side menu and the top bar are today's, not the design file's simpler ones.
- The cards keep today's look where the design file only copied it.

## Knock-ons, checked

- Spec 002: rows 16 to 18 (the top card is the lead, dragging a proposal to the top detaches it, the joining line) are replaced by this spec.
- Spec 004, section 3b: the branch icon on the change list's title goes with the title (4e).
- Spec 005: section 2's question (3d), and "Make This the Lead" no longer moves the card.
- Side menu counts (10).
- Glossary: "the handle", "proposal" and new "favorite", "original".

## Done looks like

- On load, Japan matches board A1: the order, the tags, the strip, both kinds of foot, the line above.
- Pressing "Go to Original" and a listed proposal does what A2 shows.
- Dragging a proposal to the top makes it the favorite and leaves the lead (A3, A4).
- Make This the Lead on a proposal: it stays in place, says "Made from", and its original says "Replaced by …" (A5).
- Mark as Confirmed writes "Client confirmed" and the changelog offers Make This the Lead.
- Type check, lint and the production build pass; nothing raw outside the design system.

## Revision 1, 2026-12-16

From the verifier's first sheet (4 fails) and the copy review. The lead's judgment throughout; the owner can overrule.

| # | Change | Why |
|---|---|---|
| R1 | 3c and section 8: Make This the Lead is not offered in a past opportunity, as today | The spec did not say; spec 002 keeps it off |
| R2 | 4b: the foot may wrap at any size; the summary's words wrap inside the card | At 1280 the row needs 813 px and has 754; at 1280 and 200% text the summary ran out of the card |
| R3 | The lead's name in the line above becomes a design-system part (an in-sentence text button), made by the system keeper | It was made in the page's own stylesheet |
| R4 | Screen-reader names start with the words that are seen (WCAG 2.5.3): Go to Original reads "[Proposal for / Made from] [name] [reference] [state], Go to Original, [above / below]"; a listed proposal reads "[name], [its line], [above / below]" | The names did not contain the visible words |
| R5 | The hidden word joiner between a sign and "$" is kept on screen but left out of spoken names | It was read out and copied |
| R6 | Copy, the lead's own words: empty state "Add the first one with Build New Itinerary or Import Booking. It becomes the favorite and the lead."; Mark as Confirmed notice "[name] is now confirmed." | The empty state still taught the old rule; "is now" matches the other notices |

## Revision 2, 2026-12-17 (F-75)

Owner, with the favorite card selected: "All favorite itineraries should have an orange border, and the favorite chip needs to have orange icons and be more prominent than other chips." Asked, the owner chose "Pale orange fill" and "1 px" (decisions.md, 2026-12-17).

| # | Where | Element | From | To |
|---|---|---|---|---|
| R7 | design-system: Tag | a new variant, Tag/Favorite | none | pale orange fill (new token), 1 px orange edge, star in --color-orange, words in the tag's dark green |
| R8 | design-system: ItineraryCard | a new `favorite` prop: the card's edge | 1 px --color-border, hover --color-border-hover | 1 px --color-orange at rest and on hover; faded with the card |
| R9 | app: ItineraryList | the Favorite tag and the top card | Tag/Outline with the star; no edge change | Tag/Favorite; `favorite` on the top card |

| R10 | design-system | a new component, Banner/Amber (block form of the kit's amber flag), and the icon `tabler-info-circle` | none | pale amber fill, 1 px amber edge, rounded, info icon, words; all words at least 4.5:1 on the fill |
| R11 | app: ItineraryList / ClientPage.css | the line above the list | a plain muted line | inside Banner/Amber; words and link unchanged |

Lead's judgments (LJ): the pale orange's value (the kit has none); the edge stays orange on hover; an inactive favorite fades its orange edge as any edge fades. For R10: the banner's corner, padding and icon size follow the picture as near as the system's sizes allow; the picture's "ACTION" in capitals is not used (no buttons).

## Proof sheet

The build with Revision 1. From the verifier's second sheet, 2026-12-16. The verifier is not the agent that built it.

| # | Row | Result | Evidence |
|---|---|---|---|
| 1 | Spec match | pass | 1a to 11 and "Done looks like" checked one by one on screen; all seven Japan menus match section 8; no Make This the Lead in past opportunities (R1) |
| 2 | Copy | pass | Every word in "Copy" seen on screen, R6 included |
| 3 | Design-system drift | pass | The lead's name is Button/Inline; no page-made button; the one raw value is spec 005's 87rem |
| 4 | Compiles | pass | Type check, lint, production build |
| 5 | Layout | pass | 1280, 1440, 1920; 100% and 200% text; panel open and folded: the summary stays inside the card everywhere; the foot wraps under the link where narrow (R2) |
| 6 | Contrast | pass | Words 4.53:1 and up. Under 3:1, with words beside them: the orange link icon 2.81, the list item edge 1.66 (O-130) |
| 7 | Accessibility | pass | Spoken names start with the seen words (2.5.3); no hidden joiner in any of 148 names; keyboard and focus ring; 200% text |
| 8 | Usability | findings only | Names cut where they differ at 1440 with the panel open; a refused move says nothing; the inline button's hover is instant, not faded |
| 9 | Slop Patterns | pass | Nothing flagged; the tool covers 104 of 582 |
| 10 | Scope | pass | Only spec 006 and Revision 1 |
| 11 | What cannot be judged here | not checked | The feel in the hand, motion timing |

Count: 9 pass, 0 fail, 1 findings only, 1 not checked. The first sheet (before Revision 1) had 4 fails: spec match (3c), a page-made button, layout at 1280 and 200%, spoken names.

Not checked: a real screen reader; real browser zoom; less motion on screen; a phone; an original that is cancelled, four proposals on one original and two proposals with the same name (not in the sample data, read from the code only).

## Proof sheet, Revision 2 (2026-12-17, verifier)

| # | Row | Result | Evidence, in short |
|---|---|---|---|
| 1 | Spec match R7 to R11, 2a, 6 to 6d | pass | measured on screen; one favorite tag and edge per list, on the top card; follows Move Down and Undo; banner as wide as the list |
| 2 | Copy | pass | words unchanged; words.ts untouched |
| 3 | Design-system drift | pass | tokens only; one new token --color-orange-pale; Banner from the system |
| 4 | Compiles | pass | tsc, lint, build exit 0 |
| 5 | Layout 1280/1440/1920, 200% text | pass | finding older than Revision 2: cost figure overflows at 1280 + 200% (O-152) |
| 6 | Contrast | pass | words 12.06, 18.38, 4.83, 4.81; marks under 3:1 filed (O-139, O-149) |
| 7 | Accessibility | pass | spoken names unchanged; role note; focus order and ring |
| 8 | Usability | findings only | banner light on the page (O-149); banner and favorite 12 px apart (O-151); amber meaning (O-153) |
| 9 | Slop Patterns | pass | nothing flagged |
| 10 | Scope | pass | caveat: Revision 1 uncommitted, so lines inside two files cannot be split by revision |
| 11 | Feel and timing | not checked | O-154 |

## Revision 3, 2026-12-17 (F-78)

Owner, with a proposal's foot selected: "Can we make the font sizes smaller, match the cost summary, sale price, and collapsible, so we can put more information in this row?" Asked, the owner chose "Same sizes as that row" and "Also the original's list" (decisions.md, 2026-12-17). The owner's request and choices are the approval of this revision.

| # | Where | Element | From | To |
|---|---|---|---|---|
| R12 | design-system: ProposalFoot | the words of its row: relation, name, booking reference, "Go to Original", the summary and its note | 14 px, body line height | 12 px (--font-size-caption, --line-height-caption), as the Cost Summary row; weights and colours unchanged; chevron stays Icon/Small |
| R13 | design-system: ProposalList | the words of the original's list: heading and items | as today | 12 px, as R12; weights and colours unchanged |

Left as they are (LJ, reading "Also the original's list" as the foot row plus the original's list): the opened list of changes, the small photos, the link mark and the arrows.

## Proof sheet, Revision 3 (2026-12-17, verifier)

| # | Row | Result | Evidence, in short |
|---|---|---|---|
| 1 | Spec match R12, R13 | pass | every foot and list word 12 / 16.8 px, as Cost Summary and Sell Price; changes list still 14; icons unchanged |
| 1a | Summary on the link's line | partly | fits at 1440+ with the changelog closed; not 1280 Tokyo (2 px), not long names, not 1440 with changelog open (O-160) |
| 2 | Copy | pass | no words changed |
| 3 | Drift | pass | tokens only |
| 4 | Compiles | pass | tsc, lint, build |
| 5 | Layout | fail | at 200% text the list's muted line runs past the card; older than R13, also at 14 px (O-159) |
| 6 | Contrast | pass | 5.32, 20.24, 13.34; hover fill muted 4.53 |
| 7 | Accessibility | pass | spoken names, focus, 44 px targets |
| 8 | Usability | pass, findings | row height unchanged (44 px targets), width won only; letter spacing differs (O-155) |
| 9 | Slop Patterns | pass | nothing flagged |
| 10 | Scope | pass | only R12/R13 rules; revisions uncommitted |
| 11 | Feel and timing | not checked | |

