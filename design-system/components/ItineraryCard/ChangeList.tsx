import { useId, useState } from 'react'
import type { ReactNode } from 'react'
import { FoldToggle } from '../FoldToggle/FoldToggle.tsx'
import { Icon } from '../Icon/Icon.tsx'
import type { IconName } from '../Icon/Icon.tsx'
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

export type ChangeListProps = {
  /** The line above the rows, for example "Changes from Japan for Christmas". Since 2026-12-08 it is the row that is pressed to show and hide the rows. */
  title: string
  /** An icon drawn before the title, by its name in the Icon set: `branch` on a proposal, which is a branch of its parent (owner, 2026-12-10; spec 004, section 3b). Drawn small, in the kit's orange (owner, 2026-12-10; ledger F-60). It is a mark, not a word: a screen reader does not meet it. Left out, the title is as it was. */
  icon?: IconName
  /** One row per thing that changed, and only those. With none, nothing is drawn. */
  rows: ChangeListRow[]
  /** The word a screen reader hears before an old value, for example "was". It is not seen. */
  wasWord: string
  /** The word a screen reader hears before a new value, for example "now". It is not seen. */
  nowWord: string
  className?: string
}

/** Words and punctuation for a screen reader only. */
function Unseen({ children }: { children: ReactNode }) {
  return <span className="ds-change-list__unseen">{children}</span>
}

/** ItineraryCard/ChangeList: what a proposal changes from its parent, as a
    small table. A part of the ItineraryCard: pass it as the card's `changes`.
    A row is read out as "[label]: was [from], now [to], [difference]"; a row
    with no `from` as "[label]: [to]".
    Since 2026-12-08 (owner; spec 002, rows 13b and 13c) the title is a
    FoldToggle that shows and hides the rows. It starts folded every time it
    is drawn, and each ChangeList keeps its own state, so the page holds
    nothing for it.
    Since 2026-12-10 (owner; spec 004, section 3b) the title can carry an
    icon before its words. */
export function ChangeList({ title, icon, rows, wasWord, nowWord, className }: ChangeListProps) {
  const titleId = useId()
  const rowsId = useId()
  const [open, setOpen] = useState(false)
  if (rows.length === 0) return null
  const classes = ['ds-change-list', className].filter(Boolean).join(' ')

  return (
    <div className={classes}>
      <p className="ds-change-list__title" id={titleId}>
        <FoldToggle open={open} onOpenChange={setOpen} controls={rowsId}>
          {icon ? (
            <span className="ds-change-list__title-words">
              <Icon name={icon} size="small" />
              <span>{title}</span>
            </span>
          ) : (
            title
          )}
        </FoldToggle>
      </p>
      {/* A plain box that `hidden` can hide: the list has a layout of its own and would not obey it.
          Folded, the rows are not drawn and cannot be reached. */}
      <div id={rowsId} hidden={!open}>
        {/* The list has no bullets, so it is told that it is still a list. */}
        <ul className="ds-change-list__rows" role="list" aria-labelledby={titleId}>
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
                    <span className="ds-change-list__to ds-change-list__to--alone">{row.to}</span>
                  ) : (
                    <>
                      <span className="ds-change-list__from">
                        <Unseen>{`${wasWord} `}</Unseen>
                        {row.from}
                        <Unseen>{', '}</Unseen>
                      </span>
                      <span className="ds-change-list__arrow" aria-hidden="true">
                        {'→'}
                      </span>
                      <span className="ds-change-list__to">
                        <Unseen>{`${nowWord} `}</Unseen>
                        {row.to}
                      </span>
                    </>
                  )}
                  {difference}
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
