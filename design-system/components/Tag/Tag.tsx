import type { ReactNode } from 'react'
import { Icon } from '../Icon/Icon.tsx'
import type { IconName } from '../Icon/Icon.tsx'
import './Tag.css'

/** Tag/Outline, Tag/Solid, Tag/Label or Tag/Favorite. */
export type TagVariant = 'outline' | 'solid' | 'label' | 'favorite'

export type TagProps = {
  /** The word or two that name the kind: "Lead", "Africa", "Rest of World", "Proposal". */
  children: ReactNode
  /** Tag/Outline: the white pill with a thin edge ("Proposal"). Tag/Solid: the pill filled dark green ("Lead"). Tag/Label: small capitals with no pill (the region). Tag/Favorite: the pill filled pale orange, with an orange edge and its icon in orange ("Favorite", with `icon="tabler-star"`; owner, 2026-12-17; ledger F-75; spec 006, Revision 2, row R7). Left out, it is Tag/Outline. */
  variant?: TagVariant
  /** An icon drawn before the words, by its name in the Icon set: `tabler-star` before "Favorite" (owner, 2026-12-16; spec 006, row 2a). Drawn small, in the colour of the words; in Tag/Favorite, in orange. It is a mark, not a word: a screen reader does not meet it. Left out, the tag is as it was. */
  icon?: IconName
  className?: string
}

export function Tag({ children, variant = 'outline', icon, className }: TagProps) {
  const classes = ['ds-tag', `ds-tag--${variant}`, className].filter(Boolean).join(' ')
  return (
    <span className={classes}>
      {icon ? <Icon name={icon} size="small" className="ds-tag__icon" /> : null}
      {children}
    </span>
  )
}
