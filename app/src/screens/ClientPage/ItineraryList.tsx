import { useEffect, useId, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent, PointerEvent as ReactPointerEvent } from 'react'
import { Button } from '@ds/components/Button/Button.tsx'
import type { Fact } from '@ds/components/Facts/Facts.tsx'
import { Icon } from '@ds/components/Icon/Icon.tsx'
import { ChangeList } from '@ds/components/ItineraryCard/ChangeList.tsx'
import {
  ItineraryCard,
  ItineraryCardHandle,
  ItineraryCards,
} from '@ds/components/ItineraryCard/ItineraryCard.tsx'
import type { BookingTeam, CostFigure, ItineraryCardProps, Stay } from '@ds/components/ItineraryCard/ItineraryCard.tsx'
import { Menu } from '@ds/components/Menu/Menu.tsx'
import type { MenuItem } from '@ds/components/Menu/Menu.tsx'
import { Tag } from '@ds/components/Tag/Tag.tsx'
import type { Itinerary, Opportunity } from '../../data/types.ts'
import { changeRows } from './changelog.ts'
import { canLead, cardsOf, isInactive, isProposal, proposalsOf } from './changes.ts'
import { cardControlIds, cardId, eyeId, focusFirst, handleId } from './focus.ts'
import { formatDates, formatMoney, formatNightCount } from './format.ts'
import { StatusWord } from './StatusWord.tsx'
import { words } from './words.ts'
import type { LeaveTarget } from './words.ts'

/** The eye switches an itinerary between active and inactive; Duplicate makes a copy. */
export type ItineraryAction = 'toggle-inactive' | 'duplicate'

/** The card that "Go to Itinerary" or "Make This the Lead" in the changelog
    brought into view. It holds keyboard focus and has the ring; when focus
    moves on, it is a card like the others again. */
export type GoneTo = { itineraryId: string }

export type ItineraryListProps = {
  opportunity: Opportunity
  onAction: (itinerary: Itinerary, action: ItineraryAction) => void
  /** An itinerary was moved to another place in the agent's order.
      Place 0 is the top: the itinerary there is the lead. */
  onMove: (itinerary: Itinerary, toIndex: number) => void
  /** The card a button in the changelog went to, if any (spec 005, section 5). */
  goneTo: GoneTo | null
  onLeave: (target: LeaveTarget) => void
}

// How the pointer is read while dragging. These are not design values: they
// say how far the pointer travels before a press counts as a drag, and how
// the middle column scrolls by itself when a card is held near its edge.
const DRAG_START_DISTANCE = 4
const SCROLL_EDGE = 56
const SCROLL_STEP = 14
// The landing place of a dragged proposal that is anywhere but the top: no
// place in the order, it goes back under its parent (spec 002, row 18c).
const BACK_UNDER_PARENT = -1

/** A press on a handle, from the moment the pointer goes down. */
type Gesture = {
  id: string
  /** The card is a proposal: it has one landing place, the top. */
  proposal: boolean
  pointerId: number
  handle: HTMLButtonElement
  startX: number
  startY: number
  /** Where the pointer is now. */
  x: number
  y: number
  /** The card's width, so the lifted bar is never wider than the card. */
  width: number
  /** The pointer has moved far enough for the press to be a drag. */
  started: boolean
}

/** What the page draws while a card is dragged. */
type Drag = {
  id: string
  /** The landing place under the pointer: 0 is above the first card, 1 is
      between the first and the second, and so on. For a proposal it is 0 or
      BACK_UNDER_PARENT. */
  slot: number
  /** Where the pointer is. The lifted bar hangs below and to the right of it. */
  x: number
  y: number
  width: number
}

type CardOptions = {
  /** Its place in the agent's order, from 0. The card at 0 is the lead. */
  index: number
  dimmed: boolean
  landing?: 'before' | 'after'
  /** It has proposals under it: the joining line starts from this card. */
  joins: boolean
}

