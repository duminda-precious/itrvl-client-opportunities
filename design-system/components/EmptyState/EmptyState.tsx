import type { ReactNode } from 'react'
import './EmptyState.css'

export type EmptyStateProps = {
  /** What is empty, in a few words: "No opportunities yet". */
  title: string
  /** One or two sentences on how to start. Left out in EmptyState/Slim. */
  children?: ReactNode
  /** The Buttons that start something. */
  actions?: ReactNode
  /** EmptyState/Slim: one line, for an empty group inside a list. */
  slim?: boolean
  /** The level of the title in the page outline. Left out, the title is plain text. */
  level?: 3 | 4
}

export function EmptyState({ title, children, actions, slim = false, level }: EmptyStateProps) {
  const Title = level ? (`h${level}` as const) : 'p'
  const classes = ['ds-empty', slim ? 'ds-empty--slim' : null].filter(Boolean).join(' ')
  return (
    <div className={classes}>
      <Title className="ds-empty__title">{title}</Title>
      {children && !slim ? <p className="ds-empty__text">{children}</p> : null}
      {actions ? <div className="ds-empty__actions">{actions}</div> : null}
    </div>
  )
}
