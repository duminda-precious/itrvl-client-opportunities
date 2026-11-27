## Component: Notice

### Description

A short message that something was done, with one way back. It appears at the bottom left of the window after an action: an itinerary made inactive, the lead changed, the Assigned Agent changed, an opportunity deleted, a copy added. The one action is usually "Undo".

Use a Notice when nothing needs answering. Use a Dialog when a question must be answered first.

Files: `Notice.tsx`, `Notice.css`. The action is a Button/Text.

### Variants

| Variant | Use when |
|---|---|
| `Notice/Fixed` | On a screen: fixed to the bottom left of the window. |
| `Notice/Inline` | In the flow of a page, for a specimen or a document. `inline`. |

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `children` | node | required | What was done, in one sentence. |
| `actionLabel` | string | none | The words on the action: "Undo". Left out, there is no action. |
| `onAction` | function | none | Called when the action is pressed. |
| `actionHref` | string | none | Given, the action is a link ("Open Copy"). |
| `inline` | boolean | `false` | Notice/Inline. |

### States

| State | Visual | Behavior |
|---|---|---|
| Shown | Paper, 1 px line, 12 radius, a shadow. The message, then the action. | Read by a screen reader when it appears; focus does not move. |
| Action hover, focus | As Button/Text. | |
| Gone | Nothing. | The screen removes it. |

### Accessibility

- **Role:** `status`, so the message is read politely without taking focus away from what the person was doing.
- **Keyboard:** the action is a button or link and is reached with Tab. See known gaps.
- **Touch target:** the action is 44 px tall.
- **Contrast, measured:** text on Paper 20.24 : 1; the action, dark green on Paper 13.34 : 1.

### Do and don't

| Do | Don't |
|---|---|
| Name the thing that changed ("Botswana Adventure, shorter stay is now inactive."). | Use it for a failure: a failure is shown where it happened. |
| Offer one action. | Stack several notices. Show the latest. |
| Keep the action's word the same as the action it reverses or opens. | Put the only way to undo a destructive action in a notice that vanishes quickly. |

### Code example

```tsx
import { Notice } from '@ds/components/Notice/Notice.tsx'

// SAMPLE wording, from the wireframe.
<Notice actionLabel="Undo" onAction={undo}>
  <b>Botswana Adventure, shorter stay</b> is now inactive.
</Notice>
```

### Known gaps

- **The look was chosen 2026-11-27** (specimen 04, decision 9).
- **How long it stays is not decided.** The wireframe does not say, and the component has no timer: the screen removes it. A person using a keyboard or a screen reader needs time to reach Undo.
- **It cannot be closed by hand.** The wireframe draws no close control.
- **Reaching it by keyboard:** it sits at the end of the page, so Tab reaches it last. No shortcut to it is built.
- **It appears and goes at once.** Movement is left to the motion phase.
- **Where it sits (bottom left) is a wireframe judgment** the owner can overrule.
- **TEMPORARY values used:** `--font-family-body` (a stand-in font), and the Button's duration and easing. The rest were chosen on 2026-11-27.
