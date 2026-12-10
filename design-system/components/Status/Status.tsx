import type { ReactNode } from 'react'
import './Status.css'

/** The four tones of the dot. */
export type StatusToneName = 'neutral' | 'amber' | 'green' | 'red'

/** The four tones, and the four names they had before round 2, which still work. */
export type StatusTone = StatusToneName | 'available' | 'on-request' | 'not-available' | 'danger'

const TONES: Record<StatusTone, StatusToneName> = {
  neutral: 'neutral',
  amber: 'amber',
  green: 'green',
  red: 'red',
  // The names before round 2.
  available: 'green',
  'on-request': 'amber',
  'not-available': 'neutral',
  danger: 'red',
}

export type StatusProps = {
  tone: StatusTone
  /** The word. It is always shown beside the dot. */
  children: ReactNode
  /** Status/Pill: in the sand pill, for a list or the top line of a card. */
  pill?: boolean
  className?: string
}

export function Status({ tone, children, pill = false, className }: StatusProps) {
  const classes = ['ds-status', `ds-status--${TONES[tone]}`, pill ? 'ds-status--pill' : null, className]
    .filter(Boolean)
    .join(' ')
  return (
    <span className={classes}>
      <span className="ds-status__dot" aria-hidden="true" />
      {children}
    </span>
  )
}
