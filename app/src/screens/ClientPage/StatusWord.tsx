import { Status } from '@ds/components/Status/Status.tsx'
import type { StatusToneName } from '@ds/components/Status/Status.tsx'
import type { BookingStatus, Itinerary } from '../../data/types.ts'
import { words } from './words.ts'

// Which booking status gets which dot (spec 002, "Statuses").
const TONES: Record<BookingStatus, StatusToneName> = {
  Quoted: 'neutral',
  Confirmed: 'green',
  Cancelled: 'red',
}

/** The status an itinerary shows. An itinerary with stays that failed to book
    shows the count in amber, worked out from the data: "1 of 4 stays not
    confirmed". Every other itinerary shows the status it was given. */
function shownStatus(itinerary: Itinerary): { tone: StatusToneName; word: string } {
  const notConfirmed = (itinerary.staysNotConfirmed ?? []).filter((stay) => itinerary.stays.includes(stay))
  if (notConfirmed.length > 0) {
    return { tone: 'amber', word: words.staysNotConfirmed(notConfirmed.length, itinerary.stays.length) }
  }
  return { tone: TONES[itinerary.status], word: itinerary.status }
}

/** The status on a card: the dot and the word, in the sand pill. */
export function StatusWord({ itinerary }: { itinerary: Itinerary }) {
  const { tone, word } = shownStatus(itinerary)
  return (
    <Status tone={tone} pill>
      {word}
    </Status>
  )
}

/** The dot alone, for the side menu. The word is not on screen; it is kept
    for a screen reader, so the dot is never the only sign. */
export function StatusDot({ itinerary }: { itinerary: Itinerary }) {
  const { tone, word } = shownStatus(itinerary)
  return (
    <Status tone={tone}>
      <span className="cp-hidden">{word}</span>
    </Status>
  )
}
