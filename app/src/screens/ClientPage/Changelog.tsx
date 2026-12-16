import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { Button } from '@ds/components/Button/Button.tsx'
import { Icon } from '@ds/components/Icon/Icon.tsx'
import { ChangeRows } from '@ds/components/ItineraryCard/ChangeRows.tsx'
import type { Changelog as ChangelogData, LogEntry } from './changelog.ts'
import { CHANGELOG_PANEL_ID, HIDE_CHANGELOG_ID, SHOW_CHANGELOG_ID } from './focus.ts'
import { formatTime } from './format.ts'
import { words } from './words.ts'
import './Changelog.css'

// The changelog of the opened opportunity (spec 005): a side panel on the
// right that folds away to a slim strip. In the panel, what happened, day by
// day. The one dark button in it stands where there is something to do.
//
// On every entry one thing is heavy, what happened, and the rest is quieter.

export type ChangelogProps = {
  /** The opportunity the changelog is of. Another one starts at the top, with its changes folded. */
  opportunityId: string
  log: ChangelogData
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Go to Itinerary, Go to Proposal. */
  onGoTo: (itineraryId: string) => void
  onMakeLead: (itineraryId: string) => void
}

/** A double press on a button of the changelog counts as one (spec 005,
    Revision 3, row R13). The first press can fold the panel away or move what
    is under the pointer, so the second would land on something else: on the
    card behind the panel, or on the notice. Wherever it lands it does nothing:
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
      startedHere = event.button === 0 && button !== null && (changelog.current?.contains(button) ?? false)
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

/** Puts the newest entry with something to do in view. The panel stands at its
    top, or, when the entry is further down, at the top of the entry's day; at
    the entry itself when the day's other entries would push it out again. */
function showToDo(scroller: HTMLElement) {
  const entry = scroller.querySelector('[data-to-do]')
  const day = entry?.closest('.cp-day')
  if (!entry || !day) return
  scroller.scrollTop = 0
  const { top, bottom } = scroller.getBoundingClientRect()
  const box = entry.getBoundingClientRect()
  if (box.bottom <= bottom) return
  const dayTop = day.getBoundingClientRect().top
  scroller.scrollTop = (box.bottom - dayTop <= bottom - top ? dayTop : box.top) - top
}

