// The changelog: each thing that happened to an opportunity's itineraries,
// written out as one entry, in the order it happened (oldest first).
// Itineraries are named by their names: no version numbers (decision 2026-12-03).

import type { ChangeListRow } from '@ds/components/ItineraryCard/ChangeList.tsx'
import type { Itinerary, LogEvent, Opportunity } from '../../data/types.ts'
import { isProposal, logOf } from './changes.ts'
import { formatDateTime, formatDates, formatMoney, formatNights, formatSellPrice } from './format.ts'
import { words } from './words.ts'

export type LogEntry = {
  key: string
  /** "Oct 3, 2026, 10:12 AM" */
  when: string
  /** The name of the itinerary the entry is about. */
  name: string
  /** For an entry that starts with the itinerary's name: what follows it,
      " was made the lead". Left out when an itinerary was created. */
  after?: string
  /** For an itinerary that was created: the line under its name, "Option
      created from Botswana Adventure, first draft: 7 Nights (was 8 Nights)". */
  detail?: string
}

/** The sign and amount of a change in Sell Price: "+$7,080.00", "−$1,200.00". */
function priceDifference(before: number, now: number): string {
  const difference = now - before
  return `${difference > 0 ? '+' : '−'}${formatMoney(Math.abs(difference))}`
}

/** What a proposal changes from its parent, one row for each thing that
    changed and only those, in the order spec 002 names them: Travelers,
    Nights, Dates, Stays (a row per stay added or removed), Sell Price with
    the difference. For the proposal card's ChangeList. */
export function changeRows(parent: Itinerary, proposal: Itinerary): ChangeListRow[] {
  const rows: ChangeListRow[] = []
  if (parent.travelers !== proposal.travelers) {
    rows.push({ label: words.travelers, from: parent.travelers, to: proposal.travelers })
  }
  if (parent.nights !== proposal.nights) {
    rows.push({ label: words.nights, from: formatNights(parent.nights), to: formatNights(proposal.nights) })
  }
  const datesBefore = formatDates(parent.start, parent.end)
  const datesNow = formatDates(proposal.start, proposal.end)
  if (datesBefore !== datesNow) rows.push({ label: words.changeDates, from: datesBefore, to: datesNow })
  proposal.stays
    .filter((stay) => !parent.stays.includes(stay))
    .forEach((stay) => rows.push({ label: words.changeStays, to: words.changeAdded(stay) }))
  parent.stays
    .filter((stay) => !proposal.stays.includes(stay))
    .forEach((stay) => rows.push({ label: words.changeStays, to: words.changeRemoved(stay) }))
  if (parent.sellPrice !== proposal.sellPrice) {
    rows.push({
      label: words.sellPrice,
      from: formatMoney(parent.sellPrice),
      to: formatMoney(proposal.sellPrice),
      difference: priceDifference(parent.sellPrice, proposal.sellPrice),
    })
  }
  return rows
}

/** What differs between an itinerary and the one it was made from, the fields
    that changed only: dates, nights, travelers, stays added and removed, Sell
    Price and the difference. Used by the changelog. */
export function differences(before: Itinerary, now: Itinerary): string[] {
  const parts: string[] = []

  const datesBefore = formatDates(before.start, before.end)
  const datesNow = formatDates(now.start, now.end)
  if (datesBefore !== datesNow) parts.push(`${datesNow} (${words.logWas} ${datesBefore})`)

  if (before.nights !== now.nights) {
    parts.push(`${formatNights(now.nights)} (${words.logWas} ${formatNights(before.nights)})`)
  }

  if (before.travelers !== now.travelers) parts.push(`${now.travelers} (${words.logWas} ${before.travelers})`)

  const added = now.stays.filter((stay) => !before.stays.includes(stay))
  const removed = before.stays.filter((stay) => !now.stays.includes(stay))
  if (added.length > 0) parts.push(`${words.logAdded} ${added.join(words.logAnd)}`)
  if (removed.length > 0) parts.push(`${words.logRemoved} ${removed.join(words.logAnd)}`)

  if (before.sellPrice !== now.sellPrice) {
    parts.push(`${formatSellPrice(now.sellPrice)} (${priceDifference(before.sellPrice, now.sellPrice)})`)
  }

  return parts
}

/** The line under the name of an itinerary that was created. */
function createdDetail(event: LogEvent, itinerary: Itinerary, opportunity: Opportunity): string {
  const from = opportunity.itineraries.find((other) => other.id === event.fromId)
  if (!from) {
    // The first itinerary: its own dates, nights and Sell Price.
    const facts = [
      formatDates(itinerary.start, itinerary.end),
      formatNights(itinerary.nights),
      formatSellPrice(itinerary.sellPrice),
    ]
    return `${words.logCreated}: ${facts.join(', ')}`
  }
  const start = `${isProposal(itinerary) ? words.logProposalFrom : words.logOptionFrom}${from.name}`
  const parts = differences(from, itinerary)
  return parts.length > 0 ? `${start}: ${parts.join(', ')}` : start
}

const AFTER: Record<Exclude<LogEvent['what'], 'created'>, string> = {
  lead: words.logMadeLead,
  inactive: words.logMadeInactive,
  active: words.logMadeActive,
}

export function changelogOf(opportunity: Opportunity): LogEntry[] {
  const entries: LogEntry[] = []
  logOf(opportunity).forEach((event, index) => {
    const itinerary = opportunity.itineraries.find((one) => one.id === event.itineraryId)
    if (!itinerary) return
    const entry = { key: `${index}-${event.what}-${event.itineraryId}`, when: formatDateTime(event.at), name: itinerary.name }
    entries.push(
      event.what === 'created'
        ? { ...entry, detail: createdDetail(event, itinerary, opportunity) }
        : { ...entry, after: AFTER[event.what] },
    )
  })
  return entries
}
