import { Fragment, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import type { ReactNode, RefObject } from 'react'
import { Button } from '@ds/components/Button/Button.tsx'
import { FilterChip, FilterChipGroup } from '@ds/components/FilterChip/FilterChip.tsx'
import { Icon } from '@ds/components/Icon/Icon.tsx'
import { ChangeRows } from '@ds/components/ItineraryCard/ChangeRows.tsx'
import { Tag } from '@ds/components/Tag/Tag.tsx'
import type {
  Changelog as ChangelogData,
  ConfirmedClash,
  ConfirmedList,
  ConfirmedRow,
  LogEntry,
  LogKind,
} from './changelog.ts'
import { CancelItineraryDialog } from './Dialogs.tsx'
import {
  CHANGELOG_PANEL_ID,
  confirmedRowId,
  focusFirst,
  HIDE_CHANGELOG_ID,
  keepBothId,
  logEntryId,
  SHOW_CHANGELOG_ID,
} from './focus.ts'
import { formatTime } from './format.ts'
import { words } from './words.ts'
import './Changelog.css'

// The changelog of the opened opportunity (spec 005, as spec 008 changed it):
// a side panel on the right that folds away to a slim strip. In the panel, a
// row of filter chips, then what happened, day by day, each entry a card of
// its own. The one tinted card is the one with something to do.
//
// A card reads from the top: what happened and when; one plain sentence; what
// changed, quietly; "Next:" and a step, while one applies; the buttons. On a
// double booking the itineraries in the clash stand under the sentence, each
// with its own Cancel Itinerary (spec 009); and what else is confirmed stands
// below the buttons, apart from the clash.

export type ChangelogProps = {
  /** The opportunity the changelog is of. Another one starts at the top, at All, with its changes folded. */
  opportunityId: string
  log: ChangelogData
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Go to Itinerary, Go to Proposal, and a row of a confirmed list. */
  onGoTo: (itineraryId: string) => void
  /** Promote to Lead. */
  onPromote: (itineraryId: string) => void
  /** Keep Both, or Keep All 3, on the entry at this place in the log, with
      the notice that follows it. */
  onKeepBoth: (eventIndex: number, notice: string) => void
  /** Cancel Itinerary under a row of the entry at this place in the log
      (spec 009, 1a): the window that asks first is to open. */
  onCancelAsk: (eventIndex: number, itineraryId: string) => void
  /** The row that window is asking about. Null while it is closed. */
  cancelling: ConfirmedRow | null
  /** Go Back, the cross and Esc in that window: nothing changes. */
  onCancelBack: () => void
  /** Its red button: the itinerary is cancelled. */
  onCancelItinerary: () => void
  /** The entry the page asks to be shown, by its place in the log: the
      double booking named in the banner above the list (spec 009, 6b). Null
      while nothing is asked. */
  showEntry: number | null
  /** That entry is in view and holds keyboard focus: the asking is over. */
  onEntryShown: () => void
}

/** What the chips can show (spec 008, section 6): everything, what there is
    to do, or one kind of entry. */
type Filter = 'all' | 'todo' | LogKind

/** The chips in their order (6a). */
const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: words.filterAll },
  { id: 'todo', label: words.filterToDo },
  { id: 'created', label: words.filterCreated },
  { id: 'edited', label: words.filterEdited },
  { id: 'proposal', label: words.filterProposals },
  { id: 'confirmed', label: words.filterConfirmed },
  { id: 'payment', label: words.filterPayments },
  { id: 'other', label: words.filterOther },
]

const shows = (filter: Filter, entry: LogEntry): boolean =>
  filter === 'all' || (filter === 'todo' ? entry.toDo : entry.kind === filter)

/** A double press on a button of the changelog counts as one (spec 005,
    Revision 3, row R13). The first press can fold the panel away or move what
    is under the pointer, so the second would land on something else: on the
    card behind the panel, or on the notice. The window that asks before an
    itinerary is cancelled is the changelog's own (spec 009), so the same
    holds for it: a double press on Cancel Itinerary opens it and presses
    nothing in it, and a double press on its red button cancels once and
    presses nothing behind it. And the banner above the list has a button
    that opens the changelog (spec 009, 6b), which then stands where that
    button was, or moves it: it says that it works this panel, and a double
    press on it counts as one too. Wherever it lands it does nothing:
    no click, and focus stays where the first press put it. The browser counts
    the presses itself (`detail`); a press from the keyboard or a screen reader
    is never counted as a second one. A double press on the panel's words
    still selects a word. */
