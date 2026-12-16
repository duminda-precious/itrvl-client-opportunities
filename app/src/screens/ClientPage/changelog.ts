// The changelog: each thing that happened to an opportunity's itineraries,
// made ready to be drawn (spec 005): in days, the newest first. Something to
// do for the designer stands in its own place among them.
// Itineraries are named by their names: no version numbers (decision 2026-12-03).

import type { IconName } from '@ds/components/Icon/Icon.tsx'
import type { ChangeListRow } from '@ds/components/ItineraryCard/ChangeList.tsx'
import type { Itinerary, LogEvent, Opportunity } from '../../data/types.ts'
import { isProposal, leadOf, logOf } from './changes.ts'
import {
  dayBefore,
  dayOf,
  formatDates,
  formatDay,
  formatMoney,
  formatNightCount,
  formatNights,
  formatSellPrice,
} from './format.ts'
import { words } from './words.ts'

export type LogEntry = {
  key: string
  /** Its place in the opportunity's log. */
  index: number
  /** When, as the log keeps it: "2026-11-24T10:05". */
  at: string
  /** What happened: "Proposal created". */
  what: string
  icon: IconName
  /** How the round mark is coloured: as the branch on a proposal's card, as
      the lead's strip, or plain. */
  mark: 'plain' | 'proposal' | 'lead'
  itineraryId: string
  name: string
  /** The itinerary is a proposal today, whatever it was then: it was made
      from another itinerary and is not the lead. A proposal that is the lead
      reads as the lead, on its card and here (spec 006, row 4a). */
  isProposal: boolean
  /** Made as a proposal: the name of the itinerary it was made from. */
  from?: string
  /** On "Made the lead": the name of the lead before it, as it is today. Left
      out when that one is not known, or is there no more. */
  leadBefore?: string
  /** Its own dates, nights and Sell Price. Empty when they are not shown. */
  facts: string[]
  /** What differs from the itinerary it was made from, in plain words. */
  changes: string[]
  /** The same, old value against new, for See Changes. */
  rows: ChangeListRow[]
  /** The client confirmed this one and it is not the lead: the designer is
      asked to make it the lead (spec 005, section 2). */
  toDo: boolean
}

export type LogDay = {
  /** Year-month-day. */
  day: string
  /** "Today", "Yesterday" or "Nov 24, 2026". */
  title: string
  entries: LogEntry[]
}

export type Changelog = {
  /** Every entry. */
  count: number
  /** The entries with something to do. */
  toDoCount: number
  /** The name of the lead now. */
  leadName: string
  days: LogDay[]
}

/** The sign and amount of a change in Sell Price: "+$7,080.00", "−$1,200.00". */
function priceDifference(before: number, now: number): string {
  const difference = now - before
  return `${difference > 0 ? '+' : '−'}${formatMoney(Math.abs(difference))}`
}

/** What a proposal changes from its original, in a few words, for its foot
    and for its line in its original's list (spec 006, rows 4d and 5b).
    `nights`: "2 more nights", "1 fewer night" or "Same nights". `price`:
    "+$7,080.00", "−$9,360.00" or "Same price". A word joiner (U+2060), which
    is not seen, stands between the sign and the "$", so a line never breaks
    there and leaves the sign without its amount. */
export function changedInShort(original: Itinerary, proposal: Itinerary): { nights: string; price: string } {
  const nights = proposal.nights - original.nights
  const price = proposal.sellPrice - original.sellPrice
  return {
    nights: nights > 0 ? words.moreNights(nights) : nights < 0 ? words.fewerNights(-nights) : words.sameNights,
    price: price === 0 ? words.samePrice : `${price > 0 ? '+' : '−'}\u2060${formatMoney(Math.abs(price))}`,
  }
}

/** What a proposal changes from its original, one row for each thing that
    changed and only those, in the order spec 002 names them: Travelers,
    Nights, Dates, Stays (a row per stay added or removed), Sell Price with
    the difference. For the rows a proposal's foot opens, and for See Changes
    in the changelog, so the two always agree (spec 005, section 4). */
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

/** What differs between a proposal and the itinerary it was made from, in plain
    words and only what differs: "2 nights longer", "1 stay added",
    "$7,080.00 more". New dates are named only when the nights are the same:
    a longer trip always has other dates (spec 005, section 4). */
export function plainChanges(before: Itinerary, now: Itinerary): string[] {
  const parts: string[] = []

  const nights = now.nights - before.nights
  if (nights > 0) parts.push(words.nightsLonger(nights))
  else if (nights < 0) parts.push(words.nightsShorter(-nights))
  else if (before.start !== now.start || before.end !== now.end) parts.push(words.newDates)

  const added = now.stays.filter((stay) => !before.stays.includes(stay)).length
  const removed = before.stays.filter((stay) => !now.stays.includes(stay)).length
  if (added > 0) parts.push(words.staysAdded(added))
  if (removed > 0) parts.push(words.staysRemoved(removed))

  if (before.travelers !== now.travelers) parts.push(words.newTravelers)

  const price = now.sellPrice - before.sellPrice
  if (price > 0) parts.push(words.priceMore(formatMoney(price)))
  else if (price < 0) parts.push(words.priceLess(formatMoney(-price)))

  return parts
}

