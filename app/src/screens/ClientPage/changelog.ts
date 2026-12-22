// The changelog: each thing that happened to an opportunity's itineraries,
// made ready to be drawn (spec 005, as spec 008 changed it): in days, the
// newest first, each entry a card with one plain sentence. Something to do
// for the designer stands in its own place among them.
// Itineraries are named by their names: no version numbers (decision 2026-12-03).

import type { IconName } from '@ds/components/Icon/Icon.tsx'
import type { ChangeListRow } from '@ds/components/ItineraryCard/ChangeList.tsx'
import type { Itinerary, LogEvent, Opportunity } from '../../data/types.ts'
import { isInactive, isProposal, logOf, originalOf } from './changes.ts'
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
import type { Sentence } from './words.ts'

/** The kinds of entry the filter chips tell apart (spec 008, 6a). "other" is
    Made the lead, Made inactive and Made active, and Itinerary cancelled
    (spec 009, 3f). */
export type LogKind = 'created' | 'edited' | 'proposal' | 'confirmed' | 'payment' | 'other'

/** What Cancel Itinerary does on one row of a clash (spec 009, sections 2
    and 3): what the window that asks first says, and what follows a yes. */
export type CancelPlan = {
  /** The cancellation fee, SAMPLE. Left out, there is no fee. */
  fee?: number
  /** The lead once this one is cancelled, when it is one of the itineraries
      left on the card (3b), and whether it becomes the lead or is it
      already. With one left, that one. With two or more, the lead changes
      only when the one cancelled is the lead: it goes to the card's own
      itinerary, or else to the one confirmed last. Left out when the lead
      is none of them and stays as it is. */
  lead?: { itineraryId: string; name: string; becomes: boolean }
  /** The itineraries of the card that are left, in the cards' order. */
  leftIds: string[]
  /** No clash is left among them: the card turns plain (3e). */
  resolves: boolean
}

/** One confirmed itinerary in an entry's confirmed list (spec 008, 4b): a
    row that goes to its card. */
export type ConfirmedRow = {
  itineraryId: string
  /** In full; the panel never cuts it. */
  name: string
  /** Its own dates and nights: "Dec 18 – Dec 30, 2027", "12 nights". */
  dates: string
  nights: string
  bookingReference?: string
  isLead: boolean
  /** "Go to Itinerary" or "Go to Proposal": what the row does, for a screen reader. */
  goToLabel: string
  /** Cancel Itinerary is offered under this row (spec 009, 1a): on each
      itinerary of a clash that is still to settle. Left out everywhere else. */
  cancel?: CancelPlan
}

/** Itineraries confirmed for the same days, under the line that names the
    days. */
export type ConfirmedClash = {
  /** "Same dates: Dec 18 – Dec 30, 2027", with ", kept on purpose" once Keep Both settled it. */
  line: string
  /** "open": this entry's own, still to settle. "kept": settled with Keep
      Both. "quiet": a clash that is not this entry's own, which its own
      entry asks about. */
  tone: 'open' | 'kept' | 'quiet'
  rows: ConfirmedRow[]
}

/** The confirmed itineraries of the opportunity, as an entry shows them
    (spec 008, 4b; spec 009, section 4). Every one of them is in exactly one
    part. The first two stand under the sentence; the last two below the
    buttons, each in a container of its own. */
export type ConfirmedList = {
  /** The entry's own itinerary and the ones confirmed for its days. Left out
      when none are. */
  clash?: ConfirmedClash
  /** On a card whose clash was resolved by cancelling (spec 009, 3e): the
      itineraries of it that are left. Left out on every other card. */
  left?: ConfirmedRow[]
  /** The others that clash, with each other and not with the entry's own:
      one part for each such clash, in the quiet tone. Empty when there are
      none. */
  apart: ConfirmedClash[]
  /** "Also confirmed, no clash": the ones on the same dates as no other
      confirmed itinerary at all. Empty when there are none. */
  others: ConfirmedRow[]
}

