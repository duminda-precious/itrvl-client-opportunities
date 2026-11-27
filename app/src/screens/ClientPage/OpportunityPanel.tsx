import { useId, useState } from 'react'
import type { CSSProperties, FormEvent, KeyboardEvent } from 'react'
import { Button } from '@ds/components/Button/Button.tsx'
import { EmptyState } from '@ds/components/EmptyState/EmptyState.tsx'
import type { Fact } from '@ds/components/Facts/Facts.tsx'
import { TextField } from '@ds/components/Field/Field.tsx'
import { Group } from '@ds/components/Group/Group.tsx'
import { ItineraryCard } from '@ds/components/ItineraryCard/ItineraryCard.tsx'
import { ItineraryRow, ItineraryRows } from '@ds/components/ItineraryRow/ItineraryRow.tsx'
import { Label } from '@ds/components/Label/Label.tsx'
import { Menu } from '@ds/components/Menu/Menu.tsx'
import type { MenuItem } from '@ds/components/Menu/Menu.tsx'
import type { Itinerary, Opportunity, VersionKind } from '../../data/types.ts'
import { changelogOf } from './changelog.ts'
import { inactiveOf, leadOf, optionsOf, otherActiveOf, proposalsOf } from './changes.ts'
import { formatDates, formatMoney, formatNights, formatSellPrice } from './format.ts'
import { StatusWord } from './StatusWord.tsx'
import { words } from './words.ts'
import type { LeaveTarget } from './words.ts'

export type ItineraryAction = 'make-lead' | 'make-inactive' | 'make-active' | 'duplicate'

export type OpportunityPanelProps = {
  opportunity: Opportunity
  /** Every opportunity's panel stays on the page so its folds are remembered
      during the visit. Only the one that is showing is not hidden. */
  hidden: boolean
  onRenameStart: () => void
  onRename: (name: string) => void
  onDelete: () => void
  onItineraryAction: (itinerary: Itinerary, action: ItineraryAction) => void
  onLeave: (target: LeaveTarget) => void
}