const ownFacts = (itinerary: Itinerary): string[] => [
  formatDates(itinerary.start, itinerary.end),
  formatNightCount(itinerary.nights),
  formatSellPrice(itinerary.sellPrice),
]

/** What happened, its icon and the colour of its mark. The icons of the round
    marks are all from one set, the Tabler drawings (decision 2026-12-14). */
const HAPPENED: Record<Exclude<LogEvent['what'], 'created'>, Pick<LogEntry, 'what' | 'icon' | 'mark'>> = {
  confirmed: { what: words.logConfirmed, icon: 'tabler-check', mark: 'plain' },
  lead: { what: words.logMadeLead, icon: 'tabler-chevron-up', mark: 'lead' },
  inactive: { what: words.logMadeInactive, icon: 'tabler-eye-off', mark: 'plain' },
  active: { what: words.logMadeActive, icon: 'tabler-eye', mark: 'plain' },
}

/** The last time the client confirmed an itinerary: its event's place in the
    log and the event. Of two in the same minute, the later one in the log. */
function lastConfirmed(opportunity: Opportunity, itineraryId: string | null) {
  return logOf(opportunity)
    .map((event, index) => ({ event, index }))
    .filter(({ event }) => event.what === 'confirmed' && event.itineraryId === itineraryId)
    .reduce<{ event: LogEvent; index: number } | null>(
      (last, one) => (last === null || one.event.at >= last.event.at ? one : last),
      null,
    )
}

/** There is something to do: the client confirmed this itinerary, it is not
    the lead, and it can be: the opportunity is current and the itinerary is
    still Confirmed (spec 005, section 2). Nothing is kept about it, so it is
    there again whenever the lead is put back by hand. It is not asked when the
    client confirmed the present lead after it: the client's latest yes is then
    the lead already. */
function isToDo(event: LogEvent, index: number, opportunity: Opportunity): boolean {
  if (event.what !== 'confirmed' || opportunity.group !== 'current' || event.itineraryId === opportunity.leadId) {
    return false
  }
  const itinerary = opportunity.itineraries.find((one) => one.id === event.itineraryId)
  if (itinerary?.status !== 'Confirmed') return false
  if (lastConfirmed(opportunity, event.itineraryId)?.index !== index) return false
  const lead = lastConfirmed(opportunity, opportunity.leadId)
  if (lead === null) return true
  return lead.event.at === event.at ? lead.index < index : lead.event.at < event.at
}

/** How many things there are to do in an opportunity. */
export function toDoCountOf(opportunity: Opportunity): number {
  return logOf(opportunity).filter((event, index) => isToDo(event, index, opportunity)).length
}

function entryOf(event: LogEvent, index: number, itinerary: Itinerary, opportunity: Opportunity): LogEntry {
  const other = (id: string | undefined) => opportunity.itineraries.find((one) => one.id === id)
  const base = {
    key: `${index}-${event.what}-${event.itineraryId}`,
    index,
    at: event.at,
    itineraryId: itinerary.id,
    name: itinerary.name,
    isProposal: isProposal(itinerary) && itinerary.id !== opportunity.leadId,
    facts: [],
    changes: [],
    rows: [],
    toDo: isToDo(event, index, opportunity),
  }

  if (event.what === 'created') {
    if (event.fromId === undefined) {
      return { ...base, what: words.logItineraryCreated, icon: 'tabler-plus', mark: 'plain', facts: ownFacts(itinerary) }
    }
    const from = other(event.fromId)
    return {
      ...base,
      what: words.logProposalCreated,
      icon: 'tabler-git-branch',
      mark: 'proposal',
      from: from?.name,
      changes: from ? plainChanges(from, itinerary) : [],
      rows: from ? changeRows(from, itinerary) : [],
    }
  }

  if (event.what === 'lead') return { ...base, ...HAPPENED.lead, leadBefore: other(event.leadBeforeId)?.name }

  return { ...base, ...HAPPENED[event.what] }
}

/** The changelog of one opportunity, as it reads on this day (year-month-day). */
export function changelogOf(opportunity: Opportunity, today: string): Changelog {
  const entries: LogEntry[] = []
  logOf(opportunity).forEach((event, index) => {
    const itinerary = opportunity.itineraries.find((one) => one.id === event.itineraryId)
    if (!itinerary) return
    entries.push(entryOf(event, index, itinerary, opportunity))
  })

  // The newest first. Of two in the same minute, the later one in the log.
  entries.sort((a, b) => (a.at === b.at ? b.index - a.index : a.at < b.at ? 1 : -1))

  const yesterday = dayBefore(today)
  const days: LogDay[] = []
  entries.forEach((entry) => {
    const day = dayOf(entry.at)
    const last = days[days.length - 1]
    if (last?.day === day) {
      last.entries.push(entry)
      return
    }
    const title = day === today ? words.today : day === yesterday ? words.yesterday : formatDay(day)
    days.push({ day, title, entries: [entry] })
  })

  return { count: entries.length, toDoCount: toDoCountOf(opportunity), leadName: leadOf(opportunity)?.name ?? '', days }
}
