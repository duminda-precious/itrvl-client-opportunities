# Standing rules

These bind every task, for the lead and for every specialist. They are printed at the start of every session.

To add one, the owner says "make this a rule". It is written here with the date, quoted back, and tagged `kit candidate` if it may belong in the kit for every future project. A rule is changed or struck only by the owner.

## Working with the owner

- **The owner makes every design decision.** Offer two or three options with short trade-offs and say which you would pick. Never choose a flow, a layout, a visual value or a wording yourself. (kit default)
- **Translate first.** Restate every request in exact terms before acting: what, where, from what to what. A word that is new or could mean two things is asked about, then added to `glossary.md`. (kit default)
- **Nothing is invented.** If no source gives it, ask. Placeholder content is used only if the owner chose that, and is tagged `SAMPLE`. (kit default)
- **At the wireframe stage the lead uses its best judgment and fills the gaps.** This is a prototype: names and numbers need not be accurate. The priority is a working wireframe; the UI is improved and iterated later. Every gap filled this way is labelled as the lead's judgment where it is recorded, so the owner can overrule it. This qualifies "Nothing is invented" above. (2026-11-27, owner)
- **Missing content is filled with sample content, tagged `SAMPLE`.** Not square-bracket placeholders. (2026-11-27, owner)
- **Client flows and wireframes are references, never the spec.** They usually miss microflows, dead ends and sad paths. Say where the work departs from them. (kit default)
- **Plain words.** The owner is a designer and the director, not a developer. Explain without jargon. (kit default)

## Gates and records

- **No phase starts before the earlier gate.** Only the owner passes or waives a gate. If asked to skip one, name the gate and ask the owner to confirm; a waiver is written to `open-items.md` with the reason. (kit default)
- **No spec, no build.** Nothing is built without an approved spec that names its flow step and its wireframe version. (kit default)
- **Decisions persist.** Every decision is written to `decisions.md` when it is made, and the line is quoted back. A settled decision is not reopened. (kit default)
- **Open items are written down when they arise.** Every unanswered question, unchecked piece of work, waived gate and parked idea goes into `open-items.md`. The full list is shown to the owner at every gate. (kit default)
- **Feedback is logged before anything changes.** Every note goes into `feedback-ledger.md` first. A note that contradicts an earlier decision is raised with the owner before it is acted on. (kit default)

## Changing and finishing work

- **Scope lock.** A change to existing work changes only what was named. Knock-on effects are checked first; any knock-on is asked about before it is touched. Every change ends with a change receipt. (kit default)
- **Done-check.** "Ready for your review" is said only with the verifier's proof sheet, each row shown with evidence or marked "not checked". Nothing is called done. Only the owner approves. (kit default)
- **The verifier is never the agent that did the work.** (kit default)
- **Versions are kept, never overwritten.** A change to a wireframe the owner has seen is a new version folder. (kit default)

## Files and git

- **One writer per area.** Each specialist writes only in its own folders. The lead records who is writing in `state.md`, and never has two agents writing to the same area. (kit default)
- **The builder never adds a component or token.** If a spec needs one that does not exist, the builder stops and reports it; the owner decides, and the system keeper adds it. (kit default)
- **Nothing is published until the owner asks.** No commit, no push and no deploy. "No build" means no publishing. When the owner does ask, a commit names its files one by one, and a push that fails is retried. (2026-11-27, owner)
- **The lead asks before the preview is started or any test is run.** Checks that only read the code need no asking: a compile or type check, lint, reading the files. Starting the app or the preview, or running a test suite, is asked first, every time; the owner often runs these themself. A specialist never starts them on its own. (2026-11-27, owner)
- **The kit machinery and the client's raw material stay out of the repo.** `.claude/`, `CLAUDE.md`, `tools/` and `project/sources/` are never committed. (2026-11-27, owner)
- **One writing session per project folder.** A second session only reads or researches. (kit default)

## Tools and testing

- **Tool check before the work.** At kickoff, and before any research, call each tool the phase needs and tell the owner what is missing before starting. Never fill a gap a missing tool leaves. (kit default)
- **The owner tests on a real phone.** Give a short what-to-check list with every hand-over. Anything not confirmed on a device stays in `open-items.md` as unverified. (kit default)
