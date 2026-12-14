// What each action does to an opportunity. Nothing here touches the screen:
// each function takes an opportunity and gives back the changed one.
// Everything lives in the browser's memory; a reload starts over.
// Each change that the changelog records also writes its line there, with the
// date and time it is given.
//
// The order of `itineraries` is the agent's order (spec 002): one list, the
// lead at the very top, then the options. An itinerary made inactive with the
// eye keeps its place, and the lead made inactive is still the lead (decision
// 2026-12-05). A proposal always comes straight after its parent and goes
// wherever its parent goes; moved to the top by its own handle it stops being
// a proposal and is the lead (trial, 2026-12-09; spec 002, row 18c; see
// `moveTo`). It is active or inactive on its own: its eye
// changes only the proposal, and its parent's eye leaves it as it is (spec
// 002, row 11c). The lead is always the first itinerary: `leadId` and the
// order are kept in step by `arrange` below, and nothing else sets them.

import type { Itinerary, LogEvent, Opportunity } from '../../data/types.ts'
import { words } from './words.ts'

/** A proposal is a changed copy of another itinerary (its parent). */
export function isProposal(itinerary: Itinerary): boolean {
  return itinerary.parentId !== undefined
}

export function isInactive(itinerary: Itinerary): boolean {
  return itinerary.place === 'inactive'
}

/** A cancelled itinerary cannot be made the lead: not from its menu (UX
    round 1, row 2c), and not by moving it to the top place (spec 002, row 16b). */
export function canLead(itinerary: Itinerary): boolean {
  return itinerary.status !== 'Cancelled'
}

export function leadOf(opportunity: Opportunity): Itinerary | undefined {
  return opportunity.itineraries.find((itinerary) => itinerary.id === opportunity.leadId)
}

/** The itineraries that are not proposals, active and inactive alike, in the
    agent's order. The first is the lead; the others are the options. */
export function cardsOf(opportunity: Opportunity): Itinerary[] {
  return opportunity.itineraries.filter((itinerary) => !isProposal(itinerary))
}

/** The number in the side menu: the active lead and the active options. */
export function activeCountOf(opportunity: Opportunity): number {
  return cardsOf(opportunity).filter((itinerary) => !isInactive(itinerary)).length
}

/** The second number in the side menu: the lead and the options made inactive
    with the eye. A cancelled itinerary is not one of them: it is counted as
    the page counted it before (decision 2026-12-08; spec 002, row 2b). */
export function inactiveCountOf(opportunity: Opportunity): number {
  return cardsOf(opportunity).filter((itinerary) => isInactive(itinerary) && itinerary.status !== 'Cancelled').length
}

/** The proposals made from one itinerary, in the order they are kept. */
export function proposalsOf(opportunity: Opportunity, parentId: string): Itinerary[] {
  return opportunity.itineraries.filter((itinerary) => itinerary.parentId === parentId)
}

/** The changelog, in the order things happened. */
export function logOf(opportunity: Opportunity): LogEvent[] {
  return opportunity.log ?? []
}

function withLog(opportunity: Opportunity, ...events: LogEvent[]): Opportunity {
  return { ...opportunity, log: [...logOf(opportunity), ...events] }
}

/** Puts the itineraries back in one list in the order given, each followed
    by its proposals, which stay as they are: active or inactive on their
    own. The first one is the lead. */
function arrange(opportunity: Opportunity, order: Itinerary[]): Opportunity {
  return {
    ...opportunity,
    leadId: order[0]?.id ?? null,
    itineraries: order.flatMap((itinerary) => [itinerary, ...proposalsOf(opportunity, itinerary.id)]),
  }
}

/** Writes "Made the lead" in the changelog when the change moved the lead,
    with the one that was the lead until then. Every change of lead comes
    through here, whichever control made it. */
function withLeadLogged(before: Opportunity, after: Opportunity, at: string, ...first: LogEvent[]): Opportunity {
  const events = [...first]
  if (after.leadId === null || after.leadId === before.leadId) {
    return events.length > 0 ? withLog(after, ...events) : after
  }
  events.push({ at, what: 'lead', itineraryId: after.leadId, leadBeforeId: before.leadId ?? undefined })
  return withLog(after, ...events)
}

/** Moves an itinerary, with its proposals, to another place in the agent's
    order. Place 0 is the top: whatever stands there is the lead. A move that
    leaves the itinerary where it was changes nothing, and neither does a
    move of a cancelled itinerary to the top place (spec 002, row 16b).
    A proposal has one move only (trial, owner 2026-12-09, F-39; spec 002,
    row 18c): to the top place. There it leaves its parent and is the lead, an
    itinerary of its own; its parent keeps its other proposals and is an
    option. Any other place leaves it under its parent, and so does the top
    place for a cancelled proposal. */
export function moveTo(opportunity: Opportunity, itineraryId: string, toIndex: number, at: string): Opportunity {
  const proposal = opportunity.itineraries.find((itinerary) => itinerary.id === itineraryId && isProposal(itinerary))
  if (proposal) {
    if (toIndex !== 0 || !canLead(proposal)) return opportunity
    const others = { ...opportunity, itineraries: opportunity.itineraries.filter((itinerary) => itinerary !== proposal) }
    const own: Itinerary = { ...proposal, parentId: undefined }
    return withLeadLogged(opportunity, arrange(others, [own, ...cardsOf(others)]), at)
  }
  const cards = cardsOf(opportunity)
  const from = cards.findIndex((itinerary) => itinerary.id === itineraryId)
  if (from < 0) return opportunity
  const to = Math.max(0, Math.min(toIndex, cards.length - 1))
  if (to === from) return opportunity
  if (to === 0 && !canLead(cards[from])) return opportunity
  const order = [...cards]
  const [moved] = order.splice(from, 1)
  order.splice(to, 0, moved)
  return withLeadLogged(opportunity, arrange(opportunity, order), at)
}

/** The eye: an itinerary is made inactive, or active again, where it stands.
    Only the itinerary whose eye it is changes: a lead or an option leaves its
    proposals as they are, and a proposal leaves its parent as it is. Nothing
    moves and the lead stays the lead. */
export function setInactive(opportunity: Opportunity, itineraryId: string, inactive: boolean, at: string): Opportunity {
  const itinerary = opportunity.itineraries.find((one) => one.id === itineraryId)
  if (!itinerary) return opportunity
  const place: Itinerary['place'] = inactive ? 'inactive' : 'active'
  if (itinerary.place === place) return opportunity
  const itineraries = opportunity.itineraries.map((one) => (one.id === itineraryId ? { ...one, place } : one))
  return withLog({ ...opportunity, itineraries }, { at, what: place, itineraryId })
}

/** A copy in the same opportunity, active, as the first option. It is an
    itinerary of its own, not a proposal, and it takes none of the source's
    proposals, and the changelog keeps no connection to the source (spec 005,
    section 3). It has no Booking Reference: no source says what a copy's
    reference is (wireframe v2, judgment 10). */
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
  }
  const cards = cardsOf(opportunity)
  const after = arrange(opportunity, [...cards.slice(0, 1), copy, ...cards.slice(1)])
  return withLeadLogged(opportunity, after, at, { at, what: 'created', itineraryId: copyId })
}
