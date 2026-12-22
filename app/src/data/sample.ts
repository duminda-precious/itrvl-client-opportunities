// SAMPLE
// Every name, date, place, reference, team and price in this file is sample
// content, as given by spec 002 ("Sample content", and its end section
// "Simplification of 2026-12-05", which wins). The agent names and "Recent
// Activity" are the client's own, from today's page.
//
// In each opportunity the itineraries are in the agent's order, active and
// inactive alike. An inactive itinerary keeps its place in the list, and so
// does a cancelled one. Since spec 006 (linked proposals, Version A) the top
// one is the favorite, the lead (`leadId`) can stand anywhere, and a proposal
// is an itinerary of its own that can stand anywhere too: it names the
// itinerary it was made from (its original) with `parentId`. The Japan
// opportunity shows all of that (spec 006, section 11); the other
// opportunities keep the order they had, with the lead at the top and each
// proposal under its original. The `version` number is kept but never shown
// (decision 2026-12-03).
//
// SAMPLE agents (spec 004, section 5; decision 2026-12-10): an itinerary has
// no Assigned Agent of its own. The client's Assigned Agent, in the client
// header, stands for all of the client's itineraries. An itinerary keeps its
// Booking Team. The Japan lead and its first proposal have an ops person on
// theirs, "Test ops One": a made-up name, in the pattern of the client's
// test agents. `sampleAgents` is the list the client header's Change
// Assigned Agent window offers (row 2b). From no source.
//
// SAMPLE pictures: every itinerary's `photo` is a stock photograph from
// Wikimedia Commons, matched to its destination and standing in for the
// client's own pictures (spec 002, row 10c). The files, and who made each,
// are in `app/public/sample/` (see `CREDITS.md` there).
//
// SAMPLE client details (spec 003, "Content"): everything in `claireDetails`
// below is made up so the Client Details subpage reads as real. The passport,
// the insurance policy, the address, the phone numbers and the health notes
// belong to no real person. Only the name and the email are from spec 002.
//
// SAMPLE changelog (spec 008, section 8): the payments, the one edit, who did
// what, and the double booking on Japan. Each is marked where it stands. The
// owner: "these entries don't have to be accurate... you can add placeholders
// or fake data." "Sarah Lee" is a made-up colleague; an event with no name is
// the person using the prototype, and reads "You".
//
// SAMPLE cancellation fees (spec 009, section 5): Japan for Christmas costs
// $1,250.00 to cancel and no other itinerary costs anything. No source gives
// a fee. The page shows a fee only in the window that asks before cancelling
// and in the changelog's entry afterwards; nothing on screen marks it SAMPLE.

import type { Activity, ClientDetails, Opportunity, SampleClient } from './types.ts'

const BOTSWANA_STAYS = ['Abu', "Wilderness King's Pool", 'Wilderness Little Mombo']
// SAMPLE: the stays of the Rwanda, South Africa and Seychelles lead. From no source.
const RWANDA_STAYS = ['Wilderness Bisate', 'Singita Boulders Lodge', 'Four Seasons Resort Seychelles']

/** SAMPLE. The agents the Change Assigned Agent window offers (spec 004,
    row 2b): the test agents already named on today's page and in this file. */
export const sampleAgents: string[] = [
  'Test agent Zero',
  'Test agent One',
  'Test agent Two',
  'Test agent Three',
  'Test agent Four',
]

/** SAMPLE. The address of one of the sample pictures in `app/public/sample/`. */
const samplePhoto = (file: string) => `/sample/${file}.jpg`

/** Newest first. Kept as it is on today's page; the times are written month
    first, as spec 002 asks ("Formats"). */
const claireActivity: Activity[] = [
  { what: 'Client logged in', when: 'Nov 2, 2026, 1:09 PM', detail: 'IP 127.0.0.1' },
  { what: 'Client viewed Botswana Adventure', when: 'Nov 1, 2026, 4:22 PM', detail: 'Client portal' },
  { what: 'Client portal shared', when: 'Oct 28, 2026, 10:15 AM', detail: 'Test agent Two' },
]