function useDoublePressAsOne(changelog: RefObject<HTMLElement | null>) {
  useEffect(() => {
    let startedHere = false
    const isRepeat = (event: MouseEvent) => event.detail > 1 && startedHere
    const stop = (event: MouseEvent) => {
      event.preventDefault()
      event.stopPropagation()
    }
    const onMouseDown = (event: MouseEvent) => {
      if (isRepeat(event)) return stop(event)
      const button = event.target instanceof Element ? event.target.closest('button') : null
      const worksPanel = button?.getAttribute('aria-controls') === CHANGELOG_PANEL_ID
      startedHere =
        event.button === 0 && button !== null && (worksPanel || (changelog.current?.contains(button) ?? false))
    }
    const onClick = (event: MouseEvent) => {
      if (isRepeat(event)) stop(event)
    }
    // Before anything on the page hears of the press.
    document.addEventListener('mousedown', onMouseDown, true)
    document.addEventListener('click', onClick, true)
    return () => {
      document.removeEventListener('mousedown', onMouseDown, true)
      document.removeEventListener('click', onClick, true)
    }
  }, [changelog])
}

/** Puts an entry in view. The panel stands at its top, or, when the entry is
    further down, at the top of the entry's day; at the entry itself when the
    day's other entries would push it out again. */
function showInView(scroller: HTMLElement, entry: Element) {
  const day = entry.closest('.cp-day')
  if (!day) return
  scroller.scrollTop = 0
  const { top, bottom } = scroller.getBoundingClientRect()
  const box = entry.getBoundingClientRect()
  if (box.bottom <= bottom) return
  const dayTop = day.getBoundingClientRect().top
  scroller.scrollTop = (box.bottom - dayTop <= bottom - top ? dayTop : box.top) - top
}

/** Puts the newest entry with something to do in view. */
function showToDo(scroller: HTMLElement) {
  const entry = scroller.querySelector('[data-to-do]')
  if (entry) showInView(scroller, entry)
}

