// What each action does to an opportunity. Nothing here touches the screen:
// each function takes an opportunity and gives back the changed one.
// Everything lives in the browser's memory; a reload starts over.
// Each change that the changelog records also writes its line there, with the
// date and time it is given.
//
// Since spec 006 (linked proposals, Version A) three things are kept apart:
//
// - The order of `itineraries` is the agent's order: one list of every
//   itinerary, proposals included. Every card moves alone (`moveTo`). A move
//   changes the order and nothing else: not the lead, not a status, not a
//   link. The card at the top is the favorite, the one the client sees first.
// - The lead is `leadId`. It can be any card, wherever it stands, and only
//   `makeLead` changes it. The card stays where it is.
// - A proposal names its original with `parentId`, and keeps it wherever
//   either card stands, and when either is made the lead, made inactive or
//   cancelled.
//
// An itinerary made inactive with the eye keeps its place, and the lead made
// inactive is still the lead (decision 2026-12-05). A proposal is active or
// inactive on its own: its eye changes only the proposal, and its original's
// eye leaves it as it is (spec 002, row 11c).

import type { Itinerary, LogEvent, Opportunity } from '../../data/types.ts'
import { words } from './words.ts'

/** A proposal is a changed copy of another itinerary (its original). */
export function isProposal(itinerary: Itinerary): boolean {
  return itinerary.parentId !== undefined
}

export function isInactive(itinerary: Itinerary): boolean {
  return itinerary.place === 'inactive'
}

/** A cancelled itinerary cannot be made the lead (UX round 1, row 2c), and
    cannot take the top place, where it would be the favorite (spec 006,
    row 1d). */
export function canLead(itinerary: Itinerary): boolean {
  return itinerary.status !== 'Cancelled'
}

export function leadOf(opportunity: Opportunity): Itinerary | undefined {
  return opportunity.itineraries.find((itinerary) => itinerary.id === opportunity.leadId)
}

/** The favorite: the top card of the list, the itinerary the client sees
    first (spec 006, row 2a). None while the opportunity is empty. */
export function favoriteOf(opportunity: Opportunity): Itinerary | undefined {
  return opportunity.itineraries[0]
}

/** The number in the side menu: every active itinerary, proposals included,
    since a proposal is a card of its own (spec 006, section 10). */
export function activeCountOf(opportunity: Opportunity): number {
  return opportunity.itineraries.filter((itinerary) => !isInactive(itinerary)).length
}

/** The second number in the side menu: every itinerary made inactive with
    the eye, proposals included. A cancelled itinerary is not one of them: it
    is counted as the page counted it before (decision 2026-12-08; spec 002,
    row 2b). */
export function inactiveCountOf(opportunity: Opportunity): number {
  return opportunity.itineraries.filter((itinerary) => isInactive(itinerary) && itinerary.status !== 'Cancelled').length
}

/** The itinerary a proposal was made from. None for an itinerary that is not
    a proposal. */
export function originalOf(opportunity: Opportunity, itinerary: Itinerary): Itinerary | undefined {
  if (itinerary.parentId === undefined) return undefined
  return opportunity.itineraries.find((one) => one.id === itinerary.parentId)
}

/** The proposals made from one itinerary, in the order they stand in the list. */
export function proposalsOf(opportunity: Opportunity, originalId: string): Itinerary[] {
  return opportunity.itineraries.filter((itinerary) => itinerary.parentId === originalId)
}

/** A proposal is open while the client could still say yes to it: it is not
    confirmed, not cancelled, not made inactive, and not the lead (spec 006,
    rows 5a and 5e; spec 008, 11d, which took the confirmed ones out: the
    client has said yes to those already). */
export function isOpenProposal(opportunity: Opportunity, itinerary: Itinerary): boolean {
  return (
    isProposal(itinerary) &&
    itinerary.status !== 'Confirmed' &&
    itinerary.status !== 'Cancelled' &&
    !isInactive(itinerary) &&
    itinerary.id !== opportunity.leadId
  )
}

/** The open proposals of the whole opportunity, for the line above the list
    (spec 006, row 6c; a confirmed one is not counted, spec 008, 11d). */
export function openProposalCountOf(opportunity: Opportunity): number {
  return opportunity.itineraries.filter((itinerary) => isOpenProposal(opportunity, itinerary)).length
}

/** The changelog, in the order things happened. */
export function logOf(opportunity: Opportunity): LogEvent[] {
  return opportunity.log ?? []
}

function withLog(opportunity: Opportunity, ...events: LogEvent[]): Opportunity {
  return { ...opportunity, log: [...logOf(opportunity), ...events] }
}

/** The order after one card is moved to another place, or nothing when the
    move is not made. Place 0 is the top. A move that leaves the card where it
    was is not made. Nor is any move that would put a cancelled card at the
    top, whichever card is moved: a cancelled card dragged there, or the top
    card moved down when the one under it is cancelled (spec 006, row 1d). */
