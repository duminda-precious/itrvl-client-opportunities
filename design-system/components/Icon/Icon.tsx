import type { ReactNode } from 'react'
import './Icon.css'

/** The icons the system holds. Each is a line drawing on a 24-unit grid. */
export type IconName =
  | 'grip'
  | 'calendar'
  | 'place'
  | 'picture'
  | 'more'
  | 'chevron-down'
  | 'chevron-up'
  | 'chevron-left'
  | 'chevron-right'
  | 'add'
  | 'edit'
  | 'delete'
  | 'check'
  | 'search'
  | 'view'
  | 'view-off'
  | 'refresh'
  | 'bed'
  | 'close'
  | 'menu'
  | 'masks'
  | 'people'
  | 'branch'
  | 'warning'
  | 'tabler-git-branch'
  | 'tabler-plus'
  | 'tabler-check'
  | 'tabler-chevron-up'
  | 'tabler-eye'
  | 'tabler-eye-off'
  | 'tabler-star'
  | 'tabler-arrow-up'
  | 'tabler-arrow-down'
  | 'tabler-link'
  | 'tabler-info-circle'
  | 'tabler-pencil'
  | 'tabler-credit-card'

const dot = (cx: number, cy: number) => (
  <circle className="ds-icon__dot" cx={cx} cy={cy} r={1.5} key={`${cx}-${cy}`} />
)

// A drawing from Tabler. Since 2026-12-17 it is drawn with the system's line,
// --icon-stroke (1.8), as every other icon: nothing is set here, so the rule
// on .ds-icon applies. Until then this wrapper set Tabler's own line of 2 on
// the grid. The lead's judgment, not the owner's pick (spec 007, row C10;
// ledger F-81; decision 2026-12-17). The paths, which the owner chose, are
// unchanged. The wrapper stays so a drawing still says where it is from.
const tabler = (drawing: ReactNode) => drawing