// The current opportunities in the order of the spec's end section; the first
// is showing on arrival. Then the past ones.
const claireOpportunities: Opportunity[] = [
  {
    // Rest of World. SAMPLE, from spec 006, section 11: the cards of the
    // design file's board A1, in its order. The favorite at the top is not
    // the lead; the lead stands third. Two confirmed itineraries are
    // originals: Japan for Christmas has two proposals, one above it and one
    // below; Tokyo and Kyoto in Spring has one, under it. A cancelled
    // itinerary is last (spec 002, row 15a).
    // Since spec 008 (section 8) the client has said yes to the proposal
    // above the lead, "Japan for Christmas, with Naoshima", so it and its
    // original are both Confirmed for the same days: a double booking. The
    // changelog has something to do on arrival, and opens by itself (spec
    // 005, section 1).
    id: 'j',
    name: 'Claire Whitman Japan',
    group: 'current',
    leadId: 'j1',
    // The changelog, oldest first, in step with the cards. The dates and
    // times are not from any source: examples.
    log: [
      // SAMPLE (spec 008): made by a colleague.
      { at: '2026-11-03T16:45', what: 'created', itineraryId: 'j5', by: 'Sarah Lee' },
      { at: '2026-11-10T09:20', what: 'created', itineraryId: 'j1' },
      { at: '2026-11-12T15:05', what: 'created', itineraryId: 'j2' },
      { at: '2026-11-16T11:40', what: 'created', itineraryId: 'j3' },
      // SAMPLE (spec 006): the spring trip is Confirmed on its card, so the
      // client confirmed it. Before the lead was confirmed, and on other
      // days than any other confirmed itinerary: its own entry asks for
      // nothing. It is listed under "Also confirmed, no clash" in the double
      // booking below (spec 008, section 8).
      { at: '2026-11-18T10:10', what: 'confirmed', itineraryId: 'j2' },
      // SAMPLE (spec 005): the lead was confirmed before its proposals were made.
      { at: '2026-11-19T14:25', what: 'confirmed', itineraryId: 'j1' },
      // SAMPLE (spec 008, section 8): the client paid the amount its card
      // shows as invoiced.
      { at: '2026-11-20T14:40', what: 'payment', itineraryId: 'j1', amount: 12690 },
      { at: '2026-11-24T10:05', what: 'created', itineraryId: 'j4', fromId: 'j1' },
      // SAMPLE (spec 006): the two proposals added with board A1, in the
      // order of their Booking References. The first by a colleague (spec 008).
      { at: '2026-11-27T11:30', what: 'created', itineraryId: 'j7', fromId: 'j1', by: 'Sarah Lee' },
      { at: '2026-12-02T15:40', what: 'created', itineraryId: 'j6', fromId: 'j2' },
      // SAMPLE (spec 008, section 8): a colleague made the Korea trip one
      // night longer, for $1,800.00 more. What it was before is made up to
      // give that difference: it ended a day earlier.
      {
        at: '2026-12-08T11:02',
        what: 'edited',
        itineraryId: 'j3',
        by: 'Sarah Lee',
        before: { end: '2027-12-28', nights: 9, sellPrice: 31080 },
      },
      // SAMPLE (spec 008, section 8): the client said yes to the proposal
      // with Naoshima while its original, the lead, is still Confirmed for
      // the same days. The double booking: this opportunity has something
      // to do on arrival.
      { at: '2026-12-21T16:10', what: 'confirmed', itineraryId: 'j4' },
    ],
    itineraries: [
      {
        // The favorite: the top card, a different trip. As it was before
        // spec 006, moved to the top.
        id: 'j3',
        version: 3,
        name: 'South Korea in Winter',
        photo: samplePhoto('korea-seoul'),
        region: 'Rest of World',
        start: '2027-12-19',
        end: '2027-12-29',
        nights: 10,
        stays: ['Four Seasons Seoul', 'Park Hyatt Busan'],
        status: 'Quoted',
        bookingReference: '881215',
        // The spec gives no travelers for this itinerary: the family of the
        // opportunity's other itineraries is used. Not from any source.
        travelers: '2 Adults, 2 Children',
        bookingTeam: ['Test agent Three'],
        supplierCost: 27400,
        margin: 5480,
        sellPrice: 32880,
        invoiced: 0,
        place: 'active',
      },
      {
        // A proposal for Japan for Christmas (881204), which stands under
        // it in the list: its original with the stay at Benesse House
        // Naoshima added. Since spec 008 (section 8) the client has said yes
        // to it: it is Confirmed, and so is its original. It is
        // an itinerary of its own (spec 002, rows 11a and 11e), and
        // everything on it is SAMPLE. The spec gives its dates, nights,
        // added stay and Sell Price. The Booking Reference is an example in
        // the run of its opportunity's others. The Supplier Cost and My
        // Margin are worked out at its original's margin share (8,460 of
        // 50,760, one sixth): 48,200 and 9,640. Travelers and team are the
        // same as its original's, so its rows of what changed have none for
        // them. Invoiced stays 0, as it was before this change: no source
        // gives it.
        id: 'j4',
        version: 4,
        parentId: 'j1',
        name: 'Japan for Christmas, with Naoshima',
        photo: samplePhoto('japan-naoshima'),
        region: 'Rest of World',
        start: '2027-12-18',
        end: '2028-01-01',
        nights: 14,
        stays: ['Aman Tokyo', 'Hoshinoya Kyoto', 'Benesse House Naoshima', 'Park Hyatt Niseko'],
        // SAMPLE (spec 008, section 8): it was Quoted.
        status: 'Confirmed',
        bookingReference: '881221',
        travelers: '2 Adults, 2 Children',
        // SAMPLE: with an ops person (spec 004, section 3).
        bookingTeam: ['Test agent Three', 'Test agent Two', 'Test ops One'],
        supplierCost: 48200,
        margin: 9640,
        sellPrice: 57840,
        invoiced: 0,
        place: 'active',
        // SAMPLE (spec 009, section 5): cancelling it costs nothing, so it
        // has no `cancellationFee`. The same goes for every other itinerary
        // of the sample: only Japan for Christmas has a fee.
      },
      {
        // The lead, in the third place: confirmed, and the original of two
        // proposals, one above it and one below.
        id: 'j1',
        version: 1,
        name: 'Japan for Christmas',
        photo: samplePhoto('japan-kyoto'),
        region: 'Rest of World',
        start: '2027-12-18',
        end: '2027-12-30',
        nights: 12,
        stays: ['Aman Tokyo', 'Hoshinoya Kyoto', 'Park Hyatt Niseko'],
        status: 'Confirmed',
        bookingReference: '881204',
        travelers: '2 Adults, 2 Children',
        // SAMPLE: with an ops person (spec 004, section 3).
        bookingTeam: ['Test agent Three', 'Test agent Two', 'Test ops One'],
        supplierCost: 42300,
        margin: 8460,
        sellPrice: 50760,
        invoiced: 12690,
        place: 'active',
        // SAMPLE (spec 009, section 5): what cancelling it costs. The amount
        // is the spec's example and from no source.
        cancellationFee: 1250,
      },
      {
        // A second confirmed itinerary, not the lead, and the original of
        // one proposal. SAMPLE, from spec 006, section 11: before it this
        // was the option "Japan for Christmas, Tokyo and Kyoto", Quoted. Its
        // stays, travelers, team, costs and Booking Reference are kept; the
        // spec gives its name, dates, status and invoiced amount.
        id: 'j2',
        version: 2,
        name: 'Tokyo and Kyoto in Spring',
        photo: samplePhoto('japan-tokyo'),
        region: 'Rest of World',
        start: '2028-03-28',
        end: '2028-04-06',
        nights: 9,
        stays: ['Aman Tokyo', 'Hoshinoya Kyoto'],
        status: 'Confirmed',
        bookingReference: '881207',
        travelers: '2 Adults, 2 Children',
        bookingTeam: ['Test agent Three'],
        supplierCost: 31500,
        margin: 6300,
        sellPrice: 37800,
        invoiced: 9450,
        place: 'active',
      },
      {
        // A proposal for Tokyo and Kyoto in Spring (881207), straight under
        // it: two nights at Gora Kadan Hakone added between Tokyo and Kyoto.
        // SAMPLE, from spec 006, section 11, which gives its name, dates,
        // nights, stays, Booking Reference and Sell Price. The Supplier Cost
        // and My Margin are worked out at the share of the opportunity's
        // others (the margin is a sixth of the Sell Price): 35,250 and
        // 7,050. Travelers and team are its original's. Its picture is its
        // original's, as on board A1: no file of Hakone is in the sample
        // pictures, and no new file is added. Invoiced is 0: nothing is
        // invoiced on a proposal.
        id: 'j6',
        version: 6,
        parentId: 'j2',
        name: 'Tokyo and Kyoto in Spring, with Hakone',
        photo: samplePhoto('japan-tokyo'),
        region: 'Rest of World',
        start: '2028-03-28',
        end: '2028-04-08',
        nights: 11,
        stays: ['Aman Tokyo', 'Gora Kadan Hakone', 'Hoshinoya Kyoto'],
        status: 'Quoted',
        bookingReference: '881233',
        travelers: '2 Adults, 2 Children',
        bookingTeam: ['Test agent Three'],
        supplierCost: 35250,
        margin: 7050,
        sellPrice: 42300,
        invoiced: 0,
        place: 'active',
      },
      {
        // A second proposal for Japan for Christmas (881204), which stands
        // three places above it: the same trip without the stay at Park
        // Hyatt Niseko. SAMPLE, from spec 006, section 11, which gives its
        // name, dates, nights, stays, Booking Reference and Sell Price. The
        // Supplier Cost and My Margin are worked out as above: 34,500 and
        // 6,900. Travelers are its original's; its team is the agent alone.
        // Its picture is one of the sample pictures of Kyoto, which the
        // cancelled itinerary below also has: no new file is added.
        id: 'j7',
        version: 7,
        parentId: 'j1',
        name: 'Japan for Christmas, without Niseko',
        photo: samplePhoto('japan-kyoto-garden'),
        region: 'Rest of World',
        start: '2027-12-18',
        end: '2027-12-27',
        nights: 9,
        stays: ['Aman Tokyo', 'Hoshinoya Kyoto'],
        status: 'Quoted',
        bookingReference: '881229',
        travelers: '2 Adults, 2 Children',
        bookingTeam: ['Test agent Three'],
        supplierCost: 34500,
        margin: 6900,
        sellPrice: 41400,
        invoiced: 0,
        place: 'active',
      },
      {
        // Cancelled: in the list, faded, last, as Cape Town's is (spec 002,
        // row 15a). It reads as the lead this opportunity had first: the
        // same three stays over New Year, the earliest Booking Reference and
        // the earliest line in the changelog; the trip was then moved to
        // Christmas. Everything on it is SAMPLE and from no source. Its
        // Supplier Cost and My Margin keep the share of the opportunity's
        // others (the margin is a fifth of the cost). It was made before the
        // others; the `version` numbers, which are never shown, are left as
        // they were.
        id: 'j5',
        version: 5,
        name: 'Japan for New Year',
        photo: samplePhoto('japan-kyoto-garden'),
        region: 'Rest of World',
        start: '2027-12-27',
        end: '2028-01-08',
        nights: 12,
        stays: ['Aman Tokyo', 'Hoshinoya Kyoto', 'Park Hyatt Niseko'],
        status: 'Cancelled',
        bookingReference: '881196',
        travelers: '2 Adults, 2 Children',
        bookingTeam: ['Test agent Three'],
        supplierCost: 44100,
        margin: 8820,
        sellPrice: 52920,
        invoiced: 0,
        place: 'inactive',
      },
    ],
  },
  {
    // Rest of World. One paid lead; one of its four stays failed to book.
    id: 'i',
    name: 'Claire Whitman Italy',
    group: 'current',
    leadId: 'i1',
    // The date and time are not from any source: an example.
    log: [
      { at: '2026-10-27T14:30', what: 'created', itineraryId: 'i1' },
      // SAMPLE (spec 005).
      { at: '2026-11-05T11:15', what: 'confirmed', itineraryId: 'i1' },
      // SAMPLE (spec 008, section 8): the client paid the amount its card
      // shows as invoiced. The day and time are from no source: an example.
      { at: '2026-11-09T09:45', what: 'payment', itineraryId: 'i1', amount: 11670 },
    ],
    itineraries: [
      {
        id: 'i1',
        version: 1,
        name: 'Italian Lakes and Amalfi',
        photo: samplePhoto('italy-como'),
        region: 'Rest of World',
        start: '2027-06-05',
        end: '2027-06-16',
        nights: 11,
        stays: ['Grand Hotel Tremezzo', 'Hotel Splendido', 'Le Sirenuse', 'Hotel de Russie'],
        staysNotConfirmed: ['Hotel Splendido'],
        status: 'Confirmed',
        bookingReference: '902118',
        travelers: '2 Adults',
        bookingTeam: ['Test agent Two'],
        supplierCost: 38900,
        margin: 7780,
        sellPrice: 46680,
        invoiced: 11670,
        place: 'active',
      },
    ],
  },
  {
    id: 'a',
    name: 'Claire Whitman Botswana',
    group: 'current',
    leadId: 'a1',
    // The changelog, oldest first. The dates and times are the lead's brief (2026-11-28).
    log: [
      { at: '2026-10-03T10:12', what: 'created', itineraryId: 'a4' },
      // SAMPLE (spec 008): made by a colleague.
      { at: '2026-10-06T14:40', what: 'created', itineraryId: 'a3', by: 'Sarah Lee' },
      { at: '2026-10-06T14:41', what: 'inactive', itineraryId: 'a4' },
      { at: '2026-10-09T11:05', what: 'created', itineraryId: 'a2' },
      { at: '2026-10-14T16:18', what: 'created', itineraryId: 'a1' },
      // SAMPLE: which one was the lead before (spec 005, Revision 2).
      { at: '2026-10-14T16:20', what: 'lead', itineraryId: 'a1', leadBeforeId: 'a3' },
      // SAMPLE (spec 005): the client confirmed an itinerary that is not the
      // lead, so the changelog of this opportunity has something to do.
      { at: '2026-12-11T09:30', what: 'confirmed', itineraryId: 'a2' },
    ],
    itineraries: [
      {
        id: 'a1',
        version: 4,
        name: 'Botswana Adventure',
        photo: samplePhoto('botswana-elephants'),
        region: 'Africa',
        start: '2027-03-12',
        end: '2027-03-22',
        nights: 10,
        stays: BOTSWANA_STAYS,
        status: 'Quoted',
        bookingReference: '274567',
        travelers: '2 Adults',
        bookingTeam: ['Test agent Two', 'Test agent One'],
        supplierCost: 24300,
        margin: 6150,
        sellPrice: 30450,
        invoiced: 7612.5,
        place: 'active',
      },
      {
        id: 'a2',
        version: 3,
        name: 'Botswana Adventure with Victoria Falls',
        photo: samplePhoto('victoria-falls'),
        region: 'Africa',
        start: '2027-03-12',
        end: '2027-03-25',
        nights: 13,
        stays: ['Matetsi Victoria Falls', ...BOTSWANA_STAYS],
        // SAMPLE (spec 005, "Sample content"): confirmed, and not the lead.
        status: 'Confirmed',
        bookingReference: '773978',
        travelers: '2 Adults',
        bookingTeam: ['Test agent Two'],
        supplierCost: 31900,
        margin: 8050,
        sellPrice: 39950,
        invoiced: 0,
        place: 'active',
      },
      {
        id: 'a3',
        version: 2,
        name: 'Botswana Adventure, shorter stay',
        photo: samplePhoto('botswana-mokoro'),
        region: 'Africa',
        start: '2027-03-14',
        end: '2027-03-21',
        nights: 7,
        stays: ['Abu', 'Wilderness Little Mombo'],
        status: 'Quoted',
        bookingReference: '774014',
        travelers: '2 Adults',
        bookingTeam: ['Test agent Two'],
        supplierCost: 17400,
        margin: 4400,
        sellPrice: 21800,
        invoiced: 0,
        place: 'active',
      },
      {
        // Inactive: faded, last in the list.
        id: 'a4',
        version: 1,
        name: 'Botswana Adventure, first draft',
        photo: samplePhoto('botswana-zebras'),
        region: 'Africa',
        start: '2027-03-12',
        end: '2027-03-20',
        nights: 8,
        stays: ['Abu', "Wilderness King's Pool"],
        status: 'Quoted',
        bookingReference: '111AAA',
        travelers: '2 Adults',
        bookingTeam: ['Test agent One'],
        supplierCost: 21000,
        margin: 5300,
        sellPrice: 26300,
        invoiced: 0,
        place: 'inactive',
      },
    ],
  },
  {
    // A confirmed lead with two open proposals under it (spec 002, row 15b).
    id: 'b',
    name: 'August 2027 Rwanda, South Africa, Seychelles',
    group: 'current',
    leadId: 'b1',
    // The dates and times are not from any source: examples.
    log: [
      { at: '2026-10-20T13:15', what: 'created', itineraryId: 'b1' },
      // SAMPLE (spec 005): the lead was confirmed before its proposals were made.
      { at: '2026-11-02T16:50', what: 'confirmed', itineraryId: 'b1' },
      // SAMPLE (spec 008, section 8): the client paid the amount its card
      // shows as invoiced. The day and time are from no source: an example.
      { at: '2026-11-05T13:20', what: 'payment', itineraryId: 'b1', amount: 18725 },
      // SAMPLE (spec 008): made by a colleague.
      { at: '2026-11-18T10:30', what: 'created', itineraryId: 'b2', fromId: 'b1', by: 'Sarah Lee' },
      { at: '2026-11-26T15:10', what: 'created', itineraryId: 'b3', fromId: 'b1' },
    ],
    itineraries: [
      {
        id: 'b1',
        version: 1,
        name: 'A Wildlife Odyssey: Rwanda, South Africa and Seychelles',
        photo: samplePhoto('rwanda'),
        region: 'Africa',
        start: '2027-08-10',
        end: '2027-08-28',
        nights: 18,
        // SAMPLE. No source gives this itinerary's stays. It had none until
        // its two proposals were added (spec 002, row 15b): what a proposal
        // changes is worked out against these, so without them every stay
        // of a proposal would read as "added".
        stays: RWANDA_STAYS,
        status: 'Confirmed',
        bookingReference: '222BBB',
        travelers: '2 Adults',
        bookingTeam: ['Test agent One'],
        supplierCost: 62400,
        margin: 12500,
        sellPrice: 74900,
        invoiced: 18725,
        place: 'active',
      },
      {
        // An open proposal: its parent with three nights in Cape Town added
        // before the Seychelles, which the client has not yet said yes to.
        // An itinerary of its own (spec 002, rows 11e and 15b); everything
        // on it is SAMPLE and from no source. Travelers and team are its
        // parent's, so its changes table has no row for them. Its Supplier
        // Cost and My Margin add up to its Sell Price, at about its parent's
        // margin share. Invoiced is 0: nothing is invoiced on a proposal.
        id: 'b2',
        version: 2,
        parentId: 'b1',
        name: 'A Wildlife Odyssey, with Cape Town',
        photo: samplePhoto('cape-winelands'),
        region: 'Africa',
        start: '2027-08-10',
        end: '2027-08-31',
        nights: 21,
        stays: ['Wilderness Bisate', 'Singita Boulders Lodge', 'One&Only Cape Town', 'Four Seasons Resort Seychelles'],
        status: 'Quoted',
        bookingReference: '222BBC',
        travelers: '2 Adults',
        bookingTeam: ['Test agent One'],
        supplierCost: 67900,
        margin: 13600,
        sellPrice: 81500,
        invoiced: 0,
        place: 'active',
      },
      {
        // The second open proposal of the same parent: the same dates and
        // nights, with the Seychelles stay changed to North Island. SAMPLE,
        // from no source, worked out as the one above.
        id: 'b3',
        version: 3,
        parentId: 'b1',
        name: 'A Wildlife Odyssey, with North Island',
        photo: samplePhoto('seychelles'),
        region: 'Africa',
        start: '2027-08-10',
        end: '2027-08-28',
        nights: 18,
        stays: ['Wilderness Bisate', 'Singita Boulders Lodge', 'North Island'],
        status: 'Quoted',
        bookingReference: '222BBD',
        travelers: '2 Adults',
        bookingTeam: ['Test agent One'],
        supplierCost: 71400,
        margin: 14300,
        sellPrice: 85700,
        invoiced: 0,
        place: 'active',
      },
    ],
  },
  {
    id: 'c',
    name: 'Claire Whitman Cape Town',
    group: 'past',
    leadId: 'c1',
    // Spread over February to April 2025, as the lead's brief asks. The exact
    // days and times are not from any source: examples.
    log: [
      { at: '2025-02-04T09:45', what: 'created', itineraryId: 'c3' },
      { at: '2025-03-03T15:20', what: 'created', itineraryId: 'c2' },
      { at: '2025-03-03T15:22', what: 'inactive', itineraryId: 'c3' },
      { at: '2025-04-08T11:30', what: 'created', itineraryId: 'c1' },
      // SAMPLE: which one was the lead before (spec 005, Revision 2).
      { at: '2025-04-08T11:32', what: 'lead', itineraryId: 'c1', leadBeforeId: 'c2' },
      // SAMPLE (spec 005).
      { at: '2025-04-10T10:20', what: 'confirmed', itineraryId: 'c1' },
    ],
    itineraries: [
      {
        id: 'c1',
        version: 3,
        name: 'Cape Town and the Winelands',
        photo: samplePhoto('cape-town'),
        region: 'Africa',
        start: '2025-06-01',
        end: '2025-06-15',
        nights: 14,
        stays: ['One&Only Cape Town', 'Client Own Stay in Cape Town'],
        status: 'Confirmed',
        bookingReference: '640112',
        travelers: '4 Adults, 1 Child',
        bookingTeam: ['Test agent Two'],
        supplierCost: 29900,
        margin: 6650,
        sellPrice: 36550,
        invoiced: 36550,
        place: 'active',
      },
      {
        id: 'c2',
        version: 2,
        name: 'Cape Town and the Garden Route',
        photo: samplePhoto('garden-route'),
        region: 'Africa',
        start: '2025-06-01',
        end: '2025-06-18',
        nights: 17,
        stays: ['One&Only Cape Town'],
        status: 'Quoted',
        bookingReference: '640105',
        travelers: '4 Adults, 1 Child',
        bookingTeam: ['Test agent Two'],
        supplierCost: 35200,
        margin: 7900,
        sellPrice: 43100,
        invoiced: 0,
        place: 'active',
      },
      {
        // Cancelled: in the list, faded, last.
        id: 'c3',
        version: 1,
        name: 'Cape Town, first quote',
        photo: samplePhoto('cape-town-bo-kaap'),
        region: 'Africa',
        start: '2025-06-01',
        end: '2025-06-12',
        nights: 11,
        stays: ['One&Only Cape Town'],
        status: 'Cancelled',
        bookingReference: '640098',
        travelers: '4 Adults, 1 Child',
        bookingTeam: ['Test agent Two'],
        supplierCost: 25700,
        margin: 5700,
        sellPrice: 31400,
        invoiced: 0,
        place: 'inactive',
      },
    ],
  },
  {
    id: 'd',
    name: 'March 2020 Botswana',
    group: 'past',
    leadId: 'd1',
    // The date and time are not from any source: an example.
    log: [
      { at: '2020-01-09T10:05', what: 'created', itineraryId: 'd1' },
      // SAMPLE (spec 005).
      { at: '2020-01-14T15:30', what: 'confirmed', itineraryId: 'd1' },
    ],
    itineraries: [
      {
        id: 'd1',
        version: 1,
        name: 'Botswana Adventure',
        photo: samplePhoto('botswana-elephants'),
        region: 'Africa',
        start: '2020-03-14',
        end: '2020-03-15',
        nights: 1,
        stays: ['Abu'],
        status: 'Confirmed',
        bookingReference: '274001',
        travelers: '2 Adults',
        bookingTeam: ['Test agent Zero'],
        supplierCost: 10910,
        margin: 2760,
        sellPrice: 14150,
        invoiced: 14150,
        place: 'active',
      },
    ],
  },
]

