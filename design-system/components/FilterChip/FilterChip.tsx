import { useEffect, useLayoutEffect, useRef } from 'react'
import type { MouseEvent, ReactNode, Ref } from 'react'
import './FilterChip.css'

/** FilterChip/Off or FilterChip/On: one chip in a row of filters. A real button that says
    whether it is on (`aria-pressed`). It is a toggle, not a radio button: the page decides
    what a press does, so pressing the chip that is on can turn it off again.
    Added 2026-12-22 for spec 008, section 6. */
export type FilterChipProps = {
  /** The words on the chip: "To Do", "Payments". One or two words; they stay on one line. */
  children: ReactNode
  /** `true` draws FilterChip/On, dark green with white words, and a screen reader says "pressed".
      `false` draws FilterChip/Off, white with a thin edge. */
  on: boolean
  /** A number after the words, in a small round badge: how many entries the chip stands for.
      Left out, the chip has no badge. Zero is drawn as 0; leave the prop out for no number. */
  count?: number
  /** What a screen reader hears in place of the bare number: "1 thing to do". It is read after
      the words, so the chip's name is "To Do, 1 thing to do". Left out, the name is "To Do, 1". */
  countLabel?: string
  /** Called on every press, on or off. The page changes `on`; the chip keeps no state of its own. */
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void
  /** The button itself, so the page can move keyboard focus to it: `ref.current?.focus()`. */
  ref?: Ref<HTMLButtonElement>
  className?: string
}

export function FilterChip({ children, on, count, countLabel, onClick, ref, className }: FilterChipProps) {
  const classes = ['ds-filter-chip', count !== undefined ? 'ds-filter-chip--count' : '', className]
    .filter(Boolean)
    .join(' ')
  return (
    <button ref={ref} className={classes} type="button" aria-pressed={on} onClick={onClick}>
      <span className="ds-filter-chip__label">{children}</span>
      {count !== undefined ? (
        <>
          {/* What a screen reader hears for the number. The drawn badge is hidden from it, so
              the number is said once, after a pause, and never runs into the words. */}
          <span className="ds-filter-chip__unseen">, {countLabel ?? count}</span>
          <span className="ds-filter-chip__count" aria-hidden="true">
            {count}
          </span>
        </>
      ) : null}
    </button>
  )
}

export type FilterChipGroupProps = {
  /** What the chips filter, for a screen reader: "Show in the changelog". Not shown. */
  label: string
  /** The FilterChips, in the order they are read. */
  children: ReactNode
  /** For the page to place the row, and to say how far it runs out past its place:
      `--ds-filter-chips-run-end` and `--ds-filter-chips-run-start` (see README.md). */
  className?: string
}

/** The chip that is cut off by each end of the row, measured: how much of it is in view, and
    whether it is cut off at all. FilterChip.css turns the two into the fade at that end. Only a
    chip that is cut off fades: one that is wholly in view never does, and where no chip is cut
    off there is no fade. */
function setFades(row: HTMLElement) {
  const box = row.getBoundingClientRect()
  const start = box.left + row.clientLeft
  const end = start + row.clientWidth
  // A chip counts as cut off when one px or more of it is out of sight. Under one px (browsers
  // round positions) the fade is that much weaker, so a chip that is whole to the eye is whole.
  const ease = (hidden: number) => Math.min(1, hidden)

  let seenStart = 0
  let easeStart = 0
  let seenEnd = 0
  let easeEnd = 0
  for (const chip of Array.from(row.children)) {
    const { left, right } = chip.getBoundingClientRect()
    if (left < start && right > start) {
      seenStart = right - start
      easeStart = ease(start - left)
    }
    if (left < end && right > end) {
      seenEnd = end - left
      easeEnd = ease(right - end)
    }
  }
  row.style.setProperty('--ds-filter-chips-seen-start', `${seenStart}px`)
  row.style.setProperty('--ds-filter-chips-ease-start', `${easeStart}`)
  row.style.setProperty('--ds-filter-chips-seen-end', `${seenEnd}px`)
  row.style.setProperty('--ds-filter-chips-ease-end', `${easeEnd}`)
}

