import { Status } from '@ds/components/Status/Status.tsx'
import type { StatusTone } from '@ds/components/Status/Status.tsx'
import type { BookingStatus } from '../../data/types.ts'

// Which booking status gets which dot: chosen 2026-11-27 (Status README).
const TONES: Record<BookingStatus, StatusTone> = {
  Quoted: 'on-request',
  Confirmed: 'available',
  Cancelled: 'not-available',
  // A change proposal the client has not paid for: the amber dot (lead's brief, 2026-11-28).
  'Awaiting payment': 'on-request',
}

export function StatusWord({ status }: { status: BookingStatus }) {
  return <Status tone={TONES[status]}>{status}</Status>
}

/** The dot alone, for the side menu (owner, 2026-11-28). The word is not on
    screen; it is kept for a screen reader, so the dot is never the only sign. */
export function StatusDot({ status }: { status: BookingStatus }) {
  return (
    <Status tone={TONES[status]}>
      <span className="cp-hidden">{status}</span>
    </Status>
  )
}