/** SAMPLE. Claire Whitman's details, a value in every field (spec 003,
    "Content"). All of it is made up: the passport number is not a real
    passport's, the insurer and its policy do not exist, and the phone numbers
    are from the range kept for examples (555 01xx). */
const claireDetails: ClientDetails = {
  title: 'Ms',
  firstName: 'Claire',
  lastName: 'Whitman',
  preferredName: 'Claire',
  phone: '+1 415 555 0134',
  email: 'claire.whitman@example.com',
  communication: ['email', 'phone'],
  address: '2418 Larkspur Lane\nMill Valley, CA 94941\nUnited States',
  mobility: 'Comfortable walking for two to three hours a day. Prefers rooms on the ground floor or near a lift.',
  goals: 'Time together as a family while the children still travel with them. Wildlife first, then a few quiet days to rest.',
  internalNotes: 'Decides quickly once the dates are fixed. Prefers a short call to a long email.',
  emergencyName: 'Daniel Whitman',
  emergencyPhone: '+1 415 555 0178',
  emergencyRelationship: 'Brother',
  passportName: 'Claire Elizabeth Whitman',
  dateOfBirth: '1981-03-14',
  passportIssued: '2022-06-09',
  passportNumber: 'X12345678',
  passportCountry: 'United States',
  passportExpiry: '2032-06-08',
  health: 'Allergic to shellfish. Mild asthma; carries an inhaler.',
  food: 'No shellfish. Otherwise eats everything and likes to try local cooking.',
  drink: 'Dry white wine. No spirits.',
  otherRequirements: 'Twin beds for the children. A late check-out on the last day where it can be arranged.',
  insuranceProvider: 'Sample Travel Assurance',
  insurancePhone: '+1 800 555 0199',
  insurancePolicy: 'SAMPLE-TI-204817',
  insuranceNotes: 'Covers trip cancellation and medical evacuation. Renews each January.',
}

