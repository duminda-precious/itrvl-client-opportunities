import { useId, useState } from 'react'
import { FoldToggle } from '../FoldToggle/FoldToggle.tsx'
import { Icon } from '../Icon/Icon.tsx'
import type { IconName } from '../Icon/Icon.tsx'
import { ChangeRows } from './ChangeRows.tsx'
import type { ChangeListRow } from './ChangeRows.tsx'
import './ItineraryCard.css'

export type { ChangeListRow } from './ChangeRows.tsx'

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

/** ItineraryCard/ChangeList: what a proposal changes from its parent, as a
    small table. A part of the ItineraryCard: pass it as the card's `changes`.
    Since 2026-12-08 (owner; spec 002, rows 13b and 13c) the title is a
    FoldToggle that shows and hides the rows. It starts folded every time it
    is drawn, and each ChangeList keeps its own state, so the page holds
    nothing for it.
    Since 2026-12-10 (owner; spec 004, section 3b) the title can carry an
    icon before its words.
    Since 2026-12-14 (owner; spec 005, Revision 2) its rows are ChangeRows,
    beside this file, which also stands on its own. How a row is drawn and
    read out is described there. */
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
        <ChangeRows rows={rows} wasWord={wasWord} nowWord={nowWord} aria-labelledby={titleId} />
      </div>
    </div>
  )
}