/** The itineraries of one opportunity as one list of cards (spec 002, as
    simplified on 2026-12-05): the lead at the top, then the options, each
    followed by its proposals. An inactive itinerary is faded where it stands.
    Every card has its picture, and a proposal is a full card of its own
    (rows 10a to 11f, 2026-12-08).
    In a current opportunity with two or more itineraries the cards can be
    moved by their handles; the one at the top is the lead.
    Trial, owner 2026-12-09 (F-39; spec 002, rows 18a to 18c): a proposal has
    a handle too, stands at the same left edge as the other cards, and is
    joined to its parent by a line outside the cards (ClientPage.css, "A
    proposal and its parent"). Its handle takes it to the top only, where it
    becomes the lead; let go anywhere else it stays under its parent. */
export function ItineraryList({ opportunity, onAction, onMove, goneTo, onLeave }: ItineraryListProps) {
  const [drag, setDrag] = useState<Drag | null>(null)
  // What a screen reader is told after a card has moved.
  const [moved, setMoved] = useState('')
  const noteId = useId()

  const rootRef = useRef<HTMLDivElement>(null)
  const liftRef = useRef<HTMLDivElement>(null)
  const gesture = useRef<Gesture | null>(null)
  // The card whose handle takes focus again once the list has been rebuilt.
  const focusAfterMove = useRef<string | null>(null)

  const cards = cardsOf(opportunity)
  // Nothing to move with one itinerary, and nothing is moved in a past
  // opportunity: no handle.
  const canMove = opportunity.group === 'current' && cards.length > 1
  const isDragging = drag !== null

  // ---- Measuring -------------------------------------------------------

  /** The box around a card and its proposals, as it is on screen now. */
  const blockBox = (id: string) => {
    const parts = Array.from(rootRef.current?.querySelectorAll<HTMLElement>(`[data-cp-block="${id}"]`) ?? [])
    if (parts.length === 0) return null
    const first = parts[0].getBoundingClientRect()
    const last = parts[parts.length - 1].getBoundingClientRect()
    return { top: first.top, bottom: last.bottom, width: first.width }
  }

  /** The landing place for a pointer at this height: the number of cards
      whose middle is above it. Read from the screen, in the order drawn. */
  const slotAt = (y: number) => {
    const ids: string[] = []
    rootRef.current?.querySelectorAll<HTMLElement>('[data-cp-block]').forEach((part) => {
      const id = part.dataset.cpBlock
      if (id && !ids.includes(id)) ids.push(id)
    })
    let slot = 0
    for (const id of ids) {
      const box = blockBox(id)
      if (box && y > (box.top + box.bottom) / 2) slot += 1
    }
    return slot
  }

  /** A proposal's one landing place is the top (row 18c). The pointer is
      there while it is above the middle of the first card itself, not of
      that card and its proposals: a proposal of the lead starts below it. */
  const topAt = (y: number) => {
    const first = rootRef.current?.querySelector<HTMLElement>('[data-cp-block]')
    if (!first) return false
    const box = first.getBoundingClientRect()
    return y < (box.top + box.bottom) / 2
  }

  /** The landing place of the card that is being dragged, at this height. */
  const slotFor = (current: Gesture, y: number) => {
    if (!current.proposal) return slotAt(y)
    return topAt(y) ? 0 : BACK_UNDER_PARENT
  }

  // ---- Moving ----------------------------------------------------------

  const move = (itinerary: Itinerary, toIndex: number) => {
    focusAfterMove.current = itinerary.id
    // A proposal that becomes the lead is one more itinerary in the order.
    setMoved(words.movedTo(itinerary.name, toIndex + 1, cards.length + (isProposal(itinerary) ? 1 : 0)))
    onMove(itinerary, toIndex)
  }

  // After a move, focus is put back on the moved card's handle (or its eye,
  // when it has no handle), so it is never left on the page body.
  useEffect(() => {
    const id = focusAfterMove.current
    if (id === null) return
    focusAfterMove.current = null
    focusFirst(cardControlIds(id))
  })

  /** Ends a press on a handle, whether it was dropped or given up. */
  const endGesture = () => {
    const current = gesture.current
    if (!current) return null
    gesture.current = null
    if (current.handle.hasPointerCapture(current.pointerId)) current.handle.releasePointerCapture(current.pointerId)
    setDrag(null)
    return current
  }

  const onHandlePointerDown = (itinerary: Itinerary) => (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (event.button !== 0 || !event.isPrimary || gesture.current) return
    // A proposal is measured with its parent: every card is the same width.
    const box = blockBox(itinerary.parentId ?? itinerary.id)
    if (!box) return
    gesture.current = {
      id: itinerary.id,
      proposal: isProposal(itinerary),
      pointerId: event.pointerId,
      handle: event.currentTarget,
      startX: event.clientX,
      startY: event.clientY,
      x: event.clientX,
      y: event.clientY,
      width: box.width,
      started: false,
    }
    // Every later move and the release come to this handle, wherever the pointer goes.
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const onHandlePointerMove = (event: ReactPointerEvent<HTMLButtonElement>) => {
    const current = gesture.current
    if (!current || event.pointerId !== current.pointerId) return
    current.x = event.clientX
    current.y = event.clientY
    if (!current.started) {
      if (Math.hypot(current.x - current.startX, current.y - current.startY) < DRAG_START_DISTANCE) return
      current.started = true
      setDrag({ id: current.id, slot: slotFor(current, current.y), x: current.x, y: current.y, width: current.width })
      return
    }
    // The lifted bar follows the pointer without the list being drawn again.
    liftRef.current?.style.setProperty('--cp-lift-x', `${current.x}px`)
    liftRef.current?.style.setProperty('--cp-lift-y', `${current.y}px`)
  }

  const onHandlePointerUp = (itinerary: Itinerary) => (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (event.pointerId !== gesture.current?.pointerId) return
    const slot = slotAt(event.clientY)
    const atTop = topAt(event.clientY)
    const ended = endGesture()
    // A press that never became a drag changes nothing.
    if (!ended?.started) return
    // A proposal dropped at the top becomes the lead, unless it is cancelled.
    // Dropped anywhere else it stays under its parent (row 18c).
    if (isProposal(itinerary)) {
      if (atTop && canLead(itinerary)) move(itinerary, 0)
      return
    }
    const from = cards.findIndex((one) => one.id === itinerary.id)
    // Taking the card out of the order shifts every place after it up by one.
    const to = slot > from ? slot - 1 : slot
    // Dropped back where it was: nothing changes, and nothing is said.
    if (from < 0 || to === from) return
    // A cancelled itinerary dropped at the top stays where it was (row 16b).
    if (to === 0 && !canLead(itinerary)) return
    move(itinerary, to)
  }

  /** The drag is given up: the browser took the pointer away. */
  const onHandlePointerLost = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (event.pointerId === gesture.current?.pointerId) endGesture()
  }

  /** The arrow keys move the card one place. At the top or the bottom of the
      order there is nowhere to go, and nothing happens. For a cancelled
      itinerary the second place is as high as it goes: it cannot be moved
      to the top, where it would be the lead (spec 002, row 16b). */
  const onHandleKeyDown = (itinerary: Itinerary, index: number) => (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return
    event.preventDefault()
    if (gesture.current) return
    const to = index + (event.key === 'ArrowUp' ? -1 : 1)
    if (to < 0 || to >= cards.length) return
    if (to === 0 && !canLead(itinerary)) return
    move(itinerary, to)
  }

  /** A proposal's arrow keys (row 18c). It has one move: the up arrow takes
      it to the top, where it becomes the lead, unless it is cancelled. The
      down arrow has nowhere to take it. */
  const onProposalKeyDown = (proposal: Itinerary) => (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return
    event.preventDefault()
    if (gesture.current) return
    if (event.key === 'ArrowUp' && canLead(proposal)) move(proposal, 0)
  }

  // While a card is dragged: Esc gives the drag up; the middle column scrolls
  // by itself when the card is held near its top or bottom edge; and the
  // landing place is read again on every frame, so it stays true while the
  // column scrolls under a still pointer.
  useEffect(() => {
    if (!isDragging) return

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      endGesture()
    }
    window.addEventListener('keydown', onKeyDown)

    const scroller = rootRef.current?.closest<HTMLElement>('[data-cp-scroll]') ?? null
    let frame = 0
    const tick = () => {
      const current = gesture.current
      if (current?.started) {
        if (scroller) {
          const box = scroller.getBoundingClientRect()
          const fromTop = current.y - box.top
          const fromBottom = box.bottom - current.y
          if (fromTop < SCROLL_EDGE) scroller.scrollTop -= Math.ceil(SCROLL_STEP * (1 - Math.max(fromTop, 0) / SCROLL_EDGE))
          else if (fromBottom < SCROLL_EDGE) {
            scroller.scrollTop += Math.ceil(SCROLL_STEP * (1 - Math.max(fromBottom, 0) / SCROLL_EDGE))
          }
        }
        const slot = slotFor(current, current.y)
        const { x, y } = current
        setDrag((before) => (before && before.slot !== slot ? { ...before, slot, x, y } : before))
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      cancelAnimationFrame(frame)
    }
    // Only the start and the end of a drag set this up and take it down. What
    // runs inside reads the screen and the press, never a value drawn earlier.
  }, [isDragging])

  // The landing place that is drawn. The two places beside the dragged card
  // both mean "back where it was": no line is drawn for them, because the
  // dimmed card already shows where it would land. Nor is one drawn at the
  // top while a cancelled itinerary is dragged: it cannot land there (row 16b).
  // A dragged proposal has no place in the order: anywhere but the top it
  // goes back under its parent, and no line is drawn for that either.
  const draggedIndex = drag ? cards.findIndex((one) => one.id === drag.id) : -1
  const dragged = drag ? opportunity.itineraries.find((one) => one.id === drag.id) : undefined
  const draggedProposal = dragged !== undefined && isProposal(dragged)
  const landsBack =
    drag !== null && (draggedProposal ? drag.slot !== 0 : drag.slot === draggedIndex || drag.slot === draggedIndex + 1)
  const landsAsLead = drag?.slot === 0 && dragged !== undefined && !canLead(dragged)
  const landingSlot = drag && !landsBack && !landsAsLead ? drag.slot : null

  // ---- A card ----------------------------------------------------------

  const copyToBuilder: MenuItem = { id: 'copy-to-builder', label: words.menuCopyToBuilder }

  /** Spec 002, "Menus now". Make This the Lead is for an option that can
      lead: not in a past opportunity, and not a cancelled itinerary (UX
      round 1, 2026-12-08, row 2c). Its handle cannot take it to the top
      either (row 16b). */
  const menuOf = (itinerary: Itinerary, index: number): MenuItem[] => {
    const copies: MenuItem[] = [{ id: 'duplicate', label: words.menuDuplicate }, copyToBuilder]
    const offered = index > 0 && opportunity.group === 'current' && canLead(itinerary)
    return offered ? [{ id: 'make-lead', label: words.menuMakeLead }, ...copies] : copies
  }

  const onMenu = (itinerary: Itinerary) => (id: string) => {
    if (id === 'copy-to-builder') onLeave('copy-to-builder')
    // The same change as dragging the card to the top (spec 002).
    else if (id === 'make-lead') move(itinerary, 0)
    else if (id === 'duplicate') onAction(itinerary, 'duplicate')
  }

  /** Edit: a round icon button like the eye and the three dots. Its name,
      heard and shown on hover, says which itinerary. */
  const editItinerary = (itinerary: Itinerary) => (
    <Button variant="icon" aria-label={words.editItinerary(itinerary.name)} onClick={() => onLeave('edit-itinerary')}>
      <Icon name="edit" />
    </Button>
  )

  /** The eye: between the status and Edit Itinerary, on every card. Its name
      says which way it goes. A proposal's eye changes only the proposal. A
      cancelled itinerary cannot be made active: its eye is unavailable, and
      says why to a screen reader. */
  const eye = (itinerary: Itinerary) => {
    const inactive = isInactive(itinerary)
    const cancelled = itinerary.status === 'Cancelled'
    const reasonId = `${noteId}-${itinerary.id}`
    return (
      <>
        <Button
          variant="icon"
          id={eyeId(itinerary.id)}
          aria-label={inactive ? words.makeActive(itinerary.name) : words.makeInactive(itinerary.name)}
          aria-describedby={cancelled ? reasonId : undefined}
          unavailable={cancelled}
          onClick={() => onAction(itinerary, 'toggle-inactive')}
        >
          <Icon name={inactive ? 'view-off' : 'view'} />
        </Button>
        {cancelled ? (
          <span className="cp-hidden" id={reasonId}>
            {words.eyeCancelled}
          </span>
        ) : null}
      </>
    )
  }

  /** The one figure in the heading row of a folded Cost Summary (spec 004,
      row 1f; decision 2026-12-10): Invoiced once the itinerary has an
      invoiced amount, Sell Price until then. An invoiced amount of 0 counts
      as none. With no sell price either there is no figure, and the row
      reads "Cost Summary" alone. Each is one of the four lines the opened
      summary shows, written the same way, so folded and open agree. */
  const costFigureOf = (itinerary: Itinerary): CostFigure | undefined => {
    if (itinerary.invoiced > 0) return { label: words.invoiced, value: formatMoney(itinerary.invoiced) }
    if (itinerary.sellPrice > 0) return { label: words.sellPrice, value: formatMoney(itinerary.sellPrice) }
    return undefined
  }

  /** The Booking Team line of a card, under its stays (spec 004, section 5).
      With names, the names and nothing after them. With no one on the team
      the line still shows, as "None yet", with Edit after it: a placeholder,
      like Edit Itinerary. The card draws the line, and sets "None yet" muted. */
  const bookingTeamOf = (itinerary: Itinerary): BookingTeam => {
    if (itinerary.bookingTeam.length > 0) {
      return { label: words.bookingTeam, names: itinerary.bookingTeam.join(words.listJoin) }
    }
    return {
      label: words.bookingTeam,
      noneWords: words.noneYet,
      action: (
        <Button
          variant="text"
          aria-label={words.editBookingTeam(itinerary.name)}
          onClick={() => onLeave('edit-booking-team')}
        >
          {words.edit}
        </Button>
      ),
    }
  }

  /** What every card shows of its own itinerary, lead, option and proposal
      alike: its picture with its Booking Reference on it, dates with nights,
      travelers, stays, Booking Team, status, the folding costs, and whether
      it is inactive. A proposal's are its own, not its parent's. No card
      shows an Assigned Agent: the client's, in the client header, stands for
      all of the itineraries (spec 004, section 5). */
  const shownOf = (itinerary: Itinerary) => {
    // A stay that failed to book has no chip (spec 004, section 6): the card
    // draws its name lighter with a warning icon after it, and a screen
    // reader hears the words after the name.
    const stays: Stay[] = itinerary.stays.map((name) =>
      itinerary.staysNotConfirmed?.includes(name) ? { name, notConfirmed: words.notConfirmed } : { name },
    )

    const costs: Fact[] = [
      { label: words.supplierCost, value: formatMoney(itinerary.supplierCost) },
      { label: words.myMargin, value: formatMoney(itinerary.margin) },
      { label: words.sellPrice, value: formatMoney(itinerary.sellPrice) },
      { label: words.invoiced, value: formatMoney(itinerary.invoiced) },
    ]

    return {
      level: 3,
      name: itinerary.name,
      // Decorative: the name is beside it, so the picture has no words of its own.
      photo: itinerary.photo ? <img src={itinerary.photo} alt="" /> : undefined,
      // The Booking Reference, a chip on the top right corner of the picture
      // (spec 004, row 1b). A proposal shows its own; a fresh copy has none,
      // and so no chip. The card places it and does not draw it on a card
      // with no picture. The words "Booking Reference" are not seen; a screen
      // reader hears them before the reference.
      // PROVISIONAL: the chip's look waits for the client's screenshot of the
      // builder's card (open item O-99). Until then it is the design system's
      // Tag/Outline, unchanged.
      photoChip: itinerary.bookingReference ? <Tag variant="outline">{itinerary.bookingReference}</Tag> : undefined,
      photoChipLabel: itinerary.bookingReference ? words.bookingReference : undefined,
      // The dates, then the nights on the same line (spec 004, row 1c).
      dates: `${formatDates(itinerary.start, itinerary.end)}${words.datesJoin}${formatNightCount(itinerary.nights)}`,
      // On a line of their own under the dates (spec 004, row 1d).
      travelers: itinerary.travelers,
      stays: stays.length > 0 ? stays : undefined,
      bookingTeam: bookingTeamOf(itinerary),
      status: <StatusWord itinerary={itinerary} />,
      inactive: isInactive(itinerary),
      // Not on a cancelled card: its status says so.
      inactiveLabel: itinerary.status === 'Cancelled' ? undefined : words.inactive,
      // No `facts`: the facts box is off the card (spec 004, section 5).
      costTitle: words.costSummary,
      costs,
      // The Cost Summary folds, and starts folded on every card; the card
      // keeps each one's state (spec 004, row 1f).
      costFolds: true,
      costFigure: costFigureOf(itinerary),
    } satisfies Partial<ItineraryCardProps>
  }

  /** The handle of a card: the same one on a lead, an option and a proposal.
      Only what the arrow keys do differs: a lead or an option is given its
      place in the order (`index`), a proposal has none. */
  const handleOf = (itinerary: Itinerary, index?: number) => (
    <ItineraryCardHandle
      id={handleId(itinerary.id)}
      label={words.handle(itinerary.name)}
      title={words.handleTitle}
      onPointerDown={onHandlePointerDown(itinerary)}
      onPointerMove={onHandlePointerMove}
      onPointerUp={onHandlePointerUp(itinerary)}
      onPointerCancel={onHandlePointerLost}
      onLostPointerCapture={onHandlePointerLost}
      onKeyDown={index === undefined ? onProposalKeyDown(itinerary) : onHandleKeyDown(itinerary, index)}
    />
  )

  /** A lead or an option card. With proposals under it, the joining line
      starts from its left side (`joins`). */
  const fullCard = (itinerary: Itinerary, { index, dimmed, landing, joins }: CardOptions) => {
    const handle = canMove ? handleOf(itinerary, index) : undefined

    return (
      <ItineraryCard
        {...shownOf(itinerary)}
        className={joins ? 'cp-join cp-join--from' : undefined}
        variant={index === 0 ? 'lead' : 'option'}
        tags={index === 0 ? <Tag variant="solid">{words.tagLead}</Tag> : undefined}
        handle={handle}
        state={dimmed ? 'dragging' : undefined}
        landing={landing}
        landingLabel={index === 0 ? words.dropToLead : undefined}
        actions={
          <>
            {eye(itinerary)}
            {editItinerary(itinerary)}
            <Menu
              kind="actions"
              trigger="icon"
              align="end"
              label={<Icon name="more" />}
              ariaLabel={words.moreActionsFor(itinerary.name)}
              items={menuOf(itinerary, index)}
              onSelect={onMenu(itinerary)}
            />
          </>
        }
      />
    )
  }

  /** A proposal: a full card of its own under its parent, with the same
      things an option shows, each its own value, and its own eye. It adds
      the Proposal tag and, at its foot, what it changes from its parent,
      worked out from the two itineraries so the table always agrees with the
      card above it. Its parent's eye does not fade it.
      Trial, owner 2026-12-09 (F-39; spec 002, rows 18a and 18b): it is drawn
      as the card's Option variant, because the card draws a handle strip on
      Lead and Option only. That gives it the strip and the handle, the same
      left edge and the full width, and takes away the Proposal variant's
      indent and bent tail. The small gap above it and the line to its parent
      are the page's (the `cp-join` classes, in ClientPage.css). In a past
      opportunity it has no handle, like every card there. Move this into
      ItineraryCard once the owner confirms the look. */
  const proposalCard = (
    proposal: Itinerary,
    parent: Itinerary,
    how: { dimmed: boolean; landing?: 'after'; joinsOn: boolean },
  ) => (
    <ItineraryCard
      {...shownOf(proposal)}
      className={[
        'cp-join cp-join--to',
        how.joinsOn ? 'cp-join--on' : null,
        isInactive(proposal) ? 'cp-join--faded' : null,
      ]
        .filter(Boolean)
        .join(' ')}
      variant="option"
      tags={<Tag variant="outline">{words.tagProposal}</Tag>}
      handle={opportunity.group === 'current' ? handleOf(proposal) : undefined}
      changes={
        <ChangeList
          title={words.changesFrom(parent.name)}
          // A proposal is a branch of its parent (spec 004, section 3b).
          icon="branch"
          rows={changeRows(parent, proposal)}
          wasWord={words.changeWas}
          nowWord={words.changeNow}
        />
      }
      state={how.dimmed ? 'dragging' : undefined}
      landing={how.landing}
      actions={
        <>
          {eye(proposal)}
          {editItinerary(proposal)}
          <Menu
            kind="actions"
            trigger="icon"
            align="end"
            label={<Icon name="more" />}
            ariaLabel={words.moreActionsFor(proposal.name)}
            items={[copyToBuilder]}
            onSelect={onMenu(proposal)}
          />
        </>
      }
    />
  )

  /** What every card's list item has so the changelog can go to it. The one
      gone to can hold focus, and has the itinerary's name for a screen reader. */
  const placeOf = (itinerary: Itinerary) => ({
    id: cardId(itinerary.id),
    ...(goneTo?.itineraryId === itinerary.id
      ? { tabIndex: -1, 'aria-label': itinerary.name, 'data-cp-gone': '' }
      : null),
  })

  /** An itinerary and the proposals under it, one list item each. They go
      everywhere together, up and down the order. */
  const block = (itinerary: Itinerary, index: number) => {
    const proposals = proposalsOf(opportunity, itinerary.id)
    // Dragged by its own handle, a card takes its proposals with it; a
    // proposal dragged by its own goes alone.
    const dimmed = drag?.id === itinerary.id
    // The landing place after the very last card is drawn under the last
    // thing in the order: the last card's last proposal, when it has one.
    const landsAfter = landingSlot === cards.length && index === cards.length - 1
    return [
      <li key={itinerary.id} data-cp-block={itinerary.id} {...placeOf(itinerary)}>
        {fullCard(itinerary, {
          index,
          dimmed,
          landing: landingSlot === index ? 'before' : landsAfter && proposals.length === 0 ? 'after' : undefined,
          joins: proposals.length > 0,
        })}
      </li>,
      ...proposals.map((proposal, at) => (
        <li key={proposal.id} data-cp-block={itinerary.id} {...placeOf(proposal)}>
          {proposalCard(proposal, itinerary, {
            dimmed: dimmed || drag?.id === proposal.id,
            landing: landsAfter && at === proposals.length - 1 ? 'after' : undefined,
            joinsOn: at < proposals.length - 1,
          })}
        </li>
      )),
    ]
  }

  return (
    <div className="cp-itins" ref={rootRef} data-dragging={isDragging ? '' : undefined}>
      <ItineraryCards label={opportunity.name}>{cards.map((itinerary, index) => block(itinerary, index))}</ItineraryCards>

      {/* Where a moved card has landed, in words, for a screen reader. */}
      <p className="cp-hidden" aria-live="polite" aria-atomic="true">
        {moved}
      </p>

      {/* The bar that follows the pointer while a card is dragged: the
          card's name row only, below and to the right of the pointer, so it
          never hides the landing line under the pointer. It is only looked
          at: nothing in it can be pressed or reached. The pointer's place
          and the card's width are measured from the screen; they are not
          design values. */}
      {drag && dragged ? (
        <div
          className="cp-lift"
          ref={liftRef}
          inert
          style={
            {
              '--cp-lift-x': `${drag.x}px`,
              '--cp-lift-y': `${drag.y}px`,
              '--cp-lift-width': `${drag.width}px`,
            } as CSSProperties
          }
        >
          <ItineraryCard
            variant={draggedIndex === 0 ? 'lead' : 'option'}
            level={3}
            name={dragged.name}
            tags={
              draggedIndex === 0 ? (
                <Tag variant="solid">{words.tagLead}</Tag>
              ) : draggedProposal ? (
                <Tag variant="outline">{words.tagProposal}</Tag>
              ) : undefined
            }
            status={<StatusWord itinerary={dragged} />}
            inactive={isInactive(dragged)}
            state="lifted"
          />
        </div>
      ) : null}
    </div>
  )
}
