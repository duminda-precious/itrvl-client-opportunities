Status: verified
Flow step: No new step. The client page (map 01), Client Details (map 03) and the changelog (maps 11 and 12), as they stand; a consistency pass on how they look
Wireframe: v4/01-client-opportunities.html (nearest; as specs 002 to 006, this departs from it)

# Spec 007: the consistency pass (audit of 2026-12-17)

From the lead's consistency audit of 2026-12-17 (open items O-163 to O-177, points 2 to 16; point 1 was spec 005 Revision 6) and ledger F-81.

**Approval:** the owner, on 2026-12-17: "Continue all without asking. Use your best judgment. After you are done, commit and push." **Every call below is the LEAD'S JUDGMENT** under that instruction; the owner can overrule any of them. A point that an earlier decision of the owner settles is kept, not reopened.

## What changes

| # | Audit point | Where | From | To | Who |
|---|---|---|---|---|---|
| C2 | 2, O-163 | The dialogs' pair of buttons: New Opportunity (Create), Change Assigned Agent (Save), Client Details "discard changes" (Discard Changes), and the Client Details save bar (Save) | the main button 44 px beside an outlined Cancel or Keep Editing 34 px | the main button is Button/Primary/Medium, 34 px, so both are 34. The rule: a main button that stands beside an outlined button takes the medium size, as in the changelog (spec 005, R19). A main button that stands alone (New Opportunity in the client header) stays 44 | builder (`Dialogs.tsx`, `ClientDetails.tsx`); system keeper (`SaveBar.tsx`) |
| C3 | 3, O-164 | Renaming an opportunity | Save as Button/Soft (32), then Cancel as Button/Text (32) | the dialogs' pair: Cancel as Button/Outline, then Save as Button/Primary/Medium, both 34, in that order (Cancel first, as every dialog and the save bar). The two buttons stand centred on the field's 44 px box; the error line under the field does not move them | builder (`OpportunityPanel.tsx`, `ClientPage.css`) |
| C4 | 4, O-165 | The action in an empty state: "+ Build New Itinerary" (an opportunity with none), "+ New Opportunity" (a client with none) | Button/Text | Button/Outline, the system's second button, the look "+ Build New Itinerary" has in the opportunity's header. "+ New Opportunity" stays outlined, not dark: the dark one in the client header is the page's one main button | builder (`OpportunityPanel.tsx`, `ClientPage.tsx`); system keeper (EmptyState README: the action is an outlined button) |
| C6 | 6, O-167 | Status/Pill (the status on a card's top row) | 26 px tall | 24 px, the height of the tags beside it (`--size-status-pill` follows `--size-tag`). Its words stay 12 px. Not the kit's 26 | system keeper (`tokens.css`, Status docs) |
| C7 | 7, O-168 | The banner above the list (Banner/Amber) | 8 px corners | 14, the corners of the cards it stands above (`--radius-card`) | system keeper (`Banner.css`, docs) |
| C8 | 8, O-169 | The open changelog panel's padding | 18 px | 14 px, the padding of Recent Activity, the Panel component and a card | builder (`Changelog.css`, `.cp-changelog` only; the folded strip is not changed) |
| C9 | 9, O-170 | The older components on 12 px corners (FailedState, Skeleton, KeptRoom, OpportunityRow, ItineraryRow) | `--radius-medium` 12, not a kit step | 14: `--radius-medium` follows `--radius-card`. None is on the page today | system keeper (`tokens.css`) |
| C10 | 10, O-171 | The eleven icons drawn from Tabler | a line of 2 | the system's line, `--icon-stroke` 1.8, so every icon has one weight. The drawings, which the owner chose, are not changed | system keeper (`Icon.tsx`, Icon README) |
| C13 | 13, O-174 | The words a screen reader hears on a proposal's summary button | "Show what changed" / "Hide what changed" | "See Changes" / "Hide Changes", the names of the same action in the changelog. Nothing seen changes | builder (`words.ts`) |
| C14 | 14, O-175 | The field name in New Opportunity and in the rename | "Opportunity name" | "Opportunity Name". The rule: buttons, headings and field names in Title Case (buttons settled 2026-12-03); messages in sentence case: an empty state's title ("No itineraries yet"), notices, help lines and the changelog's entries. With that rule this is the one word out of line | builder (`words.ts`) |
| C15 | 15, O-176 | A changelog entry's title ("Client confirmed") | weight 600 | 500, the weight of every other title on the page; the kit keeps 600 for counts and totals | builder (`Changelog.css`, `.cp-entry__what`) |

## Kept as they are

| # | Audit point | Why |
|---|---|---|
| K5 | 5, O-166: the proposal items at an original's foot keep 8 px corners | They are small tiles, a picture and two lines, 50 px tall, not buttons: a pill does not fit that shape. 8 is the kit's corner for a menu item and a field |
| K11 | 11, O-172: a chevron on Go to Itinerary, an up or down arrow on Go to Original | They say different things: the arrow says which way in the same list the card is; the chevron says "go to it" |
| K12 | 12, O-173: orange for Favorite and for the proposal's branch | Both are the owner's choices (F-60, 2026-12-10; F-75, 2026-12-17). Not reopened |
| K16 | 16, O-177: the client's name and the opportunity's name both serif 24 | Settled by the owner on 2026-11-27 (spec 001, point 3, "Accept your picks"). Not reopened |

## Also in this pass (records only, the system keeper)

The parked tidy-ups of the system's own pages: O-180 (the components page's Button caption), O-181 (three lines about the round text button "not seen on screen", and "the owner saw" where the lead looked), O-182 (the comment on `--size-control-medium`, the press-area demo, the Button section's opening), O-188 (1) and (2) (the components page's Button intro and Text/Medium specimen; the doc comment on `variant` in `Button.tsx`).

