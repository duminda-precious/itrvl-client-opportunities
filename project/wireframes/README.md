# Wireframes

Low-fidelity wireframes of the MVP flows, as plain HTML pages. They show layout, order and wording, not visual style: no brand colours, no final type.

## Versions

- One folder per version: `v1`, `v2`, `v3`.
- **A version is never edited once the owner has seen it.** A change, or a new direction, is a new folder. This keeps every earlier version to go back to.
- Each version holds one page per screen, numbered in the order of the flow and named for the screen: `01-sign-in.html`, `02-home.html`. The side-by-side page lists them in that order and opens on the first.
- Each version has a `notes.md`: what this version is trying, how it differs from the others, and its trade-offs.
- The flow designer offers two or three versions and never picks between them.

## Seeing them side by side

Run `node tools/wireframe-index.mjs`. It writes `index.html` in this folder, showing every version next to the others.

## The gate

The owner picks a version, or asks for another. The pick is written to `project/decisions.md`. That is the Direction gate. A spec's `Wireframe:` line then names the page it builds, for example `v2/01-sign-in.html`.