export function Changelog({
  opportunityId,
  log,
  open,
  onOpenChange,
  onGoTo,
  onPromote,
  onKeepBoth,
  onCancelAsk,
  cancelling,
  onCancelBack,
  onCancelItinerary,
  showEntry,
  onEntryShown,
}: ChangelogProps) {
  const { toDoCount } = log
  const showName = toDoCount > 0 ? words.showChangelogToDo(log.count, toDoCount) : words.showChangelog(log.count)

  const changelogRef = useRef<HTMLDivElement>(null)
  useDoublePressAsOne(changelogRef)
  const scrollRef = useRef<HTMLDivElement>(null)
  const allChip = useRef<HTMLButtonElement>(null)

  // ---- The filter (spec 008, section 6) --------------------------------

  // A chip with no entries in this opportunity is not shown (6c).
  const chips = FILTERS.filter(({ id }) => id === 'all' || log.days.some((day) => day.entries.some((entry) => shows(id, entry))))

  // The chip the designer pressed, and for which opportunity. Another
  // opportunity starts at All. A chip that is on and then has nothing left
  // to show goes too, and the filter is All again (6f): `fellBack` counts
  // those times, so focus can follow.
  const [picked, setPicked] = useState<{ opportunityId: string; filter: Filter; fellBack: number }>({
    opportunityId,
    filter: 'all',
    fellBack: 0,
  })
  const sameOpportunity = picked.opportunityId === opportunityId
  const wanted = sameOpportunity ? picked.filter : 'all'
  const filter = chips.some(({ id }) => id === wanted) ? wanted : 'all'
  if (!sameOpportunity || picked.filter !== filter) {
    setPicked({ opportunityId, filter, fellBack: sameOpportunity ? picked.fellBack + 1 : picked.fellBack })
  }

  // The last thing under To Do was settled, so the filter went back to All:
  // keyboard focus goes to that chip (6f). Only when the press left focus
  // nowhere, or in the changelog: a button that sends focus to a card (Promote
  // to Lead; and the red button of the window that cancels, which sends it to
  // the entry it resolved) does so right after this, and that keeps it; and
  // focus that is somewhere else on the page is left there.
  useEffect(() => {
    if (picked.fellBack === 0) return
    const active = document.activeElement
    if (active === null || active === document.body || changelogRef.current?.contains(active)) {
      allChip.current?.focus({ preventScroll: true })
    }
  }, [picked.fellBack])

  // The page asks for an entry that the chip that is on does not show: the
  // filter goes back to All (spec 009, 6b). `wentBack` counts those times,
  // so the row of chips starts again with All in view. The designer pressed
  // no chip, so focus is not sent to one: it goes to the entry, below.
  const [wentBack, setWentBack] = useState(0)
  const asked =
    showEntry === null
      ? undefined
      : log.days.flatMap((day) => day.entries).find((entry) => entry.index === showEntry)
  if (asked !== undefined && !shows(filter, asked)) {
    setPicked({ opportunityId, filter: 'all', fellBack: picked.fellBack })
    setWentBack(wentBack + 1)
  }

  /** One chip is on at a time. Pressing the one that is on goes back to All
      (6b). The history starts at its top again. Nothing behind the panel
      moves: the chips stand in the panel's own still part. */
  const pick = (id: Filter) => {
    setPicked({ opportunityId, filter: id === filter ? 'all' : id, fellBack: picked.fellBack })
    if (scrollRef.current) scrollRef.current.scrollTop = 0
  }

  // Days with nothing to show go (6e).
  const days = log.days
    .map((day) => ({ ...day, entries: day.entries.filter((entry) => shows(filter, entry)) }))
    .filter((day) => day.entries.length > 0)
  const shown = days.reduce((count, day) => count + day.entries.length, 0)

  // ---- Keep Both ---------------------------------------------------------

  // Keep Both takes its own button away, and focus with it. Once the page is
  // drawn again focus goes to the first row of that entry's confirmed list;
  // or, when the filter no longer shows the entry, to the chip that is on.
  // Not when focus is somewhere already: on the All chip, above.
  const keptBoth = useRef<{ index: number; itineraryId: string } | null>(null)
  useEffect(() => {
    const kept = keptBoth.current
    // Its button is still there: the page has not been drawn again yet.
    if (kept === null || document.getElementById(keepBothId(kept.index))) return
    keptBoth.current = null
    const active = document.activeElement
    if (active !== null && active !== document.body) return
    if (document.getElementById(confirmedRowId(kept.index, kept.itineraryId))) {
      focusFirst([confirmedRowId(kept.index, kept.itineraryId)])
    } else {
      changelogRef.current?.querySelector<HTMLElement>('[aria-pressed="true"]')?.focus({ preventScroll: true })
    }
  })
  const keepBoth = (entry: LogEntry) => {
    if (entry.keepBoth === undefined) return
    keptBoth.current = { index: entry.index, itineraryId: entry.itineraryId }
    onKeepBoth(entry.index, entry.keepBoth.notice)
  }

  // ---- Coming up with something to do -------------------------------------

  // Each time the panel comes up with something to do, that entry is in view:
  // when it opens, and when another opportunity comes into an open panel. Of
  // several, the newest. With nothing to do the panel keeps its place. An entry
  // that gets something to do while it is on screen moves nothing under the
  // designer's eyes (spec 005, section 1).
  const cameUpFor = useRef<string | null>(null)
  useLayoutEffect(() => {
    const showing = open ? opportunityId : null
    if (showing === cameUpFor.current) return
    cameUpFor.current = showing
    if (showing !== null && toDoCount > 0 && scrollRef.current) showToDo(scrollRef.current)
  }, [open, opportunityId, toDoCount])

  // ---- Going to an entry (spec 009, 6b) ------------------------------------

  // The page asked for one entry, from the banner above the list: it comes
  // into view as an entry with something to do does when the panel comes up,
  // and takes keyboard focus, so a screen reader reads it from its title and
  // Tab goes on to its buttons. It waits until the panel is open and the
  // chips show the entry; it comes after the rule above, which would
  // otherwise put the newest thing to do in view in its place. The panel is
  // placed here, so focus moves nothing. An entry that stands at the very
  // top of what scrolls would have the top of its focus ring cut off: it
  // keeps the room above it that the first entry of the panel has (the
  // stylesheet's, asked here).
  useLayoutEffect(() => {
    if (showEntry === null || !open) return
    const entry = document.getElementById(logEntryId(showEntry))
    const scroller = scrollRef.current
    if (entry && scroller) {
      showInView(scroller, entry)
      const room = parseFloat(getComputedStyle(scroller).paddingTop) || 0
      const above = entry.getBoundingClientRect().top - scroller.getBoundingClientRect().top
      if (above < room) scroller.scrollTop -= room - above
      entry.focus({ preventScroll: true })
    }
    onEntryShown()
  }, [showEntry, open, onEntryShown])

  return (
    <div className="cp-log" ref={changelogRef}>
      {open ? null : (
        <button
          id={SHOW_CHANGELOG_ID}
          className="cp-logstrip"
          type="button"
          aria-expanded="false"
          aria-controls={CHANGELOG_PANEL_ID}
          aria-label={showName}
          title={showName}
          onClick={() => onOpenChange(true)}
        >
          <span className="cp-logstrip__mark">
            <Icon name="chevron-left" />
          </span>
          {toDoCount > 0 ? <span className="cp-logstrip__todo">{words.toDoCount(toDoCount)}</span> : null}
          <span className="cp-heading cp-logstrip__word">{words.changelog}</span>
          <span className="cp-count">{log.count}</span>
        </button>
      )}

      <section className="cp-changelog" id={CHANGELOG_PANEL_ID} aria-labelledby="cp-changelog-heading" hidden={!open}>
        <div className="cp-changelog__head">
          <h2 className="cp-heading" id="cp-changelog-heading">
            {words.changelog}
          </h2>
          {/* Every entry, whatever the chips show (6e). */}
          <span className="cp-count">{log.count}</span>
          <span className="cp-changelog__hide">
            <Button
              variant="icon"
              id={HIDE_CHANGELOG_ID}
              aria-label={words.hideChangelog}
              aria-expanded={true}
              aria-controls={CHANGELOG_PANEL_ID}
              onClick={() => onOpenChange(false)}
            >
              <Icon name="chevron-right" />
            </Button>
          </span>
        </div>

        {/* The chips hold still with the heading row, on one line that
            scrolls sideways (6d): the row does that itself, and brings a
            chip that is pressed or takes focus wholly into view. It is a
            new row for another opportunity, and each time the filter goes
            back to All by itself (6f; and for an entry the page asks for,
            spec 009, 6b), so it stands at its start then, with All in view,
            wherever focus goes. Each chip says itself whether
            it is on; the line after them tells a screen reader how many
            entries now show. */}
        <FilterChipGroup
          key={`${opportunityId} ${picked.fellBack} ${wentBack}`}
          label={words.filterLabel}
          className="cp-changelog__chips"
        >
          {chips.map(({ id, label }) => (
            <FilterChip
              key={id}
              ref={id === 'all' ? allChip : undefined}
              on={id === filter}
              // Only To Do carries a number (6c).
              count={id === 'todo' ? toDoCount : undefined}
              countLabel={id === 'todo' ? words.toDoCount(toDoCount) : undefined}
              onClick={() => pick(id)}
            >
              {label}
            </FilterChip>
          ))}
        </FilterChipGroup>
        <p className="cp-hidden" role="status">
          {words.filterShowing(shown, log.count)}
        </p>

        {/* The heading row and the chips above hold still; everything here scrolls together. */}
        <div className="cp-changelog__scroll" key={opportunityId} ref={scrollRef}>
          <div className="cp-changelog__content">
            {days.map(({ day, title, entries }) => (
              <section className="cp-day" key={day}>
                <h3 className="cp-day__heading">{title}</h3>
                {/* The list has no bullets, so it is told that it is still a list. */}
                <ol className="cp-day__entries" role="list">
                  {entries.map((entry) => (
                    <HistoryEntry
                      key={entry.key}
                      entry={entry}
                      onGoTo={onGoTo}
                      onPromote={onPromote}
                      onKeepBoth={keepBoth}
                      onCancelAsk={onCancelAsk}
                    />
                  ))}
                </ol>
              </section>
            ))}
          </div>
        </div>
      </section>

      {/* The window that asks before an itinerary is cancelled (spec 009,
          section 2). It stands here, in the changelog's own box and outside
          the panel, so it is there whether the panel is open or folded, and
          a double press counts as one in it too. Closing it gives focus back
          to the Cancel Itinerary button that opened it, if that is still
          there: the browser does that itself. */}
      <CancelItineraryDialog row={cancelling} onBack={onCancelBack} onCancelItinerary={onCancelItinerary} />
    </div>
  )
}

