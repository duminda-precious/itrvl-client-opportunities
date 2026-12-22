import type { ReactNode } from 'react'
import { Icon } from '../Icon/Icon.tsx'
import type { IconName } from '../Icon/Icon.tsx'
import './Tag.css'

/** Tag/Outline, Tag/Solid, Tag/Label, Tag/Favorite or Tag/Grey. */
export type TagVariant = 'outline' | 'solid' | 'label' | 'favorite' | 'grey'

export type TagProps = {
  /** The word or two that name the kind: "Lead", "Africa", "Rest of World", "Proposal". */
  children: ReactNode
  /** Which look. Since 2026-12-23 (owner; ledger F-94; spec 010) every pill is a chip: a fill, a darker edge of the same colour and dark words. Tag/Outline: the Sand chip ("Proposal", "Replaced by ...", the booking reference); it keeps the name it had as a white pill. Tag/Solid: the Dark chip, dark green ("Lead"). Tag/Favorite: the Orange chip, its icon in the kit's orange ("Favorite", with `icon="tabler-star"`). Tag/Grey: the Grey chip ("Inactive"). Tag/Label: small capitals with no pill (the region); not a chip. Left out, it is Tag/Outline. */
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
