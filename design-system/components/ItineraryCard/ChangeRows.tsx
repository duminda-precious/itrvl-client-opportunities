import type { ReactNode } from 'react'
import './ItineraryCard.css'

/** One thing a proposal changes from its parent. */
export type ChangeListRow = {
  /** What changed, for example "Travelers" or "Sell Price". */
  label: string
  /** The old value, already written out. Left out when there is none: a stay added or removed. */
  from?: string
  /** The new value, already written out. With no `from` it is the whole of the change, for example "added Benesse House Naoshima". */
  to: string
  /** How far the new value is from the old one, for example "+$14,200.00". Drawn after the new value, heavier. */
  difference?: string
}

export type ChangeRowsProps = {
  /** One row per thing that changed, and only those. With none, nothing is drawn. */
  rows: ChangeListRow[]
  /** The word a screen reader hears before an old value, for example "was". It is not seen. */
  wasWord: string
  /** The word a screen reader hears before a new value, for example "now". It is not seen. */
  nowWord: string
  /** The form for a narrow column, such as the changelog panel: smaller type, a narrower column of names, and a change that breaks before its arrow. Left out, the rows are as on a card. */
  narrow?: boolean
  /** Goes on the list. To show and hide the rows, put them in a plain box and give that box the id and `hidden`: the list has a layout of its own and would not obey it. */
  id?: string
  /** The list's name for a screen reader, when no words on the page name it. */
  'aria-label'?: string
  /** The id of the words on the page that name the list. */
  'aria-labelledby'?: string
  /** Goes on the list. */
  className?: string
}

/** Words and punctuation for a screen reader only. */
function Unseen({ children }: { children: ReactNode }) {
  return <span className="ds-change-list__unseen">{children}</span>
}

/** ItineraryCard/ChangeRows: the rows of a ChangeList on their own, without
    its title and its fold. ChangeList draws its rows with this, so there is
    one table, on the card and wherever else it stands (owner, 2026-12-14;
    spec 005, Revision 2). It is a list only: the caller names it, and shows
    and hides it.
    A row is read out as "[label]: was [from], now [to], [difference]"; a row
    with no `from` as "[label]: [to]". */
export function ChangeRows({ rows, wasWord, nowWord, narrow, id, className, ...name }: ChangeRowsProps) {
  if (rows.length === 0) return null
  const classes = ['ds-change-list__rows', narrow ? 'ds-change-list__rows--narrow' : '', className]
    .filter(Boolean)
    .join(' ')

  return (
    // The list has no bullets, so it is told that it is still a list.
    <ul className={classes} id={id} role="list" aria-label={name['aria-label']} aria-labelledby={name['aria-labelledby']}>
      {rows.map((row, index) => {
        const difference = row.difference ? (
          <span className="ds-change-list__difference">
            <Unseen>{', '}</Unseen>
            {row.difference}
          </span>
        ) : null

        return (
          <li className="ds-change-list__row" key={`${row.label}-${index}`}>
            <span className="ds-change-list__label">
              {row.label}
              <Unseen>{': '}</Unseen>
            </span>
            {/* The change is one piece: beside the name when it fits, under it when not. */}
            <span className="ds-change-list__change">
              {row.from === undefined ? (
                <>
                  <span className="ds-change-list__to ds-change-list__to--alone">{row.to}</span>
                  {difference}
                </>
              ) : (
                <>
                  <span className="ds-change-list__from">
                    <Unseen>{`${wasWord} `}</Unseen>
                    {row.from}
                    <Unseen>{', '}</Unseen>
                  </span>
                  {/* Two holders that only the narrow form uses, to keep the arrow with the new
                      value and the difference after it. On a card they are as if not there. */}
                  <span className="ds-change-list__after">
                    <span className="ds-change-list__now">
                      <span className="ds-change-list__arrow" aria-hidden="true">
                        {'→'}
                      </span>
                      <span className="ds-change-list__to">
                        <Unseen>{`${nowWord} `}</Unseen>
                        {row.to}
                      </span>
                    </span>
                    {difference}
                  </span>
                </>
              )}
            </span>
          </li>
        )
      })}
    </ul>
  )
}