type EntryProps = { entry: LogEntry } & Pick<ChangelogProps, 'onGoTo' | 'onPromote' | 'onCancelAsk'> & {
    onKeepBoth: (entry: LogEntry) => void
  }

/** One thing that happened: a card of its own (spec 008, sections 1 to 4).
    With something to do it is the tinted one, and its buttons are where the
    designer answers. The card can hold focus without being a stop for Tab:
    focus is sent to it when an itinerary was cancelled from it (spec 009,
    3h), and when the banner above the list asks for it (6b), and a screen
    reader then reads it from its title. */
function HistoryEntry({ entry, onGoTo, onPromote, onKeepBoth, onCancelAsk }: EntryProps) {
  const changes = useChanges(entry)
  const hasButtons = changes.button !== null || entry.promote || entry.keepBoth !== undefined
  // Words alone need less room above them than a button with an edge or a fill.
  const wordsOnly = entry.hasGoTo && !hasButtons
  const list = entry.confirmed

  return (
    <li
      className="cp-entry"
      id={logEntryId(entry.index)}
      tabIndex={-1}
      data-to-do={entry.toDo ? '' : undefined}
      data-quiet={entry.quiet ? '' : undefined}
    >
      <div className="cp-entry__head">
        <Mark entry={entry} />
        <div className="cp-entry__first">
          <p className="cp-entry__what">{entry.what}</p>
          <time className="cp-entry__time cp-unbroken" dateTime={entry.at}>
            {formatTime(entry.at)}
          </time>
        </div>
      </div>

      {/* Who did what, to which itinerary. The names are the heavier words. */}
      <p className="cp-entry__says">
        {entry.sentence.map((part, index) => (
          <Fragment key={index}>{typeof part === 'string' ? part : <strong>{part.name}</strong>}</Fragment>
        ))}
      </p>

      {/* The itineraries this card is about (spec 008, 4b): the ones in its
          clash, or, once cancelling resolved it, the ones that are left. */}
      {list?.clash ? (
        <div className="cp-confirmed">
          <ConfirmedGroup entry={entry} clash={list.clash} rows={list.clash.rows} onGoTo={onGoTo} onCancelAsk={onCancelAsk} />
        </div>
      ) : null}
      {list?.left && list.left.length > 0 ? (
        <div className="cp-confirmed" data-left="">
          <ConfirmedRows entry={entry} rows={list.left} onGoTo={onGoTo} />
        </div>
      ) : null}

      {entry.changed.length > 0 ? (
        <p className="cp-entry__detail">
          <Facts parts={entry.changed} />
        </p>
      ) : null}

      {entry.next !== undefined ? (
        <p className="cp-entry__next">
          <span className="cp-entry__next-word">{words.next}</span> {entry.next}
        </p>
      ) : null}

      {hasButtons || entry.hasGoTo ? (
        <div className="cp-entry__actions" data-words-only={wordsOnly ? '' : undefined}>
          {changes.button}
          {entry.promote ? (
            <Button
              variant="primary"
              size="medium"
              aria-label={words.buttonFor(words.menuMakeLead, entry.name)}
              onClick={() => onPromote(entry.itineraryId)}
            >
              {words.menuMakeLead}
            </Button>
          ) : null}
          {entry.keepBoth ? (
            <Button
              variant="outline"
              id={keepBothId(entry.index)}
              aria-label={words.buttonFor(entry.keepBoth.label, entry.name)}
              onClick={() => onKeepBoth(entry)}
            >
              {entry.keepBoth.label}
            </Button>
          ) : null}
          {entry.hasGoTo ? <GoTo entry={entry} onGoTo={onGoTo} /> : null}
        </div>
      ) : null}
      {changes.rows}

      {list ? <AlsoConfirmed entry={entry} list={list} onGoTo={onGoTo} /> : null}
    </li>
  )
}

