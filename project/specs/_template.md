Status: draft
Flow step:
Wireframe:

# Spec NNN: short name

Copy this file to `NNN-short-name.md` (001, 002…) for each build step. One spec is one small piece of work: usually one screen, or one state of a screen.

The three lines at the top are read by the tools. Keep each on one line.

- **Status** is one of: `draft` (being written) · `approved` (the owner said yes; it may be built) · `built` (the builder has finished) · `verified` (the verifier's proof sheet is attached) · `accepted` (the owner approved the result).
- **Flow step:** the step in `flows/` this spec builds, by its number and name.
- **Wireframe:** the approved wireframe page, for example `v2/01-sign-in.html`.

**The spec gate:** nothing is built from this file until `node tools/gate-check.mjs spec <this file>` passes. That needs status `approved`, a flow step and a wireframe. No spec, no build.

## What to build

In plain words: what the person sees and can do.

## Components used

Each design-system component this needs. A component or token that does not exist yet is listed here as **missing**, and the owner decides before the build starts.

## Copy

Every word on the screen, as reviewed.

## States and edge cases

Loading, empty, error, and the sad paths and dead ends from the flow that touch this screen.

## Out of scope

What this spec deliberately leaves alone.

## Done looks like

How the owner and the verifier can tell it is right.

## Proof sheet

Added by the lead from the verifier's report once the build is checked.