function orderAfterMove(opportunity: Opportunity, itineraryId: string, toIndex: number): Itinerary[] | null {
  const from = opportunity.itineraries.findIndex((itinerary) => itinerary.id === itineraryId)
  if (from < 0) return null
  const to = Math.max(0, Math.min(toIndex, opportunity.itineraries.length - 1))
  if (to === from) return null
  const order = [...opportunity.itineraries]
  const [moved] = order.splice(from, 1)
  order.splice(to, 0, moved)
  const takesTop = order[0].id !== opportunity.itineraries[0].id
  if (takesTop && !canLead(order[0])) return null
  return order
}

/** Whether a card can be moved to a place: for a card's menu, its arrow keys
    and the landing line, which all ask before they offer the move. */
export function canMoveTo(opportunity: Opportunity, itineraryId: string, toIndex: number): boolean {
  return orderAfterMove(opportunity, itineraryId, toIndex) !== null
}

/** Moves one card, alone, to another place in the agent's order (spec 006,
    rows 1b and 1c). An original leaves its proposals where they are; a
    proposal leaves its original, and its link to it, as they are. Only the
    order changes: the lead stays the lead, and nothing is written in the
    changelog (row 2d). A move that is not made gives the opportunity back
    as it was. */
export function moveTo(opportunity: Opportunity, itineraryId: string, toIndex: number): Opportunity {
  const order = orderAfterMove(opportunity, itineraryId, toIndex)
  return order === null ? opportunity : { ...opportunity, itineraries: order }
}

/** Promote to Lead (spec 006, section 3, where it was "Make This the Lead";
    spec 008, section 5): the one way the lead changes, from a card's menu or
    from the changelog. The card stays where it is, and so does the favorite.
    Any card that is not cancelled can be the lead, a proposal included,
    confirmed or not (decision 2026-12-16). A proposal made the lead keeps its
    link to its original, which is left as it is. The changelog writes "Made
    the lead", with the one that was the lead until then.
    It settles no double booking: both itineraries stay confirmed, and the
    changelog's card asks as before (spec 009, 1c). */
export function makeLead(opportunity: Opportunity, itineraryId: string, at: string): Opportunity {
  const itinerary = opportunity.itineraries.find((one) => one.id === itineraryId)
  if (!itinerary || !canLead(itinerary) || opportunity.leadId === itineraryId) return opportunity
  return withLog(
    { ...opportunity, leadId: itineraryId },
    { at, what: 'lead', itineraryId, leadBeforeId: opportunity.leadId ?? undefined },
  )
}

/** Mark as Confirmed is for a proposal the client has said yes to: one that
    is not Confirmed yet, and not Cancelled (spec 006, section 8). */
export function canMarkConfirmed(itinerary: Itinerary): boolean {
  return isProposal(itinerary) && itinerary.status !== 'Confirmed' && itinerary.status !== 'Cancelled'
}

/** Mark as Confirmed (spec 006, section 9): the proposal's status becomes
    Confirmed, and the changelog writes "Marked as confirmed", which behaves
    as "Client confirmed" does (spec 008, section 3). Nothing else changes:
    the changelog then asks on that entry what the client's yes asks for,
    Promote to Lead, or the double booking when its original is still
    Confirmed for the same days (spec 008, section 4). */
export function markConfirmed(opportunity: Opportunity, itineraryId: string, at: string): Opportunity {
  const itinerary = opportunity.itineraries.find((one) => one.id === itineraryId)
  if (!itinerary || !canMarkConfirmed(itinerary)) return opportunity
  const itineraries = opportunity.itineraries.map((one) =>
    one.id === itineraryId ? { ...one, status: 'Confirmed' as const } : one,
  )
  return withLog({ ...opportunity, itineraries }, { at, what: 'confirmed', itineraryId, marked: true })
}

/** Keep Both, or Keep All 3 (spec 008, 4c and 4d): the double booking is
    settled on purpose, and the "confirmed" event at this place in the log
    remembers it. No status and no lead changes, and nothing is written in
    the changelog. It is also what takes the yellow edge off the cards
    (section 10d).
    An event that is not a "confirmed" one, or is settled already, is given
    back as it was. */
export function keepBoth(opportunity: Opportunity, eventIndex: number): Opportunity {
  const event = logOf(opportunity)[eventIndex]
  if (event?.what !== 'confirmed' || event.settled !== undefined) return opportunity
  const log = logOf(opportunity).map((one, index) =>
    index === eventIndex ? { ...one, settled: 'kept-both' as const } : one,
  )
  return { ...opportunity, log }
}

