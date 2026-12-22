import { useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Button } from '@ds/components/Button/Button.tsx'
import { EmptyState } from '@ds/components/EmptyState/EmptyState.tsx'
import { FoldToggle } from '@ds/components/FoldToggle/FoldToggle.tsx'
import { Group } from '@ds/components/Group/Group.tsx'
import { Icon } from '@ds/components/Icon/Icon.tsx'
import { Notice } from '@ds/components/Notice/Notice.tsx'
import { currentClient as sample } from '../../data/current.ts'
import { sampleAgents } from '../../data/sample.ts'
import type { Client, Itinerary, Opportunity } from '../../data/types.ts'
import { Changelog } from './Changelog.tsx'
import { changelogOf, toDoCountOf } from './changelog.ts'
import type { ConfirmedRow } from './changelog.ts'
import {
  activeCountOf,
  cancelItinerary,
  duplicate,
  favoriteOf,
  inactiveCountOf,
  isInactive,
  keepBoth,
  leadOf,
  logOf,
  makeLead,
  markConfirmed,
  moveTo,
  setInactive,
} from './changes.ts'
import { ChangeAgentDialog, NewOpportunityDialog } from './Dialogs.tsx'
import {
  cardControlIds,
  cardId,
  CHANGELOG_PANEL_ID,
  confirmedRowId,
  eyeId,
  focusFirst,
  goToCard,
  HIDE_CHANGELOG_ID,
  keepBothId,
  logEntryId,
  menuItemId,
  NEW_OPPORTUNITY_ID,
  SHOW_CHANGELOG_ID,
} from './focus.ts'
import { dayOf, formatItineraryCount, nowStamp } from './format.ts'
import type { GoneTo, ItineraryAction } from './ItineraryList.tsx'
import { OpportunityPanel } from './OpportunityPanel.tsx'
import { StatusDot } from './StatusWord.tsx'
import { leaveWords, words } from './words.ts'
import type { LeaveTarget } from './words.ts'
import './ClientPage.css'

// Everything the agent can change for one client, held in the browser's
// memory. A reload starts over from the sample content.
type PageData = {
  opportunities: Opportunity[]
  /** The opportunity in the middle. None while the client has no opportunities. */
  showingId: string | null
}

type NoticeState = {
  key: number
  message: ReactNode
  actionLabel?: string
  onAction?: () => void
  /** Where focus goes when the notice is closed: the controls of the thing
      it is about, the first one that is on the page. Left out, focus goes
      back to the control that was pressed, if it is still there. */
  focusIds?: string[]
  /** The control that held focus when the notice appeared. */
  returnTo: Element | null
}

/** Why the changelog is open, or why it stays folded (spec 005, section 1).
    Kept until the page is loaded again. */
type ChangelogState = {
  /** Opened by the designer: it stays open from one opportunity to the next. */
  byHand: boolean
  /** The opportunity it opened by itself for, because there is something to
      do. Open for that one only. */
  byItselfFor: string | null
  /** The opportunities with something to do where it was folded: it does not
      open by itself for them again. */
  foldedFor: string[]
}

/** An opportunity comes up, at the first load or from the side menu: the
    changelog opens by itself when there is something to do in it. */
function withChangelogFor(state: ChangelogState, opportunity: Opportunity | undefined): ChangelogState {
  const opens = opportunity !== undefined && toDoCountOf(opportunity) > 0 && !state.foldedFor.includes(opportunity.id)
  return { ...state, byItselfFor: opens ? opportunity.id : null }
}

/** The designer folds the changelog at this opportunity. */
function withChangelogFolded(state: ChangelogState, opportunityId: string | null, hasToDo: boolean): ChangelogState {
  const remembered = opportunityId !== null && (hasToDo || state.byItselfFor === opportunityId)
  return {
    byHand: false,
    byItselfFor: null,
    foldedFor: remembered ? [...state.foldedFor, opportunityId] : state.foldedFor,
  }
}

/** On arrival the first current opportunity is showing. */
function firstShowing(opportunities: Opportunity[]): string | null {
  return (opportunities.find((opportunity) => opportunity.group === 'current') ?? opportunities[0])?.id ?? null
}

/** What counts as a control when a press lands on the page (row 16a). A card
    the page went to can hold focus, but it is not a control. */
const COVERABLE_CONTROLS = 'a[href], button, input, select, textarea, [tabindex]:not([data-cp-gone])'

/** The two columns an open changelog can lie over: the side menu, which it
    reaches with large text, and the middle. Both are as tall as the changelog.
    The notice is not in them: it stays on top of the changelog. */
