import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Button } from '@ds/components/Button/Button.tsx'
import { Group } from '@ds/components/Group/Group.tsx'
import { Notice } from '@ds/components/Notice/Notice.tsx'
import {
  agents,
  client,
  currentAgent,
  opportunities as sampleOpportunities,
  recentActivity,
} from '../../data/sample.ts'
import type { Itinerary, Opportunity } from '../../data/types.ts'
import { changelogOf } from './changelog.ts'
import { duplicate, leadOf, makeLead, makeLeadInactive, otherActiveOf, setPlace } from './changes.ts'
import { LeadInactiveDialog, MakeLeadDialog, NewOpportunityDialog } from './Dialogs.tsx'
import { formatItineraryCount, nowStamp } from './format.ts'
import { OpportunityPanel } from './OpportunityPanel.tsx'
import type { ItineraryAction } from './OpportunityPanel.tsx'
import { StatusDot } from './StatusWord.tsx'
import { leaveWords, words } from './words.ts'
import type { LeaveTarget } from './words.ts'
import './ClientPage.css'

// Everything the agent can change, held in the browser's memory.
// A reload starts over from the sample content.
type PageData = {
  opportunities: Opportunity[]
  /** The opportunity on the right. */
  showingId: string
}

type NoticeState = {
  key: number
  message: ReactNode
  actionLabel?: string
  onAction?: () => void
}

const firstData: PageData = {
  opportunities: sampleOpportunities,
  // On arrival the first current opportunity is showing.
  showingId: (sampleOpportunities.find((opportunity) => opportunity.group === 'current') ?? sampleOpportunities[0]).id,
}

