import { useEffect, useId, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent, PointerEvent as ReactPointerEvent } from 'react'
import { Banner } from '@ds/components/Banner/Banner.tsx'
import { Button } from '@ds/components/Button/Button.tsx'
import type { Fact } from '@ds/components/Facts/Facts.tsx'
import { Icon } from '@ds/components/Icon/Icon.tsx'
import {
  ItineraryCard,
  ItineraryCardHandle,
  ItineraryCards,
} from '@ds/components/ItineraryCard/ItineraryCard.tsx'
import type { BookingTeam, CostFigure, ItineraryCardProps, Stay } from '@ds/components/ItineraryCard/ItineraryCard.tsx'
import { ProposalFoot } from '@ds/components/ItineraryCard/ProposalFoot.tsx'
import { ProposalList } from '@ds/components/ItineraryCard/ProposalList.tsx'
import type { ProposalListGroup, ProposalListItem } from '@ds/components/ItineraryCard/ProposalList.tsx'
import { Menu } from '@ds/components/Menu/Menu.tsx'
import type { MenuItem } from '@ds/components/Menu/Menu.tsx'
import { Tag } from '@ds/components/Tag/Tag.tsx'
import type { Itinerary, Opportunity } from '../../data/types.ts'
import { changedInShort, changeRows, conflictsOf, doubleBookingsOf } from './changelog.ts'
import {
  canLead,
  canMarkConfirmed,
  canMoveTo,
  isInactive,
  isOpenProposal,
  isProposal,
  leadOf,
  openProposalCountOf,
  originalOf,
  proposalsOf,
} from './changes.ts'
import { cardControlIds, cardId, CHANGELOG_PANEL_ID, eyeId, focusFirst, handleId } from './focus.ts'
import { formatDates, formatMoney, formatNightCount } from './format.ts'
import { StatusWord } from './StatusWord.tsx'
import { words } from './words.ts'
import type { LeaveTarget } from './words.ts'

/** What a card's own controls ask the page to do. The eye switches an
    itinerary between active and inactive; Duplicate makes a copy; Promote to
    Lead and Mark as Confirmed are in its menu (spec 006, section 8). */
export type ItineraryAction = 'toggle-inactive' | 'duplicate' | 'make-lead' | 'mark-confirmed'

/** The card the page went to: from the changelog, from "Go to Original",
    from an original's list of proposals, or from the lead's name above the
    list (spec 005, section 5; spec 006, section 7). It holds keyboard focus
    and has the ring; when focus moves on, it is a card like the others again. */
export type GoneTo = { itineraryId: string }

export type ItineraryListProps = {
  opportunity: Opportunity
  onAction: (itinerary: Itinerary, action: ItineraryAction) => void
  /** A card was moved to another place in the agent's order. Place 0 is the
      top: the card there is the favorite. */
  onMove: (itinerary: Itinerary, toIndex: number) => void
  /** Go to a card of this list: the page scrolls to it, outlines it and
      gives it keyboard focus (spec 006, section 7). */
  onGoTo: (itineraryId: string) => void
  /** Go to an entry of the changelog, by its place in the log: the one that
      asks about a double booking (spec 009, 6b). */
  onGoToEntry: (eventIndex: number) => void
  /** The card the page went to, if any. */
  goneTo: GoneTo | null
  onLeave: (target: LeaveTarget) => void
}

// How the pointer is read while dragging. These are not design values: they
// say how far the pointer travels before a press counts as a drag, and how
// the middle column scrolls by itself when a card is held near its edge.
const DRAG_START_DISTANCE = 4
const SCROLL_EDGE = 56
const SCROLL_STEP = 14

/** A name for a screen reader, made from words that are also seen: the word
    joiner (U+2060) that keeps a sign with its amount on screen is left out,
    so it is not read out or copied (spec 006, Revision 1, row R5). */
const spoken = (text: string) => text.replaceAll('\u2060', '')

