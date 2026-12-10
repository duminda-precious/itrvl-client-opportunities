import type { ReactNode } from 'react'
import './SectionHeading.css'

export type SectionHeadingProps = {
  /** The heading: "Lead Itinerary", "Options". */
  title: string
  /** How many things the section holds. Left out, no count is shown. */
  count?: number
  /** One muted line under the heading: where the section stands, or how to use it. */
  context?: ReactNode
  /** SectionHeading/Sub: a muted label and count, then a rule to the edge. Left out, SectionHeading/Main. */
  sub?: boolean
  /** The heading's level in the page outline. */
  level: 2 | 3 | 4
  id?: string
  className?: string
}

export function SectionHeading({ title, count, context, sub = false, level, id, className }: SectionHeadingProps) {
  const Heading = `h${level}` as const
  const classes = ['ds-section-heading', sub ? 'ds-section-heading--sub' : null, className].filter(Boolean).join(' ')
  return (
    <div className={classes}>
      <div className="ds-section-heading__row">
        <Heading className="ds-section-heading__title" id={id}>
          <span>{title}</span>
          {count !== undefined ? <span className="ds-section-heading__count">{count}</span> : null}
        </Heading>
        {sub ? <span className="ds-section-heading__rule" aria-hidden="true" /> : null}
      </div>
      {context ? <p className="ds-section-heading__context">{context}</p> : null}
    </div>
  )
}
