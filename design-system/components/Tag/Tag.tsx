import type { ReactNode } from 'react'
import './Tag.css'

/** Tag/Outline, Tag/Solid or Tag/Label. */
export type TagVariant = 'outline' | 'solid' | 'label'

export type TagProps = {
  /** The word or two that name the kind: "Lead", "Africa", "Rest of World", "Proposal". */
  children: ReactNode
  /** Tag/Outline: the white pill with a thin edge ("Proposal"). Tag/Solid: the pill filled dark green ("Lead"). Tag/Label: small capitals with no pill (the region). Left out, it is Tag/Outline. */
  variant?: TagVariant
  className?: string
}

export function Tag({ children, variant = 'outline', className }: TagProps) {
  const classes = ['ds-tag', `ds-tag--${variant}`, className].filter(Boolean).join(' ')
  return <span className={classes}>{children}</span>
}