/** The small round mark before what happened. The words beside it say the same. */
function Mark({ entry }: { entry: LogEntry }) {
  return (
    <span className="cp-mark" data-mark={entry.mark}>
      <Icon name={entry.icon} size="small" />
    </span>
  )
}

/** Short facts on one line, with a dot between two. The line breaks between
    two facts, never inside one. */
function Facts({ parts }: { parts: ReactNode[] }) {
  // The space that ends the join is left outside, so the line can break there.
  const join = words.logJoin.trimEnd()
  return parts.map((part, index) => (
    <Fragment key={index}>
      <span className="cp-unbroken">
        {part}
        {index < parts.length - 1 ? join : null}
      </span>{' '}
    </Fragment>
  ))
}

/** What else is confirmed in this opportunity (spec 008, 4b), as a section
    of its own below the card's buttons (spec 009, section 4), so it cannot
    be taken for part of the card's own clash. First every clash that
    belongs to another entry, each in a white container of its own, under
    its own days, quieter, since its own entry asks about it. Then "Also
    confirmed, no clash": the heading on the card, and under it the
    itineraries that clash with nothing, in a white container of their own.
    Each row is a button that goes to that itinerary's card. */
function AlsoConfirmed({ entry, list, onGoTo }: { entry: LogEntry; list: ConfirmedList } & Pick<ChangelogProps, 'onGoTo'>) {
  const headingId = useId()
  if (list.apart.length + list.others.length === 0) return null
  return (
    <div className="cp-also">
      {list.apart.map((clash) => (
        <div className="cp-confirmed" key={clash.rows[0].itineraryId}>
          <ConfirmedGroup entry={entry} clash={clash} rows={clash.rows} onGoTo={onGoTo} />
        </div>
      ))}
      {list.others.length > 0 ? (
        <div className="cp-also__part" role="group" aria-labelledby={headingId}>
          <p className="cp-also__heading" id={headingId}>
            {words.alsoConfirmed}
          </p>
          <div className="cp-confirmed">
            <ConfirmedRows entry={entry} rows={list.others} onGoTo={onGoTo} />
          </div>
        </div>
      ) : null}
    </div>
  )
}

