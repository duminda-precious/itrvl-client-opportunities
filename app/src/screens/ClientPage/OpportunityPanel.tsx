import { useState } from 'react'
import type { FormEvent, KeyboardEvent } from 'react'
import { Button } from '@ds/components/Button/Button.tsx'
import { EmptyState } from '@ds/components/EmptyState/EmptyState.tsx'
import { TextField } from '@ds/components/Field/Field.tsx'
import { Icon } from '@ds/components/Icon/Icon.tsx'
import { Label } from '@ds/components/Label/Label.tsx'
import { Menu } from '@ds/components/Menu/Menu.tsx'
import type { MenuItem } from '@ds/components/Menu/Menu.tsx'
import type { Itinerary, Opportunity } from '../../data/types.ts'
import { ItineraryList } from './ItineraryList.tsx'
import type { GoneTo, ItineraryAction } from './ItineraryList.tsx'
import { words } from './words.ts'
import type { LeaveTarget } from './words.ts'

export type OpportunityPanelProps = {
  opportunity: Opportunity
  /** Every opportunity's panel stays on the page so its folds are remembered
      during the visit. Only the one that is showing is not hidden. */
  hidden: boolean
  onRenameStart: () => void
  onRename: (name: string) => void
  onDelete: () => void
  onItineraryAction: (itinerary: Itinerary, action: ItineraryAction) => void
  onItineraryMove: (itinerary: Itinerary, toIndex: number) => void
  /** Go to a card of this opportunity (spec 006, section 7). */
  onGoTo: (itineraryId: string) => void
  /** Go to an entry of this opportunity's changelog, by its place in the log (spec 009, 6b). */
  onGoToEntry: (eventIndex: number) => void
  /** The card the page went to, if any (spec 005, section 5; spec 006, section 7). */
  goneTo: GoneTo | null
  onLeave: (target: LeaveTarget) => void
}

/** The opened opportunity: its header, then its itineraries as one list of
    cards, or the empty section when it has none (spec 002). */
export function OpportunityPanel({
  opportunity,
  hidden,
  onRenameStart,
  onRename,
  onDelete,
  onItineraryAction,
  onItineraryMove,
  onGoTo,
  onGoToEntry,
  goneTo,
  onLeave,
}: OpportunityPanelProps) {
  // The name while it is being renamed. Null when it is not.
  const [draftName, setDraftName] = useState<string | null>(null)
  const isEmpty = opportunity.itineraries.length === 0

  const startRename = () => {
    onRenameStart()
    setDraftName(opportunity.name)
  }

  const saveRename = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (draftName === null || draftName.trim() === '') return
    onRename(draftName.trim())
    setDraftName(null)
  }

  const onRenameKeyDown = (event: KeyboardEvent<HTMLFormElement>) => {
    if (event.key === 'Escape') setDraftName(null)
  }

  // Delete removes the opportunity, so the menu sets it last, under a line.
  const opportunityMenu: MenuItem[] = [
    { id: 'rename', label: 'Rename' },
    isEmpty
      ? { id: 'delete', label: 'Delete', destructive: true }
      : {
          id: 'delete',
          label: 'Delete',
          destructive: true,
          unavailable: true,
          note: 'Not available: this opportunity holds itineraries. Only an empty opportunity can be deleted.',
        },
  ]

  const onOpportunityMenu = (id: string) => {
    if (id === 'rename') startRename()
    if (id === 'delete') onDelete()
  }

  const nameIsEmpty = draftName !== null && draftName.trim() === ''

  return (
    <section className="cp-opp" aria-label={opportunity.name} hidden={hidden}>
      <div className="cp-opp__line">
        {draftName === null ? (
          <div className="cp-opp__head">
            <h2 className="cp-opp__name">{opportunity.name}</h2>
            {opportunity.group === 'current' ? (
              <Label kind="current">{words.current}</Label>
            ) : (
              <Label kind="past">{words.past}</Label>
            )}
          </div>
        ) : (
          <form className="cp-rename" noValidate onSubmit={saveRename} onKeyDown={onRenameKeyDown}>
            <div className="cp-rename__field">
              <TextField
                label={words.opportunityName}
                hideLabel
                size="large"
                value={draftName}
                onChange={setDraftName}
                error={nameIsEmpty ? words.nameNeeded : undefined}
                autoFocus
              />
            </div>
            {/* The dialogs' pair, Cancel then Save (spec 007, row C3). Save is
                the form's one submit button, so Enter in the field still saves. */}
            <div className="cp-rename__actions">
              <Button variant="outline" onClick={() => setDraftName(null)}>
                {words.cancel}
              </Button>
              <Button variant="primary" size="medium" type="submit" unavailable={nameIsEmpty}>
                {words.save}
              </Button>
            </div>
          </form>
        )}
        <div className="cp-opp__actions">
          <Button variant="outline" icon={<Icon name="add" />} onClick={() => onLeave('build-new-itinerary')}>
            {words.buildNewItinerary}
          </Button>
          <Button variant="outline" onClick={() => onLeave('import-booking')}>
            Import Booking
          </Button>
          <Button variant="outline" onClick={() => onLeave('share-client-portal')}>
            Share Client Portal
          </Button>
          <Menu
            kind="actions"
            trigger="icon"
            align="end"
            label={<Icon name="more" />}
            ariaLabel={words.moreActionsForOpportunity}
            items={opportunityMenu}
            onSelect={onOpportunityMenu}
          />
        </div>
      </div>

      {isEmpty ? (
        <EmptyState
          level={3}
          title={words.noItineraries}
          actions={
            <Button variant="outline" icon={<Icon name="add" />} onClick={() => onLeave('build-new-itinerary')}>
              {words.buildNewItinerary}
            </Button>
          }
        >
          {words.firstItinerary}
        </EmptyState>
      ) : (
        <ItineraryList
          opportunity={opportunity}
          onAction={onItineraryAction}
          onMove={onItineraryMove}
          onGoTo={onGoTo}
          onGoToEntry={onGoToEntry}
          goneTo={goneTo}
          onLeave={onLeave}
        />
      )}
    </section>
  )
}
