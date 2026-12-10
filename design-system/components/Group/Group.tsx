import { useId, useState } from 'react'
import type { ReactNode } from 'react'
import { Icon } from '../Icon/Icon.tsx'
import './Group.css'

export type GroupProps = {
  /** The heading: "Current Opportunities", "Past Opportunities", "Inactive". */
  title: string
  /** How many things the group holds. Left out, no count is shown. */
  count?: number
  /** The heading's level in the page outline. */
  level: 2 | 3 | 4
  /** Group/Foldable: the heading is a button that folds and unfolds the group. */
  foldable?: boolean
  /** For a foldable group that manages itself: whether it starts open. */
  defaultOpen?: boolean
  /** For a foldable group the screen controls: whether it is open. */
  open?: boolean
  onOpenChange?: (open: boolean) => void
  children: ReactNode
  className?: string
}

export function Group({
  title,
  count,
  level,
  foldable = false,
  defaultOpen = false,
  open,
  onOpenChange,
  children,
  className,
}: GroupProps) {
  const bodyId = useId()
  const [ownOpen, setOwnOpen] = useState(defaultOpen)
  const isOpen = !foldable || (open ?? ownOpen)
  const Heading = `h${level}` as const
  const classes = ['ds-group', className].filter(Boolean).join(' ')

  const toggle = () => {
    const next = !isOpen
    if (open === undefined) setOwnOpen(next)
    onOpenChange?.(next)
  }

  const words = (
    <>
      <span className="ds-group__label">{title}</span>
      {count !== undefined ? <span className="ds-group__count">{count}</span> : null}
    </>
  )
  const rule = <span className="ds-group__rule" aria-hidden="true" />

  return (
    <section className={classes}>
      <Heading className="ds-group__heading">
        {foldable ? (
          <button
            className="ds-group__toggle"
            type="button"
            aria-expanded={isOpen}
            aria-controls={bodyId}
            onClick={toggle}
          >
            {words}
            <span className="ds-group__mark" aria-hidden="true">
              <Icon name="chevron-down" />
            </span>
            {rule}
          </button>
        ) : (
          <span className="ds-group__title">
            {words}
            {rule}
          </span>
        )}
      </Heading>
      <div className="ds-group__body" id={bodyId} hidden={!isOpen}>
        {children}
      </div>
    </section>
  )
}