/** A clash, in its white container: the line with the warning icon and the
    days the itineraries share, then the itineraries. */
function ConfirmedGroup({
  entry,
  clash,
  rows,
  onGoTo,
  onCancelAsk,
}: { entry: LogEntry; clash: ConfirmedClash; rows: ConfirmedRow[] } & Pick<ChangelogProps, 'onGoTo'> &
  Partial<Pick<ChangelogProps, 'onCancelAsk'>>) {
  const headingId = useId()
  return (
    <div className="cp-confirmed__group" role="group" aria-labelledby={headingId} data-clash={clash.tone}>
      <p className="cp-confirmed__heading" id={headingId}>
        <span className="cp-confirmed__warning">
          <Icon name="warning" size="small" />
        </span>
        {clash.line}
      </p>
      <ConfirmedRows entry={entry} rows={rows} onGoTo={onGoTo} onCancelAsk={onCancelAsk} />
    </div>
  )
}

/** The itineraries of one container, one under the other. Each is a row
    that goes to its card. In a clash that is still to settle each also has
    its own outlined button under the row, Cancel Itinerary (spec 009, 1a):
    two controls, one above the other, never one inside the other. The
    button's name for a screen reader says which itinerary. */
function ConfirmedRows({
  entry,
  rows,
  onGoTo,
  onCancelAsk,
}: { entry: LogEntry; rows: ConfirmedRow[] } & Pick<ChangelogProps, 'onGoTo'> &
  Partial<Pick<ChangelogProps, 'onCancelAsk'>>) {
  return (
    // The list has no bullets, so it is told that it is still a list.
    <ul className="cp-confirmed__rows" role="list">
      {rows.map((row) => (
        <li className="cp-confirmed__item" key={row.itineraryId}>
          <ConfirmedItinerary id={confirmedRowId(entry.index, row.itineraryId)} row={row} onGoTo={onGoTo} />
          {row.cancel && onCancelAsk ? (
            <div className="cp-confirmed__cancel">
              <Button
                variant="outline"
                aria-label={words.buttonFor(words.cancelItinerary, row.name)}
                onClick={() => onCancelAsk(entry.index, row.itineraryId)}
              >
                {words.cancelItinerary}
              </Button>
            </div>
          ) : null}
        </li>
      ))}
    </ul>
  )
}

