// The shapes of the things on the client page (spec 002, round 2).

/** The booking status an itinerary is given. A fourth status on the page,
    "1 of 4 stays not confirmed", is not kept here: it is worked out from
    `staysNotConfirmed`. "Provisional hold" is parked (spec 002, 2026-12-05). */
export type BookingStatus = 'Quoted' | 'Confirmed' | 'Cancelled'

/** Whether an itinerary is active or was made inactive with the eye. An
    inactive itinerary keeps its place in the list, faded (decision
    2026-12-05). The lead can be inactive and is still the lead. A proposal
    has its own eye, apart from its parent's (spec 002, row 11c). */
export type Place = 'active' | 'inactive'

/** Which side of the client's business an itinerary belongs to. Kept in the
    data; no longer shown on the card (spec 002, 2026-12-05). */
export type Region = 'Africa' | 'Rest of World'

export type Itinerary = {
  id: string
  /** The order it was made in: 1 is the first. Kept in the data, never shown (decision 2026-12-03). */
  version: number
  name: string
  /** The picture on its card: the address of a file in `app/public/`, for
      example "/sample/japan-kyoto.jpg". Left out, the card has no picture
      (spec 002, rows 10a to 10c). */
  photo?: string
  region: Region
  /** Travel dates, as year-month-day. */
  start: string
  end: string
  nights: number
  /** The names of the stays, in order. Empty when there are none. */
  stays: string[]
  /** The stays that failed to book, by name. Left out when every stay is confirmed. */
  staysNotConfirmed?: string[]
  status: BookingStatus
  /** A proposal has its own, as it is an itinerary of its own (spec 002,
      row 11e). A fresh copy has none. */
  bookingReference?: string
  travelers: string
  /** The names on the itinerary's Booking Team: none, one or several, such as
      an ops person. An itinerary has no Assigned Agent of its own: the
      client's stands for all of its itineraries (spec 004, section 5;
      decision 2026-12-10). */
  bookingTeam: string[]
  supplierCost: number
  margin: number
  sellPrice: number
  invoiced: number
  /** A proposal has its own place: it is made inactive by its own eye, and
      not by its parent's (spec 002, row 11c). */
  place: Place
  /** SAMPLE. What cancelling the whole itinerary costs, as the confirm
      window shows it before the itinerary is cancelled from the changelog
      (spec 009, sections 2 and 5). Left out, there is no fee. No source
      gives a fee: every amount in the sample is made up. */
  cancellationFee?: number
  /** Given, this itinerary is a proposal: a changed copy of the itinerary with
      this id (its original), which the client has not yet said yes to. It is
      an itinerary of its own, with its own Booking Reference, dates, stays,
      travelers, nights, Booking Team and costs (spec 002, rows 11a and 11e).
      It keeps this link wherever the two cards stand, and when either is made
      the lead, made inactive or cancelled (spec 006; decisions 2026-12-16). */
  parentId?: string
}

export type Opportunity = {
  id: string
  name: string
  group: 'current' | 'past'
  /** The id of the lead itinerary. None while the opportunity is empty.
      It can be any itinerary, active or not, wherever it stands in
      `itineraries`; only "Promote to Lead" changes it (spec 006, section 3;
      named so since spec 008). */
  leadId: string | null
  /** In the agent's order, active and inactive alike, proposals included:
      each stands where the agent put it. The first is the favorite, the one
      the client sees first (spec 006, sections 1 and 2). */
  itineraries: Itinerary[]
  /** The changelog: what happened to the itineraries, in the order it happened.
      Left out when nothing has been recorded yet. */
  log?: LogEvent[]
}

/** What an "Itinerary edited" event keeps of the itinerary as it was before
    the edit: only the facts the changelog compares, and of those only the
    ones that the edit changed (spec 008, section 9). */
export type ItineraryBefore = Partial<Pick<Itinerary, 'start' | 'end' | 'nights' | 'stays' | 'travelers' | 'sellPrice'>>

