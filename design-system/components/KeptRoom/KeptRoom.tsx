import type { ReactNode } from 'react'
import './KeptRoom.css'

export type KeptRoomProps = {
  /** What the room is kept for, in a few words. */
  title: string
  /** A sentence more, if needed. */
  children?: ReactNode
}

export function KeptRoom({ title, children }: KeptRoomProps) {
  return (
    <aside className="ds-kept-room">
      <strong className="ds-kept-room__title">{title}</strong>
      {children}
    </aside>
  )
}