// The join before the double booking in the line above the list, in the two
// pieces that line sets it in (spec 009, row 6h). `summaryJoin` is a space
// that does not break, the dot, and a space where the line may break. The
// room is all of it up to and with the dot; the break is the space after
// it; the dot alone is what the break draws while it has its width. Read in
// that order the pieces are `summaryJoin`, letter for letter.
const JOIN_ROOM = words.summaryJoin.trimEnd()
const JOIN_BREAK = words.summaryJoin.slice(JOIN_ROOM.length)
const JOIN_DOT = words.summaryJoin.trim()

/** A press on a handle, from the moment the pointer goes down. */
type Gesture = {
  id: string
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
      between the first and the second, and so on. */
  slot: number
  /** Where the pointer is. The lifted bar hangs below and to the right of it. */
  x: number
  y: number
  width: number
}

/** The itineraries of one opportunity as one list of cards, in the agent's
    order, proposals included (spec 006, linked proposals, Version A).
    The top card is the favorite, the one the client sees first. The lead can
    be any card: it has the Lead tag and the dark green strip wherever it
    stands, and only Promote to Lead changes it. A proposal is a card like
    any other and stands where the agent put it; it and its original name
    each other at their foot, and each foot goes to the other card.
    A line above the cards names the favorite, the lead and the open proposals,
    and a double booking that waits to be settled.
    An inactive itinerary is faded where it stands.
    In a current opportunity with two or more itineraries every card can be
    moved, alone: by dragging its handle, by the arrow keys on the handle, or
    from its menu. A move changes the order and nothing else. */