## Notes from the build

- C8: the open panel's padding is written in three rules of `Changelog.css`: the panel, the scrolling area's pull to the right (it carries the scroll bar into the padding) and the content's widest. The builder changed all three to 14 so the layout holds; the lead confirms this as part of C8. The entries' column is 8 px wider.
- C3: the two buttons sit in one wrapper, so in a narrow middle they drop under the field together.
- The components page's specimens and a comment in ProposalFoot still carried "Opportunity name" and "Show what changed": given to the system keeper with C13 and C14.

## Components used

Button (Primary, Primary/Medium, Outline, Text), EmptyState, Banner, Status, Icon, SaveBar, Dialog. All exist. No component is added. Tokens: `--size-status-pill` and `--radius-medium` change value (to follow `--size-tag` and `--radius-card`); none is added.

## Done looks like

- Every change row is as its "To" column says; every kept row unchanged.
- No other screen, button or value changes.
- Type check and lint pass.
- The proof sheet, from the verifier, with a look at the running page where the owner's server allows it.

## The lead's look on the running page, 2026-12-17

In the browser pane beside the chat, on the owner's server (localhost:5180), measured in the page, at the pane's own width (about 800 px) and at 1440 x 900. Not the owner's look.

| Row | Seen |
|---|---|
| C2 | New Opportunity: Cancel and Create both 34 px, one centre line. Client Details save bar: Cancel and Save both 34, the bar 52 px tall. Discard dialog: Keep Editing and Discard Changes both 34, one line; Keep Editing still takes the focus |
| C3 | At 1440: Cancel then Save, both 34, centred on the 44 px field (all three at the same middle), with and without the error line ("Enter a name for this opportunity."); Save unavailable when the name is empty; Esc closes the rename. At about 800 px the pair drops under the field together |
| C4 | An opportunity with no itineraries (made for the look, gone on reload): "+ Build New Itinerary" outlined, 34 px, round. The empty client ("+ New Opportunity") not seen |
| C6 | Status pill 24 px, the Favorite tag beside it 24 |
| C7 | The banner's corners 14, the card under it 14 |
| C8 | Open changelog padding 14; the entries' column and the heading row line up (within half a pixel); the scroll bar stands in the padding at the panel's right edge |
| C10 | A Tabler icon in the changelog and one of the system's own both drawn at 1.8 |
| C14 | The New Opportunity field reads "Opportunity Name" |
| C15 | Entry title weight 500 |

## Proof sheet (verifier, 2026-12-17)

