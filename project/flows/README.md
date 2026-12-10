# Flows

The whole flow of the product, mapped by the flow designer. Client flows and wireframes are references for this map, never the map itself: they usually miss microflows, dead ends and sad paths.

## The files

- **One flow map per journey,** as a Mermaid flowchart in a Markdown file: `01-sign-in.md`, `02-book-a-stay.md`. Steps are numbered within the file (1.1, 1.2…), and those numbers are what a spec's `Flow step:` line refers to.
- **`mvp-cut.md`:** which steps are in the MVP and which are out, each with the reason, set against the deadline in the brief. The flow designer proposes the cut; the owner decides it.
- **`differences.md`:** every place the map departs from what the client supplied, and why.

## What every flow map marks

- **The happy path:** the route when everything goes right.
- **Sad paths:** what happens when something goes wrong (a wrong password, no connection, a declined payment).
- **Dead ends:** places a person could get stuck with no way forward or back. Each one is either given a way out or listed as an open item.
- **Microflows:** the small flows around the main one: errors, empty states, loading, stale data, permissions.

A step nobody has described is not guessed. It is marked `unknown` in the map and goes to the owner as a question.

## The gate

The owner approves the flow maps and the MVP cut together. That is the Flow gate.