const COVERABLE_COLUMNS = '.cp-list, [data-cp-scroll]'

/** The open changelog lies over the cards: the window is narrower than
    1440 px, or wider but with text too large for a column more. The stylesheet
    decides, and is asked here. */
const liesOver = (panel: Element) => getComputedStyle(panel).position === 'absolute'

/** The line under an opportunity's title in the side menu (UX round 1,
    2026-12-08, row 2b). The active itineraries are counted first:
    "3 itineraries". When some are inactive they follow: "3 itineraries ·
    1 inactive". When none is active only they are named: "1 inactive".
    Proposals are counted too, since each is a card of its own (spec 006,
    section 10). A cancelled itinerary is not an inactive one. */
function countLine(opportunity: Opportunity): string {
  if (opportunity.itineraries.length === 0) return words.noItineraries
  const active = activeCountOf(opportunity)
  const inactive = inactiveCountOf(opportunity)
  if (inactive === 0) return formatItineraryCount(active)
  if (active === 0) return words.inactiveCount(inactive)
  return `${formatItineraryCount(active)}${words.countJoin}${words.inactiveCount(inactive)}`
}

/** How long a notice stays, from the token --duration-notice-stay (in ms). */
function noticeStay(): number {
  return parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--duration-notice-stay'))
}

export type ClientPageProps = {
  /** The client's name, email and Assigned Agent. The name and the email
      follow what was last saved on the Client Details subpage (spec 003, row 6);
      the Assigned Agent follows what was last saved in the Change Assigned
      Agent window (spec 004, row 2b). */
  client: Client
  /** The Client Details subpage is showing and this page is hidden (spec 003).
      It stays on the page so it comes back as it was left. */
  away: boolean
  /** The edit icon after the client's name was pressed: the Client Details
      subpage opens (spec 003, row 1; spec 004, row 2a). */
  onOpenDetails: () => void
  /** Another Assigned Agent was saved for the client (spec 004, row 2b). */
  onAssignAgent: (agent: string) => void
}