22 pass, 0 fail, 3 not checked. The verifier read the diff against commit b445536, ran the type check (exit 0) and lint (0 warnings, 0 errors, 19 app files and the 4 changed design-system files) and worked out contrast from the token values.

| # | Row | Result | Evidence |
|---|---|---|---|
| 1 | C2 | pass | `size="medium"` on Create (`Dialogs.tsx:35`), Change Assigned Agent's Save (`Dialogs.tsx:89`), Discard Changes (`ClientDetails.tsx:384`), the save bar's Save (`SaveBar.tsx:36`); New Opportunity in the client header still 44 (`ClientPage.tsx:651`); no other main button found |
| 2 | C3 | pass | Cancel (Outline) then Save (Primary/Medium) in one wrapper (`OpportunityPanel.tsx:115-122`); `type="submit"` and `unavailable={nameIsEmpty}` kept; Esc handler unchanged (`:63-65`); 5 px offset centres 34 on 44 (`ClientPage.css:510-516`); children set at the top, so the error line moves neither |
| 3 | C4 | pass | `variant="outline"` at `ClientPage.tsx:732` and `OpportunityPanel.tsx:152`; EmptyState README rule added |
| 4 | C6 | pass | `--size-status-pill: var(--size-tag)` (24, `tokens.css:252`); words 12; dot and ring 5.5 px above and below |
| 5 | C7 | pass | `Banner.css:29` `--radius-card` (14) |
| 6 | C8 | pass | three values moved together (`Changelog.css:27, 62, 76`); content 338 = heading row 338; 14 px left for the scroll bar; folded strip keeps 18 (`:255`) |
| 7 | C9 | pass | `--radius-medium: var(--radius-card)` (`tokens.css:212`); none of its five components is in `app/` |
| 8 | C10 | pass | the Tabler wrapper no longer sets a line (`Icon.tsx:52`); the paths take `--icon-stroke` 1.8 from `.ds-icon` (`Icon.css:11`); all 11 go through it; paths unchanged |
| 9 | C13 | pass | `words.ts:190-191`, the same words as the changelog's button (`:265-266`) |
| 10 | C14 | pass | `words.ts:227`; no "Opportunity name" left in `app/src` or `design-system` |
| 11 | C15 | pass | `Changelog.css:193` `--font-weight-medium` (500) |
| 12 | K5 | pass | no ProposalList or ItineraryCard CSS in the diff |
| 13 | K11 | pass | `Changelog.tsx` code unchanged; ProposalFoot comments only |
| 14 | K12 | pass | no Tag or ItineraryCard CSS, no colour token changed |
| 15 | K16 | pass | the only `ClientPage.css` change is `.cp-rename__actions`; no type token changed |
| 16 | Scope | pass | the 7 app files map to C2, C3, C4, C8, C13, C14, C15; design-system code changes map to C2, C6, C7, C9, C10; the rest is comments, READMEs and samples. Dialog and ItineraryCard READMEs are docs only and match C2 and C13 |
| 17 | Type check and lint | pass | `tsc` exit 0 (covers `../design-system`); oxlint 0 / 0 on 19 files and on the 4 design-system files |
| 18 | Docs | pass, one note | each changed doc names spec 007, F-81, 2026-12-17, the lead's judgment; nothing states the old values as current. Note: the system README's dated F-79 section still lists the empty-state buttons and the rename Cancel as Button/Text (a dated record; O-191) |
| 19 | Contrast | pass | save bar Save 13.34 : 1 (hover 10.49); outlined empty action 13.34 (hover 11.36), its Sand 40 edge 1.66, the known Outline gap; status word on the pill 17.23; entry title 20.24 |
| 20 | Accessibility from code | pass | every 34 px button answers a press 5 px above and below (44); rename focus: field, Cancel, Save; label in name kept |
| 21 | Usability (critique) | findings | same-height pairs read as one group; the dark button is still the one main action in each pair. In an empty opportunity "+ Build New Itinerary" now shows twice at equal weight (header and empty state), as C4 asks |
| 22 | Slop Patterns | pass | "No documented slop patterns detected" |
| 23 | On screen | not checked by the verifier | the lead looked (section above) |
| 24 | A real phone | not checked | outside what an agent can judge |
| 25 | A screen reader | not checked | none was run |
