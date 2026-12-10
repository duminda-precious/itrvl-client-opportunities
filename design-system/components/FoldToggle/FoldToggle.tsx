import type { ReactNode } from 'react'
import { Icon } from '../Icon/Icon.tsx'
import './FoldToggle.css'

export type FoldToggleProps = {
  /** Whether the part it folds is open. The screen holds this. */
  open: boolean
  /** Called with the new state when the heading is pressed. */
  onOpenChange: (open: boolean) => void
  /** The id of the part it folds. The screen gives that part the same id and hides it when `open` is false. */
  controls: string
  /** The heading's words, as they were. */
  children: ReactNode
  className?: string
}

/**
 * FoldToggle: goes inside a heading and makes the whole heading row a button
 * that folds and unfolds the part under it. It takes its type and colour
 * from the heading it sits in. The screen keeps the heading, the box and the
 * folded part; this is only the button and its arrow.
 */
export function FoldToggle({ open, onOpenChange, controls, children, className }: FoldToggleProps) {
  const classes = ['ds-fold-toggle', className].filter(Boolean).join(' ')
  return (
    <button
      className={classes}
      type="button"
      aria-expanded={open}
      aria-controls={controls}
      onClick={() => onOpenChange(!open)}
    >
      <span className="ds-fold-toggle__words">{children}</span>
      <span className="ds-fold-toggle__mark" aria-hidden="true">
        <Icon name="chevron-down" />
      </span>
    </button>
  )
}
