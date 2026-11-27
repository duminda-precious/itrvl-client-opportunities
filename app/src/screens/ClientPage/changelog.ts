// The changelog: each thing that happened to an opportunity's versions,
// written out as one entry, in the order it happened (oldest first).

import type { Itinerary, LogEvent, Opportunity, VersionKind } from '../../data/types.ts'
import { logOf } from './changes.ts'
import { formatDateTime, formatDates, formatMoney } from './format.ts'
import { words } from './words.ts'

export type LogEntry = {
  key: string
  /** "3 Oct 2026, 10:12 AM" */
  when: string
  /** The version the entry is about: "V2". */
  tag: string
  /** What happened, in plain words. */
  text: string
}

function versionTag(itinerary: Itinerary): string {
  return `${words.versionLetter}${itinerary.version}`
}

function kindWord(kind: VersionKind): string {
  if (kind === 'original') return words.kindOriginal
  if (kind === 'proposal') return words.kindProposal
  return words.kindOption
}

/** "7 nights", "1 night" */
function nights(count: number): string {
  return `${count} ${count === 1 ? words.logNight : words.logNights}`
}

function places(itinerary: Itinerary): string[] {
  return (itinerary.stays ?? '').split(', ').filter((place) => place !== '')
}

/** What differs between a version and the one it was made from, the fields
    that changed only: dates, nights, travelers, places, Sell Price. */
function differences(before: Itinerary, now: Itinerary): string[] {
  const parts: string[] = []

  const datesBefore = formatDates(before.start, before.end)
  const datesNow = formatDates(now.start, now.end)
  if (datesBefore !== datesNow) parts.push(`${datesNow} (${words.logWas} ${datesBefore})`)

  if (before.nights !== now.nights) parts.push(`${nights(now.nights)} (${words.logWas} ${before.nights})`)

  if (before.travelers !== now.travelers) parts.push(`${now.travelers} (${words.logWas} ${before.travelers})`)

  const placesBefore = places(before)
  const placesNow = places(now)
  const added = placesNow.filter((place) => !placesBefore.includes(place))
  const removed = placesBefore.filter((place) => !placesNow.includes(place))
  if (added.length > 0) parts.push(`${words.logAdded} ${added.join(words.logAnd)}`)
  if (removed.length > 0) parts.push(`${words.logRemoved} ${removed.join(words.logAnd)}`)

  if (before.sellPrice !== now.sellPrice) {
    const difference = now.sellPrice - before.sellPrice
    const sign = difference > 0 ? '+' : '−'
    parts.push(`${words.logSellPrice} ${formatMoney(now.sellPrice)} (${sign}${formatMoney(Math.abs(difference))})`)
  }

  return parts
}

function textOf(event: LogEvent, itinerary: Itinerary, opportunity: Opportunity): string {
  const tag = versionTag(itinerary)
  if (event.what === 'lead') return `${tag}${words.logMadeLead}`
  if (event.what === 'inactive') return `${tag}${words.logMadeInactive}`
  if (event.what === 'active') return `${tag}${words.logMadeActive}`

  // A version was created.
  const kind = kindWord(itinerary.kind)
  const from = opportunity.itineraries.find((other) => other.id === event.fromId)
  if (!from) {
    // The first version: its own dates, nights and Sell Price.
    const facts = [
      formatDates(itinerary.start, itinerary.end),
      nights(itinerary.nights),
      `${words.logSellPrice} ${formatMoney(itinerary.sellPrice)}`,
    ]
    return `${kind}${words.logCreated}: ${facts.join(', ')}`
  }
  const parts = differences(from, itinerary)
  const start = `${kind}${words.logCreatedFrom}${versionTag(from)}`
  return parts.length > 0 ? `${start}: ${parts.join(', ')}` : start
}

export function changelogOf(opportunity: Opportunity): LogEntry[] {
  const entries: LogEntry[] = []
  logOf(opportunity).forEach((event, index) => {
    const itinerary = opportunity.itineraries.find((one) => one.id === event.itineraryId)
    if (!itinerary) return
    entries.push({
      key: `${index}-${event.what}-${event.itineraryId}`,
      when: formatDateTime(event.at),
      tag: versionTag(itinerary),
      text: textOf(event, itinerary, opportunity),
    })
  })
  return entries
}
