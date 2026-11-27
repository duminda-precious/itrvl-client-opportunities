# Design system

The tokens and components every screen is built from. The system keeper is the only agent that writes here; the builder uses what is here and never adds to it.

## What is here

- `tokens.css`: colour, type, spacing, shape, elevation, layer, size and motion values, as CSS custom properties. The app loads it once, in `app/src/main.tsx`. Each line says where its value comes from.
- `components/`: the components, one folder each, with their states and their documentation. `components/all-components.html` shows every one of them with its states; open it by double-click.
- `specimens/`: pages showing the options for each visual choice, for the owner to pick from. Start at `specimens/index.html`; open it by double-click. No server is needed.

The app imports from here as `@ds`, for example `import '@ds/tokens.css'` and `import { Button } from '@ds/components/Button/Button.tsx'`.

## Where the values come from

- **The short style sheet** (`project/sources/duminda-handoff/3 Style sheet for Claude.md`) is followed wherever it gives a value. Those values carry no tag.
- **The full style sheet** and **today's screens** are used only where the short sheet says nothing. Each such value was shown to the owner as a choice and accepted on 2026-11-27.
- **Wireframe version 2** gives a few sizes (the width of a dialog, the heights of the loading blocks). Its look is never used.
- **The fonts are stand-ins.** Athelas and Atyp Display are licensed and no files were supplied, so `--font-family-title` is Georgia and `--font-family-body` is the computer's own interface font. Swapping the two tokens swaps the fonts everywhere.

## Rules

- **Tokens only.** A screen or a component never holds a raw colour, size, spacing or duration. If a value is missing, it is added here first.
- **`TEMPORARY` means not yet chosen.** The tag is removed when the owner's choice is in `project/decisions.md`. Six values carry it now: the two font families (stand-ins) and the four motion values (until the motion phase).
- **Every visual value is the owner's choice.** Options are shown as specimens; nothing is picked for the owner.
- **A change here reaches every screen.** Before a token or component that screens already use is changed, everything that uses it is listed and the owner is asked.
- **Known gaps are written on the component's own page:** a missing variant, a contrast figure below the minimum, a sample that was not compiled.
- **Contrast is measured, not estimated.** The figures are on specimen 01 and on each component's page.

## What the owner chose on 2026-11-27

All 14 choices on `specimens/index.html` were accepted as suggested (`project/decisions.md`). The specimen pages are kept as a record, with the chosen option marked.

- **Two values are not the sheet's own,** because the sheet's failed contrast as the sheet uses them:
  - Muted text, `--color-text-secondary`: #76695C, in place of the sheet's Text muted #928272. Measured 5.32 : 1 on Paper, 4.95 : 1 on Page, 4.53 : 1 on Sand 80 (the sheet's value: 3.71, 3.45, 3.16; small text needs 4.5).
  - The edge of a field, `--color-border-field`: the sheet's Text muted #928272, in place of the sheet's Sand 40 #D3C7BC. Measured 3.71 : 1 on Paper, 3.45 : 1 on Page (the sheet's value: 1.66, 1.54; an edge needs 3).
- **The other 12 stay as drawn:** trip names in the serif at 19 / 400; group headings sans 14 / 500 with a dark green count badge, and a dialog's title serif 24; the sheet's green-soft tag for Lead and Showing, sand pills for the rest; the showing row as a word, a Sand 80 fill and a dark green edge; status dots Quoted amber, Confirmed green, Cancelled sand; tabs as words with a dark green line; the notice as Paper with a line and a shadow; the values the short sheet does not give, as on specimen 05; Title Case on buttons and tabs; dates as "12 Mar 2027"; money as "$12,450"; value and button text 14 / 500.
- **The sheet's #928272 is still used** for the words of an unavailable control (`--color-text-disabled`), as drawn on specimen 05: 3.16 : 1 on Sand 80, 3.71 : 1 on Paper. An unavailable control is exempt from the contrast rule, and its reason is always written beside it in the text colour.
- **Later the same day** the owner settled ten more points. Two changed this folder: the dashed "kept room" box has a faint edge of its own (`--color-border-kept-room`, the sheet's Sand 40 #D3C7BC: 1.66 : 1 on Paper, 1.54 : 1 on Page, decoration only), and the page layout sizes of wireframe version 2 were added as tokens.

## Token groups

| Group | Names | Note |
|---|---|---|
| Brand and neutral colour | `--color-page`, `--color-paper`, `--color-sand-80`, `--color-sand-40`, `--color-line`, `--color-green`, `--color-green-hover`, `--color-green-soft`, `--color-ink`, `--color-ink-muted`, `--color-available`, `--color-on-request`, `--color-danger`, `--color-orange`, `--color-not-available` | The sheet's own names. Components do not use these directly. |
| Surface colour | `--color-surface-page`, `--color-surface`, `--color-surface-raised`, `--color-surface-fill`, `--color-surface-hover`, `--color-surface-selected`, `--color-surface-disabled`, `--color-scrim` | What a thing sits on. |
| Semantic colour | `--color-text`, `--color-text-secondary`, `--color-text-disabled`, `--color-border`, `--color-border-field`, `--color-border-kept-room`, `--color-action`, `--color-action-hover`, `--color-action-soft`, `--color-on-action`, `--color-selected`, `--color-focus`, `--color-error`, `--color-success`, `--color-status-*` | What a colour is for. Components use these. |
| Type | `--font-family-*`, `--font-weight-*`, `--font-size-*`, `--letter-spacing-*`, `--line-height-*` | The six roles of the sheet: title, name, body, value, caption, label. |
| Spacing | `--space-1` to `--space-7`, `--space-10` | 4, 8, 12 inside components; 16 to 28 between them; 40 for a dialog's padding. |
| Shape | `--radius-small`, `--radius-medium`, `--radius-large`, `--radius-full`, `--border-width`, `--border-width-strong`, `--focus-width`, `--focus-offset` | 8, 12, 16 and fully rounded. |
| Elevation | `--shadow-none`, `--shadow-raised` | Shadows only on things that float. |
| Layers | `--layer-menu`, `--layer-notice` | The dialog uses the browser's own top layer. |
| Sizes | `--target-min`, `--size-control`, `--size-photo`, `--ratio-photo`, `--size-menu-min`, `--size-dialog`, `--size-notice-max`, `--size-skeleton-row`, `--size-skeleton-panel` | The sizes of parts. |
| Page layout | `--layout-page-width` (1440), `--layout-page-gutter` (60), `--layout-list-column` (360), `--layout-kept-room-column` (230) | The sizes of the client page in wireframe version 2, for the page shell. Added 2026-11-27 with the owner's agreement. The gap between the two panes is `--space-7`; between the lead card and the kept room, `--space-4`. |
| Motion | `--duration-quick`, `--duration-standard`, `--duration-slow`, `--easing-standard` | All `TEMPORARY` until the motion phase. |
