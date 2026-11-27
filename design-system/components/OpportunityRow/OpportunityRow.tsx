import type { ReactNode } from 'react'
import { Label } from '../Label/Label.tsx'
import './OpportunityRow.css'

export type OpportunityListProps = {
  /** OpportunityRow elements. */
  children: ReactNode
  className?: string
}

/** The block that holds the rows of one group (Current, or Past). */
export function OpportunityList({ children, className }: OpportunityListProps) {
  const classes = ['ds-opp-list', className].filter(Boolean).join(' ')
  return <ul className={classes}>{children}</ul>
}

export type OpportunityRowProps = {
  /** The opportunity's name. */
  name: string
  /** The lead itinerary's travel dates, already written out. Left out when there is no itinerary. */
  dates?: string
  /** The lead itinerary's booking status: a Status. Left out when there is no itinerary. */
  status?: ReactNode
  /** The lead itinerary's Sell Price with its label, already written out: "Sell Price $30,450". */
  sellPrice?: string
  /** The last line: the Assigned Agent and the number of itineraries, already written out. */
  meta: string
  /** Shown in place of dates, status and price when the opportunity holds no itinerary. */
  emptyNote?: string
  /** OpportunityRow/Showing: this opportunity is the one beside the list. */
  showing?: boolean
  /** The word shown on the row that is showing. */
  showingLabel?: string
  /** OpportunityRow/Past: the opportunity sits in the Past group. No look of its own yet: see the README. */
  past?: boolean
  onSelect?: () => void
  /** Given, the row is a link. */
  href?: string
}

export function OpportunityRow({
  name,
  dates,
  status,
  sellPrice,
  meta,
  emptyNote,
  showing = false,
  showingLabel,
  past = false,
  onSelect,
  href,
}: OpportunityRowProps) {
  const body = (
    <>
      <span className="ds-opp-row__top">
        <span className="ds-opp-row__name">{name}</span>
        {showing && showingLabel ? <Label kind="showing">{showingLabel}</Label> : null}
      </span>
      {dates ? <span className="ds-opp-row__line">{dates}</span> : null}
      {status || sellPrice ? (
        <span className="ds-opp-row__line">
          {status}
          {sellPrice ? <span className="ds-opp-row__value">{sellPrice}</span> : null}
        </span>
      ) : null}
      {emptyNote ? <span className="ds-opp-row__meta">{emptyNote}</span> : null}
      <span className="ds-opp-row__meta">{meta}</span>
    </>
  )

  const shared = {
    className: 'ds-opp-row',
    'aria-current': showing ? ('true' as const) : undefined,
    'data-state': past ? 'past' : 'current',
    onClick: onSelect,
  }

  return (
    <li className="ds-opp-list__item">
      {href !== undefined ? (
        <a {...shared} href={href}>
          {body}
        </a>
      ) : (
        <button {...shared} type="button">
          {body}
        </button>
      )}
    </li>
  )
}
