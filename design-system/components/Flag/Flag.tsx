import type { ReactNode } from 'react'
import './Flag.css'

export type FlagTone = 'amber' | 'red'

export type FlagProps = {
  /** Flag/Amber: something is missing. Flag/Red: something is wrong. */
  tone: FlagTone
  /** A few words that say what needs doing: "Not confirmed". */
  children: ReactNode
  className?: string
}

export function Flag({ tone, children, className }: FlagProps) {
  const classes = ['ds-flag', `ds-flag--${tone}`, className].filter(Boolean).join(' ')
  return <span className={classes}>{children}</span>
}
