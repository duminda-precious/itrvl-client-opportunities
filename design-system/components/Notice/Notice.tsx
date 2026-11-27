import type { ReactNode } from 'react'
import { Button } from '../Button/Button.tsx'
import './Notice.css'

export type NoticeProps = {
  /** What was done, in one sentence. */
  children: ReactNode
  /** The words on the one action, for example "Undo". Left out, the notice has no action. */
  actionLabel?: string
  onAction?: () => void
  /** Given, the action is a link. */
  actionHref?: string
  /** Notice/Inline: in the flow of the page, not fixed to the window. */
  inline?: boolean
}

export function Notice({ children, actionLabel, onAction, actionHref, inline = false }: NoticeProps) {
  const classes = ['ds-notice', inline ? 'ds-notice--inline' : null].filter(Boolean).join(' ')
  return (
    // role="status": a screen reader reads the message when it appears,
    // without taking focus away from what the person was doing.
    <div className={classes} role="status">
      <span className="ds-notice__message">{children}</span>
      {actionLabel ? (
        <Button variant="text" href={actionHref} onClick={onAction}>
          {actionLabel}
        </Button>
      ) : null}
    </div>
  )
}
