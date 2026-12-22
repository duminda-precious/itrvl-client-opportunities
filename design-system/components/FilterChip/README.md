## Component: FilterChip

Added 2026-12-22 for spec 008, section 6 (the changelog as cards, with filters). The owner agreed to it that day by approving spec 008, whose "Components used" names it as missing (`project/decisions.md`, 2026-12-22: "The changelog gets filter chips at the top: pressing one shows only that kind of entry").

**The row is one line that scrolls sideways.** The owner changed it on 2026-12-22 (ledger F-88: "Can we make it a single-line horizontal scroll?"; spec 008, 6d). As first built that day it wrapped on to more lines.

### Why it was added

- **The problem:** spec 008 puts a row of chips under the "Changelog" heading: All, To Do, Created, Edited, Proposals, Confirmed, Payments, Other. One is on at a time; pressing one shows only that kind of entry, and pressing the one that is on goes back to All. The eight chips are 598 px wide together and the panel is 338 px wide inside, so they stand on one line that scrolls sideways, and the row must make it plain that there is more (6d). One chip carries a number.
- **What almost fits:**

  | Component | What is shared | Why it is not enough |
  |---|---|---|
  | `SegmentedControl` | The "on" look: dark green with white words, 32 px, 12 / 500. A group of buttons with `aria-pressed`. | Made for two to four choices in one white pill that is in view whole; eight choices are wider than 338 px, and its pill does not scroll. Its current choice cannot be pressed off: it calls nothing. It has no number. |
  | `Button/Outline` | The "off" look: a round white button with a Sand 40 edge. `aria-pressed` is passed through. | No "on" look: its page lists "No 'on' look for a toggle" under known gaps. No number. |
  | `Tag` | A small pill; `Tag/Solid` is dark green with white words. | Not a control: a `span` with no role, no keyboard, no focus, no press area. |
  | `Tabs` | One current choice in a row. | Links that move between pages, with a line under the current one. |
  | `Menu/Pick` | One choice out of several. | Hides the choices behind a button; the spec wants every kind in sight. |

- **The proposal:** a chip of its own with the two looks the spec names, "On: dark green with white words, as the segmented control's current choice; off: white with the kit's chip edge", and a small row to hold the chips. By adding only: no existing component, variant or token was touched, and no token was added.

### Description

One chip in a row of filters. It is a real button that says whether it is on. It is a toggle, not a radio button: the chip keeps no state and calls `onClick` on every press, on or off, so the page can turn the chip that is on off again. `FilterChipGroup` is the row: a named group that sets the chips on one line, scrolls sideways when they are wider than its place, and fades a chip that is cut off by one of its ends.

Use a FilterChip to show a part of a list that is already on the page, at once, with no Save. Use a SegmentedControl for two to four views of one thing where one is always current. Use a Button for an action.

Files: `FilterChip.tsx` (both parts), `FilterChip.css`.

```tsx
import { FilterChip, FilterChipGroup } from '@ds/components/FilterChip/FilterChip.tsx'
```

### Variants

| Variant | Drawn | Use when |
|---|---|---|
| `FilterChip/Off` (`on={false}`) | 32 px tall, fully round. Paper fill, a 1 px Sand 40 edge, words 12 / 500 in the text colour, 10 px at each side. Never narrower than 44 px. | A kind of entry that is not being shown alone. |
| `FilterChip/On` (`on={true}`) | The same size. Dark green fill and edge, white words: the SegmentedControl's current choice. | The kind that is showing. |
| With a number (`count`) | After the words, 8 px on, the kit's count badge: 20 px tall, at least 20 wide, 11 / 600. Off: dark green with a white number. On: white with a dark green number. The badge stands 6 px from the chip's end, as far as from its top and bottom. | The chip stands for things that are counted: To Do (spec 008, 6c). |
| `FilterChipGroup` | The chips on one line from the left, 6 px between two chips. As wide as its place. When the chips are wider than that the row scrolls sideways, with no scroll bar, and a chip cut off by an end fades out there. | Always: chips are never put on a page without it. |

One size, one line. The row takes 32 px of the page's height; see "The row" below for the room round it.

### Props

**FilterChip**

