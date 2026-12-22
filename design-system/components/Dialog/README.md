## Component: Dialog (with ChoiceList)

### Description

A small window over the page, for one question or one short form. While it is open the page behind it cannot be used. It has four variants: to confirm a change, to say that the change failed, to create an opportunity, and to choose a new lead when the lead is made inactive.

Since 2026-12-03 it takes the kit's look through the tokens: paper, 16 corners (the kit's corner for dialogs), 40 padding, the raised shadow because it floats, and the kit's fonts and buttons. Its parts and props did not change.

Changed on 2026-12-08 (spec 002, "UX round 1 of 2026-12-08", row 7): the close control at the top right is a round Button/Icon with the cross (Icon `close`), where it was a Button/Text with the word "Close". `closeLabel` is still required: it is now the button's name for a screen reader and its hover tip, and is no longer drawn. Every Dialog changes, in all four variants; the only one on the client page is New Opportunity. Where focus goes, Esc and `onClose` are as before. No prop changed and no style rule changed.

Changed on 2026-12-17, this page only (spec 007, the consistency pass, row C2; ledger F-81; `project/decisions.md`, 2026-12-17; **the lead's judgment, not the owner's pick**): a dialog's main button is `Button/Primary/Medium`, 34 px, so it is as tall as the outlined Cancel or Keep Editing beside it. It was `Button/Primary`, 44 px. The rule is Button's: a main button that stands beside an outlined button takes the medium size. `Dialog.tsx` and `Dialog.css` did not change: the page passes the buttons in `actions`, and the builder changes them in `app/`. Here the code example, the touch target line and the samples on the components page were brought in line.

`ChoiceList` is a part of the Dialog: a list to pick one from, used by Dialog/ChooseLead.

Files: `Dialog.tsx`, `ChoiceList.tsx`, `Dialog.css`. The close control is a Button with an Icon. The body uses Facts, Field and Button.

### Variants

| Variant | Use when | Body |
|---|---|---|
| `Dialog/Confirm` | A short confirmation: "Make this the lead?" | Facts in the `table` layout, a sentence. |
| `Dialog/Failed` | The action did not happen. The dialog stays open. | The same body, with `error` set; the main button reads "Try Again". |
| `Dialog/Create` | A short form: "New Opportunity". | A large TextField for the name and a ReadOnlyField for the client (spec 002 took the agent field out). Pass `onSubmit`. |
| `Dialog/ChooseLead` | The lead is being made inactive and another must take its place. | A sentence and a ChoiceList. |

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `open` | boolean | required | Whether the dialog is on screen. |
| `title` | string | required | The title, and the dialog's name for a screen reader. |
| `closeLabel` | string | required | The name of the close control: "Close". Not drawn since 2026-12-08: the control is a round button with a cross. A screen reader reads the name, and it is the button's hover tip. |
| `onClose` | function | required | Called for the close button and for the Esc key. The screen then sets `open` to false. |
| `children` | node | required | The body. |
| `actions` | node | required | The buttons, the main one last. |
| `error` | node | none | Dialog/Failed: the message that the action did not happen. |
| `onSubmit` | function | none | Given, the dialog is a form: Enter in a field and a `type="submit"` Button call it. |

`ChoiceList`: `legend`, `choices` (`{ id, title, detail? }[]`), `value`, `onChange`, `autoFocus`.

### States

| State | Visual | Behavior |
|---|---|---|
| Closed | Nothing. | |
| Open | Paper, 16 radius, a shadow, a shade over the page. | Focus moves inside: to the Button, field or choice marked `autoFocus`, or else to the first control, which is the close button. |
| Failed | A message with a 2 px Danger edge above the buttons. | Announced at once. The body and buttons stay. |
| Create, name empty | The field shows its message; the Create button is unavailable. | Checking the name, showing the message and putting focus back in the field are the screen's job; the Dialog only holds them. |
| Loading | Not built. See known gaps. | |

### Accessibility

