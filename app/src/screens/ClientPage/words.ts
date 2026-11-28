// The words of the client page that spec 001 does not give: the notices, the
// dialogs and the reasons. All of it is PROVISIONAL wording for the owner to
// review, kept in this one file so it can be changed in one place.
// The words spec 001 does give are written where they are used.

export const words = {
  // Shared
  close: 'Close',
  cancel: 'Cancel',
  undo: 'Undo',

  // Notices. Each follows the name of the thing, which is set heavier.
  nowLead: ' is now the lead.',
  nowInactive: ' is now inactive.',
  nowActive: ' is now active.',
  wasDeleted: ' was deleted.',
  wasAddedTo: ' was added to ',
  openCopy: 'Open Copy',

  // Dialog: Make this the lead
  makeLeadTitle: (itinerary: string) => `Make ${itinerary} the lead?`,
  makeLeadConfirm: 'Make This the Lead',
  newLead: 'New lead',
  leadNow: 'Lead now',
  staysActive: 'It stays in this opportunity as Active.',
  rowWillFollow: (opportunity: string) =>
    `The row for ${opportunity} will show the new lead's travel dates, status and Sell Price.`,

  // Dialog: the lead made inactive
  makeInactiveTitle: (itinerary: string) => `Make ${itinerary} inactive?`,
  makeInactiveConfirm: 'Make Inactive',
  isTheLead: ' is the lead. When it is made inactive, another itinerary takes its place.',
  noOtherActive: 'Not available: this opportunity has no other active itinerary to be the lead.',

  // Dialog: New Opportunity
  newOpportunityTitle: 'New Opportunity',
  opportunityName: 'Opportunity name',
  nameNeeded: 'Enter a name for this opportunity.',
  assignedAgent: 'Assigned Agent',
  client: 'Client',
  create: 'Create',

  // Rename
  save: 'Save',

  // A new, empty opportunity
  noItineraries: 'No itineraries yet',
  firstItinerary: 'Build New Itinerary or Import Booking adds the first one. It becomes the lead.',

  // A copy
  newCopy: 'New copy',

  // The side menu of opportunities
  currentOpportunities: 'Current Opportunities',
  pastOpportunities: 'Past Opportunities',
  /** Joins the Assigned Agent and the number of itineraries on a menu item's second line. */
  menuJoin: ' · ',

  // Recent Activity: what joins an event's date and its extra information on one line.
  activityJoin: ' · ',

  // The versions (owner, 2026-11-28): every itinerary of an opportunity is a
  // version, like document history. They are grouped by what they are.
  groupProposals: 'Proposals',
  groupLead: 'Lead',
  groupOptions: 'Options',
  /** Before a version's number: "V5". */
  versionLetter: 'V',
  kindOriginal: 'Original',
  kindOption: 'Option',
  kindProposal: 'Proposal',

  // The changelog: what happened to the versions, oldest at the top.
  changelog: 'Changelog',
  /** The names of the two controls that open the changelog panel and fold it away. */
  showChangelog: (count: number) => `Show changelog (${count})`,
  hideChangelog: 'Hide changelog',
  /** "Original created", "Option created from V1". */
  logCreated: ' created',
  logCreatedFrom: ' created from ',
  logMadeLead: ' made the lead',
  logMadeInactive: ' made inactive',
  logMadeActive: ' made active',
  /** Before the earlier value, in brackets: "7 nights (was 8)". */
  logWas: 'was',
  logNight: 'night',
  logNights: 'nights',
  logAdded: 'added',
  logRemoved: 'removed',
  /** Between two places in one entry: "added Abu and Wilderness Little Mombo". */
  logAnd: ' and ',
  logSellPrice: 'Sell Price',
} as const

/** Every control that leaves the client page. The prototype stops at the press. */
export type LeaveTarget =
  | 'build-new-itinerary'
  | 'import-booking'
  | 'share-client-portal'
  | 'edit-itinerary'
  | 'copy-to-builder'
  | 'client-details'
  | 'open-copy'

export const leaveWords: Record<LeaveTarget, string> = {
  'build-new-itinerary': 'Build New Itinerary opens the builder. Not part of this prototype.',
  'import-booking': 'Import Booking opens the import screen. Not part of this prototype.',
  'share-client-portal': 'Share Client Portal works as it does today. Not part of this prototype.',
  'edit-itinerary': 'Edit Itinerary opens the itinerary. Not part of this prototype.',
  'copy-to-builder': 'Copy to Builder opens the builder with this itinerary loaded. Not part of this prototype.',
  'client-details': 'Client Details opens the client’s details. Not part of this prototype.',
  'open-copy': 'Open Copy opens the copy. Not part of this prototype.',
}