/** The empty client has only a name and an email (spec 003, "Content"). */
const jamesDetails: ClientDetails = {
  title: '',
  firstName: 'James',
  lastName: 'Okafor',
  preferredName: '',
  phone: '',
  email: 'james.okafor@example.com',
  communication: [],
  address: '',
  mobility: '',
  goals: '',
  internalNotes: '',
  emergencyName: '',
  emergencyPhone: '',
  emergencyRelationship: '',
  passportName: '',
  dateOfBirth: '',
  passportIssued: '',
  passportNumber: '',
  passportCountry: '',
  passportExpiry: '',
  health: '',
  food: '',
  drink: '',
  otherRequirements: '',
  insuranceProvider: '',
  insurancePhone: '',
  insurancePolicy: '',
  insuranceNotes: '',
}

/** The client the page shows on arrival. */
export const sampleClient: SampleClient = {
  id: 'claire',
  client: {
    name: 'Claire Whitman',
    firstName: 'Claire',
    email: 'claire.whitman@example.com',
    assignedAgent: 'Test agent Two',
  },
  details: claireDetails,
  opportunities: claireOpportunities,
  recentActivity: claireActivity,
}

/** A client with no opportunities yet, shown when the address ends
    `?client=empty` (spec 002, 2026-12-05). */
export const emptyClient: SampleClient = {
  id: 'empty',
  client: {
    name: 'James Okafor',
    firstName: 'James',
    email: 'james.okafor@example.com',
    assignedAgent: 'Test agent Four',
  },
  details: jamesDetails,
  opportunities: [],
  // Spec 002 gives no Recent Activity for this client. One event of the
  // first client's is reused so the section is not empty: it does not name
  // an itinerary. Not from any source for this client.
  recentActivity: [{ what: 'Client logged in', when: 'Nov 2, 2026, 1:09 PM', detail: 'IP 127.0.0.1' }],
}
