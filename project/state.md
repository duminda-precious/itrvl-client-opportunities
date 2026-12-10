Project phase: 7 Feedback
Phases in use: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11
Writing now: nobody

# Project state

The three lines above are read by the tools. Keep each on one line and keep its label as it is.

- **Project phase** is one of: 0 Kickoff · 1 Intake · 2 Research · 3 Flows · 4 Direction · 5 Foundations · 6 Build · 7 Feedback · 8 Scale-up · 9 Motion · 10 Handover · 11 Retro.
- **Phases in use** is chosen by the owner at kickoff. A phase left out is skipped, and its gate is not asked for.
- **Writing now** names the one agent that is writing and its area, for example `builder: app/`. It is `nobody` when no agent is writing. Two agents never write to the same area at once.

## Gates

Only the owner passes or waives a gate. Status is `open`, `passed` or `waived`. A waived gate also gets a line in `open-items.md` with the owner's reason.

| Gate | Status | Date | Note |
|---|---|---|---|
| Sources | passed | 2026-11-27 | owner confirmed the sources list, the tool check and the phases in use |
| Brief | passed | 2026-11-27 | gate check clean; owner confirmed. Blanks 4, 5, 6, 10, 11 filled by the lead's judgment on the owner's instruction |
| Research | passed | 2026-11-27 | owner carried forward 01 option D as B, 02 option A, 03 option B; closing and O-21 to O-27 go to Flows |
| Flow | passed | 2026-11-27 | owner approved maps 00 to 07, the 26 picks and the MVP cut as proposed |
| Direction | passed | 2026-11-27 | owner picked v2, list and detail side by side (`project/wireframes/v2/`) |
| Foundations | passed | 2026-11-27 | owner approved the tokens and base components; six tokens stay `TEMPORARY` (two font stand-ins, four motion values) |
| Feedback | open | | round 2 arrived 2026-12-03: the client's message and the 1 December meeting; 17 notes logged, none decided |
| Scale-up | open | | |
| Motion | open | | |
| Handover | open | | |

What each gate closes:

- **Sources** (phase 0): the owner confirms the list of what was supplied, and which phases this project uses.
- **Brief** (phase 1): every required blank in `brief.md` is filled with a source, or waived.
- **Research** (phase 2): the owner marks which findings carry forward.
- **Flow** (phase 3): the owner approves the flow map and the MVP cut.
- **Direction** (phase 4): the owner picks a wireframe version.
- **Foundations** (phase 5): the owner approves the tokens and base components.
- **Feedback** (phase 7): the owner closes the round.
- **Scale-up** (phase 8): the owner approves the design system documentation.
- **Motion** (phase 9): the owner approves the motion.
- **Handover** (phase 10): the owner signs off the handover.

Phase 6 (Build) has no project gate. Each spec has its own: see `specs/_template.md`.
