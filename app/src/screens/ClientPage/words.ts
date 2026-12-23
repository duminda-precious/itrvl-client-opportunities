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
// "Spec 008" marks words taken word for word from sections 3 to 6 of
// project/specs/008-changelog-cards-and-filters.md.
// "Spec 009" marks words taken word for word from
// project/specs/009-cancel-from-the-changelog.md.

/** A sentence of the changelog, in its parts: plain words, and the itinerary
    names that are set heavier in it (spec 008, 2a). */
export type Sentence = (string | { name: string })[]

const heavier = (name: string) => ({ name })

/** Names joined in plain English: "A", "A and B", "A, B and C". */
const listed = (names: string[]) =>
  names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`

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
  // Since spec 009, section 6, a double booking that waits to be settled is
  // named at the end: "· 2 confirmed for the same dates".
  seesFirst: 'Client sees first',
  /** The space before the dot does not break (U+00A0), so after plain words
      a line never starts with the dot. It looks and reads as a plain space.
      The banner sets the join before the double booking in two pieces, cut
      after the dot (spec 009, row 6h; `JOIN_ROOM` and `JOIN_BREAK` in
      ItineraryList.tsx): that dot is seen only while the double booking is
      on the same line. The cut needs the dot to be followed by a space. */
  summaryJoin: '\u00A0· ',
  /** Spec 009, section 6: the last part of the line while a double booking
      waits to be settled. With one, its words are the title of that card in
      the changelog, `logSameDates`: "2 confirmed for the same dates". With
      two or more separate ones (6d) it counts them: "2 date conflicts". */
  dateConflicts: (count: number) => `${count} date conflicts`,
  // PROVISIONAL: the next one is heard by a screen reader only and is in no
  // spec. Spec 009, 6b says what a press does and gives no words for it.
  // Waiting for the copy review.
  /** That part's name for a screen reader: the words that are seen first, so
      a person who speaks to their computer can say what they read, then what
      a press does: "2 confirmed for the same dates, show in the changelog". */
  conflictInChangelog: (seen: string) => `${seen}, show in the changelog`,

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
  /** A card's three-dot menu, in Title Case as the client's labels are. (Row 4.)
      Spec 008, section 5: the first is in a card's menu and in the changelog.
      It was "Make This the Lead"; only the label changed. */
  menuMakeLead: 'Promote to Lead',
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
  showChanged: 'See Changes',
  hideChanged: 'Hide Changes',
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
  opportunityName: 'Opportunity Name',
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
  // Word for word from spec 005, "Copy".
  /** On the folded strip: "1 to do", "2 to do". Also what a screen reader
      hears for the number on the To Do chip. */
  toDoCount: (count: number) => `${count} to do`,
  /** The strip's name for a screen reader: "Show changelog (7), 1 to do". */
  showChangelogToDo: (count: number, toDo: number) => `Show changelog (${count}), ${toDo} to do`,
  today: 'Today',
  yesterday: 'Yesterday',
  /** The panel's buttons. Promote to Lead is `menuMakeLead`, as in a card's
      menu; in the panel it is on a card with no clash only (spec 009, 1c). */
  goToItinerary: 'Go to Itinerary',
  goToProposal: 'Go to Proposal',
  seeChanges: 'See Changes',
  hideChanges: 'Hide Changes',
  /** A button's name for a screen reader also says which itinerary: "Go to Itinerary: Japan for Christmas". */
  buttonFor: (button: string, itinerary: string) => `${button}: ${itinerary}`,
  /** The plain-words line: what a proposal changes from the itinerary it was
      made from, or an edit from the itinerary as it was. */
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

  // ---- The changelog as cards. Spec 008. ---------------------------------
  /** What happened: an entry's title (section 3). The first six are spec 005's. */
  logItineraryCreated: 'Itinerary created',
  logItineraryEdited: 'Itinerary edited',
  logProposalCreated: 'Proposal created',
  logConfirmed: 'Client confirmed',
  logMarkedConfirmed: 'Marked as confirmed',
  logPayment: 'Client made payment',
  logMadeLead: 'Made the lead',
  logMadeInactive: 'Made inactive',
  logMadeActive: 'Made active',
  /** The title of a double booking that is still to settle (section 4):
      "2 confirmed for the same dates". */
  logSameDates: (count: number) => `${count} confirmed for the same dates`,
  /** Spec 009. The title of that card once cancelling left no clash on it
      (3e), and of the new entry a cancelling writes (3f). */
  logResolved: 'Conflict resolved',
  logCancelled: 'Itinerary cancelled',

  /** Who did it, when the event names nobody: the person using the prototype. */
  you: 'You',
  /** Where the client's first name is not known (spec 008, "Copy"). The
      second form starts a sentence. */
  theClient: 'the client',
  theClientFirst: 'The client',

  /** The one sentence of an entry (sections 3 and 4). `who` is "You" or a
      colleague's name; `client` is the client's first name. */
  saysCreated: (who: string, name: string): Sentence => [`${who} created `, heavier(name), '.'],
  saysEdited: (who: string, name: string): Sentence => [`${who} made some changes to `, heavier(name), '.'],
  saysProposal: (who: string, name: string, original: string): Sentence => [
    `${who} made `,
    heavier(name),
    ' as a proposal from ',
    heavier(original),
    '.',
  ],
  saysPaid: (client: string, amount: string, name: string): Sentence => [
    `${client} paid ${amount} for `,
    heavier(name),
    '.',
  ],
  saysMadeLead: (who: string, name: string): Sentence => [`${who} made `, heavier(name), ' the lead.'],
  /** After it, when the lead before is known. */
  saysLeadBefore: (before: string): Sentence => [' The lead before was ', heavier(before), '.'],
  saysMadeInactive: (who: string, name: string): Sentence => [`${who} made `, heavier(name), ' inactive.'],
  saysMadeActive: (who: string, name: string): Sentence => [`${who} made `, heavier(name), ' active again.'],
  /** "Claire said yes to [name]." and, when the designer marked it, "You
      marked [name] as confirmed for Claire." (11a). In a double booking one
      short sentence follows it: one of those below. */
  saysConfirmed: (client: string, name: string): Sentence => [`${client} said yes to `, heavier(name), '.'],
  saysMarkedConfirmed: (who: string, name: string, client: string): Sentence => [
    `${who} marked `,
    heavier(name),
    ` as confirmed for ${client}.`,
  ],
  /** A double booking (4b) whose itinerary is not the lead: two in it, then
      three or more (11b). `others` is how many besides this one. */
  thenStillConfirmed: (other: string): Sentence => [' ', heavier(other), ' is still confirmed too.'],
  thenOthersStillConfirmed: (others: number) => ` ${others} others are still confirmed too.`,
  /** The same, whose itinerary is the lead. The card is otherwise the same
      whichever is the lead: the sentence and the "Lead" tag say which
      (spec 009, 1c). */
  thenLeadButConfirmed: (other: string): Sentence => [" It's the lead, but ", heavier(other), ' is still confirmed.'],
  thenLeadButOthersConfirmed: (others: number) => ` It's the lead, but ${others} others are still confirmed.`,
  /** Settled with Keep Both, or Keep All 3. `count` is every one in the clash. */
  thenKeptBoth: ' You kept both on purpose.',
  thenKeptAll: (count: number) => ` You kept all ${count} on purpose.`,
  /** Spec 009, 3e and 3f: "You cancelled [name]." It is the sentence of the
      entry "Itinerary cancelled", and the first of the card "Conflict
      resolved", where "[other] is the lead." follows it while the lead is
      one of the itineraries left on that card. */
  saysCancelled: (who: string, name: string): Sentence => [`${who} cancelled `, heavier(name), '.'],
  thenIsLead: (other: string): Sentence => [' ', heavier(other), ' is the lead.'],

  /** The quiet line of a payment (section 3). */
  leftToPay: (amount: string) => `${amount} left to pay`,
  paidInFull: 'Paid in full',

  /** "Next:" and the one short step after it (sections 2c, 3 and 4). */
  next: 'Next:',
  nextShare: (client: string) => `Share it with ${client} when it's ready.`,
  nextSayWhatChanged: (client: string) => `Let ${client} know what changed.`,
  nextSendProposal: (client: string) => `Send it to ${client} for a yes.`,
  nextPromote: "Make it the lead if this is the one you're going with.",
  /** Spec 009, 1b and 1d: a double booking, with two in the clash, then with
      three or more. `count` is every one in it. */
  nextCancelOne: "Cancel the one you don't need, or keep both if that's the plan.",
  nextCancelOnes: (count: number) => `Cancel the ones you don't need, or keep all ${count} if that's the plan.`,

  /** The confirmed list (section 4b). The days are the ones that overlap. */
  sameDates: (days: string) => `Same dates: ${days}`,
  sameDatesKept: (days: string) => `Same dates: ${days}, kept on purpose`,
  alsoConfirmed: 'Also confirmed, no clash',
  /** The outlined button of a double booking, and its notice (4d); and the
      two with three or more in the clash (11b): "Keep All 3". */
  keepBoth: 'Keep Both',
  bothStayConfirmed: 'Both stay confirmed.',
  keepAll: (count: number) => `Keep All ${count}`,
  allStayConfirmed: (count: number) => `All ${count} stay confirmed.`,

  // ---- Cancelling from the changelog. Spec 009. ---------------------------
  /** The outlined button under each itinerary of a clash (1a), and the red
      button of the window that asks first (section 2). */
  cancelItinerary: 'Cancel Itinerary',
  /** The window (section 2): its title, the fee line, what happens to the
      one that is left, and its outlined button. The other itinerary's name
      stands before `staysLead` or `becomesLead`, set heavier. */
  cancelTitle: 'Cancel this itinerary?',
  cancellationFee: 'Cancellation fee',
  noFee: 'No fee',
  staysLead: ' stays confirmed and stays the lead.',
  becomesLead: ' stays confirmed and becomes the lead.',
  cantBringBack: "A cancelled booking can't be brought back.",
  goBack: 'Go Back',
  /** The quiet line of the entry "Itinerary cancelled" (3f): "Cancellation
      fee $1,250.00"; with no fee it is `noFee`. */
  feeLine: (amount: string) => `Cancellation fee ${amount}`,
  /** The notice (3g), after the itinerary's name: "[name] is cancelled." */
  isCancelled: ' is cancelled.',

  /** What a screen reader hears after the name of a card in conflict, the
      one with the yellow edge (section 10f): "Confirmed for the same dates
      as Japan for Christmas"; with more than one, "as A and B", "as A, B
      and C". Not seen on screen. */
  conflictWith: (names: string[]) => `Confirmed for the same dates as ${listed(names)}`,

  /** The filter chips (section 6a), in their order. */
  filterAll: 'All',
  filterToDo: 'To Do',
  filterCreated: 'Created',
  filterEdited: 'Edited',
  filterProposals: 'Proposals',
  filterConfirmed: 'Confirmed',
  filterPayments: 'Payments',
  filterOther: 'Other',
  // PROVISIONAL: the next two are heard by a screen reader only and are in
  // no spec. Spec 008 asks that it "is told which chip is on and how many
  // entries show" and gives no words for it. Waiting for the copy review.
  /** The name of the row of chips: the design system's own example for it. */
  filterLabel: 'Show in the changelog',
  /** Said when the chip that is on changes: "Showing 2 of 9 entries". */
  filterShowing: (shown: number, all: number) => `Showing ${shown} of ${all} ${all === 1 ? 'entry' : 'entries'}`,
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
