import type { ReactNode } from 'react'
import './Status.css'

/** The four dot colours the style sheets give. Which booking status uses which is TEMPORARY: see the README. */
export type StatusTone = 'available' | 'on-request' | 'not-available' | 'danger'

export type StatusProps = {
  tone: StatusTone
  /** The word. It is always shown beside the dot. */
  children: ReactNode
  /** Status/Pill: a sand pill, for lists and tables. */
  pill?: boolean
  className?: string
}

export function Status({ tone, children, pill = false, className }: StatusProps) {
  const classes = ['ds-status', `ds-status--${tone}`, pill ? 'ds-status--pill' : null, className]
    .filter(Boolean)
    .join(' ')
  return (
    <span className={classes}>
      <span className="ds-status__dot" aria-hidden="true" />
      {children}
    </span>
  )
}
