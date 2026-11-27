## Component: FailedState

### Description

Says that something could not be loaded and offers one way to try again. Version 2 uses it in the list's place when the opportunities fail to load.

For an action that fails inside a dialog, use the Dialog's `error`, not this.

Files: `FailedState.tsx`, `FailedState.css`.

### Variants

One.

### Props

| Property | Type | Default | Description |
|---|---|---|---|
| `title` | string | required | What could not be done. |
| `children` | node | none | What still works, or what to do. |
| `actions` | node | required | The Button that tries again. |

### States

One state. Its button has its own.

### Accessibility

- **Role:** `alert`, so the message is read as soon as it appears.
- **Keyboard:** Tab reaches the button.
- **Not colour alone:** the title says what failed. The Danger edge only marks it.
- **Contrast, measured:** text on Paper 20.24 : 1; the Danger edge against Paper 4.87 : 1, against Page 4.53 : 1.

### Do and don't

| Do | Don't |
|---|---|
| Say what failed and what still works. | Say only "Something went wrong". |
| Offer one clear way to try again. | Use it for an empty result: that is EmptyState. |

### Code example

```tsx
import { FailedState } from '@ds/components/FailedState/FailedState.tsx'
import { Button } from '@ds/components/Button/Button.tsx'

// SAMPLE wording, from the wireframe.
<FailedState
  title="The opportunities could not be loaded."
  actions={<Button variant="primary" onClick={loadAgain}>Try Again</Button>}
>
  The client's name, email and the Client Details tab still work.
</FailedState>
```

### Known gaps

- **The look has no source.** It is built from Paper, the 1 px line, 12 radius and a 2 px Danger edge. Say if it should be shown as a choice.
- **What it shows while trying again** is not built: the wireframe goes back to the loading blocks.
- **TEMPORARY values used:** `--font-family-body` (a stand-in font). The rest were chosen on 2026-11-27.