/** Moves the row, and only the row, the least it takes for this chip to stand wholly in view and
    clear of both ends by the room FilterChip.css keeps there (its `scroll-padding`: the longest
    fade, so the chip is clear of the fade, its focus ring is whole, and a part of the next chip
    shows). The first and the last chip stop where the row stops. Not `scrollIntoView`, which can
    move the panel and the page too. It goes there at once: movement is left to the motion phase. */
function bringIntoView(row: HTMLElement, chip: Element) {
  const box = row.getBoundingClientRect()
  const style = getComputedStyle(row)
  const start = box.left + row.clientLeft + (parseFloat(style.scrollPaddingLeft) || 0)
  const end = box.left + row.clientLeft + row.clientWidth - (parseFloat(style.scrollPaddingRight) || 0)
  const { left, right } = chip.getBoundingClientRect()
  if (left < start) row.scrollLeft -= start - left
  else if (right > end) row.scrollLeft += Math.min(right - end, left - start)
}

/** The chip a press or a focus landed in: the row's own child that holds it. */
function chipOf(row: HTMLElement, target: EventTarget | null) {
  let node = target instanceof Element ? target : null
  while (node && node.parentElement !== row) node = node.parentElement
  return node
}

/** The row that holds the chips: one line that scrolls sideways, with no scroll bar (owner,
    2026-12-22, ledger F-88; spec 008, 6d). A chip that is cut off by an end of the row fades out
    there. It moves by touch, by a trackpad, by the arrow keys, and by a mouse wheel turned over
    it. A chip that is pressed or takes keyboard focus comes wholly into view. Otherwise the row
    never moves by itself. */
export function FilterChipGroup({ label, children, className }: FilterChipGroupProps) {
  const rowRef = useRef<HTMLDivElement>(null)

  // After every render: a chip may have come, gone, or changed its width.
  useLayoutEffect(() => {
    if (rowRef.current) setFades(rowRef.current)
  })

  useEffect(() => {
    const row = rowRef.current
    if (!row) return
    const measure = () => setFades(row)

    // A mouse has no sideways wheel, so its wheel, turned over the row, moves the row.
    const onWheel = (event: WheelEvent) => {
      // Ctrl + wheel is the browser's zoom, and a pinch on a trackpad: never taken.
      if (event.ctrlKey) return
      // A sideways turn (a trackpad, a tilting wheel) moves the row by the browser's own doing.
      if (Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return
      // Taken only while the row can still move that way. At its end the wheel is left alone,
      // and does what it does anywhere else on the page. Under one px counts as the end.
      const room = event.deltaY > 0 ? row.scrollWidth - row.clientWidth - row.scrollLeft : row.scrollLeft
      if (room < 1) return
      // Taken: the row moves, and nothing behind it does.
      event.preventDefault()
      row.scrollLeft += event.deltaY
      setFades(row)
    }

    // A press, or keyboard focus, whether the keyboard or the page put it there
    // (`chip.focus({ preventScroll: true })` too).
    const reveal = (event: Event) => {
      const chip = chipOf(row, event.target)
      if (!chip) return
      bringIntoView(row, chip)
      setFades(row)
    }

    row.addEventListener('scroll', measure, { passive: true })
    // Not passive: a wheel that is taken must be kept from the page.
    row.addEventListener('wheel', onWheel, { passive: false })
    row.addEventListener('click', reveal)
    row.addEventListener('focusin', reveal)
    // The row's own width changes (a window, a panel), and so do the chips' when a font arrives.
    const sizes = new ResizeObserver(measure)
    sizes.observe(row)
    document.fonts.addEventListener('loadingdone', measure)
    return () => {
      row.removeEventListener('scroll', measure)
      row.removeEventListener('wheel', onWheel)
      row.removeEventListener('click', reveal)
      row.removeEventListener('focusin', reveal)
      sizes.disconnect()
      document.fonts.removeEventListener('loadingdone', measure)
    }
  }, [])

  const classes = ['ds-filter-chips', className].filter(Boolean).join(' ')
  return (
    // tabIndex -1: some browsers make a box that scrolls a stop of its own for the Tab key.
    // Every chip is one already, so the row is not.
    <div ref={rowRef} className={classes} role="group" aria-label={label} tabIndex={-1}>
      {children}
    </div>
  )
}
