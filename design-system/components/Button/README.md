## Component: Button

### Description

Something a person presses to do one thing, or a link that leaves the page. The label is a short verb that says what happens. In the look of the client's ROW components kit ("Buttons") since 2026-12-03.

Files: `Button.tsx`, `Button.css`. An icon is an `Icon`.

### Why Button/Inline was added (2026-12-16)

- **The problem:** spec 006, row 6a, makes the lead's name, in the line of words above an opportunity's cards, a button that goes to the lead's card. The client page made that button in its own stylesheet (`.cp-summary__go`), which a page must not do; spec 006, Revision 1, row R3, asks for it as a part of the system.
- **What almost fits:** Button/Text has no fill and no edge, but it is a box: 32 px tall, 8 px of padding at each side, its own type (13 / 500), dark green, and its words never wrap. In a sentence it stands taller than the line and pushes the words apart. ProposalFoot's link is underlined in the same way, but it is a whole row with a picture.
- **The proposal:** a sixth variant of Button, `inline`, and not a part of its own (the keeper's call). It is still a button with one action, so it keeps Button's props, its link form, its unavailable state and its focus ring, and a page has one component to learn. Only its look differs.

### Why Button/Destructive/Medium was added (2026-12-23)

- **The problem:** spec 009 lets the travel agent cancel a whole itinerary from the changelog. A confirm window shows the fee and asks; its last button, Cancel Itinerary, does something that cannot be taken back ("A cancelled booking can't be brought back", and no Undo follows). The spec asks that it must not look like the everyday dark green main button. The owner approved the spec on 2026-12-23, "including the new red button in the design system" (`project/decisions.md`, 2026-12-23).
- **What almost fits:** Button/Primary/Medium is the right size and weight for a dialog's last button (spec 007, row C2), but it is the same dark green as Make This the Lead, Save and Create, so nothing would mark the one press that cannot be undone. Menu/Item/Destructive is red, but it is a row of red words in a menu, not a button. The Dialog's failed message has a Danger edge, but that marks something that went wrong, not something about to be done. No button in the system, and none in the kit, is red.
- **The proposal:** a seventh variant of Button, `destructive`, in one size, `medium` (the keeper's call, for the same reason as Button/Inline: it is still a button with one action, so it keeps Button's props, its link form, its unavailable state and its focus ring). Everything but its two colours is Button/Primary/Medium's. Its fill is the kit's Danger, which the kit keeps "for errors and destructive actions only"; its words are white. Two names were added to the tokens for it and no colour: `--color-action-destructive` (the kit's Danger #C34747) and `--color-action-destructive-hover` (the kit's errorRed.black20 #9C3939, until now only the red flag's edge). The word is the system's own: Menu already calls its red item Destructive.
- **Where it is used:** only as the last button of that confirm window (decision of 2026-12-23). A second use is a question for the owner first.

### Variants

| Variant | Drawn | Use when (kit's words in quotes) |
|---|---|---|
| `Button/Primary` | 44 px tall, fully round, solid dark green, white words 14 / 500 | "The one main action on the screen." |
| `Button/Primary/Medium` (`size="medium"`) | As Button/Primary, but 34 px tall, 14 px at each side, words 13 / 500: the size of Button/Outline. Not a kit size. | A main button that stands beside an outlined button, so the two are one height (the rule since 2026-12-17; spec 007, row C2; the lead's judgment): Make This the Lead in a changelog entry, next to See Changes; a dialog's main button, next to Cancel or Keep Editing; Save in the SaveBar and in the rename of an opportunity, next to Cancel. A main button that stands alone is Button/Primary, 44 px: New Opportunity in the client's header. |
| `Button/Soft` | 32 px tall, fully round, green soft fill, dark green words 13 / 500 | "To change something already chosen": Edit Itinerary. |
| `Button/Outline` | 34 px tall, fully round, a 1 px Sand 40 edge, dark green words | "A second way forward": Import Booking, Share Client Portal. Also the look of a menu button that has words. |
| `Button/Text` | 32 px tall, fully round since 2026-12-17 (the kit draws 8 px corners), no fill, dark green words. The round shape shows on hover, when the fill appears, and in the focus ring. | "Low-stakes actions", and links: Edit, Undo. |
| `Button/Text/Medium` (`size="medium"`) | As Button/Text, but 34 px tall: the height of Button/Outline and Button/Primary/Medium. Everything else is Button/Text's own: 8 px at each side, words 13 / 500 in dark green, fully round, no fill and no edge at rest, a Sand 80 fill on hover. Not a kit size. Since 2026-12-17. | A text button that sits beside an Outline or a medium Primary, so that its round hover fill is as tall as theirs: Go to Itinerary and Go to Proposal in a changelog entry, next to See Changes and Make This the Lead (spec 005, Revision 6, row R22). Only there: every other text button is Button/Text, 32 px. |
| `Button/Destructive/Medium` (`variant="destructive" size="medium"`) | Not a kit button; since 2026-12-23. As Button/Primary/Medium (34 px tall, fully round, 14 px at each side, white words 13 / 500), but filled with the kit's Danger red #C34747 where that one is dark green. It has no 44 px size. | The last button of a confirm that cannot be taken back, beside an outlined button that backs out: Cancel Itinerary, next to Go Back, in the window that cancels an itinerary (spec 009, "The confirm window"). Only there (decision of 2026-12-23). Not for an everyday main action, not for a destructive item in a menu (that is Menu/Item/Destructive), and not for a message that something failed. |
| `Button/Inline` | Not a kit button; since 2026-12-16. Part of a line of text: no fill, no edge, no padding, no height of its own. The line's own font, size, weight, line height, letter-spacing and colour. An underline 2 px under the words. Its words wrap; a long word breaks inside itself; it is never wider than the line. Focus ring with 4 corners. | A name or a few words inside a sentence that go somewhere on the same page: the lead's name in the line above an opportunity's cards (spec 006, row 6a). Not for an action that stands alone: that is Button/Text. |
| `Button/Icon` | 32 px round, no fill, an icon in #928272 and no words | The kit: "for remove". Spec 002: the three dots that open a menu, the chevron that folds the changelog, the eye, and the cross that closes a Dialog or a Notice. Always give `aria-label`: it is the button's name, and since 2026-12-08 also its hover tip. |

Each variant has one size, the kit's own. Two have a second one, `size="medium"`: Button/Primary since 2026-12-14 and Button/Text since 2026-12-17. For both it means 34 px tall; the medium Primary also takes the outlined button's side padding and text size, and the medium Text changes its height only. The word is the tokens' own: the system's control heights are `--size-control` (44), `--size-control-medium` (34) and `--size-control-small` (32), so "medium" is 34, and "small" would say 32. Button/Destructive (since 2026-12-23) has the medium size and no other, and must name it: `size="medium"` is required on it, so that the word means 34 px on every button and a 44 px red button, which nobody has asked for, cannot be written.

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `variant` | `'primary' \| 'soft' \| 'outline' \| 'text' \| 'icon' \| 'inline' \| 'destructive'` | required | The look. There is no default, so each use is a choice. |
| `size` | `'medium'` | none | Button/Primary and Button/Text only: 34 px tall, as Button/Outline. Left out, the button has its variant's own size. On any other variant it is a type error, so `tsc` stops it. New on 2026-12-14 for Button/Primary; allowed on Button/Text since 2026-12-17. **On Button/Destructive it is required** (since 2026-12-23): that button has this size only, and leaving it out is a type error. |
| `children` | node | required | The label. For Button/Icon, the `Icon` itself. |
| `icon` | node | none | An `Icon`, placed before the label. Not for Button/Icon, and not for Button/Inline: it has no room made for one. |
| `unavailable` | boolean | `false` | The action cannot be used now. |
| `href` | string | none | Given, the button is a link. |
| `type` | `'button' \| 'submit'` | `'button'` | `submit` inside a Dialog that is a form. |
| `onClick` | function | none | Not called while unavailable. |
| `aria-label` | string | none | The name for a screen reader. Always needed for Button/Icon. |
| `title` | string | none; for Button/Icon, the `aria-label` | The browser's own hover tip: the small plain label a browser shows when the pointer rests on the button. Button/Icon shows its `aria-label` as the tip when `title` is left out, so an icon alone always says what it does. Give `title` to show other words; give `title=""` for no tip. The other variants have a tip only when `title` is given. New on 2026-12-08. |
| `aria-expanded`, `aria-controls` | boolean, string | none | For a button that folds something open and shut. New on 2026-12-03. |
| `aria-pressed` | boolean | none | For a button that switches something on and off: `true` while it is on. Passed to the element as it is; not passed to a link. New on 2026-12-05. |
| `autoFocus`, `id`, `className`, `aria-describedby` | | none | Passed to the element. |

Changed on 2026-12-23 (spec 009, "The confirm window" and "Components used"; the owner approved the spec, "including the new red button in the design system"; `project/decisions.md`, 2026-12-23): `'destructive'` added to `variant`, always with `size="medium"`. It draws Button/Destructive/Medium. **By adding only:** nothing was removed, no prop was added or changed, and the six buttons that were there are drawn as before. In `Button.css` three rules were added, all naming `.ds-button--destructive`, and that name was added to the reduced-motion rule beside the main button's; no other rule changed. In `tokens.css` two names were added, each for a colour the kit already has (`--color-action-destructive`, `--color-action-destructive-hover`); no value was added or changed. Checked on the components page in headless Chrome, with the stylesheets as they were before and as they are now: the 270 buttons that were on the page are the same in size, padding, colours, words, corners, shadow, outline, cursor and press area, all 270. The new button there: 34 px tall, 14 px at each side, words 13 / 500, fully round; fill `rgb(195, 71, 71)` and white words at rest; `rgb(156, 57, 57)`, 1 px up and the button shadow in the held-still picture of hover; the outline `solid 2px rgb(18, 52, 56)`, 2 px out, in the held-still picture of focus; Sand 80 with #928272 words when unavailable; beside Go Back both are 34 px tall on one line, 8 px apart; the press area reaches 5 px above and below, 44 in all. **The hover red, the lift and the shadow are the keeper's picks, not the owner's;** see known gaps.

Changed on 2026-12-17, third change (spec 007, the consistency pass, rows C2, C3 and C4; ledger F-81; `project/decisions.md`, 2026-12-17). **The lead's judgment, not the owner's pick:** the owner said "Continue all without asking. Use your best judgment", and can overrule any of it. **Nothing in `Button.css` changed, no prop and no token:** what changed is which button is used where, and the rule for it.

- **The rule for Button/Primary/Medium is wider (C2).** A main button that stands beside an outlined button takes the medium size, so both are 34 px, as Make This the Lead and See Changes have been in the changelog since 2026-12-14. Until now a dialog and the save bar kept the 44 px button beside a 34 px Cancel. A main button that stands alone stays 44 px. In the system this changes one file, `SaveBar.tsx` (Save); the builder changes the dialogs' main buttons in `app/` (Create, Save, Discard Changes).
- **Three uses of Button/Text end (C3, C4), all in `app/`, the builder's:** Cancel in the rename of an opportunity becomes Button/Outline, first, with Save after it as Button/Primary/Medium (it was Save as Button/Soft, then Cancel as Button/Text); "+ Build New Itinerary" in an empty opportunity and "+ New Opportunity" for an empty client become Button/Outline (EmptyState's page has the rule). So the list of uses in the note of 2026-12-17 below, "All seven", is as it stood that morning: Button/Text is still fully round wherever it is used, and after spec 007 it is used in three places fewer.
- **Kept, the owner's:** Button/Text fully round with 8 px at each side (F-79); Button/Text/Medium for the changelog only (F-80).

Changed on 2026-12-17, second change (owner, on audit point 1, choosing option A of four: "A, changelog only"; ledger F-80; spec 005, Revision 6, row R22; decisions.md, 2026-12-17): `size="medium"` is allowed on Button/Text as well as Button/Primary. It draws Button/Text/Medium, 34 px tall (`--size-control-medium`), where Button/Text is 32. The reason: in a changelog entry Go to Itinerary and Go to Proposal sit beside See Changes (Button/Outline, 34) and Make This the Lead (Button/Primary/Medium, 34); the words lined up, but on hover the text button's round fill was 2 px shorter than its neighbours. Added as Button/Primary/Medium was on 2026-12-14. In `Button.css` one rule was added, `.ds-button--text.ds-button--medium`, and it sets the height and nothing else: the side padding stays 8 px (the owner's "Keep 8 px" of the same day), the words 13 / 500, the corners fully round, the colours, hover fill, focus ring and unavailable look Button/Text's own. In `Button.tsx` only the type changed. Nothing was removed and no token was added. A Button/Text that does not pass `size` is drawn as before, 32 px: no rule that reaches it changed. The area that answers a press, by calculation: it reads the button's height, so for 34 px it reaches 5 px above and below (for 32 px, 6 px), 44 px in all; its width is the button's own, or 44 px for a short word, as before. Checked: `tsc` passes with `<Button variant="text" size="medium">` and refuses `size` on Soft, Outline, Icon and Inline. Not seen on screen by the keeper: no preview was run, so the 34 px is by reading the rules (the words' line is 13 px tall, so the button is as tall as its least height), not by measuring. No page uses the size yet: the builder puts it in the changelog after this.

Changed on 2026-12-17 (owner: "The buttons should have fully rounded corners… It has to be fully rounded corners 100%"; asked which, "All seven"; ledger F-79): Button/Text is fully round, as every other button. Its corners went from 8 px (`--radius-mid`, the kit's "text 32 with 8 corners") to `--radius-full`. In `Button.css` the corner that `.ds-button--text` set for itself was taken out, so it has the base rule's; no other rule changed. No prop changed, no token was added or changed, and its height, padding, colours, hover fill, focus ring and press area are as before. At rest the button has no fill and no edge, so nothing is seen to change; the round ends show in the Sand 80 fill on hover and in the focus ring. It changes everywhere the variant is used: Go to Itinerary and Go to Proposal (changelog), Edit (Booking Team), + Build New Itinerary (empty opportunity), + New Opportunity (empty client), Cancel (rename), Back to Opportunities (Client Details), the Notice's action, and Menu's `text` trigger (on no page today). This departs from the kit for this one value; the owner was told before choosing. Button/Inline keeps its 4 px focus corners. Not seen on screen by the keeper when it was made: no preview was run. Seen since, the same day, by the lead, in the browser pane beside the chat, on the owner's running page (open item O-179): every text button on that page reads fully round corners, the hover fill on Go to Itinerary is a pill, and so is the keyboard focus ring on Go to Proposal. Still not seen, as O-179 lists them: Edit (Booking Team), the two empty-state buttons, Cancel (rename), Back to Opportunities, the Notice's action, and a phone.

Changed on 2026-12-16 (spec 006, Revision 1, row R3): `'inline'` added to `variant`. Nothing was removed, no token was added, and the five buttons that were there are drawn as before: the new rules name `.ds-button--inline` only. Seen on the components page: in a 14 px line the button is 19.6 px tall, as the line, and the line is 19.6 px tall with it or without it; the area that answers a press reaches 12.2 px above and below, 44 in all; in a 12 px muted line it is 12 px and muted; a long name in a 220 px box wraps inside the box.

Changed on 2026-12-14 (owner: "Can we make this button similar to the 'See Changes' button in size?"; ledger F-73; spec 005, row R19): `size="medium"` added, for Button/Primary. Nothing was removed and no token was added. A button that does not pass it is drawn as before. Measured on screen: the medium Primary and an Outline button are both 34 px tall, with 14 px at each side and words at 13 px. Hover (the lift and the shadow), focus, unavailable and reduced motion are Button/Primary's own, unchanged.

Changed on 2026-12-08 (spec 002, "UX round 1 of 2026-12-08", rows 6 and 8). Two things, and nothing was removed:

- **`title` added.** It is passed to the element, button or link. A Button/Icon with an `aria-label` and no `title` now shows that name as its hover tip. So every Button/Icon a page already has gains a tip without the page changing: on the client page the eye, the three dots beside an opportunity in the side menu and the chevron that hides the changelog; inside the system, the close button of a Notice and of a Dialog. Menu's round button gets the same tip from `Menu.tsx`.
- **An unavailable Button/Icon is drawn lighter.** Its icon is Sand 20 #C5B5A5 (new name `--color-icon-disabled`, an existing palette colour); an available one is #928272. Until now both were #928272. The only one on the client page is the eye of a cancelled itinerary. The words of an unavailable Primary, Soft, Outline and Text button are not changed, nor is an unavailable word in a Menu.

Changed on 2026-12-05: `aria-pressed` added, for a toggle. Nothing drawn changed and nothing was removed.

Changed on 2026-12-04: the area of a Button/Text that answers a press is now at least 44 px wide as well as 44 px tall. Nothing drawn changed and no prop changed.

Changed on 2026-12-03: `'icon'` added to `variant`; `aria-expanded` and `aria-controls` added. Nothing was removed.

### States

| State | Visual | Behavior |
|---|---|---|
| Default | As the variant. | |
| Hover | Primary: Green hover #1C454B, lifts 1 px, gains the kit's button shadow (it rises off the page while the pointer is on it). Destructive: the kit's darker red #9C3939, and the same lift and the same shadow. Soft: Green soft hover #A0AEAF. Outline and Text: a Sand 80 fill. Icon: a Sand 80 fill and the icon turns to the text colour. Inline: no fill; the words turn to Green hover #1C454B, whatever colour the line gives them at rest. | Colours change over `--duration-standard`, the lift over `--duration-quick`. With reduced motion, nothing moves. |
| Pressed | The same as hover. | The kit times a "button press" at 150 ms but draws no pressed look; see known gaps. |
| Focus | A 2 px dark green outline, 2 px out. On Button/Inline it is round the words, with 4 corners; round each line's full width when the words wrap. | Keyboard focus only. |
| Open (`aria-expanded="true"`, Icon only) | The hover look, held. | For the button of an open menu. |
| On (`aria-pressed="true"`) | No look of its own: the button is drawn as at rest. The page shows which way it is by what it puts in the button, for example the `view` or the `view-off` icon. | A screen reader says "pressed" or "not pressed" after the name. |
| Unavailable | A Sand 80 fill with words in #928272, no edge, no lift. Destructive is drawn the same, with no red left: it is the one look every unavailable filled button has. Text, Icon and Inline have no fill; Inline keeps its underline. Icon, since 2026-12-08: the icon is Sand 20 #C5B5A5, lighter than an available one's #928272, on hover too. | Stays in the tab order; a press does nothing. Say why beside it. A Button/Icon keeps its hover tip. |
| Loading | Not built. See known gaps. | |

### Accessibility

- **Role:** a `button`, or a link when `href` is given.
- **Keyboard:** Tab reaches it; Enter or Space presses a button; Enter follows a link.
- **Screen reader:** read by its label, or by `aria-label` when the label alone does not say what it acts on ("More actions for Claire Whitman Botswana"). Unavailable is announced through `aria-disabled`, and the button can still be reached, so the reason beside it can be read. Tie the reason to the button with `aria-describedby`. For a toggle, either keep one name and set `aria-pressed` ("Inactive, pressed"), or change the name with the state and leave `aria-pressed` out ("Make Botswana Adventure active"). Both together read wrongly.
- **Hover tip:** a Button/Icon shows its name as the browser's own tip (`title`), for a person who sees the icon and does not know it. The tip shows for a pointer only: not on a touch screen, and not when the button is reached with the keyboard. The name for a screen reader is still `aria-label`; the tip is the same words, so nothing new is said.
- **Touch target:** the area that answers a press is at least 44 px tall for every variant, though Soft, Text and Icon are drawn 32 px, and Outline, the medium Primary and the medium Text 34 px. For Button/Icon it is 44 by 44. For Button/Text it is also at least 44 px wide: a short word such as "Edit" is drawn about 41 px wide, and the area reaches out evenly on both sides to make up the rest; the medium Text is widened in the same way. Two small buttons stacked closer than 12 px apart would share part of that area: keep small buttons side by side, or 12 px apart. For Button/Inline the area is the width of the words and at least 44 px tall: it reaches out evenly above and below the line and takes no room, so it lies over the lines above and below; see known gaps.
- **Contrast, measured:** white on dark green 13.34 : 1; white on Green hover 10.49 : 1; dark green on Green soft 9.07 : 1; dark green on Green soft hover 5.82 : 1; dark green on Paper 13.34 : 1, on Page 12.40 : 1, on Sand 80 11.36 : 1. The Icon button's icon, #928272: 3.71 : 1 on Paper, 3.45 : 1 on Page (an icon needs 3). Unavailable: #928272 on Sand 80 3.16 : 1, on Paper 3.71 : 1 (a control that cannot be used is exempt, which is why the reason is written in the text colour). Unavailable Icon button, Sand 20 #C5B5A5 (measured 2026-12-08): 1.99 : 1 on Paper, 1.85 : 1 on Page, 1.94 : 1 on a faded white card, 1.85 : 1 on a faded proposal; exempt in the same way. Against an available icon's #928272 it is 1.86 : 1, which is what tells the two apart.
- **Button/Destructive/Medium, measured (2026-12-23):** white words on Danger #C34747, at rest, 4.87 : 1; on #9C3939, on hover and while pressed, 6.87 : 1; with keyboard focus the fill is the rest one, 4.87 : 1 (words 13 px, medium weight, need 4.5; all pass, the rest one by 0.37). The button against what it stands on (a part needs 3): Danger on Paper 4.87 : 1, on the page colour 4.53 : 1; the hover red on Paper 6.87 : 1, on the page colour 6.38 : 1. The focus ring, dark green: 13.34 : 1 against Paper, which is what it lies on, 2 px clear of the button; against the red itself it would be 2.74 : 1 at rest and 1.94 : 1 on hover, so the 2 px of Paper between them matters. Rest against hover, 1.41 : 1: the change of red is not the only sign of hover, the lift and the shadow are there too. Unavailable: #928272 on Sand 80, 3.16 : 1, as every unavailable button (exempt). Against the dark green main button it is 2.74 : 1, a difference in lightness as well as in colour, so a person who does not tell red from green still sees two different buttons.
- **Not colour alone:** red marks the button, and its words say what it does ("Cancel Itinerary"); the window's own text says that it cannot be taken back. Never rely on the red to say so.
- **Button/Inline, by calculation:** it has the colour of its line, so its contrast is the line's. On the client page: the text colour on Page 18.81 : 1 (on Paper 20.24 : 1); on hover, Green hover on Page 9.75 : 1 (on Paper 10.49 : 1). In a muted line, #76695C on Paper 5.32 : 1, on Page 4.95 : 1. The focus ring, dark green: 13.34 : 1 on Paper, 12.40 : 1 on Page. It is told from the words round it by its underline, not by colour.
- **Below the minimum:** the Outline button's edge is the kit's Sand 40: 1.66 : 1 on Paper, 1.54 : 1 on Page. An edge that is the only sign of a control needs 3. Here the button is also marked by its dark green label (13.34 : 1). Reported to the owner; see known gaps.

### Do and don't

| Do | Don't |
|---|---|
| Use one Primary in a view. | Put two Primary buttons side by side. |
| Use `size="medium"` on a main button that stands beside an outlined button: in a changelog entry, in a dialog's pair, in the save bar, in the rename of an opportunity (since 2026-12-17; spec 007, row C2). | Use it on a main button that stands alone, such as New Opportunity in the client's header: that keeps the 44 px button. Or put a 44 px Primary beside a 34 px Outline. Or restyle a button in the page's CSS. |
| Use `size="medium"` on a Button/Text only where it sits beside 34 px buttons: today, a changelog entry. | Use it on a text button that stands alone or beside 32 px buttons: Edit, Cancel, Back to Opportunities and the rest stay 32 px (decision of 2026-12-17: "changelog only"). |
| Use Button/Destructive/Medium for the last button of a confirm that cannot be taken back, with an outlined button before it that backs out, and start focus on the one that backs out (spec 009: "focus starts here", on Go Back). | Use it for an everyday main action, for something that can be undone, more than once in a window, or outside a confirm window. Or give it `autoFocus`, so that Enter cancels a booking at once. Or write it without `size="medium"`. |
| Write the label as a short verb that says what happens. | Use "OK" or "Submit". |
| Keep an unavailable button on screen and say why. | Hide a button the person expects, or leave an unavailable one unexplained. |
| Use Button/Inline for words inside a sentence, and set the colour and weight on the line or on a span round the button. | Use it for an action that stands alone, or give it an `icon`. Or set its colour with a class on the button itself: the button takes its colour from the words round it. |
| Give an Icon button, and two buttons with the same word, an `aria-label` that names what each acts on. | Rely on position to tell two "More" buttons apart. |

### Code example

```tsx
import { Button } from '@ds/components/Button/Button.tsx'
import { Icon } from '@ds/components/Icon/Icon.tsx'

// SAMPLE wording, from spec 002.
<Button variant="primary" icon={<Icon name="add" />} onClick={build}>Build New Itinerary</Button>
// In a changelog entry, beside small buttons.
<Button variant="primary" size="medium" onClick={makeLead}>Make This the Lead</Button>
// Beside it, as tall as it (spec 005, Revision 6, row R22). Everywhere else a text button takes no `size`.
<Button variant="text" size="medium" onClick={goToItinerary}>Go to Itinerary</Button>
<Button variant="soft" icon={<Icon name="edit" />} href={editUrl}>Edit Itinerary</Button>
<Button variant="outline" onClick={importBooking}>Import Booking</Button>
// The pair of a confirm that cannot be taken back (spec 009). Focus starts on the way out, not on the red button.
<Button variant="outline" autoFocus onClick={goBack}>Go Back</Button>
<Button variant="destructive" size="medium" onClick={cancelItinerary}>Cancel Itinerary</Button>
// The hover tip is "Show the changelog", from aria-label. No `title` is needed.
<Button variant="icon" aria-label="Show the changelog" aria-expanded={open} aria-controls={panelId} onClick={toggle}>
  <Icon name="chevron-left" />
</Button>
// Inside a sentence (spec 006, row 6a). The span gives the name its colour and weight; the button takes them.
<p className="cp-summary">
  Lead <span className="cp-summary__name"><Button variant="inline" onClick={() => goTo(lead.id)}>{lead.name}</Button></span>
</p>
```

### A back control (2026-12-08, spec 003)

"Back to Opportunities" on the Client Details subpage is a `Button/Text` with the `chevron-left` icon before its words. Nothing was added for it: the variant and the icon were already here. Give it `href` when going back is a change of address, so the browser treats it as a link, or `onClick` when the screen must ask about unsaved changes first.

```tsx
<Button variant="text" icon={<Icon name="chevron-left" />} onClick={goBack}>Back to Opportunities</Button>
```

Its words are dark green: 13.34 : 1 on Paper, 12.40 : 1 on the page colour. The icon is the chevron; the system holds no arrow with a shaft.

### Known gaps

- **The Outline edge fails 3 : 1** (1.66 on Paper). It is the kit's own value. Alternatives: the field edge #928272 (3.71 : 1), or dark green (13.34 : 1). Waiting on the owner; see specimen 07.
- **Button/Text's words are 8 px from the ends of its round hover fill: settled, the owner's choice** (2026-12-17). Only the corners changed, so it keeps the side padding it had with 8 px corners; Soft has 12 and Outline 14. By calculation the words and an icon stay inside the round ends (the curve takes about 1 to 2 px at the height of the words). The lead looked at the round hover on Go to Itinerary that day, in the browser pane beside the chat, before the owner chose; asked whether the text buttons keep 8 px or get more (open item O-178), the owner chose "Keep 8 px" (decisions.md, 2026-12-17). No padding changed. It is no longer an open question; it stays on this list so that the tighter fit is read as chosen, not missed.
- **Soft and Outline with a word of one or two letters could still be narrower than 44 px.** Only Button/Text was widened (2026-12-04): it is the one the audit measured, and it has the least padding (8 px a side; Soft has 12, Outline 14).
- **The hover tip is the browser's own, not a designed one** (decision of 2026-12-08: "a designed tooltip is left for later"). Its look, its place and how long it waits are the browser's. It does not show on a touch screen or for keyboard focus. With a long name ("More actions for Botswana Adventure with Victoria Falls") the tip is long.
- **Whether a screen reader reads the name twice** (once as the name, once as the tip) was not tested with a screen reader. The words are the same on purpose, so that nothing new would be said; it needs a check on a real one.
- **The unavailable icon's colour, Sand 20, was named in the lead's brief of 2026-12-08, not picked by the owner in person.** The decision says "visibly lighter, from an existing token". The other existing sand step is Sand 40 #D3C7BC, lighter still. Only `--color-icon-disabled` would change.
- **Button/Inline's press area lies over its neighbours** (2026-12-16). It reaches 12 px above and below a 14 px line, so in a paragraph of several lines a press just above or below the words still presses the button, and two inline buttons on lines one under the other would share part of their areas. On the client page the line stands alone, 16 px under a heading and 12 px above the first card.
- **Button/Inline is an inline block, not running text.** A long name does not break in the middle of the sentence's line: the whole button goes to the next line first, and then wraps inside itself. So a line can end short before it.
- **Button/Inline, unavailable, is drawn but no spec uses it.** Its words are #928272 with the underline kept. Whether an underline should stay on something that cannot be pressed is not chosen.
- **Button/Inline's weight is the line's.** The client page's own button was 500 because the page said so beside it; the page still does, on a span round the button.
- **Button/Destructive/Medium: the hover red is not the owner's pick** (2026-12-23). The kit draws no red button, so it gives no hover for one. The lead's brief pointed at the kit's own darker red, errorRed.black20 #9C3939 (it is Danger with 20% black), and the keeper used it. Ways out, each built from what the tokens hold: no change of colour, only the lift and the shadow (white stays 4.87 : 1); or a red halfway between the two, #B04040 (white 5.77 : 1), which would be a mix of the two tokens and not a kit step. Only `--color-action-destructive-hover` would change.
- **Button/Destructive/Medium lifts and takes the kit's button shadow on hover, as the green main button does: the keeper's pick.** The kit's shadow is tinted with dark green (`--shadow-button-hover`, 22% of #123438). Under a red button it reads as a soft grey; it was looked at in a screenshot of the components page, not by the owner. Ways out: keep the lift and drop the shadow; or no lift and no shadow, the colour only. A shadow tinted red would need a new value, which the tokens do not hold; it was not added.
- **Button/Destructive/Medium, pressed, is the same as hover,** as for every button; and unavailable it has no red left, so an unavailable Cancel Itinerary and an unavailable Save look alike. No spec shows it unavailable.
- **Its name and its required size are the keeper's calls.** `destructive` is Menu's word for its red item and the kit's own ("destructive actions"); `danger` is the colour's name in the kit. `size="medium"` is required so that "medium" is 34 px on every button; the other way was a red button with no `size`, as Button/Outline has none.
- **The type cannot hold "only in the confirm window".** A page can write a red button anywhere, and two in one window. The rule is on this page and in the decision of 2026-12-23.
- **Button/Destructive/Medium has not been seen in the confirm window.** The builder was writing that window when the button was added. It was looked at on the components page (headless Chrome) and, live, on a button put into the keeper's own tab of the preview and then taken out again (Chrome at 125%): under a real pointer it turned to `rgb(156, 57, 57)`, rose 1 px and took the shadow; reached with Tab from Go Back it took the dark green ring. Not looked at: Firefox, Safari, a phone, a screen reader, the reduced-motion setting, a press with a finger.
- **No "on" look for a toggle.** `aria-pressed` is passed through and draws nothing; no source draws a toggle button. If a toggle must show its state without changing its icon, it needs a look; not asked for, not chosen.
- **No pressed look.** The kit times a "button press" at 150 ms and draws nothing for it. Left to the motion phase.
- **No loading state.** No source draws one. Until it is decided, a screen can set `unavailable` while an action runs.
- **One size per variant, but for Primary and Text.** The kit draws no smaller Primary and no taller Text; the medium ones are the owner's (2026-12-14 and 2026-12-17). There is no large Soft.
- **Where the medium Primary is used is wider than the owner asked for** (2026-12-17, spec 007, row C2). The owner asked for it in the changelog (F-73). Its use in dialogs, the save bar and the rename is the lead's judgment under F-81. The type cannot hold the rule: a page can still put a 44 px Primary beside an Outline.
- **Button/Text/Medium has not been seen on screen** (2026-12-17). No preview was run when it was added; its height and its press area are by reading the rules. It needs a look in the changelog once the builder has used it: the hover fill beside See Changes and Make This the Lead.
- **Two text buttons 2 px apart in height now exist.** A page could put a 32 px and a 34 px text button side by side by mistake. The type cannot stop that; the rule is on this page: the medium one only beside 34 px buttons.
- **Every button changed size on 2026-12-03** except Primary: Soft and Text went from 44 to 32, Outline from 44 to 34. The area that answers a press stayed 44 tall.
- **TEMPORARY values used:** `--font-family-body` (a stand-in font), `--duration-quick`, `--duration-standard` and `--easing-standard` (until the motion phase), and, since 2026-12-23, `--color-action-destructive-hover` (the red button's hover red, which the owner has not chosen).