export type LogEntry = {
  key: string
  /** Its place in the opportunity's log. */
  index: number
  /** When, as the log keeps it: "2026-11-24T10:05". */
  at: string
  /** What happened, the entry's title: "Proposal created". */
  what: string
  icon: IconName
  /** How the round mark is coloured: as the branch on a proposal's card, as
      the lead's strip, or plain. */
  mark: 'plain' | 'proposal' | 'lead'
  /** Which chip shows it. */
  kind: LogKind
  /** Made the lead, Made inactive, Made active: the title is muted (spec 008, 1d). */
  quiet: boolean
  itineraryId: string
  name: string
  /** "Go to Proposal" when the itinerary is a proposal today, whatever it
      was then: it was made from another itinerary and is not the lead. A
      proposal that is the lead reads as the lead, on its card and here
      (spec 006, row 4a). Every other: "Go to Itinerary". */
  goToLabel: string
  /** Who did what, to which itinerary, in one sentence (spec 008, 2a). */
  sentence: Sentence
  /** The quiet line under it (2b): an itinerary's own dates, nights and Sell
      Price; what an edit or a proposal changed, in plain words; what is left
      to pay. Empty when there is nothing to say. */
  changed: string[]
  /** What changed, old value against new, for See Changes. */
  rows: ChangeListRow[]
  /** The name of those rows for a screen reader, when they are a proposal's:
      "Changes from Japan for Christmas". */
  rowsName?: string
  /** The one short step after "Next:" (2c). Left out when nothing is asked. */
  next?: string
  /** There is something to do here: the one tinted card (1b). Counted once,
      on the strip and on the To Do chip alike. */
  toDo: boolean
  /** Promote to Lead is offered: the client confirmed an itinerary that is
      not the lead, and it clashes with none (4a). Not on a double booking
      (spec 009, 1c). */
  promote: boolean
  /** Keep Both is offered, on a double booking that is not settled: the
      button's words, "Keep Both", or "Keep All 3" with three or more in the
      clash, and the notice that follows a press. Left out when it is not
      offered. */
  keepBoth?: { label: string; notice: string }
  /** The confirmed list (4b). Left out on every entry that shows none. */
  confirmed?: ConfirmedList
  /** The entry has its own "Go to" button. Not when the rows of its
      confirmed list take that place (4b). */
  hasGoTo: boolean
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

/** What differs between a proposal and the itinerary it was made from, or
    between an itinerary after an edit and before it, in plain words and only
    what differs: "2 nights longer", "1 stay added", "$7,080.00 more". New
    dates are named only when the nights are the same: a longer trip always
    has other dates (spec 005, section 4). */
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

/** An event and its place in the log. */
type Placed = { event: LogEvent; index: number }

/** Whether one event came after another. Of two in the same minute, the
    later one in the log. */
const isLater = (one: Placed, than: Placed): boolean =>
  one.event.at === than.event.at ? one.index > than.index : one.event.at > than.event.at

/** The last time an itinerary was confirmed, by the client or with Mark as
    Confirmed: its event and its place in the log. */
function lastConfirmed(opportunity: Opportunity, itineraryId: string | null): Placed | null {
  return logOf(opportunity)
    .map((event, index) => ({ event, index }))
    .filter(({ event }) => event.what === 'confirmed' && event.itineraryId === itineraryId)
    .reduce<Placed | null>((last, one) => (last === null || isLater(one, last) ? one : last), null)
}

/** Whether an itinerary was last confirmed before an event. One that the log
    has no yes for was confirmed before the log began. */
const saidYesBefore = (opportunity: Opportunity, itineraryId: string, than: Placed): boolean => {
  const theirs = lastConfirmed(opportunity, itineraryId)
  return theirs === null || isLater(than, theirs)
}

/** Two itineraries are on the same dates when their travel dates overlap
    (spec 008, 4h): they share at least one night. The one rule for the
    changelog and for the yellow edge on the cards (section 10a). An itinerary's last day is
    the day it leaves, so one that ends on the day another starts shares no
    night with it, and the two do not clash. */
const sameDates = (one: Itinerary, other: Itinerary): boolean => one.start < other.end && other.start < one.end

/** The days a confirmed itinerary shares with the ones it clashes with, as
    the clash line names them: "Dec 18 – Dec 30, 2027". */
function sharedDays(itinerary: Itinerary, partners: Itinerary[]): string {
  const earliest = partners.reduce((start, one) => (one.start < start ? one.start : start), partners[0].start)
  const latest = partners.reduce((end, one) => (one.end > end ? one.end : end), partners[0].end)
  return formatDates(
    itinerary.start > earliest ? itinerary.start : earliest,
    itinerary.end < latest ? itinerary.end : latest,
  )
}

/** The days a set of confirmed itineraries has in common with the confirmed
    itineraries on their dates, from the first such day to the last, as the
    clash line of that set names them. For two itineraries, the days they
    share. */
function clashDays(set: Itinerary[], confirmed: Itinerary[]): string {
  const shared = set.flatMap((one) =>
    confirmed
      .filter((other) => other !== one && sameDates(one, other))
      .map((other) => ({
        start: one.start > other.start ? one.start : other.start,
        end: one.end < other.end ? one.end : other.end,
      })),
  )
  return formatDates(
    shared.reduce((start, days) => (days.start < start ? days.start : start), shared[0].start),
    shared.reduce((end, days) => (days.end > end ? days.end : end), shared[0].end),
  )
}

/** The confirmed itineraries that are not on an entry's own dates, sorted
    for its list (spec 008, 4b).
    - "apart": the ones on the same dates as another confirmed itinerary,
      each clash a set of its own, in the cards' order. They are not this
      entry's to settle, and they are not fine either.
    - "fine": the ones that share no night with any confirmed itinerary.
      Only these go under "Also confirmed, no clash". */
type Rest = { apart: { itineraries: Itinerary[]; days: string }[]; fine: Itinerary[] }

function restOf(rest: Itinerary[], confirmed: Itinerary[]): Rest {
  const clashes = (one: Itinerary) => confirmed.some((other) => other !== one && sameDates(one, other))
  const sets = rest.filter(clashes).reduce<Itinerary[][]>((sets, one) => {
    const touching = sets.filter((set) => set.some((other) => sameDates(one, other)))
    if (touching.length === 0) return [...sets, [one]]
    // It joins the sets it touches into one, in the place of the first.
    const joined = [...touching.flat(), one]
    return sets.filter((set) => !touching.slice(1).includes(set)).map((set) => (set === touching[0] ? joined : set))
  }, [])
  return {
    apart: sets.map((itineraries) => ({ itineraries, days: clashDays(itineraries, confirmed) })),
    fine: rest.filter((one) => !clashes(one)),
  }
}

/** What a "confirmed" entry stands for today (spec 008, section 4, as spec
    009 changed it). The one rule behind the tinted card, its buttons, the To
    Do chip and the "1 to do" of the folded strip.
    - "plain": nothing is asked and no list is shown.
    - "promote" (4a): the client confirmed an itinerary that is not the lead,
      and no other confirmed itinerary is on its dates.
    - "double" (4b): it is confirmed for the same dates as at least one other
      confirmed itinerary. It asks, whichever of them is the lead, until
      Keep Both says it is on purpose, or cancelling leaves no clash.
    - "resolved" (spec 009, 3e): its double booking is over, because one of
      the itineraries was cancelled from this card. */
type Standing =
  | { is: 'plain' }
  | { is: 'promote'; rest: Rest }
  | {
      is: 'double'
      /** Keep Both settled it. */
      kept: boolean
      /** The other itineraries confirmed for the same dates, in the cards' order. */
      partners: Itinerary[]
      /** The one of them the sentence names: its original when that is one
          of them, else the first. */
      other: Itinerary
      /** Every other confirmed itinerary, for the list. */
      rest: Rest
    }
  | {
      is: 'resolved'
      /** The itinerary whose cancelling left no clash on this card. */
      cancelled: Itinerary
      /** The itineraries of the card that are still confirmed, in the cards' order. */
      left: Itinerary[]
      rest: Rest
    }

function standingOf(event: LogEvent, index: number, opportunity: Opportunity): Standing {
  const plain: Standing = { is: 'plain' }
  // A past opportunity has nothing to do (4g).
  if (event.what !== 'confirmed' || opportunity.group !== 'current') return plain
  const itinerary = opportunity.itineraries.find((one) => one.id === event.itineraryId)
  if (!itinerary) return plain

  // Resolved by cancelling (spec 009, 3e). It says so for good: nothing
  // brings a cancelled itinerary back. The itineraries left are the card's
  // own and the ones on its dates that were confirmed before it, as the
  // card had them; its own may be the one that was cancelled.
  const cancelled =
    event.settled === 'cancelled' ? opportunity.itineraries.find((one) => one.id === event.cancelledId) : undefined
  if (cancelled) {
    const stillConfirmed = opportunity.itineraries.filter((one) => one.status === 'Confirmed')
    const left = stillConfirmed.filter(
      (one) =>
        one.id === itinerary.id || (sameDates(one, itinerary) && saidYesBefore(opportunity, one.id, { event, index })),
    )
    const rest = restOf(
      stillConfirmed.filter((one) => !left.includes(one)),
      stillConfirmed,
    )
    return { is: 'resolved', cancelled, left, rest }
  }

  if (itinerary.status !== 'Confirmed') return plain
  // Only the last yes to an itinerary speaks for it.
  if (lastConfirmed(opportunity, itinerary.id)?.index !== index) return plain

  const confirmed = opportunity.itineraries.filter((one) => one.id !== itinerary.id && one.status === 'Confirmed')
  const partners = confirmed.filter((one) => sameDates(one, itinerary))
  // The list only: it changes nothing about what there is to do.
  const rest = restOf(
    confirmed.filter((one) => !partners.includes(one)),
    [itinerary, ...confirmed],
  )

  if (partners.length > 0) {
    // One card carries a double booking: the newest yes among the
    // itineraries in it. An older "Client confirmed" entry does not nag.
    const carries = partners.every((partner) => saidYesBefore(opportunity, partner.id, { event, index }))
    if (!carries) return plain
    const original = originalOf(opportunity, itinerary)
    const other = partners.find((one) => one.id === original?.id) ?? partners[0]
    return { is: 'double', kept: event.settled === 'kept-both', partners, other, rest }
  }

  // 4a, as spec 005, section 2. Nothing is kept about it, so it is there
  // again whenever the lead is put back by hand. It is not asked when the
  // client confirmed the present lead after it: the client's latest yes is
  // then the lead already.
  if (itinerary.id === opportunity.leadId) return plain
  const lead = lastConfirmed(opportunity, opportunity.leadId)
  if (lead !== null && isLater(lead, { event, index })) return plain
  return { is: 'promote', rest }
}

/** There is something to do at this entry: Promote to Lead (4a), or a double
    booking that is not settled, which is one thing to do until Keep Both
    settles it or cancelling leaves no clash (4c; spec 009, 1d and 3d). */
const isToDo = (standing: Standing): boolean =>
  standing.is === 'promote' || (standing.is === 'double' && !standing.kept)

/** How many things there are to do in an opportunity. */
export function toDoCountOf(opportunity: Opportunity): number {
  return logOf(opportunity).filter((event, index) => isToDo(standingOf(event, index, opportunity))).length
}

/** A double booking that waits to be settled: the entry that asks about it,
    by its place in the log, and how many itineraries are confirmed for the
    same dates in it, the entry's own included. */
export type DoubleBooking = { eventIndex: number; count: number }

/** The double bookings of an opportunity that wait to be settled, the newest
    first, for the banner above the list (spec 009, section 6). The to-do's
    own rule is asked, not a second one (6c): each is an entry that stands
    for a double booking and has something to do. So Keep Both takes it away
    and its Undo brings it back, cancelling takes it away once no clash is
    left, and a past opportunity has none. `count` is the number in that
    entry's title. Promote to Lead is something to do too, and is not one of
    these. */
export function doubleBookingsOf(opportunity: Opportunity): DoubleBooking[] {
  return logOf(opportunity)
    .map((event, index) => ({ event, index, standing: standingOf(event, index, opportunity) }))
    .flatMap(({ event, index, standing }) =>
      standing.is === 'double' && isToDo(standing) ? [{ event, index, count: standing.partners.length + 1 }] : [],
    )
    .sort((one, other) => (isLater(one, other) ? -1 : 1))
    .map(({ index, count }) => ({ eventIndex: index, count }))
}

/** The itineraries in conflict, for the yellow edge on their cards (spec 008,
    section 10): each one that is Confirmed for the same dates as another
    Confirmed one, with the ones it clashes with, in the cards' order. Only
    in a current opportunity (10e).
    A pair is not in conflict once Keep Both said it is on purpose (10d).
    That is read from the log as it is, with nothing more kept: Keep Both is
    pressed on the newest yes of a clash, so it stands for that itinerary
    together with every itinerary on its dates that was confirmed before it,
    two or more, and for each pair among those. An itinerary confirmed later
    is not one of them, so its pairs are in conflict until Keep Both is
    pressed for them too. A cancelled itinerary is no longer Confirmed, so
    it is in no conflict, and neither is the one it clashed with unless
    that one clashes with another (spec 009, 3d). */
export function conflictsOf(opportunity: Opportunity): Map<string, Itinerary[]> {
  const conflicts = new Map<string, Itinerary[]>()
  if (opportunity.group !== 'current') return conflicts
  const confirmed = opportunity.itineraries.filter((one) => one.status === 'Confirmed')

  // Each Keep Both that stands: the itineraries it was pressed for.
  const kept: Itinerary[][] = []
  logOf(opportunity).forEach((event, index) => {
    if (event.what !== 'confirmed' || event.settled !== 'kept-both') return
    const itinerary = confirmed.find((one) => one.id === event.itineraryId)
    if (!itinerary || lastConfirmed(opportunity, itinerary.id)?.index !== index) return
    const together = confirmed.filter(
      (one) => one !== itinerary && sameDates(one, itinerary) && saidYesBefore(opportunity, one.id, { event, index }),
    )
    kept.push([itinerary, ...together])
  })
  const onPurpose = (one: Itinerary, other: Itinerary) =>
    kept.some((those) => those.includes(one) && those.includes(other))

  confirmed.forEach((one) => {
    const clashing = confirmed.filter((other) => other !== one && sameDates(one, other) && !onPurpose(one, other))
    if (clashing.length > 0) conflicts.set(one.id, clashing)
  })
  return conflicts
}

/** The itinerary as it stood right after one event of the log: as it is
    today, less every later edit that the log remembers. */
function asItWas(opportunity: Opportunity, itinerary: Itinerary, index: number): Itinerary {
  const nextEdit = logOf(opportunity).find(
    (event, place) => place > index && event.what === 'edited' && event.itineraryId === itinerary.id && event.before,
  )
  return nextEdit ? { ...itinerary, ...nextEdit.before } : itinerary
}

/** "Next:" on an entry that is not a "confirmed" one is said only while it
    still applies (spec 008, 2c): on the newest entry about that itinerary, in
    a current opportunity, while the itinerary is active and not cancelled.
    Old entries do not nag. */
function stillApplies(event: LogEvent, index: number, itinerary: Itinerary, opportunity: Opportunity): boolean {
  if (opportunity.group !== 'current' || isInactive(itinerary) || itinerary.status === 'Cancelled') return false
  return !logOf(opportunity).some(
    (other, place) => other.itineraryId === itinerary.id && isLater({ event: other, index: place }, { event, index }),
  )
}

/** The names the sentences use. */
type People = {
  /** Who did it: "You", or the colleague the event names. */
  who: string
  /** The client's first name, or "the client"; and the same at the start of a sentence. */
  client: string
  clientFirst: string
}

/** Of several confirmed itineraries, the one confirmed last. One that the
    log has no yes for was confirmed before the log began, so it is the last
    only among its like, where the first in the cards' order stands. */
function confirmedLast(opportunity: Opportunity, among: Itinerary[]): Itinerary | undefined {
  return among.reduce<Itinerary | undefined>((last, one) => {
    if (last === undefined) return one
    const theirs = lastConfirmed(opportunity, one.id)
    const best = lastConfirmed(opportunity, last.id)
    return theirs !== null && (best === null || isLater(theirs, best)) ? one : last
  }, undefined)
}

/** What Cancel Itinerary does to one itinerary of a clash (spec 009, section
    3), worked out before the window asks, so the window can say it.
    `inClash` is the card's own itinerary and the ones on its dates. */
function cancelPlanOf(one: Itinerary, own: Itinerary, inClash: Itinerary[], opportunity: Opportunity): CancelPlan {
  const left = inClash.filter((other) => other !== one)
  const isLead = (other: Itinerary) => other.id === opportunity.leadId
  // 3b. One left: it is the lead from now on. Two or more left: the lead
  // moves only when the one cancelled is the lead, to the one the client
  // said yes to on this card, or else to the one confirmed last.
  const lead =
    left.length === 1
      ? left[0]
      : isLead(one)
        ? left.includes(own)
          ? own
          : confirmedLast(opportunity, left)
        : left.find(isLead)
  // 3e. The clash rule itself is asked what would be left in conflict: the
  // card is resolved when no two of those left on it still are.
  const after = conflictsOf({
    ...opportunity,
    itineraries: opportunity.itineraries.map((each) => (each === one ? { ...each, status: 'Cancelled' } : each)),
  })
  const stillClash = (other: Itinerary) => (after.get(other.id) ?? []).some((partner) => left.includes(partner))
  return {
    fee: one.cancellationFee || undefined,
    lead: lead ? { itineraryId: lead.id, name: lead.name, becomes: !isLead(lead) } : undefined,
    leftIds: left.map((other) => other.id),
    resolves: !left.some(stillClash),
  }
}

/** A "confirmed" entry (spec 008, sections 3 and 4, as spec 009 changed
    them): what it says and offers follows from what it stands for today. */
function confirmedEntryOf(
  event: LogEvent,
  standing: Standing,
  itinerary: Itinerary,
  opportunity: Opportunity,
  people: People,
): Pick<LogEntry, 'what' | 'sentence' | 'next' | 'promote' | 'keepBoth' | 'confirmed' | 'hasGoTo'> {
  const goToLabelOf = (one: Itinerary) =>
    isProposal(one) && one.id !== opportunity.leadId ? words.goToProposal : words.goToItinerary
  const rowOf = (one: Itinerary): ConfirmedRow => ({
    itineraryId: one.id,
    name: one.name,
    dates: formatDates(one.start, one.end),
    nights: formatNightCount(one.nights),
    bookingReference: one.bookingReference,
    isLead: one.id === opportunity.leadId,
    goToLabel: goToLabelOf(one),
  })

  const what = event.marked ? words.logMarkedConfirmed : words.logConfirmed
  // "Claire said yes to [name]." In a double booking a second short sentence
  // follows it (spec 008, 11a).
  const saidYes = event.marked
    ? words.saysMarkedConfirmed(people.who, itinerary.name, people.client)
    : words.saysConfirmed(people.clientFirst, itinerary.name)
  const nothing = { what, promote: false, hasGoTo: true }
  // The confirmed itineraries that are not on this one's dates: each clash
  // among them under its own days, in the quiet tone, since its own entry
  // asks about it; then the ones that clash with nothing.
  const restOfList = ({ apart, fine }: Rest): Pick<ConfirmedList, 'apart' | 'others'> => ({
    apart: apart.map(({ itineraries, days }) => ({
      line: words.sameDates(days),
      tone: 'quiet',
      rows: itineraries.map(rowOf),
    })),
    others: fine.map(rowOf),
  })
  const hasRest = ({ apart, fine }: Rest) => apart.length + fine.length > 0

  if (standing.is === 'plain') return { ...nothing, sentence: saidYes }

  if (standing.is === 'promote') {
    return {
      ...nothing,
      sentence: saidYes,
      next: words.nextPromote,
      promote: true,
      // This one clashes with nothing, so the list has no part of its own.
      confirmed: hasRest(standing.rest) ? restOfList(standing.rest) : undefined,
    }
  }

  if (standing.is === 'resolved') {
    // Spec 009, 3e: plain, where it stands. The one who cancelled is the
    // person using the prototype. "[other] is the lead." is said while the
    // lead is one of the itineraries left on this card, so it stays true
    // when the lead is moved on by hand.
    const { cancelled, left, rest } = standing
    const lead = left.find((one) => one.id === opportunity.leadId)
    return {
      what: words.logResolved,
      promote: false,
      sentence: [...words.saysCancelled(words.you, cancelled.name), ...(lead ? words.thenIsLead(lead.name) : [])],
      confirmed: left.length > 0 || hasRest(rest) ? { left: left.map(rowOf), ...restOfList(rest) } : undefined,
      // The rows of the ones left take the place of the "Go to" button.
      hasGoTo: left.length === 0,
    }
  }

  const { kept, partners, other, rest } = standing
  const days = sharedDays(itinerary, partners)
  // The one just confirmed first, then the ones it clashes with.
  const inClash = [itinerary, ...partners]
  // The rows of the list take the place of the "Go to" button.
  const double = { ...nothing, hasGoTo: false }
  // How many are confirmed for the same dates, this one included. With two,
  // the sentence names the other one; with three or more the words count
  // them, and the number follows the count everywhere (11b).
  const count = inClash.length
  const two = count === 2

  if (kept) {
    return {
      ...double,
      sentence: [...saidYes, two ? words.thenKeptBoth : words.thenKeptAll(count)],
      confirmed: { clash: { line: words.sameDatesKept(days), tone: 'kept', rows: inClash.map(rowOf) }, ...restOfList(rest) },
    }
  }

  // Still to settle (spec 009, section 1). The card is the same whichever of
  // them is the lead: the sentence and the "Lead" tag say which (1c). Each
  // row has its own Cancel Itinerary (1a), and under the list is Keep Both.
  const isLead = itinerary.id === opportunity.leadId
  const others = count - 1
  const then: Sentence = two
    ? isLead
      ? words.thenLeadButConfirmed(other.name)
      : words.thenStillConfirmed(other.name)
    : [isLead ? words.thenLeadButOthersConfirmed(others) : words.thenOthersStillConfirmed(others)]
  return {
    ...double,
    what: words.logSameDates(count),
    sentence: [...saidYes, ...then],
    next: two ? words.nextCancelOne : words.nextCancelOnes(count),
    keepBoth: two
      ? { label: words.keepBoth, notice: words.bothStayConfirmed }
      : { label: words.keepAll(count), notice: words.allStayConfirmed(count) },
    confirmed: {
      clash: {
        line: words.sameDates(days),
        tone: 'open',
        rows: inClash.map((one) => ({ ...rowOf(one), cancel: cancelPlanOf(one, itinerary, inClash, opportunity) })),
      },
      ...restOfList(rest),
    },
  }
}

function entryOf(
  event: LogEvent,
  index: number,
  itinerary: Itinerary,
  opportunity: Opportunity,
  clientFirstName: string,
): LogEntry {
  const other = (id: string | undefined) => opportunity.itineraries.find((one) => one.id === id)
  const people: People = {
    who: event.by ?? words.you,
    client: clientFirstName || words.theClient,
    clientFirst: clientFirstName || words.theClientFirst,
  }
  const { who, client } = people
  const { name } = itinerary
  const nags = stillApplies(event, index, itinerary, opportunity)
  const base = {
    key: `${index}-${event.what}-${event.itineraryId}`,
    index,
    at: event.at,
    itineraryId: itinerary.id,
    name,
    goToLabel: isProposal(itinerary) && itinerary.id !== opportunity.leadId ? words.goToProposal : words.goToItinerary,
    mark: 'plain' as const,
    quiet: false,
    changed: [],
    rows: [],
    toDo: false,
    promote: false,
    hasGoTo: true,
  }

  switch (event.what) {
    case 'created': {
      const from = other(event.fromId)
      // Made as a proposal. One whose original is there no more reads as any
      // other itinerary: there is nothing left to compare it with.
      if (from) {
        return {
          ...base,
          what: words.logProposalCreated,
          icon: 'tabler-git-branch',
          mark: 'proposal',
          kind: 'proposal',
          sentence: words.saysProposal(who, name, from.name),
          changed: plainChanges(from, itinerary),
          rows: changeRows(from, itinerary),
          rowsName: words.changesFrom(from.name),
          next: nags ? words.nextSendProposal(client) : undefined,
        }
      }
      return {
        ...base,
        what: words.logItineraryCreated,
        icon: 'tabler-plus',
        kind: 'created',
        sentence: words.saysCreated(who, name),
        // Its dates, nights and Sell Price as it was made, before any edit.
        changed: ownFacts(asItWas(opportunity, itinerary, index)),
        next: nags ? words.nextShare(client) : undefined,
      }
    }

    case 'edited': {
      const after = asItWas(opportunity, itinerary, index)
      // With nothing kept of how it was, there is nothing to compare.
      const before = event.before ? { ...after, ...event.before } : after
      return {
        ...base,
        what: words.logItineraryEdited,
        icon: 'tabler-pencil',
        kind: 'edited',
        sentence: words.saysEdited(who, name),
        changed: plainChanges(before, after),
        rows: changeRows(before, after),
        next: nags ? words.nextSayWhatChanged(client) : undefined,
      }
    }

    case 'payment': {
      // What the client has paid for this itinerary up to this payment.
      const paid = logOf(opportunity)
        .filter((one, place) => place <= index && one.what === 'payment' && one.itineraryId === itinerary.id)
        .reduce((sum, one) => sum + (one.amount ?? 0), 0)
      const left = itinerary.sellPrice - paid
      return {
        ...base,
        what: words.logPayment,
        icon: 'tabler-credit-card',
        kind: 'payment',
        sentence: words.saysPaid(people.clientFirst, formatMoney(event.amount ?? 0), name),
        changed: [left > 0 ? words.leftToPay(formatMoney(left)) : words.paidInFull],
      }
    }

    case 'confirmed': {
      const standing = standingOf(event, index, opportunity)
      return {
        ...base,
        icon: 'tabler-check',
        kind: 'confirmed',
        toDo: isToDo(standing),
        ...confirmedEntryOf(event, standing, itinerary, opportunity, people),
      }
    }

    case 'cancelled': {
      // Spec 009, 3f. The fee is the one the window showed.
      const fee = event.fee ?? 0
      return {
        ...base,
        what: words.logCancelled,
        icon: 'close',
        kind: 'other',
        sentence: words.saysCancelled(who, name),
        changed: [fee > 0 ? words.feeLine(formatMoney(fee)) : words.noFee],
      }
    }

    case 'lead': {
      const before = other(event.leadBeforeId)
      const sentence = words.saysMadeLead(who, name)
      return {
        ...base,
        what: words.logMadeLead,
        icon: 'tabler-chevron-up',
        mark: 'lead',
        kind: 'other',
        quiet: true,
        // The lead before it is named when it is known and still there.
        sentence: before ? [...sentence, ...words.saysLeadBefore(before.name)] : sentence,
      }
    }

    case 'inactive':
      return {
        ...base,
        what: words.logMadeInactive,
        icon: 'tabler-eye-off',
        kind: 'other',
        quiet: true,
        sentence: words.saysMadeInactive(who, name),
      }

    case 'active':
      return {
        ...base,
        what: words.logMadeActive,
        icon: 'tabler-eye',
        kind: 'other',
        quiet: true,
        sentence: words.saysMadeActive(who, name),
      }
  }
}

/** The changelog of one opportunity, as it reads on this day (year-month-day).
    The client is called by first name; given none, "the client" (spec 008,
    "Copy"). */
export function changelogOf(opportunity: Opportunity, today: string, clientFirstName: string): Changelog {
  const entries: LogEntry[] = []
  logOf(opportunity).forEach((event, index) => {
    const itinerary = opportunity.itineraries.find((one) => one.id === event.itineraryId)
    if (!itinerary) return
    entries.push(entryOf(event, index, itinerary, opportunity, clientFirstName))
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

  return { count: entries.length, toDoCount: entries.filter((entry) => entry.toDo).length, days }
}
