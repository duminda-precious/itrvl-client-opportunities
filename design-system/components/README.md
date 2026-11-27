# Components

One folder per component, named from big to small: `Button/`, `Field/`, `ListRow/`.

Each folder holds:

- the component itself;
- its styles, using tokens only;
- a `README.md` documenting it: when to use it, its variants and sizes, its states, its accessibility (role, keyboard, focus, touch target), do and don't, and its known gaps.

## What every component has

- **States,** as they apply: default, pressed or hover, focus, disabled, loading, error, empty.
- **A visible focus state,** and a touch target of at least `--target-min`.
- **No raw values.** Colour, size, spacing and duration come from `tokens.css`.

## Adding one

A component is added because a spec needs it and the owner has agreed, never in advance. The proposal names the problem, the existing components that almost fit, and why they are not enough.

## What exists

Built in phase 5 for wireframe version 2. `all-components.html` in this folder shows every one with its states; open it by double-click.

| Folder | What it is | Named variants |
|---|---|---|
| `Button/` | A button, or a link that leaves the page | `Button/Primary`, `Button/Soft`, `Button/Outline`, `Button/Text`; unavailable |
| `Tabs/` | The sections of the client page | `Tabs/Tab/Default`, `Tabs/Tab/Current` |
| `OpportunityRow/` | One opportunity in the narrow list, and the list that holds the rows | `OpportunityRow/Default`, `/Showing`, `/Past`, `/Empty` |
| `Group/` | A heading with a count that can fold and unfold | `Group/Fixed`, `Group/Foldable` |
| `ItineraryCard/` | The lead itinerary, in full | `ItineraryCard/Lead` |
| `ItineraryRow/` | Another itinerary as a short row with an "All facts" fold, and the list that lines the rows up | `ItineraryRow/Active`, `/Inactive`, `/NewCopy` |
| `Label/` | A word that says where something stands | `Label/Lead`, `/Active`, `/Inactive`, `/Current`, `/Past`, `/Showing`, `/NewCopy` |
| `Status/` | A booking status: a dot plus the word | `Status/Plain`, `Status/Pill`; four tones |
| `Menu/` | The "More" menu and the agent picker | `Menu/Actions`, `Menu/Pick`; `Menu/Item/Default`, `/Unavailable`, `/Current` |
| `Dialog/` | A small window over the page, with its `ChoiceList` part | `Dialog/Confirm`, `/Failed`, `/Create`, `/ChooseLead` |
| `Field/` | A labelled place to type or choose | `Field/Text/Medium`, `Field/Text/Large`, `Field/Select`, `Field/ReadOnly`; error, disabled |
| `Notice/` | A message that something was done, with Undo | `Notice/Fixed`, `Notice/Inline` |
| `Skeleton/` | A loading block | `Skeleton/Row`, `Skeleton/Panel` |
| `EmptyState/` | Nothing here yet, and how to start | `EmptyState/Block`, `EmptyState/Slim` |
| `FailedState/` | Could not load, with Try Again | one |
| `KeptRoom/` | A dashed box that keeps room for what is not designed yet | one |
| `Facts/` | A list of names and values; a part of the card, the row and the dialog | `Facts/Line`, `/Inline`, `/Rows`, `/Table` |

Class names in the style files start with `ds-`. The words on every control are passed in, never written inside a component, so wording can change without touching the system.
