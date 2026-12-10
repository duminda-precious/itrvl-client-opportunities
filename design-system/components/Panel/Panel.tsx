import { useId } from 'react'
import type { ReactNode } from 'react'
import './Panel.css'

export type PanelProps = {
  /** The section's heading: "General Information". */
  title: string
  /** The heading's level in the page outline. */
  level: 2 | 3 | 4
  /** What the section holds. The page lays it out. */
  children: ReactNode
  className?: string
}

/**
 * Panel: an outlined box with a serif heading and a body. One section of a
 * page. A screen reader finds it as a region named by its heading.
 */
export function Panel({ title, level, children, className }: PanelProps) {
  const titleId = useId()
  const Heading = `h${level}` as const
  const classes = ['ds-panel', className].filter(Boolean).join(' ')
  return (
    <section className={classes} aria-labelledby={titleId}>
      <Heading className="ds-panel__title" id={titleId}>
        {title}
      </Heading>
      <div className="ds-panel__body">{children}</div>
    </section>
  )
}
