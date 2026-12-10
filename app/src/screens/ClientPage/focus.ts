// Where keyboard focus goes after a change takes away the control that held
// it (an Undo in a notice that leaves, a deleted opportunity's menu). Each
// control that can take it back has an id made here.

/** A card's handle. Only drawn when the card can be moved. */
export const handleId = (itineraryId: string) => `cp-handle-${itineraryId}`

/** A card's eye. On every card: lead, option and proposal. */
export const eyeId = (itineraryId: string) => `cp-eye-${itineraryId}`

/** An opportunity's item in the side menu. */
export const menuItemId = (opportunityId: string) => `cp-menu-item-${opportunityId}`

/** The New Opportunity button at the top of the side menu. */
export const NEW_OPPORTUNITY_ID = 'cp-new-opportunity'

/** A card's handle, or its eye when it has no handle. */
export const cardControlIds = (itineraryId: string) => [handleId(itineraryId), eyeId(itineraryId)]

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
