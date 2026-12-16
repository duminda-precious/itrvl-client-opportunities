// The words of the client page, kept in one file so wording can be changed in
// one place.
//
// "Spec 002" marks words taken word for word from the Copy section of
// project/specs/002-client-page-round-2.md, or from its end section
// "Simplification of 2026-12-05".
// "As now" marks words that spec 002 keeps from the build before it ("as
// now") without writing them out. They are still PROVISIONAL wording, waiting
// for the copy review, as they were in spec 001's build.
// Button and menu labels that spec 002 gives are also written where they are
// used (Import Booking, Rename and so on). A card's menu labels are kept here.
// "Spec 004" marks words taken word for word from the Copy section, or the
// "States and edge cases" section, of project/specs/004-client-page-round-4.md.
// "Spec 006" marks words taken word for word from project/specs/006-linked-proposals.md
// (linked proposals, Version A): its "Copy" section, or the section named.

export const words = {
  // ---- Shared. As now. ------------------------------------------------
  close: 'Close',
  cancel: 'Cancel',
  undo: 'Undo',

  // ---- Notices. Each follows the name of the thing, which is set heavier.
  /** Spec 002. */
  nowLead: ' is now the lead.',
  /** Spec 006, row 2c: another card took the top place. */
  nowFavorite: ' is now the favorite. The client sees it first.',
  /** Spec 006, row 9c, as reworded in Revision 1 (row R6): after Mark as
      Confirmed. "Is now", as the other notices. The lead's judgment. */
  markedConfirmed: ' is now confirmed.',
  nowInactive: ' is now inactive.',
  nowActive: ' is now active.',
  // As now.
  wasDeleted: ' was deleted.',
  wasAddedTo: ' was added to ',
  copySuffix: ' (copy)',
  openCopy: 'Open Copy',

  // ---- Top bar. Spec 002, "Top bar, 2026-12-08". -------------------------
  /** The logo's words for a screen reader (row 12b). */
  logoAlt: 'itrvl',
  /** The client button in the bar: "Client: Claire Whitman" (row 12c). */
  topBarClient: (name: string) => `Client: ${name}`,

  // ---- Client header. Spec 002. ----------------------------------------
  /** The client's, in the client header. It stands for all of the client's
      itineraries: a card shows no agent of its own (spec 004, section 5). */
  assignedAgent: 'Assigned Agent',
  /** Spec 004, rows 2a and 2b: the names of the two edit icon buttons, for a
      screen reader and on hover. */
  editClientDetails: 'Edit client details',
  changeAssignedAgent: 'Change assigned agent',

  // ---- The Change Assigned Agent window. Spec 004, row 2b. ----------------
  // The lead's judgment, waiting for the copy review. Its buttons are
  // `cancel` and `save`, below and above.
  changeAgentTitle: 'Change Assigned Agent',
  agentField: 'Agent',

  // ---- Side menu. Spec 002. --------------------------------------------
  newOpportunity: 'New Opportunity',
  currentOpportunities: 'Current Opportunities',
  pastOpportunities: 'Past Opportunities',
  recentActivity: 'Recent Activity',
  noItineraries: 'No itineraries yet',
  /** After the count of an opportunity whose itineraries are not all active:
      "3 itineraries · 1 inactive". Alone when every one is inactive:
      "1 inactive". (UX round 1, 2026-12-08, row 2b.) */
  inactiveCount: (count: number) => `${count} inactive`,
  countJoin: ' · ',
  /** The name of a three-dot button, for a screen reader. Used for the side
      menu item's button and a card's More. */
  moreActionsFor: (name: string) => `More actions for ${name}`,
  /** As now: what joins an event's date and its extra information under Recent Activity. */
  activityJoin: ' · ',

  // ---- The opened opportunity. Spec 002. --------------------------------
  current: 'Current',
  past: 'Past',
  /** The opened opportunity's More, for a screen reader. */
  moreActionsForOpportunity: 'More actions for this opportunity',

  // ---- The line above the list. Spec 006, section 6. ---------------------
  // "Client sees first [favorite] · Lead [lead] · [N] open proposals". The
  // word before the lead's name is `tagLead`; the count is `openProposals`.
  seesFirst: 'Client sees first',
  /** The space before the dot does not break (U+00A0), so a line never
      starts with the dot. It looks and reads as a plain space. */
  summaryJoin: '\u00A0· ',

  // ---- A card. Spec 002. -------------------------------------------------
  tagLead: 'Lead',
  tagProposal: 'Proposal',
  /** Spec 006, row 2a: on the top card, with a star. */
  tagFavorite: 'Favorite',
  /** Spec 006, row 5d: on an original whose proposal is the lead and is
      Confirmed. Followed by that proposal's Booking Reference, or its name
      when it has none. */
  replacedBy: (proposal: string) => `Replaced by ${proposal}`,
  /** Spec 004, section 6: what a screen reader hears after the name of a stay
      that failed to book, "Hotel Splendido, not confirmed". Not seen: the
      card draws the name lighter, with a warning icon after it. */
  notConfirmed: 'not confirmed',
  /** The status of an itinerary with stays that failed to book: "1 of 4 stays not confirmed". */
  staysNotConfirmed: (count: number, total: number) => `${count} of ${total} stays not confirmed`,
  /** Since spec 004 (row 1b) not a fact's name: the hidden words before the
      reference on the picture, for a screen reader. */
  bookingReference: 'Booking Reference',
  travelers: 'Travelers',
  /** Since spec 004 (row 1c) only the name of a row in a proposal's changes. */
  nights: 'Nights',
  /** Spec 004, row 1c: between the dates and the nights, "Dec 18 – Dec 30, 2027 · 12 nights". The lead's judgment. */
  datesJoin: ' · ',
  bookingTeam: 'Booking Team',
  /** Spec 004, "States and edge cases": a Booking Team with no one on it. */
  noneYet: 'None yet',
  /** Spec 002, "Copy": the text button after a Booking Team, and its name for
      a screen reader. Taken off the card on 2026-12-05; since spec 004 it is
      back on a card whose Booking Team is empty, and only there. */
  edit: 'Edit',
  editBookingTeam: (itinerary: string) => `Edit booking team for ${itinerary}`,
  costSummary: 'Cost Summary',
  supplierCost: 'Supplier Cost',
  myMargin: 'My Margin',
  sellPrice: 'Sell Price',
  invoiced: 'Invoiced',
  /** The pencil button's name, for a screen reader and on hover: "Edit Japan for Christmas". (UX round 1, 2026-12-08, row 1a.) */
  editItinerary: (itinerary: string) => `Edit ${itinerary}`,
  /** The word after a faded card's name. Not on a cancelled card: its status says so. (Row 2a.) */
  inactive: 'Inactive',
  /** A card's three-dot menu, in Title Case as the client's labels are. (Row 4.) */
  menuMakeLead: 'Make This the Lead',
  /** Spec 006, section 8. */
  menuMarkConfirmed: 'Mark as Confirmed',
  menuMoveTop: 'Move to Top (Favorite)',
  menuMoveUp: 'Move Up',
  menuMoveDown: 'Move Down',
  menuDuplicate: 'Duplicate Itinerary',
  menuCopyToBuilder: 'Copy to Builder',
  /** The eye, for a screen reader: its name says which way it goes. */
  makeInactive: (itinerary: string) => `Make ${itinerary} inactive`,
  makeActive: (itinerary: string) => `Make ${itinerary} active`,
  /** The eye on a cancelled itinerary, which cannot be made active. */
  eyeCancelled: 'Not available: this itinerary is cancelled.',
  /** In the changelog, the name of the rows under See Changes, for a screen
      reader: "Changes from Japan for Christmas". No longer a heading on a
      proposal's card: its foot row took that place (spec 006, row 4e). */
  changesFrom: (parent: string) => `Changes from ${parent}`,
  /** What changed, one row each in a proposal's changes. */
  changeDates: 'Dates',
  changeStays: 'Stays',
  /** "added Benesse House Naoshima", "removed Abu". */
  changeAdded: (stay: string) => `added ${stay}`,
  changeRemoved: (stay: string) => `removed ${stay}`,
  /** Heard by a screen reader before an old value and a new one: "Nights: was 12 Nights, now 14 Nights". */
  changeWas: 'was',
  changeNow: 'now',
  /** The handle's name, for a screen reader. */
  handle: (itinerary: string) => `Move ${itinerary}. Drag it, or use the up and down arrow keys.`,
  /** The handle's name on hover. (Spec 002, 2026-12-08, row 14a.) */
  handleTitle: 'Move',
  /** On the landing place at the very top, while dragging. Spec 006, row 2b. */
  dropToFavorite: 'Drop here to make it the favorite',
  /** Read out after a card is moved: "Botswana Adventure moved to place 2 of 3."
      A move never makes a lead (spec 006, row 1c), so nothing follows it. */
  movedTo: (itinerary: string, place: number, total: number) => `${itinerary} moved to place ${place} of ${total}.`,
  /** Joins the names of a Booking Team: "Test agent Two, Test agent One". */
  listJoin: ', ',

  // ---- A proposal and its original. Spec 006, sections 4 and 5. ----------
  /** At a proposal's foot, before its original. "Made from" once the
      proposal is the lead (row 4c). */
  proposalFor: 'Proposal for',
  madeFrom: 'Made from',
  goToOriginal: 'Go to Original',
  /** After the original's Booking Reference when it is cancelled (row 4b).
      For one made inactive the word is `inactive`, above. */
  cancelled: 'Cancelled',
  /** What a proposal changes, in a few words (row 4d): the nights, then the
      Sell Price. "Same nights" and "Same price" are the lead's judgment. */
  moreNights: (count: number) => `${count} more ${count === 1 ? 'night' : 'nights'}`,
  fewerNights: (count: number) => `${count} fewer ${count === 1 ? 'night' : 'nights'}`,
  sameNights: 'Same nights',
  samePrice: 'Same price',
  /** Between the two at a proposal's foot: "2 more nights, +$7,080.00". */
  changedJoin: ', ',
  /** After them, muted: "on $50,760.00", the original's Sell Price. */
  onPrice: (price: string) => `on ${price}`,
  /** Unseen, read before the summary by a screen reader. The lead's judgment. */
  showChanged: 'Show what changed',
  hideChanged: 'Hide what changed',
  /** The headings at an original's foot (rows 5a, 5d, 5d2 and 5f). */
  openProposals: (count: number) => `${count} open ${count === 1 ? 'proposal' : 'proposals'}`,
  noOpenProposals: 'No open proposals',
  acceptedNowLead: '1 accepted, now the lead',
  nowTheLead: 'Now the lead',
  /** Between the facts under a listed proposal's name (row 5b):
      "Quoted · 881221 · 2 more nights · +$7,080.00". */
  proposalJoin: ' · ',
  /** The two buttons' names for a screen reader (spec 006, Revision 1, row
      R4). Each starts with the words that are seen on the button, in the
      order they are seen, so a person who speaks to their computer can say
      what they read; then it says where the other card is, which the arrow
      alone shows.
      "Go to Original": "Proposal for Japan for Christmas 881204, Go to
      Original, below". `seen` is everything on the button before the action:
      "Proposal for" or "Made from", the original's name, its Booking
      Reference, and "Cancelled" or "Inactive" when it is one.
      A proposal in its original's list: "Japan for Christmas, with Naoshima,
      Quoted · 881221 · 2 more nights · +$7,080.00, above". `line` is the line
      under its name. */
  goToOriginalFor: (seen: string, action: string, where: string) => `${seen}, ${action}, ${where}`,
  listedProposalFor: (name: string, line: string, where: string) => [name, line, where].filter(Boolean).join(', '),
  above: 'above',
  below: 'below',

  // ---- The two empty states. Spec 002. ----------------------------------
  /** Spec 006, Revision 1 (row R6): the first itinerary is the top card and
      the lead at once. */
  firstItinerary: 'Add the first one with Build New Itinerary or Import Booking. It becomes the favorite and the lead.',
  buildNewItinerary: 'Build New Itinerary',
  noOpportunities: 'No opportunities yet',
  firstOpportunity: 'Create one to start adding itineraries.',

  // ---- The New Opportunity window. Spec 002. ----------------------------
  newOpportunityTitle: 'New Opportunity',
  opportunityName: 'Opportunity name',
  nameNeeded: 'Enter a name for this opportunity.',
  client: 'Client',
  create: 'Create',

  // ---- Rename. As now. ---------------------------------------------------
  save: 'Save',

  // ---- The foot. Spec 002. ----------------------------------------------
  sampleLine: 'SAMPLE content: names, dates and prices are examples.',

  // ---- The changelog. --------------------------------------------------
  /** Spec 002. */
  changelog: 'Changelog',
  /** As now: the names of the two controls that open the changelog panel and fold it away. */
  showChangelog: (count: number) => `Show changelog (${count})`,
  hideChangelog: 'Hide changelog',
  // Everything below is word for word from spec 005, "Copy".
  /** On the folded strip: "1 to do", "2 to do". */
  toDoCount: (count: number) => `${count} to do`,
  /** The strip's name for a screen reader: "Show changelog (7), 1 to do". */
  showChangelogToDo: (count: number, toDo: number) => `Show changelog (${count}), ${toDo} to do`,
  today: 'Today',
  yesterday: 'Yesterday',
  /** What happened. */
  logItineraryCreated: 'Itinerary created',
  logProposalCreated: 'Proposal created',
  logConfirmed: 'Client confirmed',
  logMadeLead: 'Made the lead',
  logMadeInactive: 'Made inactive',
  logMadeActive: 'Made active',
  logFrom: (name: string) => `Made from ${name}`,
  /** In a "Client confirmed" entry with something to do. Since spec 006 (row
      3d) it no longer says the card will move: it stays where it is. */
  toDoAsk: (lead: string) => `The lead is ${lead}. Make this one the lead instead?`,
  /** The panel's buttons. Make This the Lead is `menuMakeLead`, as in a card's menu. */
  goToItinerary: 'Go to Itinerary',
  goToProposal: 'Go to Proposal',
  seeChanges: 'See Changes',
  hideChanges: 'Hide Changes',
  /** A button's name for a screen reader also says which itinerary: "Go to Itinerary: Japan for Christmas". */
  buttonFor: (button: string, itinerary: string) => `${button}: ${itinerary}`,
  /** The plain-words line: what a proposal changes from the itinerary it was made from. */
  nightsLonger: (count: number) => `${count} ${count === 1 ? 'night' : 'nights'} longer`,
  nightsShorter: (count: number) => `${count} ${count === 1 ? 'night' : 'nights'} shorter`,
  newDates: 'New dates',
  staysAdded: (count: number) => `${count} ${count === 1 ? 'stay' : 'stays'} added`,
  staysRemoved: (count: number) => `${count} ${count === 1 ? 'stay' : 'stays'} removed`,
  newTravelers: 'New travelers',
  priceMore: (amount: string) => `${amount} more`,
  priceLess: (amount: string) => `${amount} less`,
  /** Between two facts on one line. */
  logJoin: ' · ',
} as const

/** Every control that is a placeholder: the prototype stops at the press and
    says where it would lead. */
export type LeaveTarget =
  | 'build-new-itinerary'
  | 'import-booking'
  | 'share-client-portal'
  | 'edit-itinerary'
  | 'edit-booking-team'
  | 'copy-to-builder'
  | 'open-copy'
  | 'opportunity-menu'

export const leaveWords: Record<LeaveTarget, string> = {
  // As now.
  'build-new-itinerary': 'Build New Itinerary opens the builder. Not part of this prototype.',
  'import-booking': 'Import Booking opens the import screen. Not part of this prototype.',
  'share-client-portal': 'Share Client Portal works as it does today. Not part of this prototype.',
  'edit-itinerary': 'Edit Itinerary opens the itinerary. Not part of this prototype.',
  // Spec 002, "Copy".
  'edit-booking-team': 'Edit opens the Booking Team modal. Not part of this prototype.',
  'copy-to-builder': 'Copy to Builder opens the builder with this itinerary loaded. Not part of this prototype.',
  'open-copy': 'Open Copy opens the copy. Not part of this prototype.',
  // Spec 002.
  'opportunity-menu': 'The opportunity menu is not part of this prototype.',
}