| Property | Type | Default | Description |
|---|---|---|---|
| `children` | node | required | The words: one or two, passed in. They stay on one line. |
| `on` | boolean | required | `true` draws FilterChip/On and sets `aria-pressed="true"`; `false` draws FilterChip/Off and sets `aria-pressed="false"`. |
| `count` | number | none | A number after the words, in the badge. Left out, no badge. `0` is drawn as 0. |
| `countLabel` | string | none | What a screen reader hears in place of the bare number, after the words: "To Do, 1 thing to do". Left out, it hears "To Do, 1". |
| `onClick` | `(event) => void` | none | Called on every press, whether the chip is on or off. The page changes `on`. |
| `ref` | `Ref<HTMLButtonElement>` | none | The button itself, so the page can move keyboard focus to it: `ref.current?.focus()` (spec 008, 6f). |
| `className` | string | none | |

**FilterChipGroup**

| Property | Type | Default | Description |
|---|---|---|---|
| `label` | string | required | What the chips filter, for a screen reader. Not shown. |
| `children` | node | required | The FilterChips, in reading order. |
| `className` | string | none | For the page to place the row, and to say how far the row runs out past its place: see "The row". |

### The row

**What it does**

- **One line, never wrapped.** When the chips fit, nothing scrolls and nothing fades.
- **No scroll bar is drawn.** What says "there is more" is the fade: **a chip that is cut off by an end of the row fades out towards that end,** over 24 px at the most and never over more than is in view of it. A chip that is wholly in view never fades, at either end, at rest or while the row moves. An end with nothing beyond it has no fade. A chip counts as cut off when one px or more of it is out of sight.
- **It moves** by touch; by a trackpad; by the left and right arrow keys while a chip has keyboard focus (the browser's own doing, 40 px a press in Chrome); and by an ordinary mouse wheel turned over the row, since a mouse has no sideways wheel.
- **The wheel is taken only while the row can still move that way.** While it is taken, nothing behind the row moves. When the row is at its end, the wheel is left alone and does what it does anywhere else on the page. With Ctrl held, which is the browser's zoom (and a pinch on a trackpad), it is never taken.
- **A chip that is pressed, or takes keyboard focus, comes wholly into view,** 24 px clear of each end of the row, so it is clear of the fade, its focus ring is whole, and 18 px of the next chip show. The first and the last chip stop where the row stops. Only the row moves: the component sets the row's own position and does not use `scrollIntoView`, which can move a panel and the page as well. The same happens when the page puts the focus on a chip itself, with `ref.current?.focus({ preventScroll: true })` too.
- **Otherwise the row never moves by itself.** It does not move when the chip that is on changes without a press, and it does not go back to its start by itself.
- **It goes there at once.** No movement was built: movement is left to the motion phase, and with reduced motion there is none either way.

**How much room it takes, and what the page must allow for**

A box that scrolls cuts off whatever reaches outside it. Two things reach outside a chip: its press area, 6 px above and below, and its focus ring, 4 px on every side. So the row's box keeps that room inside itself and takes it back outside:

| | In the page's layout | The box itself |
|---|---|---|
| Height | **32 px** | 44 px: it lies 6 px over the space above the row and 6 px over the space below it |
| Width | its place | 4 px past its place at each end, or as far as the page says (below) |

- **Keep 6 px clear above and below the row,** and 12 px between the row and another small control whose own press area reaches out (a 32 px button reaches 6 px). These are the same figures as before the row scrolled. In the changelog panel the heading row is 14 px above.
- **Keep 4 px clear at each end,** inside anything round the row that cuts off what reaches outside it. The changelog panel has 14 px.
- The first chip stands exactly where the row's place begins, so it lines up with a heading above it, whatever the box does.

**Letting the row run out to the edge of its container**

Set one of two properties, on the row (through `className`) or on anything round it, to the distance from the row's place to that edge:

| Property | What it does |
|---|---|
| `--ds-filter-chips-run-end` | The box runs that far past the row's place at the end (the right), so chips going out of sight run to the container's edge. The last chip still stops where the row's place ends. |
| `--ds-filter-chips-run-start` | The same at the start (the left). The first chip still stands where the row's place begins. |

Left out, each is the 4 px a focus ring takes. Spec 008, 6d asks for the end only: "the row runs to the panel's right edge".

**What the builder writes in the app** (the changelog, `app/src/screens/ClientPage/`):

```css
.cp-changelog__chips {
  flex: none;
  /* The row runs out to the panel's right edge: the panel's padding. */
  --ds-filter-chips-run-end: var(--space-3-5);
}
```

The `<FilterChipGroup>` and its chips in `Changelog.tsx` stay as they are. Two things are the page's to decide, because the row never moves by itself:

- **Another opportunity starts at the row's start** (6d): give the row `key={opportunityId}`, as the history under it has, so it is made afresh; or the row keeps the place it had.
- **When the filter goes back to All without a press** (6f): the page already puts the focus on the All chip when focus is free, and the row then brings it into view. When the page leaves focus where it is, the row stays where it was.

### States

| State | Visual | Behavior |
|---|---|---|
| Off | Paper, Sand 40 edge, words in the text colour. | |
| Off, hover | A Sand 80 fill, as an outlined button under the pointer. Edge and words as they were. | |
| Off, pressed | The same as hover. | `onClick` is called on release. |
| Off, focus | A 2 px dark green outline, 2 px out. | Keyboard focus only. |
| On | Dark green fill and edge, white words. | A screen reader says "pressed". |
| On, hover and pressed | The fill and edge turn to the kit's hover of dark green, #1C454B. No lift and no shadow: a chip sits on the page. | A press turns it off if the page says so, so it answers the pointer. |
| On, focus | The same outline, 2 px out, so 2 px of the surface show between the dark chip and the ring. | |
| With a number, off | The badge is dark green with a white number; on hover it does not change. | |
| With a number, on | The badge is white with a dark green number, on hover too. | |
| Disabled | Not built. A chip with no entries is not shown (spec 008, 6c). | |
| Loading, error, empty | Not built; nothing asks for them. A row with no chips draws nothing. | |

| The row, the chips fit | One line. No fade. | Nothing scrolls; the wheel is never taken. |
| The row, at its start with more beyond | No fade at the start. The chip cut off at the end fades. | Moves towards the end only. |
| The row, in the middle | A chip cut off at each end fades. | Moves both ways. |
| The row, at its end | The chip cut off at the start fades. No fade at the end. | Moves towards the start only. |

The colours change over `--duration-standard`; nothing moves. With reduced motion they change at once. The row moves at once, with or without reduced motion.

### Accessibility

- **Role:** each chip is a `button` with `aria-pressed`: a toggle button. The row is a `group` named by `label`. The row is not a stop for the Tab key: some browsers make any box that scrolls a stop of its own, so it carries `tabindex="-1"`. Every chip is a stop already.
- **Screen reader:** "To Do, 1, toggle button, not pressed" (the exact words vary by screen reader). The drawn badge is hidden from it and the number is given in words kept for it, after a comma, so it is said once and never runs into the words. With `countLabel` the number is replaced by those words. The chip does not say how many entries now show: the page says that in a status line of its own (spec 008, "States and edge cases").
- **Keyboard:** Tab moves from chip to chip in reading order, and each chip comes wholly into view as it takes the focus; Enter or Space presses one. The left and right arrow keys move the row without moving the focus. The chip takes a `ref`, so the page can put the focus on a chip. With the Tab key the browser brings a chip that was wholly out of sight to the middle of the row before the component looks, so the row can move further than the least it takes; the chip is wholly in view either way.
- **Focus:** the system's ring, 2 px dark green, 2 px out. It reaches 4 px beyond the chip; with 6 px between chips it stays 2 px clear of the next one. The row keeps 4 px inside its box at each end and 6 px above and below, so the ring is never cut off. Seen whole on the last chip at the row's end, in Chrome.
- **A chip under the fade is lighter than the contrast figures below.** That is the fade's purpose, and it lies only over a chip that is cut off. A chip that is pressed or focused is brought clear of it.
- **Not colour alone:** on and off differ by a dark filled shape against a white outlined one (13.34 : 1 between the two fills), and by `aria-pressed`.
- **Touch target, and how neighbours are kept apart.** The standing rule is an area of at least `--target-min`, 44 px, that answers a press. The chip is drawn 32 px tall and its press area reaches 6 px above and below it, 44 px in all, and is exactly as wide as the chip.
  - **Sideways** the area does not reach out at all, because a chip is never drawn narrower than 44 px (only a word as short as "All" needs that; it is drawn 44 px wide where its words alone would make it 36). The 6 px between two chips answer to neither.
  - **Above and below** there is no other line of chips. The row's box is 44 px tall, so the areas are whole inside it and are not cut off.
  - **The real press area:** the chip's width by 44 px. Measured in a headless browser on the components page: every area 44 px tall and as wide as its chip, no two overlapping. A chip that is cut off by the row's end can be pressed on the part of it that is in view.
  - **Above and below the row** the area reaches 6 px outside the row's place in the layout. Keep 12 px clear between the row and another small control that reaches out too (a 32 px button reaches 6 px), or 6 px from one that does not. In the changelog panel the heading row is 14 px above.
- **Contrast, worked out from the token values.** Small text needs 4.5 : 1; a part of a control needs 3 : 1.

  | What | Tokens | Figure | Needs |
  |---|---|---|---|
  | Off: words #070606 on Paper | `--color-text` on `--color-surface` | **20.24 : 1** | 4.5, passes |
  | Off, hover: words on Sand 80 #F0ECE9 | `--color-text` on `--color-surface-fill` | **17.23 : 1** | 4.5, passes |
  | On: white words on dark green #123438 | `--color-on-action` on `--color-selected` | **13.34 : 1** | 4.5, passes |
  | On, hover: white words on #1C454B | `--color-on-action` on `--color-action-hover` | **10.49 : 1** | 4.5, passes |
  | The number, off: white on dark green | `--color-on-action` on `--color-action` | **13.34 : 1** | 4.5, passes |
  | The number, on: dark green on white | `--color-action` on `--color-on-action` | **13.34 : 1** | 4.5, passes |
  | The badge against its chip: off on Paper; off on the Sand 80 hover; on; on, hover | | 13.34 : 1; 11.36 : 1; 13.34 : 1; 10.49 : 1 | 3, passes |
  | The on fill against Paper; against the page colour #F9F6F4 | `--color-selected` | 13.34 : 1; 12.40 : 1 | 3, passes |
  | The on fill under the pointer against Paper; against the page colour | `--color-action-hover` | 10.49 : 1; 9.75 : 1 | 3, passes |
  | The focus ring on Paper; on the page colour | `--color-focus` | 13.34 : 1; 12.40 : 1 | 3, passes |
  | **Off: the Sand 40 edge #D3C7BC against Paper; against the page colour** | `--color-border-strong` | **1.66 : 1; 1.54 : 1** | **under 3** |
  | Off, hover: the Sand 80 fill against Paper; the edge against that fill | | 1.17 : 1; 1.41 : 1 | none: the pointer shows it too |
  | On against on under the pointer | | 1.27 : 1 | none: the pointer shows it too |

  **One figure is under the minimum: the edge of a chip that is off.** It is the kit's own chip edge and the edge of Button/Outline, which measures the same. The words say what the chip is (20.24 : 1), so the edge is not the only sign of it; and on the panel's white the chip has no fill to tell it from the panel, so the edge is the only sign of its shape. Ways out, the owner's to choose: `--color-border-field` #928272, the edge of a field, 3.71 : 1 on Paper; or leave it as the kit draws it. No token was swapped.

### Do and don't

| Do | Don't |
|---|---|
| Put the chips in a `FilterChipGroup`, with a `label` that says what they filter. | Lay chips out in a page's own row: the scrolling, the fade and the room for the press areas are the group's. |
| Keep exactly one chip on, and decide in the page what a press on that one does. | Use it where one choice must always stay current and cannot be pressed off: that is a SegmentedControl. |
| Keep the words to one or two. | Use a chip for an action ("Export"): that is a Button. |
| Leave a chip out when it has nothing to show. | Draw a chip that cannot be pressed: there is no disabled look. |
| Give `count` only to a chip whose number means something to do. | Put a number on every chip: the dark badge would then mark nothing. |
| Say in the page, in a status line, how many entries now show. | Rely on the chip alone to tell a screen reader what changed. |
| Let the row scroll, and let it run out to the edge of its container where there is one. | Wrap the chips on to a second line, draw a scroll bar, or cut the row off inside a box that hides its 6 px above and below. |
| Put first the chips that matter most: they are the ones in view as the row opens. | Count on a chip at the far end being seen without the row being moved. |

### Code example

```tsx
import { useRef } from 'react'
import { FilterChip, FilterChipGroup } from '@ds/components/FilterChip/FilterChip.tsx'

// SAMPLE wording. The chips' words are spec 008's; the group's label is not from a source.
const allChip = useRef<HTMLButtonElement>(null)

// "filters" is the page's own class: it sets --ds-filter-chips-run-end where the row should run
// out to the edge of its container. Without it the row ends where its place ends.
<FilterChipGroup label="Show in the changelog" className="filters">
  <FilterChip ref={allChip} on={filter === 'all'} onClick={() => setFilter('all')}>
    All
  </FilterChip>
  <FilterChip
    on={filter === 'todo'}
    count={toDo}
    // One chip is on at a time; pressing the one that is on goes back to All (spec 008, 6b).
    onClick={() => setFilter(filter === 'todo' ? 'all' : 'todo')}
  >
    To Do
  </FilterChip>
  <FilterChip on={filter === 'payments'} onClick={() => setFilter(filter === 'payments' ? 'all' : 'payments')}>
    Payments
  </FilterChip>
</FilterChipGroup>

// When the last thing to do is settled (6f): setFilter('all'), then allChip.current?.focus().
// The row brings the chip into view by itself, and moves nothing else.
```

### The keeper's picks

The spec gives the two looks and the corners. The lead's brief asked for existing tokens only and for the press areas to be solved. Everything else in the table is the keeper's pick from the system's existing steps, **not the owner's choice; the owner can overrule each.** The value built is the one the keeper would pick; the other steps are beside it. Changing any of them is one line in `FilterChip.css`.

| Part | What the sources say | Built | The other steps near it |
|---|---|---|---|
| Height | Spec 008: on "as the segmented control's current choice", which is 32. | `--size-control-small`, 32, on and off. | `--size-control-medium`, 34, the outlined button's: the press area would then reach 5 px above and below. The kit's own chip is about 38 (10 above and below its words); the system has no such step. |
| Type | The same. | 12 / 500, +0.04em: `--font-size-caption`, `--letter-spacing-control`, as a choice in the SegmentedControl. | 13 / 500, +0.02em, the kit's chip and the outlined button: each chip 2 to 3 px wider. |
| Room at each side of the words | Nothing. | **`--space-2-5`, 10**, the kit's tag. The eight chips are 598 px wide together. | `--space-3`, 12, the kit's soft button, also 32 tall: each chip 4 px wider. `--space-3-5`, 14, the SegmentedControl's choice: each chip 8 px wider. Now that the row is one line this changes only how many chips are in view as it opens. |
| Between two chips | Kit: "6 to 8, flags in a row". | `--space-1-5`, 6. | `--space-2`, 8. |
| The longest fade | Spec 008, 6d: "an end with more chips beyond it fades out". No length. | **`--space-6`, 24.** As the panel opens, the last 24 px in view of "Proposals" fade. | `--space-4`, 16: a shorter, harder end; the chip that is cut off reads more clearly and says "more" less. `--space-8`, 32: softer; on a chip as short as "All", 44 px, most of the chip. |
| How clear of the row's end a pressed or focused chip is brought | The lead's brief: "wholly into view, clear of the fade". | The longest fade, 24: 18 px of the next chip show, faded. | Only as far as the row's place ends (14 px from the panel's edge): the chip lines up with the history under it, and 8 px of the next chip show. |
| What fades | The lead's brief: the fade must not grey out a chip that is wholly in view. | Only the chip that is cut off by an end. | A fade of one length fixed to each end that has more beyond it, the common way: simpler, and it greys the end of a whole chip that happens to stand there. |
| The mouse wheel at the row's end | The lead's brief: "taken only while the row can still move that way". | The wheel is left alone and moves the page, as on any box that scrolls. | Keep taking it over the row, so the page never moves while the pointer is on the row. |
| How the row moves to a chip | The lead's brief: "the system's own duration if at all". | At once. | Over `--duration-standard`: for the motion phase. |
| Off: fill, edge, words | Spec 008: "white with the kit's chip edge". The kit's chip: Paper, Sand 40, its text colour. | Paper, `--color-border-strong`, `--color-text`. | Words in the muted text colour, as a SegmentedControl choice that is not current (5.32 : 1); or in dark green, as Button/Outline (13.34 : 1), which would make an off chip and the "See Changes" button under it look alike. |
| Off, hover | The kit draws no hover for its chip. | The Sand 80 fill, `--color-surface-fill`: what the outlined button, the same white pill with the same edge, does. | The page colour, as a menu item: 1.08 : 1 against Paper, hardly seen. The edge turning to green at 30%, the kit's card hover (`--color-border-hover`). |
| On | Spec 008. | `--color-selected` with `--color-on-action`. | none |
| On, hover | Nothing: the SegmentedControl's current choice does not answer the pointer, because pressing it does nothing. Here a press turns it off. | `--color-action-hover`, the kit's "Dark green hover", with no lift and no shadow. | No change on hover, as the SegmentedControl. |
| The number | The brief: "legible in both looks". The kit draws a count as a dark green badge, 20 tall, 11 / 600 ("Count: dark green badge beside a heading"). | The kit's badge, `--size-count`, `--font-size-count`, `--font-weight-semibold`; turned round on a chip that is on. First use of those three tokens. | A bare number in the words' own colour and weight: quieter, narrower, and nothing to turn round. |
| Where the badge stands | The kit's tag sets its round mark as far from the pill's end as from its top and bottom. | 8 after the words (`--space-2`, as the kit's "Stays 3"), 6 from the chip's end. | The same 10 at the end as at the start: the chip 4 px wider and the badge off the curve of the pill's end. |
| Least width | The standing rule. | `--target-min`, 44: only "All" is affected, drawn 44 where its words make 36. | Let "All" be 36 wide and reach its press area out 4 px each side, as Button/Text does: its area would then lie over 4 of the 6 px to the next chip. |

**The default this could be mistaken for,** and what keeps it this client's: a row of grey rounded "filter pills" with a tinted blue or purple one for the current choice, as stock interface kits draw them. Here the off chip is the client's own chip from the ROW kit (white, the sand edge, no grey), the on chip is the kit's dark green with no tint and no tick, the number is the kit's count badge, and the type is the kit's 12 / 500 with its wide letter spacing.

### Known gaps

- **The edge of a chip that is off is 1.66 : 1 against Paper,** under the 3 : 1 a part of a control needs. See the contrast table for why it was built so and the way out.
- **Where the row's end falls between two chips, nothing says there is more.** A fade shows only on a chip, and there the last chip in view is whole and the next is wholly out of sight. With the eight chips in the changelog panel this does not happen as the row opens ("Proposals" is cut off). It can happen with another set of chips, since a chip with no entries is not shown, or after the row is moved by hand. The run-out makes it rarer: it gives the next chip 14 px more to show in.
- **The fade comes and goes at once.** A chip that is cut off by one px fades over its last 24 px in view; when it is whole it does not fade at all. As the row is moved slowly, a chip's end turns solid in the moment it comes wholly into view. A fade that eases in was not built; it is one for the motion phase.
- **A trackpad's up and down swipe over the row moves the row sideways too,** until the row is at its end. A browser does not say whether a wheel or a trackpad sent the movement.
- **The chips at the far end are out of sight until the row is moved.** As the panel opens, Confirmed, Payments and Other are. The fade on "Proposals" is the only sign of them.
- **The row does not move by itself to the chip that is on.** If the page turns a chip on without a press or a focus, that chip can be out of sight. See "The row".
- **Left to right only.** The fade and the movement were built and looked at for a page read from left to right, as the rest of the system.
- **If the words change, the row is longer or shorter.** The eight names are the lead's judgment (spec 008, 6a). Nothing breaks.
- **A chip wider than the row is never wholly in view.** The words stay on one line inside a chip. In a row narrower than one chip the row scrolls along the chip. With the spec's words this needs a row under 87 px.
- **Arrow keys do not move between chips.** Each chip is reached with Tab, as in the SegmentedControl. With eight chips that is eight stops before the history. A toolbar pattern (one stop, arrows inside) is the other common way; not built, not asked for.
- **No tick or other mark on the chip that is on.** On and off differ by fill, 13.34 : 1, and by `aria-pressed`. In a browser's forced-colours mode (Windows high contrast) fills are taken away and the two would differ by `aria-pressed` only; no component in this system handles that mode, and none was added here.
- **No disabled, loading or empty look,** by the spec.
- **The chip does not announce the result.** The page must say how many entries show.
- **The still samples of hover and focus on the components page** are drawn by two rules of that page's own, with the same token names as `FilterChip.css`. If the component's hover or focus changes, those two rules must follow.
- **What it was looked at in** (2026-12-22 and 23). The chips: the components page in a headless Chrome. The row: the same, and the changelog on the client page in the preview the owner had running, in Chrome at 125%, where a wheel turn, the Tab key, the arrow keys and a press were sent by the browser tool, not by a hand on a mouse; the run-out was tried there by setting the property in that tab only, since the builder has not written it yet. Not looked at: Firefox, Safari, a phone, a real trackpad, touch, a screen reader. In Firefox and Safari two things in particular are unchecked: that the room at the row's end is part of what scrolls, and that no scroll bar shows.
- **The fade needs a browser that reads `mask-image` without a prefix** (Chrome 120, Safari 15.4, Firefox 53 or later). In an older one the row still scrolls, with no fade.
- **The row moves at once and a chip's colours fade in 220 ms.** Movement is left to the motion phase.
- **The components page copies the row's script.** That page is plain HTML, so its rows are moved by a copy, in the page, of what `FilterChip.tsx` does. If the component changes, the copy must follow.
- **TEMPORARY values used:** `--font-family-body` (a stand-in font), `--duration-standard` and `--easing-standard` (until the motion phase).
