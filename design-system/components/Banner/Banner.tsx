import type { ReactNode } from 'react'
import { Icon } from '../Icon/Icon.tsx'
import './Banner.css'

/** The colours of the banner. Amber is the only one: the kit's amber flag
    colours, as a block. */
export type BannerTone = 'amber'

export type BannerProps = {
  /** What the banner says: one line of words, or a few. Inline content only
      (words, a `span`, a `b`, a Button/Inline); it is set inside a paragraph. */
  children: ReactNode
  /** Banner/Amber. Left out, it is amber. */
  tone?: BannerTone
  /** For the page to place the banner (the room above and below it). */
  className?: string
}

export function Banner({ children, tone = 'amber', className }: BannerProps) {
  const classes = ['ds-banner', `ds-banner--${tone}`, className].filter(Boolean).join(' ')
  return (
    // role="note": a standing remark about the part of the page it sits over.
    // Not "status": a status is read aloud each time its words change, and
    // the page already says what was done in a Notice.
    <div className={classes} role="note">
      {/* The icon only marks the block; the words say everything. It is
          hidden from a screen reader (Icon does that when it has no label). */}
      <span className="ds-banner__icon">
        <Icon name="tabler-info-circle" size="small" />
      </span>
      <p className="ds-banner__content">{children}</p>
    </div>
  )
}
