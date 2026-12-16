import { useId } from 'react'
import type { ReactNode } from 'react'
import { Icon } from '../Icon/Icon.tsx'
import './ItineraryCard.css'

/** One proposal in the list at its original's foot. */
export type ProposalListItem = {
  /** What tells this proposal from the others, for example the itinerary's id. Handed back to `onGoTo`. */
  id: string
  /** The proposal's picture, small: an img with an empty `alt` (its name is beside it). Cropped, never stretched. Left out, there is no picture. */
  photo?: ReactNode
  /** The proposal's name. Drawn on one line; a name too long for it is cut with "…". */
  name: string
  /** The line under the name, drawn muted and already written out, for example "Quoted · 881221 · 2 more nights · +$7,080.00". It wraps when it is too long; it is never cut. */
  detail?: string
  /** Where the proposal is in the list from this card: above it (`up`) or below it (`down`). It sets which way the arrow points. */
  direction: 'up' | 'down'
  /** The button's name for a screen reader, for example "Go to Japan for Christmas, with Naoshima, above". Given, it is read in place of the name and the line under it. Left out, the button is read as those. */
  label?: string
}

/** A heading and the proposals under it. */
export type ProposalListGroup = {
  /** The heading, already written out: "2 open proposals", "1 accepted, now the lead", "No open proposals". */
  heading: string
  /** The proposals, in the order they stand in the page's list. With none, only the heading is drawn. */
  items: ProposalListItem[]
}

export type ProposalListProps = {
  /** One or more groups, in the order they are drawn. With none, nothing is drawn. */
  groups: ProposalListGroup[]
  /** Called with the item's `id` when its button is pressed. The page goes to that proposal's card. */
  onGoTo: (id: string) => void
  className?: string
}

/** ItineraryCard/ProposalList: the foot of an original's card (owner,
    2026-12-16; spec 006, rows 5a to 5f). Pass it as the card's `foot`.
    One or more groups, each a heading and one button per proposal: its
    small picture, its name on one line, a muted line under it, and an arrow
    that points to where the proposal is. A group with one proposal is one
    column. With two or more it is two columns where each has room, and one
    column where it has not. */
export function ProposalList({ groups, onGoTo, className }: ProposalListProps) {
  const baseId = useId()
  if (groups.length === 0) return null
  const classes = ['ds-proposal-list', className].filter(Boolean).join(' ')

  return (
    <div className={classes}>
      {groups.map((group, index) => {
        const headingId = `${baseId}-${index}`
        return (
          <div className="ds-proposal-list__group" key={`${group.heading}-${index}`}>
            <p className="ds-proposal-list__heading" id={headingId}>
              {group.heading}
            </p>
            {group.items.length > 0 ? (
              // The list has no bullets, so it is told that it is still a list.
              <ul className="ds-proposal-list__items" role="list" aria-labelledby={headingId}>
                {group.items.map((item) => (
                  <li className="ds-proposal-list__cell" key={item.id}>
                    <button
                      className="ds-proposal-list__item"
                      type="button"
                      onClick={() => onGoTo(item.id)}
                      aria-label={item.label}
                    >
                      {item.photo ? <span className="ds-proposal-list__photo">{item.photo}</span> : null}
                      <span className="ds-proposal-list__words">
                        {/* A name that is cut can be read in full as the browser's hover tip. */}
                        <span className="ds-proposal-list__name" title={item.name}>
                          {item.name}
                        </span>
                        {item.detail ? (
                          <>
                            {/* For a screen reader only, between the name and the line under it. */}
                            <span className="ds-itinerary-card__unseen">{', '}</span>
                            <span className="ds-proposal-list__detail">{item.detail}</span>
                          </>
                        ) : null}
                      </span>
                      <span className="ds-proposal-list__arrow">
                        <Icon name={item.direction === 'up' ? 'tabler-arrow-up' : 'tabler-arrow-down'} />
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        )
      })}
    </div>
  )
}