export function ClientPage() {
  const [data, setData] = useState<PageData>(firstData)
  const [pastOpen, setPastOpen] = useState(false)
  // The changelog panel on the right: folded to a slim strip at the start.
  // The state belongs to the page, so it stays as left when another opportunity is selected.
  const [changelogOpen, setChangelogOpen] = useState(false)
  const showChangelogRef = useRef<HTMLButtonElement>(null)
  const hideChangelogRef = useRef<HTMLButtonElement>(null)
  const changelogToggled = useRef(false)

  // The control that was pressed leaves the page, so focus moves to the one that takes its place.
  useEffect(() => {
    if (!changelogToggled.current) return
    changelogToggled.current = false
    if (changelogOpen) hideChangelogRef.current?.focus()
    else showChangelogRef.current?.focus()
  }, [changelogOpen])

  const toggleChangelog = (open: boolean) => {
    changelogToggled.current = true
    setChangelogOpen(open)
  }
  const [notice, setNotice] = useState<NoticeState | null>(null)
  // The three dialogs. Each holds what it asks about, or null while closed.
  const [leadAsk, setLeadAsk] = useState<{ opportunityId: string; itineraryId: string } | null>(null)
  const [inactiveAsk, setInactiveAsk] = useState<{
    opportunityId: string
    leadId: string
    newLeadId: string
  } | null>(null)
  const [newForm, setNewForm] = useState<{ name: string; agent: string } | null>(null)
  const counter = useRef(0)

  const nextNumber = () => {
    counter.current += 1
    return counter.current
  }

  const findOpportunity = (id: string) => data.opportunities.find((opportunity) => opportunity.id === id)

  // ---- Notices -------------------------------------------------------

  const say = (message: ReactNode, actionLabel?: string, onAction?: () => void) => {
    setNotice({ key: nextNumber(), message, actionLabel, onAction })
  }

  /** A press that leaves the client page: the prototype stops there and says where it would go. */
  const leave = (target: LeaveTarget) => say(leaveWords[target])

  /** Undo: the page goes back to how it was before the change. */
  const restore = (before: PageData) => {
    setData(before)
    setNotice(null)
    const showing = before.opportunities.find((opportunity) => opportunity.id === before.showingId)
    if (showing?.group === 'past') setPastOpen(true)
  }

  /** Makes a change and says so, with Undo. */
  const applyWithUndo = (after: PageData, message: ReactNode) => {
    const before = data
    setData(after)
    say(message, words.undo, () => restore(before))
  }

  const withOpportunity = (id: string, change: (opportunity: Opportunity) => Opportunity): PageData => ({
    ...data,
    opportunities: data.opportunities.map((opportunity) => (opportunity.id === id ? change(opportunity) : opportunity)),
  })

  // ---- The list ------------------------------------------------------

  const show = (id: string) => setData({ ...data, showingId: id })

  // ---- Itinerary actions --------------------------------------------

  const onItineraryAction = (opportunity: Opportunity, itinerary: Itinerary, action: ItineraryAction) => {
    switch (action) {
      case 'make-lead':
        setNotice(null)
        setLeadAsk({ opportunityId: opportunity.id, itineraryId: itinerary.id })
        break
      case 'make-inactive': {
        if (itinerary.id !== opportunity.leadId) {
          applyWithUndo(
            withOpportunity(opportunity.id, (o) => setPlace(o, itinerary.id, 'inactive', nowStamp())),
            <>
              <strong>{itinerary.name}</strong>
              {words.nowInactive}
            </>,
          )
          break
        }
        // The lead: ask which itinerary becomes the lead.
        const choices = otherActiveOf(opportunity)
        if (choices.length === 0) break
        setNotice(null)
        setInactiveAsk({ opportunityId: opportunity.id, leadId: itinerary.id, newLeadId: choices[0].id })
        break
      }
      case 'make-active':
        applyWithUndo(
          withOpportunity(opportunity.id, (o) => setPlace(o, itinerary.id, 'active', nowStamp())),
          <>
            <strong>{itinerary.name}</strong>
            {words.nowActive}
          </>,
        )
        break
      case 'duplicate': {
        const copyId = `copy-${nextNumber()}`
        setData(withOpportunity(opportunity.id, (o) => duplicate(o, itinerary.id, copyId, nowStamp())))
        say(
          <>
            <strong>{itinerary.name} (copy)</strong>
            {words.wasAddedTo}
            {opportunity.name}.
          </>,
          words.openCopy,
          () => leave('open-copy'),
        )
        break
      }
      default:
        break
    }
  }

  // Make this the lead
  const leadOpportunity = leadAsk ? findOpportunity(leadAsk.opportunityId) : undefined
  const leadItinerary = leadOpportunity?.itineraries.find((itinerary) => itinerary.id === leadAsk?.itineraryId)

  const confirmLead = () => {
    if (!leadOpportunity || !leadItinerary) return
    setLeadAsk(null)
    applyWithUndo(
      withOpportunity(leadOpportunity.id, (o) => makeLead(o, leadItinerary.id, nowStamp())),
      <>
        <strong>{leadItinerary.name}</strong>
        {words.nowLead}
      </>,
    )
  }

  // The lead made inactive
  const inactiveOpportunity = inactiveAsk ? findOpportunity(inactiveAsk.opportunityId) : undefined
  const inactiveLead = inactiveOpportunity ? leadOf(inactiveOpportunity) : undefined
  const inactiveChoices = inactiveOpportunity ? otherActiveOf(inactiveOpportunity) : []

  const confirmLeadInactive = () => {
    if (!inactiveAsk || !inactiveOpportunity || !inactiveLead) return
    const newLead = inactiveChoices.find((itinerary) => itinerary.id === inactiveAsk.newLeadId)
    if (!newLead) return
    setInactiveAsk(null)
    applyWithUndo(
      withOpportunity(inactiveOpportunity.id, (o) => makeLeadInactive(o, inactiveLead.id, newLead.id, nowStamp())),
      <>
        <strong>{inactiveLead.name}</strong>
        {words.nowInactive} <strong>{newLead.name}</strong>
        {words.nowLead}
      </>,
    )
  }

  // ---- Opportunity actions ------------------------------------------

  const openNewOpportunity = () => {
    setNotice(null)
    // Pre-filled with the client's name, ready for the trip to be typed after it.
    setNewForm({ name: `${client.name} `, agent: currentAgent })
  }

  const createOpportunity = () => {
    if (!newForm || newForm.name.trim() === '') return
    const created: Opportunity = {
      id: `new-${nextNumber()}`,
      name: newForm.name.trim(),
      agent: newForm.agent,
      group: 'current',
      leadId: null,
      itineraries: [],
    }
    // A new, empty opportunity is first in Current, and showing.
    setData({ opportunities: [created, ...data.opportunities], showingId: created.id })
    setNewForm(null)
    setNotice(null)
  }

  const rename = (opportunity: Opportunity, name: string) => {
    setData(withOpportunity(opportunity.id, (o) => ({ ...o, name })))
    setNotice(null)
  }

  const deleteOpportunity = (opportunity: Opportunity) => {
    // Only an empty opportunity can be deleted.
    if (opportunity.itineraries.length > 0) return
    const left = data.opportunities.filter((o) => o.id !== opportunity.id)
    const next = left.find((o) => o.group === 'current') ?? left[0]
    if (!next) return
    if (next.group === 'past') setPastOpen(true)
    applyWithUndo(
      { opportunities: left, showingId: data.showingId === opportunity.id ? next.id : data.showingId },
      <>
        <strong>{opportunity.name}</strong>
        {words.wasDeleted}
      </>,
    )
  }

  // ---- The page ------------------------------------------------------

  // The changelog of the opportunity that is open in the middle, the latest entry first.
  const showing = findOpportunity(data.showingId)
  const changelog = showing ? changelogOf(showing).reverse() : []

  const current = data.opportunities.filter((opportunity) => opportunity.group === 'current')
  const past = data.opportunities.filter((opportunity) => opportunity.group === 'past')

  // WORKAROUND: a menu item made here from tokens. The design system's
  // OpportunityRow always draws dates, status word and Sell Price, which the
  // side menu does not show (owner, 2026-11-28).
  const menuItem = (opportunity: Opportunity) => {
    const lead = leadOf(opportunity)
    return (
      <li key={opportunity.id}>
        <button
          className="cp-menu__item"
          type="button"
          aria-current={opportunity.id === data.showingId ? 'true' : undefined}
          onClick={() => show(opportunity.id)}
        >
          {/* The lead's status as a dot, right after the title. An empty opportunity has none. */}
          <span className="cp-menu__title">
            {opportunity.name}
            {lead ? (
              <span className="cp-menu__dot">
                <StatusDot status={lead.status} />
              </span>
            ) : null}
          </span>
          <span className="cp-menu__meta">
            {opportunity.agent}
            {words.menuJoin}
            {lead ? formatItineraryCount(opportunity.itineraries.length) : words.noItineraries}
          </span>
        </button>
      </li>
    )
  }

  return (
    <main className="cp-page">
      <header className="cp-client">
        <div className="cp-client__who">
          <h1 className="cp-client__name">{client.name}</h1>
          <p className="cp-client__email">{client.email}</p>
        </div>
        <Button variant="outline" onClick={() => leave('client-details')}>
          Client Details
        </Button>
      </header>

      <div className={changelogOpen ? 'cp-columns cp-columns--log-open' : 'cp-columns'}>
        {/* The side panel: the height of the window, in place while the page scrolls. */}
        <div className="cp-list">
          <div className="cp-list__inner">
            {/* The page's one primary button, the full width of the column. */}
            <div className="cp-list__new">
              <Button variant="primary" onClick={openNewOpportunity}>
                New Opportunity
              </Button>
            </div>

            {/* The middle: takes the free space and scrolls on its own when it is long. */}
            <div className="cp-list__groups">
              <Group title={words.currentOpportunities} count={current.length} level={2}>
                <ul className="cp-menu">{current.map(menuItem)}</ul>
              </Group>

              <Group
                title={words.pastOpportunities}
                count={past.length}
                level={2}
                foldable
                open={pastOpen}
                onOpenChange={setPastOpen}
              >
                <ul className="cp-menu">{past.map(menuItem)}</ul>
              </Group>
            </div>

            {/* Pinned to the foot of the panel. */}
            <section className="cp-activity" aria-labelledby="cp-activity-heading">
              <h2 className="cp-heading" id="cp-activity-heading">
                Recent Activity
              </h2>
              <ul className="cp-activity__events">
                {recentActivity.map((event) => (
                  <li className="cp-activity__event" key={event.when}>
                    <span className="cp-activity__what">{event.what}</span>
                    <span className="cp-activity__line">
                      {event.when}
                      {words.activityJoin}
                      {event.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        <div className="cp-showing">
          {data.opportunities.map((opportunity) => (
            <OpportunityPanel
              key={opportunity.id}
              opportunity={opportunity}
              hidden={opportunity.id !== data.showingId}
              onRenameStart={() => setNotice(null)}
              onRename={(name) => rename(opportunity, name)}
              onDelete={() => deleteOpportunity(opportunity)}
              onItineraryAction={(itinerary, action) => onItineraryAction(opportunity, itinerary, action)}
              onLeave={leave}
            />
          ))}

          {/* At the end of the middle's own scrolling content. */}
          <p className="cp-foot">SAMPLE content: names, dates and prices are examples.</p>
        </div>

        {/* The changelog: a secondary panel on the right, the height of the side
            panel, that folds away to a slim strip (the start). Every entry of the
            opened opportunity, the latest at the top. The count badge borrows a
            class of the design system (the count of Group). */}
        <div className="cp-log">
          {changelogOpen ? null : (
            <button
              ref={showChangelogRef}
              className="cp-logstrip"
              type="button"
              aria-expanded="false"
              aria-controls="cp-changelog-panel"
              aria-label={words.showChangelog(changelog.length)}
              onClick={() => toggleChangelog(true)}
            >
              <span className="cp-chevron cp-chevron--left" aria-hidden="true" />
              <span className="cp-heading cp-logstrip__word">{words.changelog}</span>
              {changelog.length > 0 ? <span className="ds-group__count">{changelog.length}</span> : null}
            </button>
          )}
          <section
            className="cp-changelog"
            id="cp-changelog-panel"
            aria-labelledby="cp-changelog-heading"
            hidden={!changelogOpen}
          >
            <div className="cp-changelog__head">
              <h2 className="cp-heading" id="cp-changelog-heading">
                {words.changelog}
              </h2>
              {changelog.length > 0 ? <span className="ds-group__count">{changelog.length}</span> : null}
              {/* WORKAROUND: the Button component cannot carry aria-expanded, so this
                  borrows the class names of the Button for its look and focus mark. */}
              <button
                ref={hideChangelogRef}
                className="ds-button ds-button--outline cp-icon-button cp-changelog__hide"
                type="button"
                aria-expanded="true"
                aria-controls="cp-changelog-panel"
                aria-label={words.hideChangelog}
                onClick={() => toggleChangelog(false)}
              >
                <span className="cp-chevron cp-chevron--right" aria-hidden="true" />
              </button>
            </div>
            <ol className="cp-changelog__list" key={data.showingId}>
              {changelog.map((entry) => (
                <li className="cp-changelog__entry" key={entry.key}>
                  <span className="cp-changelog__when">
                    <span>{entry.when}</span>
                    <span className="cp-changelog__tag">{entry.tag}</span>
                  </span>
                  <span>{entry.text}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>

      <MakeLeadDialog
        ask={
          leadOpportunity && leadItinerary
            ? { opportunity: leadOpportunity, itinerary: leadItinerary, leadNow: leadOf(leadOpportunity) }
            : null
        }
        onCancel={() => setLeadAsk(null)}
        onConfirm={confirmLead}
      />

      <LeadInactiveDialog
        ask={
          inactiveAsk && inactiveLead
            ? { lead: inactiveLead, choices: inactiveChoices, newLeadId: inactiveAsk.newLeadId }
            : null
        }
        onChoose={(newLeadId) => {
          if (inactiveAsk) setInactiveAsk({ ...inactiveAsk, newLeadId })
        }}
        onCancel={() => setInactiveAsk(null)}
        onConfirm={confirmLeadInactive}
      />

      <NewOpportunityDialog
        form={newForm}
        agents={agents}
        clientName={client.name}
        onChange={setNewForm}
        onCancel={() => setNewForm(null)}
        onCreate={createOpportunity}
      />

      {notice ? (
        <Notice key={notice.key} actionLabel={notice.actionLabel} onAction={notice.onAction}>
          {notice.message}
        </Notice>
      ) : null}
    </main>
  )
}
