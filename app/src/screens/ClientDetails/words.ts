// The words of the Client Details subpage, kept in one file so wording can be
// changed in one place.
//
// Everything here is taken word for word from
// project/specs/003-client-details.md, in Title Case as it is written there,
// except "Assigned Agent" and the two entries at the end, which say where
// they come from.

export const words = {
  // ---- The frame. Spec 003, row 2. ---------------------------------------
  backToOpportunities: 'Back to Opportunities',
  /** As on the client page (spec 002). */
  assignedAgent: 'Assigned Agent',

  // ---- General Information. Spec 003, "The form". ------------------------
  generalInformation: 'General Information',
  title: 'Title',
  firstName: 'First Name',
  lastName: 'Last Name',
  preferredName: 'Preferred Name',
  phoneNumber: 'Phone Number',
  emailAddress: 'Email Address',
  communicationPreferences: 'Communication Preferences',
  communicationEmail: 'Email',
  communicationPhoneCall: 'Phone Call',
  communicationVideoCall: 'Video Call',
  address: 'Address',
  travelerMobility: 'Traveler Mobility',
  clientGoals: 'Client Goals',
  internalNotes: 'Internal Notes',

  // ---- Emergency Contact Information -------------------------------------
  emergencyContactInformation: 'Emergency Contact Information',
  emergencyContactName: 'Emergency Contact Name',
  emergencyContactPhone: 'Emergency Contact Phone',
  relationship: 'Relationship',

  // ---- Passport Information ----------------------------------------------
  passportInformation: 'Passport Information',
  passportFullName: 'Full Name as Seen on Passport',
  dateOfBirth: 'Date of Birth',
  passportIssueDate: 'Passport Issue Date',
  passportNumber: 'Passport Number',
  passportCountryOfIssue: 'Passport Country of Issue',
  passportExpiryDate: 'Passport Expiry Date',

  // ---- Diet and Medical ---------------------------------------------------
  dietAndMedical: 'Diet and Medical',
  healthInformation: 'Health Information / Allergies',
  foodPreferences: 'Food Preferences',
  drinkPreferences: 'Drink Preferences',
  otherRequirements: 'Other Specific Requirements / Preferences',

  // ---- Travel Insurance ---------------------------------------------------
  travelInsurance: 'Travel Insurance',
  insuranceProvider: 'Insurance Provider',
  /** The insurer's. The same words as the client's own Phone Number, as the spec lists them. */
  insurancePhoneNumber: 'Phone Number',
  policyNumber: 'Policy Number',
  otherNotes: 'Other Notes',

  // ---- Saving. Spec 003, rows 5 to 7. -------------------------------------
  unsavedChanges: 'You have unsaved changes',
  cancel: 'Cancel',
  save: 'Save',
  changesSaved: 'Changes saved.',

  // ---- Leaving with unsaved changes. Spec 003, row 4. ---------------------
  discardTitle: 'Discard your changes?',
  keepEditing: 'Keep Editing',
  discardChanges: 'Discard Changes',

  // ---- Not written in spec 003 ---------------------------------------------
  /** The name of the round close button on the question and on the notice,
      for a screen reader and on hover. The client page's word ("As now"). */
  close: 'Close',
  /** PROVISIONAL. Spec 003 asks for "an error in words" under Email Address
      when it is not shaped like an email, and does not give the words. This
      line stands in until the owner gives them. It is made the way the client
      page's one field error is ("Enter a name for this opportunity."). */
  emailNotShaped: 'Enter an email address, like name@example.com.',
} as const