export function ClientPage({ client, away, onOpenDetails, onAssignAgent }: ClientPageProps) {
  const [data, setData] = useState<PageData>(() => ({
    opportunities: sample.opportunities,
    showingId: firstShowing(sample.opportunities),
  }))

  const [pastOpen, setPastOpen] = useState(false)
  // Recent Activity in the side menu folds from its heading. Folded at the
  // start, on every load (spec 002, row 9c as amended 2026-12-08).
  const [activityOpen, setActivityOpen] = useState(false)

  const findOpportunity = (id: string | null) => data.opportunities.find((opportunity) => opportunity.id === id)
  /** The opportunity that is open in the middle. */
  const showing = findOpportunity(data.showingId)
  const { showingId } = data
  const showingHasToDo = showing !== undefined && toDoCountOf(showing) > 0

  // The changelog panel on the right: folded to a slim strip, unless the
  // opportunity that comes up has something to do (spec 005, section 1).
  const [changelogState, setChangelogState] = useState<ChangelogState>(() =>
    withChangelogFor({ byHand: false, byItselfFor: null, foldedFor: [] }, showing),
  )
  const changelogOpen = changelogState.byHand || (showingId !== null && changelogState.byItselfFor === showingId)
  const changelogToggled = useRef(false)

  // The control that was pressed leaves the page, so focus moves to the one
  // that takes its place. Opening by itself moves no focus.
  useEffect(() => {
    if (!changelogToggled.current) return
    changelogToggled.current = false
    document.getElementById(changelogOpen ? HIDE_CHANGELOG_ID : SHOW_CHANGELOG_ID)?.focus()
  }, [changelogOpen])

  // Where the open changelog lies over the cards (the stylesheet decides, and
  // is asked here), it folds by itself when keyboard focus moves to, or a press
  // lands on, a control that it covers, among the cards or in the side menu:
  // focus is never hidden under it (spec 002, row 16a; spec 005, R21). Focus stays
  // on that control. Where the changelog has a column of its own, and for
  // every control it does not cover, nothing changes. It counts as folded by
  // the designer (spec 005, section 1).
  useEffect(() => {
    if (!changelogOpen) return
    const foldWhenCovering = (event: Event) => {
      const panel = document.getElementById(CHANGELOG_PANEL_ID)
      const target = event.target
      if (!panel || !(target instanceof Element) || panel.contains(target)) return
      if (!liesOver(panel)) return
      // The panel is as tall as the columns it lies over: a control in them is
      // covered when it reaches under the panel's width, also while it is
      // scrolled out of sight.
      const control = target.closest(COVERABLE_CONTROLS)
      if (!control?.closest(COVERABLE_COLUMNS)) return
      const box = control.getBoundingClientRect()
      const over = panel.getBoundingClientRect()
      if (box.right > over.left && box.left < over.right) {
        setChangelogState((before) => withChangelogFolded(before, showingId, showingHasToDo))
      }
    }
    document.addEventListener('focusin', foldWhenCovering)
    document.addEventListener('pointerdown', foldWhenCovering)
    return () => {
      document.removeEventListener('focusin', foldWhenCovering)
      document.removeEventListener('pointerdown', foldWhenCovering)
    }
  }, [changelogOpen, showingId, showingHasToDo])

  const toggleChangelog = (open: boolean) => {
    changelogToggled.current = true
    if (open) setChangelogState((before) => ({ ...before, byHand: true }))
    else setChangelogState((before) => withChangelogFolded(before, showingId, showingHasToDo))
  }

  const [notice, setNotice] = useState<NoticeState | null>(null)
  // The notice whose leaving is held back: the pointer is on it, or focus is
  // in it. Kept by the notice's key, so a hold never passes to the next one.
  const [pointerOn, setPointerOn] = useState<number | null>(null)
  const [focusIn, setFocusIn] = useState<number | null>(null)
  const [newName, setNewName] = useState<string | null>(null)
  // The agent picked in the Change Assigned Agent window. Null while it is
  // closed (spec 004, row 2b).
  const [agentPick, setAgentPick] = useState<string | null>(null)
  // The Cancel Itinerary that was pressed in the changelog: on which
  // opportunity, on which entry, for which itinerary. Null while the window
  // that asks first is closed (spec 009, section 2).
  const [cancelAsk, setCancelAsk] = useState<{ opportunityId: string; eventIndex: number; itineraryId: string } | null>(
    null,
  )
  // The entry of the changelog the page was asked to show, and for which
  // opportunity: the double booking named in the banner above the list
  // (spec 009, 6b). Null again as soon as the changelog has shown it.
  const [entryAsked, setEntryAsked] = useState<{ opportunityId: string; eventIndex: number } | null>(null)
  const counter = useRef(0)

  // Where focus goes once the page has been drawn again, when a change takes
  // away the control that held it. Run after the next render, then cleared.
  const focusNext = useRef<(() => void) | null>(null)
  useEffect(() => {
    const run = focusNext.current
    if (!run) return
    focusNext.current = null
    run()
  })

  // The card the page went to: from a button in the changelog, from "Go to
  // Original", from an original's list of proposals, or from the lead's name
  // above the list (spec 006, section 7). It has the ring for as long as
  // it holds keyboard focus, so a slow reader does not miss it and focus is
  // never without a mark (spec 005, section 5). When focus moves on, the card
  // can no longer hold it. Going to another window is not moving on: the card
  // is then still the page's active element, and has focus again on return.
  const [goneTo, setGoneTo] = useState<GoneTo | null>(null)
  useEffect(() => {
    const card = goneTo ? document.getElementById(cardId(goneTo.itineraryId)) : null
    if (!card) return
    const onFocusMoved = () => {
      if (document.activeElement !== card) setGoneTo(null)
    }
    // Both are needed: focus can go to nothing at all, and a card that the
    // page moves in the list loses focus without hearing of it.
    card.addEventListener('blur', onFocusMoved)
    document.addEventListener('focusin', onFocusMoved)
    return () => {
      card.removeEventListener('blur', onFocusMoved)
      document.removeEventListener('focusin', onFocusMoved)
    }
  }, [goneTo])

  const nextNumber = () => {
    counter.current += 1
    return counter.current
  }

  // ---- Notices -------------------------------------------------------

  const say = (message: ReactNode, actionLabel?: string, onAction?: () => void, focusIds?: string[]) => {
    setNotice({ key: nextNumber(), message, actionLabel, onAction, focusIds, returnTo: document.activeElement })
  }

  // A notice leaves by itself after --duration-notice-stay, unless the
  // pointer is on it or focus is in it; then the wait starts again when they leave.
  const noticeHeld = notice !== null && (pointerOn === notice.key || focusIn === notice.key)
  useEffect(() => {
    if (!notice || noticeHeld) return
    const stay = noticeStay()
    if (!Number.isFinite(stay)) return
    const timer = window.setTimeout(() => setNotice(null), stay)
    return () => window.clearTimeout(timer)
  }, [notice, noticeHeld])

  /** The close button: the notice goes, and focus goes back to what it is
      about, or to the control that was pressed. */
  const closeNotice = () => {
    if (!notice) return
    const { focusIds, returnTo } = notice
    setNotice(null)
    focusNext.current = () => {
      if (focusIds) focusFirst(focusIds)
      else if (returnTo instanceof HTMLElement && returnTo.isConnected) returnTo.focus()
    }
  }

  /** A placeholder was pressed: the prototype stops there and says where it would lead. */
  const leave = (target: LeaveTarget) => say(leaveWords[target])

  /** Undo: the page goes back to how it was before the change, and focus
      goes to the control of the thing that changed back. */
  const restore = (before: PageData, focusIds: string[]) => {
    setData(before)
    setNotice(null)
    const showing = before.opportunities.find((opportunity) => opportunity.id === before.showingId)
    if (showing?.group === 'past') setPastOpen(true)
    focusNext.current = () => focusFirst(focusIds)
  }

  /** Makes a change and says so, with Undo. */
  const applyWithUndo = (after: PageData, message: ReactNode, focusIds: string[]) => {
    const before = data
    setData(after)
    say(message, words.undo, () => restore(before, focusIds), focusIds)
  }

  const withOpportunity = (id: string, change: (opportunity: Opportunity) => Opportunity): PageData => ({
    ...data,
    opportunities: data.opportunities.map((opportunity) => (opportunity.id === id ? change(opportunity) : opportunity)),
  })

  // ---- The side menu ---------------------------------------------------

  const show = (id: string) => {
    // The one that is showing already does not come up again.
    if (id === showingId) return
    setData({ ...data, showingId: id })
    setChangelogState((before) => withChangelogFor(before, findOpportunity(id)))
  }

  // ---- Itinerary actions --------------------------------------------

  /** A card was moved: by dragging its handle, by the arrow keys on it, or
      from its menu. Only the order changes; the lead stays the lead (spec
      006, row 1c). Whatever stands at the top is the favorite: when another
      card takes the top place it is said, with Undo, which puts the order
      back as it was (row 2c). Any other move only changes the order, and
      nothing is said. Focus stays with the card that was moved. */
  const onItineraryMove = (opportunity: Opportunity, itinerary: Itinerary, toIndex: number) => {
    const moved = moveTo(opportunity, itinerary.id, toIndex)
    // The move was not made (row 1d): nothing changes.
    if (moved === opportunity) return
    const after = withOpportunity(opportunity.id, () => moved)
    const favorite = favoriteOf(moved)
    if (favorite && favorite.id !== favoriteOf(opportunity)?.id) {
      applyWithUndo(
        after,
        <>
          <strong>{favorite.name}</strong>
          {words.nowFavorite}
        </>,
        cardControlIds(itinerary.id),
      )
      return
    }
    // An Undo left on screen would take the page back to before this move as well.
    setNotice(null)
    setData(after)
  }

  const onItineraryAction = (opportunity: Opportunity, itinerary: Itinerary, action: ItineraryAction) => {
    switch (action) {
      case 'toggle-inactive': {
        // The eye: the card fades or comes back where it stands. A proposal
        // has its own eye; only the card whose eye was pressed changes.
        const inactive = !isInactive(itinerary)
        applyWithUndo(
          withOpportunity(opportunity.id, (o) => setInactive(o, itinerary.id, inactive, nowStamp())),
          <>
            <strong>{itinerary.name}</strong>
            {inactive ? words.nowInactive : words.nowActive}
          </>,
          [eyeId(itinerary.id)],
        )
        break
      }
      case 'make-lead': {
        // Promote to Lead: the lead changes and the card stays where it
        // is; so does the favorite (spec 006, row 3b).
        const changed = makeLead(opportunity, itinerary.id, nowStamp())
        if (changed === opportunity) break
        applyWithUndo(
          withOpportunity(opportunity.id, () => changed),
          <>
            <strong>{itinerary.name}</strong>
            {words.nowLead}
          </>,
          cardControlIds(itinerary.id),
        )
        break
      }
      case 'mark-confirmed': {
        // Mark as Confirmed: the proposal's status changes and the changelog
        // writes "Marked as confirmed", where it then offers Promote to
        // Lead, or shows the double booking (spec 008, sections 3 and 4).
        // No notice asks for it (spec 006, section 9). Undo puts the status
        // back and takes the changelog's entry away.
        const changed = markConfirmed(opportunity, itinerary.id, nowStamp())
        if (changed === opportunity) break
        applyWithUndo(
          withOpportunity(opportunity.id, () => changed),
          <>
            <strong>{itinerary.name}</strong>
            {words.markedConfirmed}
          </>,
          cardControlIds(itinerary.id),
        )
        break
      }
      case 'duplicate': {
        const copyId = `copy-${nextNumber()}`
        setData(withOpportunity(opportunity.id, (o) => duplicate(o, itinerary.id, copyId, nowStamp())))
        // Focus goes to the new copy, where the arrow keys on its handle can move it.
        focusNext.current = () => focusFirst(cardControlIds(copyId))
        say(
          <>
            <strong>
              {itinerary.name}
              {words.copySuffix}
            </strong>
            {words.wasAddedTo}
            {opportunity.name}.
          </>,
          words.openCopy,
          // The notice is replaced by the placeholder's, so focus goes to the copy.
          () => {
            say(leaveWords['open-copy'], undefined, undefined, cardControlIds(copyId))
            focusNext.current = () => focusFirst(cardControlIds(copyId))
          },
          cardControlIds(copyId),
        )
        break
      }
      default:
        break
    }
  }

  // ---- Going to a card (spec 005, section 5; spec 006, section 7) ------

  /** Go to Itinerary and Go to Proposal in the changelog; Go to Original at a
      proposal's foot; a proposal in its original's list; the lead's name
      above the list. One way for all of them: the card comes to the top of
      the middle column with a ring round it, and takes keyboard focus. It
      waits for the next drawing of the page, so a card that has just moved
      is found where it now stands. A panel that lies over the cards folds
      out of the way; the designer did not fold it, so it may open by itself
      again. */
  const goTo = (itineraryId: string) => {
    const panel = document.getElementById(CHANGELOG_PANEL_ID)
    if (panel && liesOver(panel)) setChangelogState((before) => ({ ...before, byHand: false, byItselfFor: null }))
    setGoneTo({ itineraryId })
    focusNext.current = () => goToCard(itineraryId)
  }

  /** The double booking at the end of the banner above the list (spec 009,
      6b): the changelog opens if it is folded, and shows the card that asks
      about it, which takes keyboard focus; the changelog does that itself,
      and puts its filter back to All when the chip that is on hides the
      card. The designer pressed for it, so the changelog is open by hand:
      it stays open from one opportunity to the next, until it is folded.
      Focus is sent to the card and not to the arrow that folds the panel,
      so this is not told as a press on the strip. */
  const goToEntry = (opportunity: Opportunity, eventIndex: number) => {
    setChangelogState((before) => ({ ...before, byHand: true }))
    setEntryAsked({ opportunityId: opportunity.id, eventIndex })
  }

  /** The changelog has shown that card: nothing is asked any more. */
  const shownEntry = useCallback(() => setEntryAsked(null), [])

  /** Promote to Lead in the changelog, on a card with no clash: the same
      change as in a card's menu, with its notice and its Undo, then to the
      card, which stays where it is in the list (spec 006, row 3b). Undo
      puts the changelog back too. */
  const makeLeadFromLog = (opportunity: Opportunity, itineraryId: string) => {
    const itinerary = opportunity.itineraries.find((one) => one.id === itineraryId)
    if (!itinerary) return
    onItineraryAction(opportunity, itinerary, 'make-lead')
    goTo(itineraryId)
  }

  /** Keep Both in the changelog (spec 008, 4d): the double booking is
      settled, and no status and no lead changes. A notice says so, with
      Undo, which brings the entry back as it was, and focus to its Keep Both
      button. Closing the notice sends focus to the entry's first row, which
      stands where the button was; or, when the entry is not in view, to the
      control that folds or opens the changelog. Right after the press the
      changelog places focus itself. */
  const keepBothFromLog = (opportunity: Opportunity, eventIndex: number, said: string) => {
    const changed = keepBoth(opportunity, eventIndex)
    if (changed === opportunity) return
    const row = confirmedRowId(eventIndex, logOf(opportunity)[eventIndex].itineraryId)
    applyWithUndo(withOpportunity(opportunity.id, () => changed), said, [
      keepBothId(eventIndex),
      row,
      HIDE_CHANGELOG_ID,
      SHOW_CHANGELOG_ID,
    ])
  }

  /** The red button of the window that asks before an itinerary is cancelled
      (spec 009, section 3). The itinerary is Cancelled; the one that is left
      is the lead; the changelog writes "Itinerary cancelled". The row is
      read again from the changelog as it is now, so a second press, or a
      press for an itinerary that is no longer Confirmed, changes nothing.
      The notice has no Undo, since the window has said there is no way back;
      and it takes the place of any notice that was on screen, so no earlier
      Undo is left that could bring the itinerary back with it.
      Focus goes to the entry: the one that was just resolved, or, while a
      clash is still left, the one that asks about it now (3h). Where the
      chips do not show that entry, to the chip that is on. */
  const cancelFromLog = (opportunity: Opportunity, eventIndex: number, row: ConfirmedRow | null) => {
    setCancelAsk(null)
    const plan = row?.cancel
    if (!row || !plan) return
    const changed = cancelItinerary(opportunity, row.itineraryId, nowStamp(), {
      eventIndex,
      leadId: plan.lead?.itineraryId,
      resolves: plan.resolves,
    })
    if (changed === opportunity) return
    setData(withOpportunity(opportunity.id, () => changed))

    // While a clash is left it is asked about by its newest yes, which may be
    // another entry now: when this entry's own itinerary is the one cancelled.
    const asksNow = changelogOf(changed, today, client.firstName)
      .days.flatMap((day) => day.entries)
      .find(
        (entry) =>
          entry.toDo && entry.confirmed?.clash?.rows.some((other) => plan.leftIds.includes(other.itineraryId)),
      )
    const entryId = logEntryId(plan.resolves ? eventIndex : (asksNow?.index ?? eventIndex))
    say(
      <>
        <strong>{row.name}</strong>
        {words.isCancelled}
      </>,
      undefined,
      undefined,
      [entryId, HIDE_CHANGELOG_ID, SHOW_CHANGELOG_ID],
    )
    focusNext.current = () => {
      if (document.getElementById(entryId)) focusFirst([entryId])
      else document.querySelector<HTMLElement>(`#${CHANGELOG_PANEL_ID} [aria-pressed="true"]`)?.focus()
    }
  }

  // ---- Opportunity actions ------------------------------------------

  const openNewOpportunity = () => {
    setNotice(null)
    // Pre-filled with the client's name, ready for the trip to be typed after it.
    setNewName(`${client.name} `)
  }

  const createOpportunity = () => {
    if (newName === null || newName.trim() === '') return
    const created: Opportunity = {
      id: `new-${nextNumber()}`,
      name: newName.trim(),
      group: 'current',
      leadId: null,
      itineraries: [],
    }
    // A new, empty opportunity is first in Current, and showing.
    setData({ opportunities: [created, ...data.opportunities], showingId: created.id })
    setNewName(null)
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
    // The next one to show. When the last opportunity is deleted there is
    // none, and the page shows the client with no opportunities.
    const next = left.find((o) => o.group === 'current') ?? left[0]
    if (next?.group === 'past') setPastOpen(true)
    const showingId = data.showingId === opportunity.id ? (next?.id ?? null) : data.showingId
    // The opportunity and its menu are gone: focus goes to the side menu item
    // now showing, or New Opportunity when there is none.
    const nowShowing = showingId ? [menuItemId(showingId)] : [NEW_OPPORTUNITY_ID]
    applyWithUndo(
      { opportunities: left, showingId },
      <>
        <strong>{opportunity.name}</strong>
        {words.wasDeleted}
      </>,
      // After Undo, the opportunity's own item; after the close button, the one now showing.
      [menuItemId(opportunity.id), ...nowShowing],
    )
    focusNext.current = () => focusFirst(nowShowing)
  }

  // ---- The client's Assigned Agent (spec 004, row 2b) ----------------

  const openChangeAgent = () => {
    setNotice(null)
    // The window opens on the agent the client has now.
    setAgentPick(client.assignedAgent)
  }

  /** Save: the header shows the agent that was picked. Nothing is saved
      while the pick is still the agent the client has: Save is off then. */
  const saveAgent = () => {
    if (agentPick === null || agentPick === client.assignedAgent) return
    onAssignAgent(agentPick)
    setAgentPick(null)
  }

  // ---- The page ------------------------------------------------------

  const hasOpportunities = data.opportunities.length > 0

  // The changelog of the opportunity that is open in the middle.
  const today = dayOf(nowStamp())
  const changelog = showing ? changelogOf(showing, today, client.firstName) : null

  // The row the window is asking about, as the changelog has it now: its
  // Cancel Itinerary is offered only while its itinerary is Confirmed and in
  // a clash that is still to settle. Without it the window is closed.
  const cancelling =
    cancelAsk !== null && cancelAsk.opportunityId === showing?.id
      ? (changelog?.days
          .flatMap((day) => day.entries)
          .find((entry) => entry.index === cancelAsk.eventIndex)
          ?.confirmed?.clash?.rows.find((row) => row.itineraryId === cancelAsk.itineraryId && row.cancel) ?? null)
      : null

  const current = data.opportunities.filter((opportunity) => opportunity.group === 'current')
  const past = data.opportunities.filter((opportunity) => opportunity.group === 'past')

  // One opportunity in the side menu. Made here from tokens (spec 002). The
  // item and its menu button are two buttons side by side in the list item,
  // never one inside the other. The menu button is seen only while the item
  // is hovered or holds keyboard focus, and is always reached with Tab.
  const menuItem = (opportunity: Opportunity) => {
    const lead = leadOf(opportunity)
    const isShowing = opportunity.id === data.showingId
    // The last word of the title and the status dot are kept together, so
    // the dot never goes to a line on its own.
    const cut = opportunity.name.lastIndexOf(' ') + 1
    return (
      <li key={opportunity.id} className="cp-menu__row" data-current={isShowing ? '' : undefined}>
        <button
          id={menuItemId(opportunity.id)}
          className="cp-menu__item"
          type="button"
          aria-current={isShowing ? 'true' : undefined}
          onClick={() => show(opportunity.id)}
        >
          {/* The lead's status as a dot, right after the title. An empty opportunity has none. */}
          <span className="cp-menu__title">
            {opportunity.name.slice(0, cut)}
            <span className="cp-menu__last">
              {opportunity.name.slice(cut)}
              {lead ? (
                <span className="cp-menu__dot">
                  <StatusDot itinerary={lead} />
                </span>
              ) : null}
            </span>
          </span>
          {/* The active itineraries, then those made inactive; proposals are counted too. */}
          <span className="cp-menu__meta">{countLine(opportunity)}</span>
        </button>
        {/* A placeholder: the menu behind it is not designed (decision 2026-12-03). */}
        <span className="cp-menu__more">
          <Button
            variant="icon"
            aria-label={words.moreActionsFor(opportunity.name)}
            onClick={() => leave('opportunity-menu')}
          >
            <Icon name="more" />
          </Button>
        </span>
      </li>
    )
  }

  // An opportunity with nothing in its changelog has no changelog on the
  // page, folded or open (UX round 1, 2026-12-08, row 3).
  const hasChangelog = changelog !== null && changelog.count > 0

  const columns = ['cp-columns', hasChangelog ? null : 'cp-columns--no-log', hasChangelog && changelogOpen ? 'cp-columns--log-open' : null]
    .filter(Boolean)
    .join(' ')

  return (
    <>
      {/* The top bar is drawn by the app, above this page and the Client
          Details subpage alike (spec 003, row 2). */}
      <main className="cp-page">
        <header className="cp-client">
          <div className="cp-client__who">
            {/* The name, and right after it the edit icon that opens the Client
                Details subpage (spec 004, row 2a). The header has no other way
                in; the top bar's orange block still opens it. */}
            <div className="cp-client__title">
              <h1 className="cp-client__name">{client.name}</h1>
              <span className="cp-client__edit">
                <Button variant="icon" aria-label={words.editClientDetails} onClick={onOpenDetails}>
                  <Icon name="edit" />
                </Button>
              </span>
            </div>
            {/* One line: the email, and beside it the client's one Assigned
                Agent with its own edit icon, which opens the Change Assigned
                Agent window (row 2b). */}
            <div className="cp-client__line">
              <p className="cp-client__email">{client.email}</p>
              <div className="cp-client__agent">
                <p className="cp-client__pair">
                  <span className="cp-client__caption">{words.assignedAgent}</span>
                  <span className="cp-client__value">{client.assignedAgent}</span>
                </p>
                <span className="cp-client__edit">
                  <Button variant="icon" aria-label={words.changeAssignedAgent} onClick={openChangeAgent}>
                    <Icon name="edit" />
                  </Button>
                </span>
              </div>
            </div>
          </div>
        </header>

        <div className={columns}>
          {/* The side menu: the height of the window, in place while the middle scrolls. */}
          <div className="cp-list">
            <div className="cp-list__inner">
              {/* The page's one primary button, the full width of the column. */}
              <div className="cp-list__new">
                <Button variant="primary" id={NEW_OPPORTUNITY_ID} icon={<Icon name="add" />} onClick={openNewOpportunity}>
                  {words.newOpportunity}
                </Button>
              </div>

              {/* Takes the free space and scrolls on its own when it is long.
                  A group with nothing in it has no heading. */}
              <div className="cp-list__groups">
                {current.length > 0 ? (
                  <Group title={words.currentOpportunities} count={current.length} level={2}>
                    <ul className="cp-menu">{current.map(menuItem)}</ul>
                  </Group>
                ) : null}

                {past.length > 0 ? (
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
                ) : null}
              </div>

              {/* Pinned to the foot of the side menu. */}
              <section className="cp-activity" aria-labelledby="cp-activity-heading">
                <h2 className="cp-heading" id="cp-activity-heading">
                  <FoldToggle open={activityOpen} onOpenChange={setActivityOpen} controls="cp-activity-events">
                    {words.recentActivity}
                  </FoldToggle>
                </h2>
                {/* A plain holder carries `hidden`: the list is a flex column
                    and would not hide by itself. Folded, the box holds only
                    the heading row. */}
                <div id="cp-activity-events" hidden={!activityOpen}>
                  <ul className="cp-activity__events">
                    {sample.recentActivity.map((event) => (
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
                </div>
              </section>
            </div>
          </div>

          {/* The middle. Its frame holds still and holds the notice at its
              foot; inside it, the content scrolls on its own. A dragged card
              makes it scroll by itself near its top and bottom edges. */}
          <div className="cp-middle">
            <div className="cp-showing" data-cp-scroll>
              {hasOpportunities ? (
                data.opportunities.map((opportunity) => (
                  <OpportunityPanel
                    key={opportunity.id}
                    opportunity={opportunity}
                    hidden={opportunity.id !== data.showingId}
                    onRenameStart={() => setNotice(null)}
                    onRename={(name) => rename(opportunity, name)}
                    onDelete={() => deleteOpportunity(opportunity)}
                    onItineraryAction={(itinerary, action) => onItineraryAction(opportunity, itinerary, action)}
                    onItineraryMove={(itinerary, toIndex) => onItineraryMove(opportunity, itinerary, toIndex)}
                    onGoTo={goTo}
                    onGoToEntry={(eventIndex) => goToEntry(opportunity, eventIndex)}
                    goneTo={goneTo}
                    onLeave={leave}
                  />
                ))
              ) : (
                <EmptyState
                  title={words.noOpportunities}
                  actions={
                    <Button variant="outline" icon={<Icon name="add" />} onClick={openNewOpportunity}>
                      {words.newOpportunity}
                    </Button>
                  }
                >
                  {words.firstOpportunity}
                </EmptyState>
              )}

              {/* The foot, at the end of the middle's own scrolling content. */}
              <footer className="cp-foot">
                <p className="cp-foot__line">{words.sampleLine}</p>
              </footer>
            </div>

            {/* The notice, at the foot of the middle column. Focus is not moved
                to it. The box around it only listens for the pointer and focus,
                so the notice does not leave while it is being read or used. */}
            {notice ? (
              <div
                className="cp-notice"
                onPointerEnter={() => setPointerOn(notice.key)}
                onPointerLeave={() => setPointerOn(null)}
                onFocus={() => setFocusIn(notice.key)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocusIn(null)
                }}
              >
                <Notice
                  key={notice.key}
                  placement="column"
                  actionLabel={notice.actionLabel}
                  onAction={notice.onAction}
                  onClose={closeNotice}
                  closeLabel={words.close}
                >
                  {notice.message}
                </Notice>
              </div>
            ) : null}
          </div>

          {/* The changelog: a side panel on the right that folds away to a slim
              strip. It is the opened opportunity's. A client with no
              opportunities, or an opportunity with no entries, has nothing to
              show, so there is no strip and no panel. */}
          {showing && changelog !== null && hasChangelog ? (
            <Changelog
              opportunityId={showing.id}
              log={changelog}
              open={changelogOpen}
              onOpenChange={toggleChangelog}
              onGoTo={goTo}
              onPromote={(itineraryId) => makeLeadFromLog(showing, itineraryId)}
              onKeepBoth={(eventIndex, said) => keepBothFromLog(showing, eventIndex, said)}
              onCancelAsk={(eventIndex, itineraryId) =>
                setCancelAsk({ opportunityId: showing.id, eventIndex, itineraryId })
              }
              // While the subpage is showing, the window is closed, as the
              // two below.
              cancelling={away ? null : cancelling}
              onCancelBack={() => setCancelAsk(null)}
              onCancelItinerary={() => cancelFromLog(showing, cancelAsk?.eventIndex ?? -1, cancelling)}
              showEntry={entryAsked?.opportunityId === showing.id ? entryAsked.eventIndex : null}
              onEntryShown={shownEntry}
            />
          ) : null}
        </div>

        {/* While the subpage is showing, the window is closed: an open window
            on a hidden page would still hold the whole page still. It opens
            again, as it was left, on return. */}
        <NewOpportunityDialog
          name={away ? null : newName}
          clientName={client.name}
          onChange={setNewName}
          onCancel={() => setNewName(null)}
          onCreate={createOpportunity}
        />
        <ChangeAgentDialog
          picked={away ? null : agentPick}
          current={client.assignedAgent}
          agents={sampleAgents}
          onChange={setAgentPick}
          onCancel={() => setAgentPick(null)}
          onSave={saveAgent}
        />
      </main>
    </>
  )
}