export function ItineraryList({ opportunity, onAction, onMove, onGoTo, onGoToEntry, goneTo, onLeave }: ItineraryListProps) {
  const [drag, setDrag] = useState<Drag | null>(null)
  // What a screen reader is told after a card has moved.
  const [moved, setMoved] = useState('')
  // How many times each proposal was gone to from its original's list. A
  // proposal's foot opens its rows of what changed at each new count (spec
  // 006, row 7b). Going to it any other way opens nothing.
  const [wentFromList, setWentFromList] = useState<Record<string, number>>({})
  const noteId = useId()

  const rootRef = useRef<HTMLDivElement>(null)
  const liftRef = useRef<HTMLDivElement>(null)
  const gesture = useRef<Gesture | null>(null)
  // The card whose handle takes focus again once the list has been rebuilt.
  const focusAfterMove = useRef<string | null>(null)

  const cards = opportunity.itineraries
  const isCurrent = opportunity.group === 'current'
  // Nothing to move with one itinerary, and nothing is moved in a past
  // opportunity: no handle (spec 006, row 1e).
  const canMove = isCurrent && cards.length > 1
  const isDragging = drag !== null

  const lead = leadOf(opportunity)
  const openProposalCount = openProposalCountOf(opportunity)
  // The itineraries confirmed for the same dates as another confirmed one,
  // each with the ones it clashes with (spec 008, section 10).
  const conflicts = conflictsOf(opportunity)
  // The double bookings that wait to be settled, the newest first, as the
  // changelog's to-do has them (spec 009, 6c), and what the line above the
  // list says of them: one is named by its card's own title; two or more
  // separate ones are counted (6d).
  const doubleBookings = doubleBookingsOf(opportunity)
  const conflictWords =
    doubleBookings.length === 1
      ? words.logSameDates(doubleBookings[0].count)
      : words.dateConflicts(doubleBookings.length)
  // In that line the double booking stands right after the lead's name when
  // there is a lead and no open proposal to name between the two.
  const conflictFollowsLead = lead !== undefined && openProposalCount === 0 && doubleBookings.length > 0

  // ---- Measuring -------------------------------------------------------

  /** A card's box, as it is on screen now. */
  const cardBox = (id: string) =>
    rootRef.current?.querySelector<HTMLElement>(`[data-cp-block="${id}"]`)?.getBoundingClientRect() ?? null

  /** The landing place for a pointer at this height: the number of cards
      whose middle is above it. Read from the screen, in the order drawn. */
  const slotAt = (y: number) => {
    let slot = 0
    rootRef.current?.querySelectorAll<HTMLElement>('[data-cp-block]').forEach((card) => {
      const box = card.getBoundingClientRect()
      if (y > (box.top + box.bottom) / 2) slot += 1
    })
    return slot
  }

  /** The place in the order a card would take, dropped at a landing place.
      Taking the card out of the order shifts every place after it up by one. */
  const placeFor = (from: number, slot: number) => (slot > from ? slot - 1 : slot)

  // ---- Moving ----------------------------------------------------------

  /** Moves a card to a place, if the move can be made (spec 006, row 1d:
      never one that would leave a cancelled card at the top). */
  const move = (itinerary: Itinerary, toIndex: number) => {
    if (!canMoveTo(opportunity, itinerary.id, toIndex)) return
    focusAfterMove.current = itinerary.id
    setMoved(words.movedTo(itinerary.name, toIndex + 1, cards.length))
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
    const box = cardBox(itinerary.id)
    if (!box) return
    gesture.current = {
      id: itinerary.id,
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
      setDrag({ id: current.id, slot: slotAt(current.y), x: current.x, y: current.y, width: current.width })
      return
    }
    // The lifted bar follows the pointer without the list being drawn again.
    liftRef.current?.style.setProperty('--cp-lift-x', `${current.x}px`)
    liftRef.current?.style.setProperty('--cp-lift-y', `${current.y}px`)
  }

  const onHandlePointerUp = (itinerary: Itinerary, index: number) => (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (event.pointerId !== gesture.current?.pointerId) return
    const slot = slotAt(event.clientY)
    const ended = endGesture()
    // A press that never became a drag changes nothing.
    if (!ended?.started) return
    // Dropped back where it was, or where it cannot land (row 1d): nothing
    // changes, and nothing is said.
    move(itinerary, placeFor(index, slot))
  }

  /** The drag is given up: the browser took the pointer away. */
  const onHandlePointerLost = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (event.pointerId === gesture.current?.pointerId) endGesture()
  }

  /** The arrow keys move the card one place. At the top or the bottom of the
      order there is nowhere to go, and nothing happens. Nor does a move that
      would leave a cancelled card at the top (spec 006, row 1d). */
  const onHandleKeyDown = (itinerary: Itinerary, index: number) => (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return
    event.preventDefault()
    if (gesture.current) return
    const to = index + (event.key === 'ArrowUp' ? -1 : 1)
    if (to < 0 || to >= cards.length) return
    move(itinerary, to)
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
        const slot = slotAt(current.y)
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
  // dimmed card already shows where it would land. Nor is one drawn where the
  // card cannot land: a place that would leave a cancelled card at the top
  // (spec 006, row 1d).
  const draggedIndex = drag ? cards.findIndex((one) => one.id === drag.id) : -1
  const dragged = draggedIndex >= 0 ? cards[draggedIndex] : undefined
  const landingSlot =
    drag && dragged && canMoveTo(opportunity, dragged.id, placeFor(draggedIndex, drag.slot)) ? drag.slot : null

  // ---- Going to a card (spec 006, section 7) -----------------------------

  /** A proposal in its original's list was pressed: the page goes to the
      proposal's card, and its rows of what changed open (row 7b). */
  const goToListed = (proposalId: string) => {
    setWentFromList((before) => ({ ...before, [proposalId]: (before[proposalId] ?? 0) + 1 }))
    onGoTo(proposalId)
  }

  /** Where another card is from the card at this place: above it or below
      it. Worked out from the order each time the list is drawn, so it is
      right after every move. */
  const whereFrom = (index: number, other: Itinerary) => {
    const above = cards.indexOf(other) < index
    return { direction: above ? ('up' as const) : ('down' as const), word: above ? words.above : words.below }
  }

  // ---- A card ----------------------------------------------------------

  /** A card's three dots: in this order, only the items that apply to the
      card (spec 006, section 8).
      Mark as Confirmed is for a proposal that is not Confirmed or Cancelled.
      Promote to Lead is for any card that is not the lead and not
      cancelled, a proposal included; not in a past opportunity, as before
      (spec 002, "Menus now").
      The three move items are for a current opportunity, and each is there
      only when its move can be made: not at the end of the order it moves
      toward, and never a move that would leave a cancelled card at the top
      (row 1d). So a cancelled card has no Move to Top, and the top card has
      no Move Down while the card under it is cancelled.
      Duplicate Itinerary is not on a proposal, as before. */
  const menuOf = (itinerary: Itinerary, index: number): MenuItem[] => {
    const items: MenuItem[] = []
    if (canMarkConfirmed(itinerary)) items.push({ id: 'mark-confirmed', label: words.menuMarkConfirmed })
    if (isCurrent && itinerary.id !== opportunity.leadId && canLead(itinerary)) {
      items.push({ id: 'make-lead', label: words.menuMakeLead })
    }
    if (isCurrent) {
      if (canMoveTo(opportunity, itinerary.id, 0)) items.push({ id: 'move-top', label: words.menuMoveTop })
      if (index > 0 && canMoveTo(opportunity, itinerary.id, index - 1)) {
        items.push({ id: 'move-up', label: words.menuMoveUp })
      }
      if (index < cards.length - 1 && canMoveTo(opportunity, itinerary.id, index + 1)) {
        items.push({ id: 'move-down', label: words.menuMoveDown })
      }
    }
    if (!isProposal(itinerary)) items.push({ id: 'duplicate', label: words.menuDuplicate })
    items.push({ id: 'copy-to-builder', label: words.menuCopyToBuilder })
    return items
  }

  /** Move Up and Move Down do what dragging the card one place does; Move to
      Top what dragging it to the top does (spec 006, section 8). */
  const onMenu = (itinerary: Itinerary, index: number) => (id: string) => {
    if (id === 'copy-to-builder') onLeave('copy-to-builder')
    else if (id === 'mark-confirmed') onAction(itinerary, 'mark-confirmed')
    else if (id === 'make-lead') onAction(itinerary, 'make-lead')
    else if (id === 'move-top') move(itinerary, 0)
    else if (id === 'move-up') move(itinerary, index - 1)
    else if (id === 'move-down') move(itinerary, index + 1)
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
      // Tag/Outline, which since 2026-12-23 is the Sand chip (owner; spec 010).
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

  /** The handle of a card: the same one on every card. */
  const handleOf = (itinerary: Itinerary, index: number) => (
    <ItineraryCardHandle
      id={handleId(itinerary.id)}
      label={words.handle(itinerary.name)}
      title={words.handleTitle}
      onPointerDown={onHandlePointerDown(itinerary)}
      onPointerMove={onHandlePointerMove}
      onPointerUp={onHandlePointerUp(itinerary, index)}
      onPointerCancel={onHandlePointerLost}
      onLostPointerCapture={onHandlePointerLost}
      onKeyDown={onHandleKeyDown(itinerary, index)}
    />
  )

  /** The proposal of this itinerary that took its place: one that is the
      lead and is Confirmed (spec 006, row 5d). None for any other itinerary. */
  const replacementOf = (itinerary: Itinerary) =>
    lead !== undefined && lead.parentId === itinerary.id && lead.status === 'Confirmed' ? lead : undefined

  /** The tags after a card's name. What the card is comes first, where it
      stands last, as the design file draws them: "Lead" on the lead,
      wherever it is; "Proposal" on a proposal, unless it is the lead (row
      4a); "Replaced by 881221" on an original whose proposal is the lead and
      Confirmed (row 5d), with the proposal's name when it has no Booking
      Reference; and "Favorite", the Tag/Favorite with its star, on the top
      card (row 2a; Revision 2, row R9). */
  const tagsOf = (itinerary: Itinerary, index: number) => {
    const isLead = itinerary.id === opportunity.leadId
    const replacement = replacementOf(itinerary)
    const tags = [
      isLead ? (
        <Tag key="lead" variant="solid">
          {words.tagLead}
        </Tag>
      ) : null,
      !isLead && isProposal(itinerary) ? (
        <Tag key="proposal" variant="outline">
          {words.tagProposal}
        </Tag>
      ) : null,
      replacement ? (
        <Tag key="replaced" variant="outline">
          {words.replacedBy(replacement.bookingReference ?? replacement.name)}
        </Tag>
      ) : null,
      index === 0 ? (
        <Tag key="favorite" variant="favorite" icon="tabler-star">
          {words.tagFavorite}
        </Tag>
      ) : null,
    ].filter((tag) => tag !== null)
    // With none, the card draws no room for tags.
    return tags.length > 0 ? tags : undefined
  }

  /** The words for a card in conflict: "Confirmed for the same dates as
      Japan for Christmas". None for a card that is not. */
  const conflictWordsOf = (itinerary: Itinerary) => {
    const clashing = conflicts.get(itinerary.id)
    return clashing ? words.conflictWith(clashing.map((one) => one.name)) : undefined
  }

  /** A small picture in a foot. Decorative: the itinerary's name is beside it. */
  const smallPhotoOf = (itinerary: Itinerary) => (itinerary.photo ? <img src={itinerary.photo} alt="" /> : undefined)

  /** A proposal's foot (spec 006, rows 4b to 4d): one row. On the left, the
      way to its original: "Proposal for", or "Made from" once the proposal
      is the lead, then the original's picture, name and Booking Reference,
      its state when it is cancelled or inactive, and "Go to Original" with
      an arrow to where the original stands. On the right, what changed in a
      few words, which opens the before-and-after rows: the same rows as
      before, worked out from the two itineraries. It starts closed and keeps
      its own state. It takes the place of the "Changes from" heading the
      card had (row 4e). */
  const proposalFoot = (proposal: Itinerary, original: Itinerary, index: number) => {
    const where = whereFrom(index, original)
    const changed = changedInShort(original, proposal)
    const state = original.status === 'Cancelled' ? words.cancelled : isInactive(original) ? words.inactive : undefined
    const relation = proposal.id === opportunity.leadId ? words.madeFrom : words.proposalFor
    // The link's name for a screen reader starts with the words seen on it (Revision 1, row R4).
    const seen = [relation, original.name, original.bookingReference, state].filter(Boolean).join(' ')
    return (
      <ProposalFoot
        relation={relation}
        originalPhoto={smallPhotoOf(original)}
        originalName={original.name}
        originalReference={original.bookingReference}
        originalState={state}
        goToWords={words.goToOriginal}
        direction={where.direction}
        onGoTo={() => onGoTo(original.id)}
        goToLabel={spoken(words.goToOriginalFor(seen, words.goToOriginal, where.word))}
        summary={`${changed.nights}${words.changedJoin}${changed.price}`}
        summaryNote={words.onPrice(formatMoney(original.sellPrice))}
        showLabel={words.showChanged}
        hideLabel={words.hideChanged}
        rows={changeRows(original, proposal)}
        wasWord={words.changeWas}
        nowWord={words.changeNow}
        openRequest={wentFromList[proposal.id]}
      />
    )
  }

  /** One proposal in its original's list (row 5b): its picture, its name,
      and under it its status, Booking Reference, nights and price against
      the original, then an arrow to where it stands. A proposal made
      inactive reads "Inactive" where its status would be, so the line says
      why it is not counted as open (row 5e); one the client has confirmed
      reads "Confirmed", which says the same (spec 008, 11d). */
  const listedProposal = (proposal: Itinerary, original: Itinerary, index: number): ProposalListItem => {
    const where = whereFrom(index, proposal)
    const changed = changedInShort(original, proposal)
    const status = isInactive(proposal) && proposal.status !== 'Cancelled' ? words.inactive : proposal.status
    const line = [status, proposal.bookingReference, changed.nights, changed.price].filter(Boolean).join(words.proposalJoin)
    return {
      id: proposal.id,
      photo: smallPhotoOf(proposal),
      name: proposal.name,
      detail: line,
      direction: where.direction,
      // For a screen reader: the name and the line that are seen, then where
      // the proposal is (Revision 1, rows R4 and R5).
      label: spoken(words.listedProposalFor(proposal.name, line, where.word)),
    }
  }

  /** An original's foot (spec 006, rows 5a to 5f): its proposals, each a
      button that goes to that card, in the order they stand in the list.
      First the ones that are not the lead, under the count of the open ones:
      "2 open proposals", or "No open proposals" when every one is confirmed,
      cancelled or inactive. Then the one that is the lead, under a heading of its own:
      "1 accepted, now the lead" when it is Confirmed, "Now the lead" when it
      is not. An itinerary with no proposals has no foot. */
  const originalFoot = (original: Itinerary, index: number) => {
    const proposals = proposalsOf(opportunity, original.id)
    if (proposals.length === 0) return undefined
    const others = proposals.filter((proposal) => proposal.id !== opportunity.leadId)
    const nowLead = proposals.find((proposal) => proposal.id === opportunity.leadId)
    const open = others.filter((proposal) => isOpenProposal(opportunity, proposal)).length
    const groups: ProposalListGroup[] = []
    if (others.length > 0) {
      groups.push({
        heading: open > 0 ? words.openProposals(open) : words.noOpenProposals,
        items: others.map((proposal) => listedProposal(proposal, original, index)),
      })
    }
    if (nowLead) {
      groups.push({
        heading: nowLead.status === 'Confirmed' ? words.acceptedNowLead : words.nowTheLead,
        items: [listedProposal(nowLead, original, index)],
      })
    }
    return <ProposalList groups={groups} onGoTo={goToListed} />
  }

  /** What joins a card to another: a proposal names its original, an
      original lists its proposals. Any other card has no foot. */
  const footOf = (itinerary: Itinerary, index: number) => {
    const original = originalOf(opportunity, itinerary)
    return original ? proposalFoot(itinerary, original, index) : originalFoot(itinerary, index)
  }

  /** One card. The lead has the card's Lead variant, with its dark green
      strip, wherever it stands (spec 006, row 3a); every other card, a
      proposal included, is the Option variant. The top card is the favorite
      and has the favorite's orange edge; it goes by place, so it follows
      whichever card stands there after a move (row 2a; Revision 2, row R9).
      A card in conflict, confirmed for the same dates as another confirmed
      itinerary, has the yellow edge, which on the favorite takes the
      orange one's place; a screen reader hears which itineraries it clashes
      with after its name (spec 008, section 10). The bar that follows the
      pointer while a card is dragged is not given it: the card draws no
      yellow edge there, and nothing in that bar is read out.
      In a current opportunity with more than one card each has its handle
      and moves alone (row 1b). */
  const card = (itinerary: Itinerary, index: number) => (
    <ItineraryCard
      {...shownOf(itinerary)}
      variant={itinerary.id === opportunity.leadId ? 'lead' : 'option'}
      favorite={index === 0}
      conflict={conflictWordsOf(itinerary)}
      tags={tagsOf(itinerary, index)}
      handle={canMove ? handleOf(itinerary, index) : undefined}
      foot={footOf(itinerary, index)}
      state={drag?.id === itinerary.id ? 'dragging' : undefined}
      // The landing place after the very last card is drawn under it.
      landing={
        landingSlot === index ? 'before' : landingSlot === cards.length && index === cards.length - 1 ? 'after' : undefined
      }
      // Only the top place has words: a card dropped there is the favorite (row 2b).
      landingLabel={index === 0 ? words.dropToFavorite : undefined}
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
            onSelect={onMenu(itinerary, index)}
          />
        </>
      }
    />
  )

  /** What every card's list item has so the page can go to it. The one gone
      to can hold focus, and has the itinerary's name for a screen reader. */
  const placeOf = (itinerary: Itinerary) => ({
    id: cardId(itinerary.id),
    ...(goneTo?.itineraryId === itinerary.id
      ? { tabIndex: -1, 'aria-label': itinerary.name, 'data-cp-gone': '' }
      : null),
  })

  // Two pieces of the line above the list, which the line sets in one of two
  // places (see there). The lead's name: a Button/Inline that goes to the
  // lead's card, in a span that gives it the weight of the other names.
  const leadInLine = lead ? (
    <span className="cp-summary__name">
      <Button variant="inline" className="cp-summary__lead" onClick={() => onGoTo(lead.id)}>
        {lead.name}
      </Button>
    </span>
  ) : null
  // The room of the join before the double booking: the gap and the dot, in
  // the line but not seen. What is seen of the dot is drawn by the break
  // after it.
  const conflictJoinRoom = <span className="cp-summary__dot-room">{JOIN_ROOM}</span>

  return (
    <div className="cp-itins" ref={rootRef} data-dragging={isDragging ? '' : undefined}>
      {/* The line above the list (spec 006, section 6): who the client sees
          first, who the lead is, and how many proposals are open. Since
          Revision 2 (rows 6d and R11) it stands in a Banner, which sets it in
          its own paragraph in the text colour; the words between the names
          are marked quiet here, and the names and the count are heavier. The
          lead's name is a Button/Inline that goes to the lead's card; the
          span round it gives it the weight of the other names (Revision 1,
          row R3). With no lead, or no open proposals, that part is left out.
          An empty opportunity has no list and so no banner.
          While a double booking waits to be settled the line ends with one
          more part (spec 009, section 6): the words of that card's title in
          the changelog, or, with two or more separate ones, how many there
          are. It is a Button/Inline too, in a span of the same weight; a
          press shows that card in the changelog, the newest of several. A
          screen reader hears the words that are seen and then what a press
          does, and that it works the changelog panel.
          The join before that part is set in two pieces, so that its dot is
          seen only while the part stands on the same line as what is before
          it (row 6h): the room, then the break, which draws the dot. The
          letters are the join's own, in its order, so the line reads and is
          copied as before. Where the part comes right after the lead's name,
          the room is kept with that name: a line may otherwise break between
          a button and the gap after it, and would then start with the dot. */}
      {cards.length > 0 ? (
        <Banner className="cp-summary">
          <span className="cp-summary__quiet">{words.seesFirst}</span>{' '}
          <span className="cp-summary__name">{cards[0].name}</span>
          {lead ? (
            <>
              <span className="cp-summary__quiet">
                {words.summaryJoin}
                {words.tagLead}
              </span>{' '}
              {conflictFollowsLead ? (
                <span className="cp-summary__keep">
                  {leadInLine}
                  {conflictJoinRoom}
                </span>
              ) : (
                leadInLine
              )}
            </>
          ) : null}
          {openProposalCount > 0 ? (
            <>
              <span className="cp-summary__quiet">{words.summaryJoin}</span>
              <span className="cp-summary__name">{words.openProposals(openProposalCount)}</span>
            </>
          ) : null}
          {doubleBookings.length > 0 ? (
            <>
              {conflictFollowsLead ? null : conflictJoinRoom}
              <span className="cp-summary__quiet cp-summary__dot" data-dot={JOIN_DOT}>
                {JOIN_BREAK}
              </span>
              <span className="cp-summary__name">
                <Button
                  variant="inline"
                  className="cp-summary__conflict"
                  aria-label={words.conflictInChangelog(conflictWords)}
                  aria-controls={CHANGELOG_PANEL_ID}
                  onClick={() => onGoToEntry(doubleBookings[0].eventIndex)}
                >
                  {conflictWords}
                </Button>
              </span>
            </>
          ) : null}
        </Banner>
      ) : null}

      <ItineraryCards label={opportunity.name}>
        {cards.map((itinerary, index) => (
          <li key={itinerary.id} data-cp-block={itinerary.id} {...placeOf(itinerary)}>
            {card(itinerary, index)}
          </li>
        ))}
      </ItineraryCards>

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
            variant={dragged.id === opportunity.leadId ? 'lead' : 'option'}
            level={3}
            name={dragged.name}
            tags={tagsOf(dragged, draggedIndex)}
            status={<StatusWord itinerary={dragged} />}
            inactive={isInactive(dragged)}
            state="lifted"
          />
        </div>
      ) : null}
    </div>
  )
}
