import type { ReactNode } from 'react'
import './Facts.css'

export type Fact = {
  /** The name of the fact, for example "Booking Reference". */
  label: string
  /** What is shown for it: text, or a Status. */
  value: ReactNode
  /** A small action after the value: a Button/Text, for example "Edit" after the Booking Team's names. */
  action?: ReactNode
}

export type FactsLayout = 'pairs' | 'panel' | 'inline' | 'line' | 'rows' | 'table'

export type FactsProps = {
  /** Facts/Pairs, Facts/Panel (pairs on the page-coloured panel), Facts/Inline, Facts/Line, Facts/Rows or Facts/Table. */
  layout: FactsLayout
  /** Only facts that have a value. A fact with nothing to show is left out, not shown empty. */
  items: Fact[]
  /** For Facts/Pairs and Facts/Panel: 2 sets the facts in two columns, filled downward. */
  columns?: 1 | 2
  className?: string
}

export function Facts({ layout, items, columns = 1, className }: FactsProps) {
  if (items.length === 0) return null
  const twoColumns = columns === 2 && (layout === 'pairs' || layout === 'panel')
  const classes = ['ds-facts', `ds-facts--${layout}`, twoColumns ? 'ds-facts--columns-2' : null, className]
    .filter(Boolean)
    .join(' ')
  // Two columns are newspaper columns since 2026-12-05: the browser shares the lines out, so
  // the count of lines per column is no longer passed in.
  return (
    <dl className={classes}>
      {items.map((fact) => (
        <div className="ds-facts__item" key={fact.label}>
          <dt className="ds-facts__label">{fact.label}</dt>
          <dd className="ds-facts__value">
            {fact.value}
            {fact.action ? <span className="ds-facts__action">{fact.action}</span> : null}
          </dd>
        </div>
      ))}
    </dl>
  )
}
