import type { ReactNode } from 'react'
import './FailedState.css'

export type FailedStateProps = {
  /** What could not be done, in a few words. */
  title: string
  /** What still works, or what to do next. */
  children?: ReactNode
  /** The Button that tries again. */
  actions: ReactNode
}

export function FailedState({ title, children, actions }: FailedStateProps) {
  return (
    // role="alert": a screen reader reads the message as soon as it appears.
    <div className="ds-failed" role="alert">
      <p className="ds-failed__title">{title}</p>
      {children ? <p className="ds-failed__text">{children}</p> : null}
      <div className="ds-failed__actions">{actions}</div>
    </div>
  )
}
