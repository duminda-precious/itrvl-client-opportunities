import type { ReactNode } from 'react'
import './Facts.css'

export type Fact = {
  /** The name of the fact, for example "Booking Reference". */
  label: string
  /** What is shown for it: text, or a Status. */
  value: ReactNode
}

export type FactsLayout = 'inline' | 'line' | 'rows' | 'table'

export type FactsProps = {
  /** Facts/Inline, Facts/Line (on a sand line), Facts/Rows or Facts/Table. */
  layout: FactsLayout
  /** Only facts that have a value. A fact with nothing to show is left out, not shown empty. */
  items: Fact[]
  className?: string
}

export function Facts({ layout, items, className }: FactsProps) {
  if (items.length === 0) return null
  const classes = ['ds-facts', `ds-facts--${layout}`, className].filter(Boolean).join(' ')
  return (
    <dl className={classes}>
      {items.map((fact) => (
        <div className="ds-facts__item" key={fact.label}>
          <dt className="ds-facts__label">{fact.label}</dt>
          <dd className="ds-facts__value">{fact.value}</dd>
        </div>
      ))}
    </dl>
  )
}
