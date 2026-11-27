import type { ReactNode } from 'react'
import './Label.css'

export type LabelKind = 'lead' | 'active' | 'inactive' | 'current' | 'past' | 'showing' | 'new-copy'

export type LabelProps = {
  /** Label/Lead, Label/Active, Label/Inactive, Label/Current, Label/Past, Label/Showing or Label/NewCopy. */
  kind: LabelKind
  /** The word itself. It is always shown: the meaning never rests on colour. */
  children: ReactNode
  className?: string
}

export function Label({ kind, children, className }: LabelProps) {
  const classes = ['ds-label', `ds-label--${kind}`, className].filter(Boolean).join(' ')
  return <span className={classes}>{children}</span>
}