- **Role:** the browser's own modal `dialog`, named by its title.
- **Keyboard:** focus stays inside while it is open. Tab moves through its controls. Esc asks to close (the same as Cancel). Enter in a field submits a dialog that is a form. When it closes, focus goes back to what opened it.
- **Screen reader:** the title is read on opening. The close button is read by `closeLabel` ("Close, button"); its cross is hidden from a screen reader. The failed message has `role="alert"` and is read as soon as it appears. In a ChoiceList the radios are grouped under the legend; Up and Down move between them.
- **Not colour alone:** the failed message says in words what happened; the Danger edge only marks it.
- **Touch target:** every choice is at least 44 px tall. The buttons are drawn 34 px (the main button, Primary/Medium, since 2026-12-17; 44 px until then), 34 px (Outline) and 32 px round (the close button), and each answers a press over 44 px of height; the close button over 44 by 44.
- **Contrast, measured:** text on Paper 20.24 : 1; the Danger edge against Paper 4.87 : 1; the dialog (Paper) against the shaded page 2.94 : 1. The close button's cross, #928272 on Paper, 3.71 : 1 (a part needs 3); on hover the cross is the text colour on Sand 80, 17.23 : 1; its focus ring, dark green against Paper, 13.34 : 1.

### Do and don't

| Do | Don't |
|---|---|
| Put the main button last, and make it say what happens ("Make Lead"). | Use "OK" and "Yes". |
| Give one button `autoFocus`: the main one for a confirmation, the name field for a form, the chosen radio in a ChoiceList. | Open a dialog on top of a dialog. |
| For a confirm that cannot be taken back, make the last button Button/Destructive/Medium (red; since 2026-12-23, spec 009), put an outlined button that backs out before it, and give `autoFocus` to the one that backs out: Go Back, then Cancel Itinerary. | Give the red button `autoFocus`, or use it for a confirm that can be undone: that keeps the dark green Button/Primary/Medium. |
| On failure, keep the dialog open and say that nothing changed. | Close the dialog and show the failure somewhere else. |
| Use a dialog for a question that needs an answer before going on. | Use it for a message that needs no answer: that is a Notice. |

### Code example

```tsx
import { Dialog } from '@ds/components/Dialog/Dialog.tsx'
import { Button } from '@ds/components/Button/Button.tsx'
import { Facts } from '@ds/components/Facts/Facts.tsx'

// SAMPLE wording, from the wireframe.
<Dialog
  open={open}
  title="Make this the lead?"
  closeLabel="Close"
  onClose={cancel}
  error={failed ? <><b>The lead was not changed.</b> Nothing on the page has changed.</> : undefined}
  actions={<>
    <Button variant="outline" onClick={cancel}>Cancel</Button>
    <Button variant="primary" size="medium" autoFocus onClick={makeLead}>{failed ? 'Try Again' : 'Make Lead'}</Button>
  </>}
>
  <Facts layout="table" items={[
    { label: 'New lead', value: 'Botswana Adventure with Victoria Falls' },
    { label: 'Lead now', value: 'Botswana Adventure' },
  ]} />
</Dialog>
```

### Known gaps

- **The dialog's title is the serif Page title,** chosen 2026-11-27 (specimen 02, decision 4).
- **Its padding (40 px), its shadow, and the shade behind it** were chosen 2026-11-27 (specimen 05). The shade has no source at all.
- **No working state** while the action runs. The approved cut leaves the working state of a button out. Until it is decided, a screen can set its buttons `unavailable`.
- **A press on the shade does not close the dialog.** The wireframe offers Cancel, Close and Esc only.
- **The close button's hover tip is the browser's own** (Button's `title`, 2026-12-08). It shows for a pointer only. See Button's known gaps.
- **When no control is marked `autoFocus`, focus opens on the close button,** as it did on the word "Close". That was not changed.
- **Opening and closing is instant.** Movement is left to the motion phase.
- **Dialog/Confirm is not used by spec 002:** the lead now changes without a question, with Undo in a Notice. The variant is kept.
- **The kit draws no dialog.** It gives the corner (16), and a time for dialogs (320 ms). The rest is as chosen on 2026-11-27.
- **Which secondary look Cancel uses** (Outline here) is the page's choice.
- **The size of the main button is the page's too:** the Dialog draws what `actions` holds and cannot stop a 44 px Primary beside a 34 px Cancel. The rule since 2026-12-17 is the medium size (spec 007, row C2).
- **TEMPORARY values used:** the two stand-in fonts, and the Button's durations and easing.