/** One confirmed itinerary: its name in full, wrapping and never cut, with
    "Lead" after it on the lead; under it its own dates, nights and Booking
    Reference; and a small arrow, since the row goes to its card. A screen
    reader hears what the row does before the name.
    Every fact brings the dot that stands before it, and the stylesheet keeps
    the dot of a fact that starts a line out of sight: so when the reference
    goes on to a second line, no dot is left at the end of the line above. */
function ConfirmedItinerary({ id, row, onGoTo }: { id: string; row: ConfirmedRow } & Pick<ChangelogProps, 'onGoTo'>) {
  const join = words.logJoin.trim()
  const facts: ReactNode[] = [row.dates, row.nights]
  if (row.bookingReference !== undefined) {
    facts.push(
      <>
        <span className="cp-hidden">{words.bookingReference} </span>
        {row.bookingReference}
      </>,
    )
  }
  return (
    <button className="cp-confirmed__row" id={id} type="button" onClick={() => onGoTo(row.itineraryId)}>
      <span className="cp-confirmed__words">
        <span className="cp-confirmed__name">
          <span className="cp-hidden">{words.buttonFor(row.goToLabel, '')}</span>
          <span>{row.name}</span>
          {row.isLead ? <Tag variant="solid">{words.tagLead}</Tag> : null}
        </span>
        <span className="cp-confirmed__facts">
          <span className="cp-confirmed__fact-line">
            {facts.map((fact, index) => (
              <span className="cp-confirmed__fact" key={index} data-join={join}>
                {fact}
              </span>
            ))}
          </span>
        </span>
      </span>
      <span className="cp-confirmed__arrow">
        <Icon name="chevron-right" size="small" />
      </span>
    </button>
  )
}

/** "Go to Itinerary", or "Go to Proposal" when it is one today, with a small
    arrow after its words: this one leads somewhere. */
function GoTo({ entry, onGoTo }: { entry: LogEntry } & Pick<ChangelogProps, 'onGoTo'>) {
  return (
    <span className="cp-goto">
      <Button
        variant="text"
        size="medium"
        aria-label={words.buttonFor(entry.goToLabel, entry.name)}
        onClick={() => onGoTo(entry.itineraryId)}
      >
        <span className="cp-goto__words">
          {entry.goToLabel}
          <Icon name="chevron-right" size="small" />
        </span>
      </Button>
    </span>
  )
}

/** See Changes and the rows it opens (spec 005, section 4): the rows of the
    proposal's card, in their form for a narrow column, for a proposal and
    for an edit alike. The two are placed apart, so they come as a pair.
    Folded at the start; each entry keeps its own state. With nothing changed
    there is neither. */
function useChanges(entry: LogEntry) {
  const [open, setOpen] = useState(false)
  const rowsId = useId()
  if (entry.rows.length === 0) return { button: null, rows: null }
  const label = open ? words.hideChanges : words.seeChanges

  return {
    button: (
      <span className="cp-see">
        <Button
          variant="outline"
          aria-label={words.buttonFor(label, entry.name)}
          aria-expanded={open}
          aria-controls={rowsId}
          onClick={() => setOpen(!open)}
        >
          {label}
        </Button>
      </span>
    ),
    // A plain holder carries `hidden`: the list has a layout of its own and
    // would not hide by itself.
    rows: (
      <div className="cp-entry__rows" id={rowsId} hidden={!open}>
        <ChangeRows
          narrow
          rows={entry.rows}
          wasWord={words.changeWas}
          nowWord={words.changeNow}
          aria-label={entry.rowsName}
        />
      </div>
    ),
  }
}
