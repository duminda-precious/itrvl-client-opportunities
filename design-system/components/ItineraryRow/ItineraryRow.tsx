import { useId, useState } from 'react'
import type { ReactNode } from 'react'
import { Facts } from '../Facts/Facts.tsx'
import type { Fact } from '../Facts/Facts.tsx'
import './ItineraryRow.css'

export type ItineraryRowsProps = {
  /** ItineraryRow elements. They share one set of columns, so they line up. */
  children: ReactNode
  /** What the list holds, for a screen reader: for example "Other versions". */
  label: string
  className?: string
}

export function ItineraryRows({ children, label, className }: ItineraryRowsProps) {
  const classes = ['ds-itinerary-rows', className].filter(Boolean).join(' ')
  return (
    <ul className={classes} aria-label={label}>
      {children}
    </ul>
  )
}

export type ItineraryRowProps = {
  /** The itinerary's name. */
  name: string
  /** The place label, before the name: Label/Active or Label/Inactive. */
  label?: ReactNode
  /** A second label after the name, for example Label/NewCopy. */
  extraLabel?: ReactNode
  /** The travel dates, already written out. */
  dates: string
  /** The number of nights, already written out: "13 Nights". */
  nights: string
  /** The booking status: a Status. */
  status: ReactNode
  /** The Sell Price with its label, already written out: "Sell Price $39,950". */
  sellPrice: string
  /** The actions: a text Button for Edit Itinerary and the More Menu. */
  actions?: ReactNode
  /** The words on the fold while it is folded, for example "Show Details". */
  detailsLabel: string
  /** The words on the fold while it is open, for example "Hide Details". Left out, the fold keeps the same words open and folded. */
  detailsOpenLabel?: string
  /** Inside the fold: the names of the stays. Left out when there are none. */
  stays?: string
  /** Inside the fold: the rest of the facts. */
  facts: Fact[]
  /** Whether the fold starts open. */
  defaultOpen?: boolean
}

export function ItineraryRow({
  name,
  label,
  extraLabel,
  dates,
  nights,
  status,
  sellPrice,
  actions,
  detailsLabel,
  detailsOpenLabel,
  stays,
  facts,
  defaultOpen = false,
}: ItineraryRowProps) {
  const bodyId = useId()
  const [open, setOpen] = useState(defaultOpen)
  const hasDetails = Boolean(stays) || facts.length > 0
  // The words on the fold follow its state. The name read by a screen reader
  // is built from the same words, so the two never disagree.
  const foldLabel = open && detailsOpenLabel ? detailsOpenLabel : detailsLabel

  return (
    <li className="ds-itinerary-row">
      <span className="ds-itinerary-row__title">
        {label}
        <span className="ds-itinerary-row__name">{name}</span>
        {extraLabel}
      </span>
      <span className="ds-itinerary-row__value">{dates}</span>
      <span className="ds-itinerary-row__value">{nights}</span>
      <span className="ds-itinerary-row__value">{status}</span>
      <span className="ds-itinerary-row__value">{sellPrice}</span>
      <span className="ds-itinerary-row__actions">{actions}</span>
      {hasDetails ? (
        <div className="ds-itinerary-row__details">
          <button
            className="ds-itinerary-row__toggle"
            type="button"
            aria-expanded={open}
            aria-controls={bodyId}
            aria-label={`${foldLabel}: ${name}`}
            onClick={() => setOpen(!open)}
          >
            {foldLabel}
            <span className="ds-itinerary-row__mark" aria-hidden="true" />
          </button>
          <div className="ds-itinerary-row__body" id={bodyId} hidden={!open}>
            {stays ? <p className="ds-itinerary-row__stays">{stays}</p> : null}
            <Facts layout="inline" items={facts} />
          </div>
        </div>
      ) : null}
    </li>
  )
}
