// The shapes of the things on the client page.

/** "Awaiting payment" is the status of a change proposal the client has not paid for. */
export type BookingStatus = 'Quoted' | 'Confirmed' | 'Cancelled' | 'Awaiting payment'

/** Where an itinerary stands inside its opportunity. The lead is one of the active ones. */
export type Place = 'active' | 'inactive'

/** What kind of version an itinerary is: the first one, an option made before
    booking, or a change proposal made after it. */
export type VersionKind = 'original' | 'option' | 'proposal'

export type Itinerary = {
  id: string
  /** Every itinerary of an opportunity is a version, numbered in the order it was made: 1 is the first. */
  version: number
  kind: VersionKind
  name: string
  /** Travel dates, as year-month-day. */
  start: string
  end: string
  nights: number
  /** The names of the stays, already written out. Left out when there are none. */
  stays?: string
  status: BookingStatus
  /** A fresh copy has none. */
  bookingReference?: string
  travelers: string
  bookingAgent: string
  supplierCost: number
  margin: number
  sellPrice: number
  invoiced: number
  place: Place
  /** Made on this visit with Duplicate Itinerary. */
  newCopy?: boolean
}

export type Opportunity = {
  id: string
  name: string
  /** The Assigned Agent. */
  agent: string
  group: 'current' | 'past'
  /** The id of the lead itinerary. None while the opportunity is empty. */
  leadId: string | null
  /** The versions, in the order of the stack: the top one first. */
  itineraries: Itinerary[]
  /** The changelog: what happened to the versions, in the order it happened.
      Left out when nothing has been recorded yet. */
  log?: LogEvent[]
}

/** One thing that happened to a version of an opportunity. */
export type LogEvent = {
  /** When, as year-month-day, a T, then hour:minute on a 24-hour clock: "2026-10-03T10:12". */
  at: string
  /** A version was created, made the lead, made inactive or made active. */
  what: 'created' | 'lead' | 'inactive' | 'active'
  /** The id of the itinerary it happened to. */
  itineraryId: string
  /** For "created": the id of the version it was made from. None for the Original. */
  fromId?: string
}

export type Client = {
  name: string
  email: string
}

/** One event under Recent Activity. */
export type Activity = {
  what: string
  when: string
  /** The extra information shown after the date: an IP address, a place, an agent. */
  detail: string
}