export function OpportunityPanel({
  opportunity,
  hidden,
  onRenameStart,
  onRename,
  onDelete,
  onItineraryAction,
  onLeave,
}: OpportunityPanelProps) {
  // The folds are held here, and the panel is never taken off the page, so
  // each is as it was left when the agent comes back.
  const [inactiveOpen, setInactiveOpen] = useState(false)
  const [logOpen, setLogOpen] = useState(false)
  const logListId = useId()
  // The name while it is being renamed. Null when it is not.
  const [draftName, setDraftName] = useState<string | null>(null)

  // Every itinerary is a version (owner, 2026-11-28), grouped by what it is:
  // proposals not yet the lead, the lead, the options, and the inactive ones.
  const lead = leadOf(opportunity)
  const proposals = proposalsOf(opportunity)
  const options = optionsOf(opportunity)
  const others = otherActiveOf(opportunity)
  const inactive = inactiveOf(opportunity)
  const isEmpty = opportunity.itineraries.length === 0

  // The changelog, the latest entry first (owner, 2026-11-28). Folded (the
  // start), only the latest entry shows; open, every entry. An entry added
  // during the visit is the latest, so the folded box shows it.
  const log = changelogOf(opportunity).reverse()
  const logCanOpen = log.length > 1
  const logShowsAll = logCanOpen && logOpen
  const shownLog = logShowsAll ? log : log.slice(0, 1)

  const kindWords: Record<VersionKind, string> = {
    original: words.kindOriginal,
    option: words.kindOption,
    proposal: words.kindProposal,
  }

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

  const opportunityMenu: MenuItem[] = [
    { id: 'rename', label: 'Rename' },
    isEmpty
      ? { id: 'delete', label: 'Delete' }
      : {
          id: 'delete',
          label: 'Delete',
          unavailable: true,
          note: 'Not available: this opportunity holds itineraries. Only an empty opportunity can be deleted.',
        },
  ]

  const onOpportunityMenu = (id: string) => {
    if (id === 'rename') startRename()
    if (id === 'delete') onDelete()
  }

  const itineraryMenu = (itinerary: Itinerary): MenuItem[] => {
    const copies: MenuItem[] = [
      { id: 'duplicate', label: 'Duplicate Itinerary' },
      { id: 'copy-to-builder', label: 'Copy to Builder' },
    ]
    if (itinerary.id === opportunity.leadId) {
      // The lead can be made inactive only when another active itinerary can take its place.
      const makeInactive: MenuItem =
        others.length > 0
          ? { id: 'make-inactive', label: 'Make inactive' }
          : { id: 'make-inactive', label: 'Make inactive', unavailable: true, note: words.noOtherActive }
      return [makeInactive, ...copies]
    }
    if (itinerary.place === 'active') {
      return [
        { id: 'make-lead', label: 'Make this the lead' },
        { id: 'make-inactive', label: 'Make inactive' },
        ...copies,
      ]
    }
    // A cancelled itinerary cannot be made active again, as the wireframe draws it.
    return itinerary.status === 'Cancelled' ? copies : [{ id: 'make-active', label: 'Make active' }, ...copies]
  }

  const itineraryActions = (itinerary: Itinerary) => (
    <>
      <Button variant="text" onClick={() => onLeave('edit-itinerary')}>
        Edit Itinerary
      </Button>
      <Menu
        kind="actions"
        trigger="outline"
        align="end"
        label={<span className="cp-dots" aria-hidden="true" />}
        className="cp-more"
        ariaLabel={`More actions for ${itinerary.name}`}
        items={itineraryMenu(itinerary)}
        onSelect={(id) => {
          if (id === 'copy-to-builder') onLeave('copy-to-builder')
          else onItineraryAction(itinerary, id as ItineraryAction)
        }}
      />
    </>
  )

  /** The version number, drawn before the name: "V5". */
  const versionNumber = (itinerary: Itinerary) => (
    <span className="cp-version">
      {words.versionLetter}
      {itinerary.version}
    </span>
  )

  const costFacts = (itinerary: Itinerary): Fact[] => [
    { label: 'Supplier Cost', value: formatMoney(itinerary.supplierCost) },
    { label: 'My Margin', value: formatMoney(itinerary.margin) },
    { label: 'Sell Price', value: formatMoney(itinerary.sellPrice) },
    { label: 'Invoiced', value: formatMoney(itinerary.invoiced) },
  ]

  const leadFacts = (itinerary: Itinerary): Fact[] => [
    { label: 'Status', value: <StatusWord status={itinerary.status} /> },
    ...(itinerary.bookingReference ? [{ label: 'Booking Reference', value: itinerary.bookingReference }] : []),
    { label: 'Travelers', value: itinerary.travelers },
    { label: 'Nights', value: formatNights(itinerary.nights) },
    { label: 'Booking Agent', value: itinerary.bookingAgent },
  ]

  // The short row already shows dates, nights, status and Sell Price; the fold holds the rest.
  const rowFacts = (itinerary: Itinerary): Fact[] => [
    ...(itinerary.bookingReference ? [{ label: 'Booking Reference', value: itinerary.bookingReference }] : []),
    { label: 'Travelers', value: itinerary.travelers },
    { label: 'Booking Agent', value: itinerary.bookingAgent },
    { label: 'Supplier Cost', value: formatMoney(itinerary.supplierCost) },
    { label: 'My Margin', value: formatMoney(itinerary.margin) },
    { label: 'Invoiced', value: formatMoney(itinerary.invoiced) },
  ]

  // The kind label after a row's name. Under "Proposals" and "Options" the
  // group's heading already says the kind, so only an Original is marked
  // there. An inactive row has no such heading, so it keeps its kind.
  // WORKAROUND: Label has no kinds for Original, Option and Proposal, so the
  // plain look (Label/Active) and the outlined look (Label/NewCopy) are borrowed.
  const kindLabel = (itinerary: Itinerary) => {
    if (itinerary.place === 'active' && itinerary.kind !== 'original') return null
    return <Label kind={itinerary.kind === 'proposal' ? 'new-copy' : 'active'}>{kindWords[itinerary.kind]}</Label>
  }

  // A version that is not the lead: a short row.
  const row = (itinerary: Itinerary) => (
    <ItineraryRow
      key={itinerary.id}
      name={itinerary.name}
      label={versionNumber(itinerary)}
      // The labels come after the name (owner, 2026-11-27), so they go in the
      // row's second label slot, which the component draws after the name.
      extraLabel={
        <>
          {kindLabel(itinerary)}
          {itinerary.place === 'inactive' ? <Label kind="inactive">Inactive</Label> : null}
          {itinerary.newCopy ? <Label kind="new-copy">{words.newCopy}</Label> : null}
        </>
      }
      dates={formatDates(itinerary.start, itinerary.end)}
      nights={formatNights(itinerary.nights)}
      status={<StatusWord status={itinerary.status} />}
      sellPrice={formatSellPrice(itinerary.sellPrice)}
      actions={itineraryActions(itinerary)}
      detailsLabel="Show Details"
      detailsOpenLabel="Hide Details"
      stays={itinerary.stays}
      facts={rowFacts(itinerary)}
    />
  )

  // The lead: the full card.
  // WORKAROUND: the Lead label comes after the name (owner, 2026-11-28).
  // ItineraryCard draws its label before the name and has no slot after it,
  // so the word is given here and drawn after the name by the page's styles
  // (see ClientPage.css). The card sits in the same kind of list as the rows.
  const leadCard = (itinerary: Itinerary) => (
    <li key={itinerary.id} className="cp-lead__card" style={{ '--cp-lead-word': '"Lead"' } as CSSProperties}>
      <ItineraryCard
        level={4}
        name={itinerary.name}
        label={versionNumber(itinerary)}
        dates={formatDates(itinerary.start, itinerary.end)}
        stays={itinerary.stays}
        facts={leadFacts(itinerary)}
        costTitle="Cost Summary"
        costs={costFacts(itinerary)}
        actions={itineraryActions(itinerary)}
      />
    </li>
  )

  const nameIsEmpty = draftName !== null && draftName.trim() === ''

  return (
    <section className="cp-panel cp-opp" aria-label={opportunity.name} hidden={hidden}>
      <div className="cp-opp__top">
        <div className="cp-opp__line">
          {draftName === null ? (
            <div className="cp-opp__head">
              <h2 className="cp-opp__name">{opportunity.name}</h2>
              {opportunity.group === 'current' ? <Label kind="current">Current</Label> : <Label kind="past">Past</Label>}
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
              <Button variant="soft" type="submit" unavailable={nameIsEmpty}>
                {words.save}
              </Button>
              <Button variant="text" onClick={() => setDraftName(null)}>
                {words.cancel}
              </Button>
            </form>
          )}
          <div className="cp-opp__actions">
            <Button variant="outline" onClick={() => onLeave('build-new-itinerary')}>
              Build New Itinerary
            </Button>
            <Button variant="outline" onClick={() => onLeave('import-booking')}>
              Import Booking
            </Button>
            <Button variant="outline" onClick={() => onLeave('share-client-portal')}>
              Share Client Portal
            </Button>
            <Menu
              kind="actions"
              trigger="outline"
              align="end"
              label={<span className="cp-dots" aria-hidden="true" />}
              className="cp-more"
              ariaLabel={`More actions for ${opportunity.name}`}
              items={opportunityMenu}
              onSelect={onOpportunityMenu}
            />
          </div>
        </div>

        <div className="cp-agent">
          <span className="cp-agent__caption">Assigned Agent</span>
          {/* Plain text: the agent is fixed for now (owner, 2026-11-28). */}
          <span className="cp-agent__name">{opportunity.agent}</span>
        </div>
      </div>

      {/* The changelog, above everything, in a box that folds.
          WORKAROUND: the count badge and the fold control borrow the design
          system's own class names (Group's count, ItineraryRow's "Show
          Details" control) so they look the same and stay the same. */}
      {log.length > 0 ? (
        <div className="cp-log">
          <div className="cp-log__head">
            <h3 className="cp-log__heading">
              <span>{words.changelog}</span>
              <span className="ds-group__count">{log.length}</span>
            </h3>
            {logCanOpen ? (
              <button
                className="ds-itinerary-row__toggle"
                type="button"
                aria-expanded={logShowsAll}
                aria-controls={logListId}
                onClick={() => setLogOpen(!logOpen)}
              >
                {logShowsAll ? words.logHide : words.logShowAll}
                <span className="ds-itinerary-row__mark" aria-hidden="true" />
              </button>
            ) : null}
          </div>
          <ol className="cp-log__list" id={logListId}>
            {shownLog.map((entry) => (
              <li className="cp-log__entry" key={entry.key}>
                <span className="cp-log__when">
                  <span>{entry.when}</span>
                  <span className="cp-log__tag">{entry.tag}</span>
                </span>
                <span>{entry.text}</span>
              </li>
            ))}
          </ol>
        </div>
      ) : null}

      {/* A group with nothing in it is not shown. */}
      {proposals.length > 0 ? (
        <Group title={words.groupProposals} count={proposals.length} level={3}>
          <ItineraryRows label={words.groupProposals} className="cp-rows">
            {proposals.map(row)}
          </ItineraryRows>
        </Group>
      ) : null}

      {lead ? (
        <Group title={words.groupLead} count={1} level={3}>
          <ItineraryRows label={words.groupLead} className="cp-rows">
            {leadCard(lead)}
          </ItineraryRows>
        </Group>
      ) : null}

      {options.length > 0 ? (
        <Group title={words.groupOptions} count={options.length} level={3}>
          <ItineraryRows label={words.groupOptions} className="cp-rows">
            {options.map(row)}
          </ItineraryRows>
        </Group>
      ) : null}

      {isEmpty ? (
        <EmptyState
          level={3}
          title={words.noItineraries}
          actions={
            <>
              <Button variant="outline" onClick={() => onLeave('build-new-itinerary')}>
                Build New Itinerary
              </Button>
              <Button variant="outline" onClick={() => onLeave('import-booking')}>
                Import Booking
              </Button>
            </>
          }
        >
          {words.firstItinerary}
        </EmptyState>
      ) : null}

      {inactive.length > 0 ? (
        <Group
          title="Inactive"
          count={inactive.length}
          level={3}
          foldable
          open={inactiveOpen}
          onOpenChange={setInactiveOpen}
        >
          <ItineraryRows label="Inactive" className="cp-rows">
            {inactive.map(row)}
          </ItineraryRows>
        </Group>
      ) : null}
    </section>
  )
}
