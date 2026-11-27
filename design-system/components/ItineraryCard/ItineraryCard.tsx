import type { ReactNode } from 'react'
import { Facts } from '../Facts/Facts.tsx'
import type { Fact } from '../Facts/Facts.tsx'
import './ItineraryCard.css'

export type ItineraryCardProps = {
  /** The itinerary's name. */
  name: string
  /** The place label, before the name: a Label, for example Label/Lead. */
  label?: ReactNode
  /** The travel dates, already written out. */
  dates: string
  /** The names of the stays, already written out. Left out when there are none. */
  stays?: string
  /** The photo: an img. Left out, a plain sand fill holds its place. */
  photo?: ReactNode
  /** The key facts, shown on the sand line: status, booking reference, travelers, nights, booking agent. */
  facts: Fact[]
  /** The heading of the cost block, for example "Cost Summary". */
  costTitle?: string
  /** The cost lines. Left out or empty, the cost block is not shown. */
  costs?: Fact[]
  /** The actions: a text Button for Edit Itinerary and the More Menu. */
  actions?: ReactNode
  /** The level of the name in the page outline. */
  level: 3 | 4
}

export function ItineraryCard({
  name,
  label,
  dates,
  stays,
  photo,
  facts,
  costTitle,
  costs,
  actions,
  level,
}: ItineraryCardProps) {
  const Name = `h${level}` as const
  const CostTitle = `h${level === 3 ? 4 : 5}` as const
  return (
    <article className="ds-itinerary-card" aria-label={name}>
      <div className="ds-itinerary-card__photo" aria-hidden={photo ? undefined : 'true'}>
        {photo}
      </div>
      <div className="ds-itinerary-card__main">
        <div className="ds-itinerary-card__title">
          {label}
          <Name className="ds-itinerary-card__name">{name}</Name>
        </div>
        <p className="ds-itinerary-card__dates">{dates}</p>
        {stays ? <p className="ds-itinerary-card__stays">{stays}</p> : null}
      </div>
      {actions ? <div className="ds-itinerary-card__actions">{actions}</div> : null}
      <Facts className="ds-itinerary-card__facts" layout="line" items={facts} />
      {costs && costs.length > 0 ? (
        <div className="ds-itinerary-card__cost">
          {costTitle ? <CostTitle className="ds-itinerary-card__cost-title">{costTitle}</CostTitle> : null}
          <Facts layout="inline" items={costs} />
        </div>
      ) : null}
    </article>
  )
}