// "Kit" marks a drawing copied from the ROW components kit, unchanged.
// "System" marks one the kit does not draw: made on the same grid, with the
// same line, after the Material outlined icon that spec 002 names.
// "Tabler" marks one copied path by path from Tabler Icons, outline set.
const SHAPES: Record<IconName, ReactNode> = {
  // System, after Material "drag_indicator": the handle's grip of dots.
  grip: [dot(9, 6), dot(15, 6), dot(9, 12), dot(15, 12), dot(9, 18), dot(15, 18)],
  // Kit: the calendar on "Find other dates".
  calendar: (
    <>
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M4 10h16M9 3v4M15 3v4" />
    </>
  ),
  // Kit: the pin on the "Paris, France" chip.
  place: (
    <>
      <path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0C18.5 15 12 21 12 21z" />
      <circle cx="12" cy="10" r="2.3" />
    </>
  ),
  // System, after Material "image": the picture tile with no picture.
  picture: (
    <>
      <rect x="4" y="5" width="16" height="14" rx="2" />
      <circle cx="9" cy="10" r="1.5" />
      <path d="M4.5 16.5l4-4 4 4 3-3 4 4" />
    </>
  ),
  // System, after Material "more_horiz": three dots.
  more: [dot(6, 12), dot(12, 12), dot(18, 12)],
  // System, after Material "expand_more", "expand_less", "chevron_left", "chevron_right".
  'chevron-down': <path d="M6 9l6 6 6-6" />,
  'chevron-up': <path d="M6 15l6-6 6 6" />,
  'chevron-left': <path d="M15 6l-6 6 6 6" />,
  'chevron-right': <path d="M9 6l6 6-6 6" />,
  // Kit: the plus on "Generate quote".
  add: <path d="M12 5v14M5 12h14" />,
  // Kit: the pencil on "Edit rooms".
  edit: <path d="M4 20h4L19 9l-4-4L4 16z" />,
  // Kit: the bin on "Remove".
  delete: <path d="M5 7h14M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />,
  // Kit: the tick in the "Selected" tag.
  check: <path d="M5 12.5l4.2 4.2L19 7" />,
  // Kit: the glass on "Search stays".
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16l4 4" />
    </>
  ),
  // Kit: the eye on "View details".
  view: (
    <>
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  // System: the kit's eye, unchanged, with one straight line across it from
  // the top left to the bottom right. The kit draws no crossed-out eye.
  'view-off': (
    <>
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
      <path d="M4 4l16 16" />
    </>
  ),
  // Kit: the arrow on "Start a new trip".
  refresh: <path d="M4 12a8 8 0 1 0 3-6.2M4 4v4h4" />,
  // Kit: the bed on a room line.
  bed: <path d="M3 18v-6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v6M3 14h18M6 9V6h12v3" />,
  // System, after Material "close": a cross. The kit draws none.
  close: <path d="M6 6l12 12M18 6L6 18" />,
  // System, for the top bar (owner, 2026-12-08: today's top bar, placeholder).
  // After Material "subject": four lines, the last one short.
  menu: <path d="M4 6h16M4 10h16M4 14h16M4 18h10" />,
  // System, for the top bar. After Material "theater_comedy", made plain: two
  // masks, the one behind showing above and to the left of the one in front.
  masks: (
    <>
      <path d="M15 9V3H3v5a6 6 0 0 0 6 6" />
      <path d="M6 7h1M10.5 7h1" />
      <path d="M9 9h12v5a6 6 0 0 1-12 0z" />
      <path d="M12.5 12.5h1M16.5 12.5h1M12.8 15.5a3 3 0 0 0 4.4 0" />
    </>
  ),
  // System, for the top bar. After Material "people": one person, and a second behind.
  people: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20v-1.5A4.5 4.5 0 0 1 7 14h4a4.5 4.5 0 0 1 4.5 4.5V20" />
      <path d="M15.5 4.8a3.5 3.5 0 0 1 0 6.4M18 14.3a4.5 4.5 0 0 1 3.5 4.2V20" />
    </>
  ),
  // System, after Material "fork_right": a main line going straight up, and a
  // second line that leaves it near the foot and turns to the right. For the
  // "Changes from [parent]" heading of a proposal card (owner, 2026-12-10;
  // spec 004, section 3b): the proposal is a branch of its parent.
  branch: (
    <>
      <path d="M8.5 20V4M5 7.5l3.5-3.5 3.5 3.5" />
      <path d="M8.5 19a5 5 0 0 1 5-5H19M16 11l3 3-3 3" />
    </>
  ),
  // System, after Material "warning_amber": a triangle standing on its base,
  // with an exclamation mark in it, a short line and a dot under it. A plain
  // line drawing like the rest; it has no colour of its own. For a stay that
  // is not confirmed on an itinerary card (owner, 2026-12-10: "Yes, go
  // ahead", then "B, darker amber"; spec 004, section 6), where the card
  // colours it with --color-icon-warning.
  warning: (
    <>
      <path d="M12 3.5L2 20.5h20z" />
      <path d="M12 10.5V14M12 17v.01" />
    </>
  ),
  // Tabler, all six: for the round marks in the changelog only (owner,
  // 2026-12-14, ledger F-72; spec 005, Revision 4, row R17). Each is named
  // "tabler-" and then Tabler's own name. Copied unchanged from
  // github.com/tabler/tabler-icons, v3.58.0, icons/outline/[name].svg.
  // MIT License, Copyright (c) 2020-2026 Paweł Kuna; its text is in README.md.
  'tabler-git-branch': tabler(
    <>
      <path d="M5 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
      <path d="M5 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
      <path d="M15 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
      <path d="M7 8l0 8" />
      <path d="M9 18h6a2 2 0 0 0 2 -2v-5" />
      <path d="M14 14l3 -3l3 3" />
    </>,
  ),
  'tabler-plus': tabler(
    <>
      <path d="M12 5l0 14" />
      <path d="M5 12l14 0" />
    </>,
  ),
  'tabler-check': tabler(<path d="M5 12l5 5l10 -10" />),
  'tabler-chevron-up': tabler(<path d="M6 15l6 -6l6 6" />),
  'tabler-eye': tabler(
    <>
      <path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
      <path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6" />
    </>,
  ),
  'tabler-eye-off': tabler(
    <>
      <path d="M10.585 10.587a2 2 0 0 0 2.829 2.828" />
      <path d="M16.681 16.673a8.717 8.717 0 0 1 -4.681 1.327c-3.6 0 -6.6 -2 -9 -6c1.272 -2.12 2.712 -3.678 4.32 -4.674m2.86 -1.146a9.055 9.055 0 0 1 1.82 -.18c3.6 0 6.6 2 9 6c-.666 1.11 -1.379 2.067 -2.138 2.87" />
      <path d="M3 3l18 18" />
    </>,
  ),
  // Tabler, four more: for the linked proposals on the itinerary card (owner,
  // 2026-12-16; spec 006, "Components used", 1). `tabler-star` before the
  // word "Favorite" in a Tag; `tabler-arrow-up` and `tabler-arrow-down` on a
  // button that goes to another card, pointing to where that card is;
  // `tabler-link` before "Proposal for". Copied unchanged from
  // github.com/tabler/tabler-icons, v3.58.0, icons/outline/[name].svg, as the
  // six above. The same MIT licence; its text is in README.md.
  'tabler-star': tabler(
    <path d="M12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873l-6.158 -3.245" />,
  ),
  'tabler-arrow-up': tabler(
    <>
      <path d="M12 5l0 14" />
      <path d="M18 11l-6 -6" />
      <path d="M6 11l6 -6" />
    </>,
  ),
  'tabler-arrow-down': tabler(
    <>
      <path d="M12 5l0 14" />
      <path d="M18 13l-6 6" />
      <path d="M6 13l6 6" />
    </>,
  ),
  'tabler-link': tabler(
    <>
      <path d="M9 15l6 -6" />
      <path d="M11 6l.463 -.536a5 5 0 0 1 7.071 7.072l-.534 .464" />
      <path d="M13 18l-.397 .534a5.068 5.068 0 0 1 -7.127 0a4.972 4.972 0 0 1 0 -7.071l.524 -.463" />
    </>,
  ),
  // Tabler, one more: the mark at the start of a Banner (owner, 2026-12-17,
  // ledger F-76; spec 006, Revision 2, row R10). A circle with an "i" in it.
  // Copied unchanged from github.com/tabler/tabler-icons, v3.58.0,
  // icons/outline/info-circle.svg, as the ten above. The same MIT licence;
  // its text is in README.md.
  'tabler-info-circle': tabler(
    <>
      <path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" />
      <path d="M12 9h.01" />
      <path d="M11 12h1v4h1" />
    </>,
  ),
  // Tabler, two more: for the round marks of two new kinds of changelog entry
  // (owner, 2026-12-22, by approving spec 008; its section 3 and "Components
  // used"). `tabler-pencil` for "Itinerary edited", `tabler-credit-card` for
  // "Client made payment". Copied unchanged from
  // github.com/tabler/tabler-icons, v3.58.0, icons/outline/pencil.svg and
  // icons/outline/credit-card.svg, as the eleven above, and drawn in the
  // system's line as they are. The same MIT licence; its text is in README.md.
  'tabler-pencil': tabler(
    <>
      <path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4" />
      <path d="M13.5 6.5l4 4" />
    </>,
  ),
  'tabler-credit-card': tabler(
    <>
      <path d="M3 8a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3l0 -8" />
      <path d="M3 10l18 0" />
      <path d="M7 15l.01 0" />
      <path d="M11 15l2 0" />
    </>,
  ),
}

export type IconProps = {
  name: IconName
  /** Icon/Medium is 16 px, the kit's size. Icon/Small is 15 px, the kit's size at the start of a fact line. */
  size?: 'small' | 'medium'
  /** Given, a screen reader reads the icon by this name. Left out, the icon is hidden from it: the usual case, beside a word or inside a control that has its own name. */
  label?: string
  className?: string
}

export function Icon({ name, size = 'medium', label, className }: IconProps) {
  const classes = ['ds-icon', `ds-icon--${size}`, className].filter(Boolean).join(' ')
  return (
    <svg
      className={classes}
      viewBox="0 0 24 24"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : 'true'}
      focusable="false"
    >
      {SHAPES[name]}
    </svg>
  )
}