/** Cancel Itinerary, from a double booking's card in the changelog (spec
    009, section 3). The card's own rule, in changelog.ts, says who is in the
    clash; so it also says, in `from`, which entry the button was on, who is
    the lead afterwards, and whether any clash is left on that card.
    - The whole itinerary becomes Cancelled at once and looks as a cancelled
      card does: faded where it stands, with its eye off (3a).
    - The lead becomes `from.leadId` (3b). Left out, the lead stays as it is.
    - If the cancelled card was the favorite, the top card, the lead moves to
      the top, since a cancelled card cannot be there (3c; spec 006, 1d).
      No other card moves.
    - With no clash left, the entry the button was on remembers that it was
      resolved, and by cancelling which itinerary (3e).
    - The changelog writes "Itinerary cancelled", with the fee (3f). It
      writes no "Made the lead": the spec asks for the one new entry.
    Only a Confirmed itinerary of a current opportunity is cancelled: any
    other is given back as it was, so a second press changes nothing
    ("States and edge cases"). There is no way back from it. */
export function cancelItinerary(
  opportunity: Opportunity,
  itineraryId: string,
  at: string,
  from: { eventIndex: number; leadId?: string; resolves: boolean },
): Opportunity {
  const itinerary = opportunity.itineraries.find((one) => one.id === itineraryId)
  if (!itinerary || itinerary.status !== 'Confirmed' || opportunity.group !== 'current') return opportunity

  const cancelled = opportunity.itineraries.map((one) =>
    one.id === itineraryId ? { ...one, status: 'Cancelled' as const, place: 'inactive' as const } : one,
  )
  // The lead is never a cancelled itinerary: the one named, or the one that
  // was the lead, or else the first card that can be.
  const wanted = from.leadId ?? opportunity.leadId
  const lead = cancelled.find((one) => one.id === wanted && canLead(one)) ?? cancelled.find(canLead)
  const wasFavorite = favoriteOf(opportunity)?.id === itineraryId
  const itineraries = wasFavorite && lead ? [lead, ...cancelled.filter((one) => one !== lead)] : cancelled

  const log = logOf(opportunity).map((event, index) =>
    index === from.eventIndex && event.what === 'confirmed' && from.resolves
      ? { ...event, settled: 'cancelled' as const, cancelledId: itineraryId }
      : event,
  )
  return withLog(
    { ...opportunity, itineraries, leadId: lead?.id ?? null, log },
    { at, what: 'cancelled', itineraryId, fee: itinerary.cancellationFee || undefined },
  )
}

/** The eye: an itinerary is made inactive, or active again, where it stands.
    Only the itinerary whose eye it is changes: an original leaves its
    proposals as they are, still linked, and a proposal leaves its original
    as it is. Nothing moves and the lead stays the lead. */
export function setInactive(opportunity: Opportunity, itineraryId: string, inactive: boolean, at: string): Opportunity {
  const itinerary = opportunity.itineraries.find((one) => one.id === itineraryId)
  if (!itinerary) return opportunity
  const place: Itinerary['place'] = inactive ? 'inactive' : 'active'
  if (itinerary.place === place) return opportunity
  const itineraries = opportunity.itineraries.map((one) => (one.id === itineraryId ? { ...one, place } : one))
  return withLog({ ...opportunity, itineraries }, { at, what: place, itineraryId })
}

/** A copy in the same opportunity, active, in the second place: straight
    under the top card, where it went before spec 006. The favorite and the
    lead stay as they are. It is an itinerary of its own, not a proposal, and
    it takes none of the source's proposals, and the changelog keeps no
    connection to the source (spec 005, section 3). It has no Booking
    Reference: no source says what a copy's reference is (wireframe v2,
    judgment 10).
    A copy of a Confirmed itinerary is a new quote (spec 008, 11c): it is
    Quoted, so it is no double booking, with nothing invoiced and no stay
    marked as failed to book. A copy of any other itinerary is as its source. */
export function duplicate(opportunity: Opportunity, itineraryId: string, copyId: string, at: string): Opportunity {
  const source = opportunity.itineraries.find((itinerary) => itinerary.id === itineraryId)
  if (!source) return opportunity
  const newest = Math.max(...opportunity.itineraries.map((itinerary) => itinerary.version))
  const copy: Itinerary = {
    ...source,
    id: copyId,
    version: newest + 1,
    name: `${source.name}${words.copySuffix}`,
    bookingReference: undefined,
    parentId: undefined,
    place: 'active',
    ...(source.status === 'Confirmed'
      ? { status: 'Quoted' as const, invoiced: 0, staysNotConfirmed: undefined }
      : null),
  }
  const itineraries = [...opportunity.itineraries.slice(0, 1), copy, ...opportunity.itineraries.slice(1)]
  return withLog({ ...opportunity, itineraries }, { at, what: 'created', itineraryId: copyId })
}
