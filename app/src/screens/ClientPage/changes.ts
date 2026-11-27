// What each action does to an opportunity. Nothing here touches the screen:
// each function takes an opportunity and gives back the changed one.
// Everything lives in the browser's memory; a reload starts over.
// Each change also writes its line in the opportunity's changelog, with the
// date and time it is given.

import type { Itinerary, LogEvent, Opportunity } from '../../data/types.ts'

export function leadOf(opportunity: Opportunity): Itinerary | undefined {
  return opportunity.itineraries.find((itinerary) => itinerary.id === opportunity.leadId)
}

/** The newest version first. */
function newestFirst(itineraries: Itinerary[]): Itinerary[] {
  return [...itineraries].sort((a, b) => b.version - a.version)
}

/** The active itineraries that are not the lead. */
export function otherActiveOf(opportunity: Opportunity): Itinerary[] {
  return opportunity.itineraries.filter(
    (itinerary) => itinerary.place === 'active' && itinerary.id !== opportunity.leadId,
  )
}

/** Proposals that are not the lead, the newest first. A proposal that was the
    lead and is replaced comes back here: it is still a proposal. */
export function proposalsOf(opportunity: Opportunity): Itinerary[] {
  return newestFirst(otherActiveOf(opportunity).filter((itinerary) => itinerary.kind === 'proposal'))
}

/** Every other active version that is not the lead, the newest first. */
export function optionsOf(opportunity: Opportunity): Itinerary[] {
  return newestFirst(otherActiveOf(opportunity).filter((itinerary) => itinerary.kind !== 'proposal'))
}

export function inactiveOf(opportunity: Opportunity): Itinerary[] {
  return opportunity.itineraries.filter((itinerary) => itinerary.place === 'inactive')
}

/** The changelog, in the order things happened. */
export function logOf(opportunity: Opportunity): LogEvent[] {
  return opportunity.log ?? []
}

function withLog(opportunity: Opportunity, ...events: LogEvent[]): Opportunity {
  return { ...opportunity, log: [...logOf(opportunity), ...events] }
}

/** Puts one itinerary first, so the one just changed is on top. */
function moveToFront(itineraries: Itinerary[], id: string): Itinerary[] {
  const moved = itineraries.find((itinerary) => itinerary.id === id)
  if (!moved) return itineraries
  return [moved, ...itineraries.filter((itinerary) => itinerary.id !== id)]
}

function leadTo(opportunity: Opportunity, itineraryId: string): Opportunity {
  return {
    ...opportunity,
    leadId: itineraryId,
    itineraries: moveToFront(opportunity.itineraries, itineraryId),
  }
}

function placeTo(opportunity: Opportunity, itineraryId: string, place: Itinerary['place']): Opportunity {
  const itineraries = opportunity.itineraries.map((itinerary) =>
    itinerary.id === itineraryId ? { ...itinerary, place } : itinerary,
  )
  return { ...opportunity, itineraries: moveToFront(itineraries, itineraryId) }
}

/** The Lead label moves to this version. The old lead stays as a plain version. */
export function makeLead(opportunity: Opportunity, itineraryId: string, at: string): Opportunity {
  return withLog(leadTo(opportunity, itineraryId), { at, what: 'lead', itineraryId })
}

export function setPlace(
  opportunity: Opportunity,
  itineraryId: string,
  place: Itinerary['place'],
  at: string,
): Opportunity {
  return withLog(placeTo(opportunity, itineraryId, place), { at, what: place, itineraryId })
}

/** The lead is made inactive and another active itinerary takes its place. */
export function makeLeadInactive(
  opportunity: Opportunity,
  leadId: string,
  newLeadId: string,
  at: string,
): Opportunity {
  return withLog(
    leadTo(placeTo(opportunity, leadId, 'inactive'), newLeadId),
    { at, what: 'inactive', itineraryId: leadId },
    { at, what: 'lead', itineraryId: newLeadId },
  )
}

/** A copy in the same opportunity, as Active: the newest version, an option
    with the next version number. It has no Booking Reference: no source says
    what a copy's reference is (wireframe v2, judgment 10). */
export function duplicate(opportunity: Opportunity, itineraryId: string, copyId: string, at: string): Opportunity {
  const source = opportunity.itineraries.find((itinerary) => itinerary.id === itineraryId)
  if (!source) return opportunity
  const newest = Math.max(...opportunity.itineraries.map((itinerary) => itinerary.version))
  const copy: Itinerary = {
    ...source,
    id: copyId,
    version: newest + 1,
    kind: 'option',
    name: `${source.name} (copy)`,
    bookingReference: undefined,
    place: 'active',
    newCopy: true,
  }
  return withLog(
    { ...opportunity, itineraries: [copy, ...opportunity.itineraries] },
    { at, what: 'created', itineraryId: copyId, fromId: source.id },
  )
}
