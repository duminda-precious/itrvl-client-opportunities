import { useId, useState } from 'react'
import type { ReactNode } from 'react'
import { Icon } from '../Icon/Icon.tsx'
import { ChangeRows } from './ChangeRows.tsx'
import type { ChangeListRow } from './ChangeRows.tsx'
import './ItineraryCard.css'

export type ProposalFootProps = {
  /** The word or two before the original: "Proposal for", or "Made from" when the proposal is the lead. From the page. */
  relation: string
  /** The original's picture, small: an img with an empty `alt` (its name is beside it). The picture fills its box and is cropped, never stretched. Left out, there is no picture. */
  originalPhoto?: ReactNode
  /** The original's name. Drawn underlined. */
  originalName: string
  /** The original's booking reference, already written out. Drawn muted, after the name. Left out, there is none. */
  originalReference?: string
  /** The original's state, when it is not live: the word "Cancelled" or "Inactive", or a Status holding it. Drawn after the booking reference. Left out for an original that is neither. */
  originalState?: ReactNode
  /** The words of the action, for example "Go to Original". */
  goToWords: string
  /** Where the original is in the list from this card: above it (`up`) or below it (`down`). It sets which way the arrow after the action's words points. */
  direction: 'up' | 'down'
  /** Called when the left button is pressed. The page goes to the original's card. */
  onGoTo: () => void
  /** The left button's name for a screen reader, for example "Go to the original, Japan for Christmas, above". Given, it is read in place of every word in the button. Left out, the button is read as its words. */
  goToLabel?: string
  /** What changed, in a few words: "2 more nights, +$7,080.00". */
  summary: string
  /** The words after the summary, drawn muted: "on $50,760.00". */
  summaryNote?: string
  /** Words a screen reader hears before the summary while the rows are closed, for example "Show what changed". They are not seen. */
  showLabel?: string
  /** The same while the rows are open, for example "Hide what changed". */
  hideLabel?: string
  /** One row per thing that changed, as for ChangeRows. With none, the summary is plain words and opens nothing. */
  rows: ChangeListRow[]
  /** The word a screen reader hears before an old value, for example "was". It is not seen. */
  wasWord: string
  /** The word a screen reader hears before a new value, for example "now". It is not seen. */
  nowWord: string
  /** The name of the rows for a screen reader, for example "Changes from Japan for Christmas". Left out, the rows are named by the summary's words. */
  rowsLabel?: string
  /** Opens the rows from outside. The foot keeps its own open or closed state and starts closed; each time this is given a new value, it opens. The page gives a new value when it goes to this card from its original's list (spec 006, row 7b), for example a count that goes up by one. A value that is there when the foot is first drawn opens it too. Left out, only a press opens it. */
  openRequest?: number | string
  className?: string
}

/** ItineraryCard/ProposalFoot: the foot row of a proposal's card (owner,
    2026-12-16; spec 006, rows 4b and 4c). Pass it as the card's `foot`.
    Two buttons on one row. On the left, the link to the original: a small
    link icon, the page's word ("Proposal for"), the original's picture, its
    name, its booking reference, its state if it is cancelled or inactive,
    then the action ("Go to Original") with an arrow that points to where
    the original is. On the right, the summary of what changed, with a small
    arrow: it opens and closes the before-and-after rows under the row,
    which are ChangeRows. Each foot keeps its own open or closed state and
    starts closed. It replaces the title row of a ChangeList on the card. */
export function ProposalFoot({
  relation,
  originalPhoto,
  originalName,
  originalReference,
  originalState,
  goToWords,
  direction,
  onGoTo,
  goToLabel,
  summary,
  summaryNote,
  showLabel,
  hideLabel,
  rows,
  wasWord,
  nowWord,
  rowsLabel,
  openRequest,
  className,
}: ProposalFootProps) {
  const rowsId = useId()
  const summaryId = useId()
  const [open, setOpen] = useState(openRequest !== undefined)
  // A new request from the page opens the rows. The last request is kept beside the state and
  // compared while drawing, which is how React asks for a state that follows a prop.
  const [seenRequest, setSeenRequest] = useState(openRequest)
  if (openRequest !== seenRequest) {
    setSeenRequest(openRequest)
    if (openRequest !== undefined) setOpen(true)
  }
  const hasRows = rows.length > 0
  const isOpen = open && hasRows
  const stateLabel = isOpen ? hideLabel : showLabel
  const classes = ['ds-proposal-foot', className].filter(Boolean).join(' ')

  const summaryWords = (
    <span className="ds-proposal-foot__summary-words" id={summaryId}>
      <span className="ds-proposal-foot__amount">{summary}</span>
      {summaryNote ? (
        <>
          {' '}
          <span className="ds-proposal-foot__note">{summaryNote}</span>
        </>
      ) : null}
    </span>
  )

  return (
    <div className={classes}>
      <div className="ds-proposal-foot__row">
        {/* The spaces between the parts are for a screen reader: the row sets its own gaps. */}
        <button className="ds-proposal-foot__link" type="button" onClick={onGoTo} aria-label={goToLabel}>
          <Icon name="tabler-link" className="ds-proposal-foot__mark" />
          <span className="ds-proposal-foot__relation">{relation}</span>{' '}
          {originalPhoto ? <span className="ds-proposal-foot__photo">{originalPhoto}</span> : null}
          <span className="ds-proposal-foot__name">{originalName}</span>{' '}
          {originalReference ? <span className="ds-proposal-foot__reference">{originalReference} </span> : null}
          {originalState ? <span className="ds-proposal-foot__state">{originalState} </span> : null}
          <span className="ds-proposal-foot__go">
            {goToWords}
            <Icon name={direction === 'up' ? 'tabler-arrow-up' : 'tabler-arrow-down'} />
          </span>
        </button>
        {hasRows ? (
          <button
            className="ds-proposal-foot__summary"
            type="button"
            aria-expanded={isOpen}
            aria-controls={rowsId}
            onClick={() => setOpen(!isOpen)}
          >
            {stateLabel ? <span className="ds-itinerary-card__unseen">{`${stateLabel}: `}</span> : null}
            {summaryWords}
            <span className="ds-proposal-foot__chevron" aria-hidden="true">
              <Icon name="chevron-down" size="small" />
            </span>
          </button>
        ) : (
          <p className="ds-proposal-foot__summary ds-proposal-foot__summary--plain">{summaryWords}</p>
        )}
      </div>
      {/* A plain box that `hidden` can hide, as in a ChangeList. Closed, the rows are not drawn
          and cannot be reached. */}
      {hasRows ? (
        <div className="ds-proposal-foot__rows" id={rowsId} hidden={!isOpen}>
          {rowsLabel ? (
            <ChangeRows rows={rows} wasWord={wasWord} nowWord={nowWord} aria-label={rowsLabel} />
          ) : (
            <ChangeRows rows={rows} wasWord={wasWord} nowWord={nowWord} aria-labelledby={summaryId} />
          )}
        </div>
      ) : null}
    </div>
  )
}
