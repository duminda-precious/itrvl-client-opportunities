// Where keyboard focus goes after a change takes away the control that held
// it (an Undo in a notice that leaves, a deleted opportunity's menu). Each
// control that can take it back has an id made here.

/** A card's handle. Only drawn when the card can be moved. */
export const handleId = (itineraryId: string) => `cp-handle-${itineraryId}`

/** A card's eye. On every card. */
export const eyeId = (itineraryId: string) => `cp-eye-${itineraryId}`

/** A card itself: where the page goes to a card. From the changelog ("Go to
    Itinerary", spec 005, section 5); from "Go to Original", an original's
    list of proposals and the lead's name above the list (spec 006, section 7). */
export const cardId = (itineraryId: string) => `cp-card-${itineraryId}`

/** The strip that opens the changelog, the panel, and the arrow that folds it. */
export const SHOW_CHANGELOG_ID = 'cp-changelog-show'
export const CHANGELOG_PANEL_ID = 'cp-changelog-panel'
export const HIDE_CHANGELOG_ID = 'cp-changelog-hide'

/** In the changelog, the card of the entry at one place in the log. Focus
    goes to it when an itinerary was cancelled from it (spec 009, 3h), and
    when the banner above the list names its double booking and is pressed
    (6b). */
export const logEntryId = (eventIndex: number) => `cp-log-entry-${eventIndex}`

/** In the changelog, the Keep Both button of the entry at one place in the
    log, and a row of that entry's confirmed list (spec 008, 4b). Undo of Keep
    Both brings the button back and focus goes to it; while the double
    booking is settled, the entry's first row stands for it. */
export const keepBothId = (eventIndex: number) => `cp-log-keep-both-${eventIndex}`
export const confirmedRowId = (eventIndex: number, itineraryId: string) => `cp-log-confirmed-${eventIndex}-${itineraryId}`

/** An opportunity's item in the side menu. */
export const menuItemId = (opportunityId: string) => `cp-menu-item-${opportunityId}`

/** The New Opportunity button at the top of the side menu. */
export const NEW_OPPORTUNITY_ID = 'cp-new-opportunity'

/** A card's handle, or its eye when it has no handle. */
export const cardControlIds = (itineraryId: string) => [handleId(itineraryId), eyeId(itineraryId)]

/** Plays the ring's settling in again (ClientPage.css, "A card that was gone
    to"). Reading the size in between makes the browser see the two steps. */
function restartRing(card: HTMLElement): void {
  const ringed = card.firstElementChild
  if (!(ringed instanceof HTMLElement)) return
  ringed.style.animation = 'none'
  void ringed.offsetWidth
  ringed.style.animation = ''
}

/** Brings a card to the top of the middle column and gives it keyboard focus,
    so Tab goes on from there (spec 005, section 5; spec 006, section 7). It moves smoothly, or at
    once when the device asks for less motion. A card that still holds focus
    from the last time has its ring already, so the ring is started again. */
export function goToCard(itineraryId: string): void {
  const card = document.getElementById(cardId(itineraryId))
  if (!card) return
  const lessMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  card.scrollIntoView({ block: 'start', behavior: lessMotion ? 'instant' : 'smooth' })
  if (document.activeElement === card) restartRing(card)
  card.focus({ preventScroll: true })
}

/** Puts focus on the first of these controls that is on the page and seen. */
export function focusFirst(ids: string[]): void {
  for (const id of ids) {
    const element = document.getElementById(id)
    if (element && element.getClientRects().length > 0) {
      element.focus()
      return
    }
  }
}
