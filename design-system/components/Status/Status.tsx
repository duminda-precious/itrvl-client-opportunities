import type { ReactNode } from 'react'
import './Status.css'

/** The four tones: the colour of the dot in Status/Plain, and of the whole pill in Status/Pill. */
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
  /** The word. It is always shown: beside the dot in Status/Plain, alone in Status/Pill. */
  children: ReactNode
  /** Status/Pill: the word in a pill of its tone's colour, with no dot, for a list or the top row of a card (owner, 2026-12-23; ledger F-94; spec 010). Neutral is sand, green is green, amber is yellow, red is red. Left out, it is Status/Plain: the dot and the word. */
  pill?: boolean
  className?: string
}

export function Status({ tone, children, pill = false, className }: StatusProps) {
  const classes = ['ds-status', `ds-status--${TONES[tone]}`, pill ? 'ds-status--pill' : null, className]
    .filter(Boolean)
    .join(' ')
  return (
    <span className={classes}>
      {/* The dot is Status/Plain's. A pill draws none: its own colour shows the status. */}
      {pill ? null : <span className="ds-status__dot" aria-hidden="true" />}
      {children}
    </span>
  )
}
