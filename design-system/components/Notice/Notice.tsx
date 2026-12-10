import type { ReactNode } from 'react'
import { Button } from '../Button/Button.tsx'
import { Icon } from '../Icon/Icon.tsx'
import './Notice.css'

/** Where the notice sits. `window`: fixed to the bottom left of the window.
    `column`: at the foot of the column that holds it, centred. `inline`: in
    the flow of the page. */
export type NoticePlacement = 'window' | 'column' | 'inline'

/** The close button comes as a pair: what closing does, and the button's name. */
type NoticeClose =
  | {
      /** Called when the close button is pressed. Given, the notice has a round close button at its end. */
      onClose: () => void
      /** The close button's name for a screen reader, for example "Close this message". Needed with `onClose`. */
      closeLabel: string
    }
  | { onClose?: undefined; closeLabel?: undefined }

export type NoticeProps = {
  /** What was done, in one sentence. */
  children: ReactNode
  /** The words on the one action, for example "Undo". Left out, the notice has no action. */
  actionLabel?: string
  onAction?: () => void
  /** Given, the action is a link. */
  actionHref?: string
  /** Notice/Window, Notice/Column or Notice/Inline. Left out, it is Notice/Window, unless `inline` is set. */
  placement?: NoticePlacement
  /** Older: the same as `placement="inline"`. */
  inline?: boolean
} & NoticeClose

export function Notice({
  children,
  actionLabel,
  onAction,
  actionHref,
  placement,
  inline = false,
  onClose,
  closeLabel,
}: NoticeProps) {
  const place: NoticePlacement = placement ?? (inline ? 'inline' : 'window')
  const classes = ['ds-notice', place === 'window' ? null : `ds-notice--${place}`].filter(Boolean).join(' ')
  return (
    // role="status": a screen reader reads the message when it appears,
    // without taking focus away from what the person was doing.
    <div className={classes} role="status">
      <span className="ds-notice__message">{children}</span>
      {actionLabel || onClose ? (
        <span className="ds-notice__controls">
          {actionLabel ? (
            <Button variant="text" href={actionHref} onClick={onAction}>
              {actionLabel}
            </Button>
          ) : null}
          {onClose ? (
            <Button variant="icon" aria-label={closeLabel} onClick={onClose}>
              <Icon name="close" />
            </Button>
          ) : null}
        </span>
      ) : null}
    </div>
  )
}