export function Changelog({ opportunityId, log, open, onOpenChange, onGoTo, onMakeLead }: ChangelogProps) {
  const { toDoCount } = log
  const showName = toDoCount > 0 ? words.showChangelogToDo(log.count, toDoCount) : words.showChangelog(log.count)

  // Each time the panel comes up with something to do, that entry is in view:
  // when it opens, and when another opportunity comes into an open panel. Of
  // several, the newest. With nothing to do the panel keeps its place. An entry
  // that gets something to do while it is on screen moves nothing under the
  // designer's eyes (spec 005, section 1).
  const scrollRef = useRef<HTMLDivElement>(null)
  const cameUpFor = useRef<string | null>(null)
  useLayoutEffect(() => {
    const showing = open ? opportunityId : null
    if (showing === cameUpFor.current) return
    cameUpFor.current = showing
    if (showing !== null && toDoCount > 0 && scrollRef.current) showToDo(scrollRef.current)
  }, [open, opportunityId, toDoCount])

  const changelogRef = useRef<HTMLDivElement>(null)
  useDoublePressAsOne(changelogRef)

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

        {/* The heading row above holds still; everything here scrolls together. */}
        <div className="cp-changelog__scroll" key={opportunityId} ref={scrollRef}>
          <div className="cp-changelog__content">
            {log.days.map(({ day, title, entries }) => (
              <section className="cp-day" key={day}>
                <h3 className="cp-day__heading">{title}</h3>
                {/* The list has no bullets, so it is told that it is still a list. */}
                <ol className="cp-day__entries" role="list">
                  {entries.map((entry) => (
                    <HistoryEntry
                      key={entry.key}
                      entry={entry}
                      leadName={log.leadName}
                      onGoTo={onGoTo}
                      onMakeLead={onMakeLead}
                    />
                  ))}
                </ol>
              </section>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

/** One thing that happened (section 3). When the client confirmed an itinerary
    that is not the lead, the designer is asked here to make it the lead
    (section 2). */
function HistoryEntry({
  entry,
  leadName,
  onGoTo,
  onMakeLead,
}: { entry: LogEntry; leadName: string } & Pick<ChangelogProps, 'onGoTo' | 'onMakeLead'>) {
  const changes = useChanges(entry)
  // Words alone need less room above them than a button with an edge or a fill.
  const wordsOnly = changes.button === null && !entry.toDo

  return (
    <li className="cp-entry" data-to-do={entry.toDo ? '' : undefined}>
      <Mark entry={entry} />
      <div className="cp-entry__body">
        <div className="cp-entry__first">
          <p className="cp-entry__what">{entry.what}</p>
          <time className="cp-entry__time cp-unbroken" dateTime={entry.at}>
            {formatTime(entry.at)}
          </time>
        </div>
        <EntryName entry={entry} />
        {entry.from !== undefined ? <p className="cp-entry__detail">{words.logFrom(entry.from)}</p> : null}
        <Line parts={entry.facts} />
        <Line parts={entry.changes} />
        {entry.toDo ? <p className="cp-entry__detail">{words.toDoAsk(leadName)}</p> : null}
        <div className="cp-entry__actions" data-words-only={wordsOnly ? '' : undefined}>
          {changes.button}
          {entry.toDo ? (
            <Button
              variant="primary"
              size="medium"
              aria-label={words.buttonFor(words.menuMakeLead, entry.name)}
              onClick={() => onMakeLead(entry.itineraryId)}
            >
              {words.menuMakeLead}
            </Button>
          ) : null}
          <GoTo entry={entry} onGoTo={onGoTo} />
        </div>
        {changes.rows}
      </div>
    </li>
  )
}

/** The itinerary's name. On "Made the lead" the lead before it comes first,
    on a line of its own, and the arrow with the new name starts the next. It
    is read out as the rows of See Changes are: "was Botswana Adventure,
    shorter stay, now Botswana Adventure". The space after the arrow does not
    break, so the arrow stays with the first word of the new name. */
function EntryName({ entry }: { entry: LogEntry }) {
  if (entry.leadBefore === undefined) return <p className="cp-entry__name">{entry.name}</p>
  return (
    <p className="cp-entry__name">
      <span className="cp-entry__before">
        <span className="cp-hidden">{words.changeWas} </span>
        {entry.leadBefore}
        <span className="cp-hidden">,</span>
      </span>{' '}
      <span className="cp-hidden">{words.changeNow} </span>
      <span className="cp-entry__arrow" aria-hidden="true">
        {'→\u00A0'}
      </span>
      <span className="cp-entry__now">{entry.name}</span>
    </p>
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

/** A quiet line of short facts. It breaks between two facts, never inside one. */
function Line({ parts }: { parts: string[] }) {
  if (parts.length === 0) return null
  // The space that ends the join is left outside, so the line can break there.
  const join = words.logJoin.trimEnd()
  return (
    <p className="cp-entry__detail">
      {parts.map((part, index) => (
        <span key={part}>
          <span className="cp-unbroken">
            {part}
            {index < parts.length - 1 ? join : null}
          </span>{' '}
        </span>
      ))}
    </p>
  )
}

/** "Go to Itinerary", or "Go to Proposal" when it is one today, with a small
    arrow after its words: this one leads somewhere. */
function GoTo({ entry, onGoTo }: { entry: LogEntry } & Pick<ChangelogProps, 'onGoTo'>) {
  const label = entry.isProposal ? words.goToProposal : words.goToItinerary
  return (
    <span className="cp-goto">
      <Button
        variant="text"
        size="medium"
        aria-label={words.buttonFor(label, entry.name)}
        onClick={() => onGoTo(entry.itineraryId)}
      >
        <span className="cp-goto__words">
          {label}
          <Icon name="chevron-right" size="small" />
        </span>
      </Button>
    </span>
  )
}

/** See Changes and the rows it opens (section 4): the rows of the proposal's
    card, in their form for a narrow column. The two are placed apart, so they
    come as a pair. Folded at the start; each entry keeps its own state. With
    nothing changed there is neither. */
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
      <div id={rowsId} hidden={!open}>
        <ChangeRows
          narrow
          rows={entry.rows}
          wasWord={words.changeWas}
          nowWord={words.changeNow}
          aria-label={entry.from === undefined ? undefined : words.changesFrom(entry.from)}
        />
      </div>
    ),
  }
}