/** One thing that happened to an itinerary of an opportunity. */
export type LogEvent = {
  /** When, as year-month-day, a T, then hour:minute on a 24-hour clock: "2026-10-03T10:12". */
  at: string
  /** An itinerary was created, edited, made the lead, made inactive or made
      active; or the client confirmed it, or made a payment for it (spec 005,
      section 7; spec 008, section 9); or it was cancelled from the changelog
      (spec 009, 3f). */
  what: 'created' | 'edited' | 'lead' | 'inactive' | 'active' | 'confirmed' | 'payment' | 'cancelled'
  /** The id of the itinerary it happened to. */
  itineraryId: string
  /** Who did it, by name: "Sarah Lee". Left out, it was the person using the
      prototype, and the changelog says "You". Not for what the client does:
      a payment, and a "confirmed" that is not `marked` (spec 008, section 2). */
  by?: string
  /** For "created": the id of the itinerary it was made from, only when it
      was made as a proposal. A copy of any other itinerary has no connection
      to the first (decision 2026-12-14). Kept apart from the itinerary's
      `parentId`: the changelog says what it was when it was made (spec 005,
      sections 3 and 7). */
  fromId?: string
  /** For "edited": what the itinerary was before the edit. Left out, there
      is nothing to compare, and the changelog shows no changes. */
  before?: ItineraryBefore
  /** For "lead": the id of the itinerary that was the lead before it. Left out
      when that is not known (spec 005, section 7). */
  leadBeforeId?: string
  /** For "confirmed": the designer marked the itinerary as confirmed for the
      client, with Mark as Confirmed. Left out, the client confirmed it
      (spec 008, section 3). */
  marked?: boolean
  /** For "confirmed": how the designer settled the double booking this
      event stands for (spec 008, 4c and section 9; spec 009). "kept-both":
      Keep Both was pressed; it stands for this itinerary together with every
      itinerary on its dates that was confirmed before this event, and those
      are no longer in conflict with each other (section 10d). One confirmed
      after this event is not among them. "cancelled": Cancel Itinerary was
      pressed on its card and left no clash there (spec 009, 3e); `cancelledId`
      says which itinerary. Left out, it is not settled. */
  settled?: 'kept-both' | 'cancelled'
  /** For "confirmed" settled as "cancelled": the id of the itinerary whose
      cancelling resolved the double booking. */
  cancelledId?: string
  /** For "payment": the amount the client paid. */
  amount?: number
  /** For "cancelled": the cancellation fee, as the confirm window showed it.
      Left out, there was no fee. SAMPLE, as the itinerary's own. */
  fee?: number
}

export type Client = {
  name: string
  /** The client's First Name alone, for a sentence that calls the client by
      it. Empty when it is not known: the page then says "the client"
      (spec 008, "Copy"). */
  firstName: string
  email: string
  /** Each client has one Assigned Agent (decision 2026-12-03). It can be
      changed from the client header (spec 004, row 2b). */
  assignedAgent: string
}

/** The client's own information, as the Client Details subpage holds it
    (spec 003). Every value is text as typed; none is required. A date is
    year-month-day ("2031-04-17"), or "" for none. */
export type ClientDetails = {
  // General Information
  title: string
  firstName: string
  lastName: string
  preferredName: string
  phone: string
  email: string
  /** The Communication Preferences that are ticked, in the order drawn: 'email', 'phone', 'video'. */
  communication: string[]
  address: string
  mobility: string
  goals: string
  internalNotes: string
  // Emergency Contact Information
  emergencyName: string
  emergencyPhone: string
  emergencyRelationship: string
  // Passport Information
  passportName: string
  dateOfBirth: string
  passportIssued: string
  passportNumber: string
  passportCountry: string
  passportExpiry: string
  // Diet and Medical
  health: string
  food: string
  drink: string
  otherRequirements: string
  // Travel Insurance
  insuranceProvider: string
  insurancePhone: string
  insurancePolicy: string
  insuranceNotes: string
}

/** One event under Recent Activity. */
export type Activity = {
  what: string
  when: string
  /** The extra information shown after the date: an IP address, a place, an agent. */
  detail: string
}

/** A sample client with everything the page shows for them. */
export type SampleClient = {
  id: string
  client: Client
  /** What the Client Details subpage opens with (spec 003). Its First Name,
      Last Name and Email Address are the same as `client`'s name and email. */
  details: ClientDetails
  opportunities: Opportunity[]
  recentActivity: Activity[]
}
