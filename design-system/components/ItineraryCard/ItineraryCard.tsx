import { useId, useState } from 'react'
import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react'
import { Facts } from '../Facts/Facts.tsx'
import type { Fact } from '../Facts/Facts.tsx'
import { FoldToggle } from '../FoldToggle/FoldToggle.tsx'
import { Icon } from '../Icon/Icon.tsx'
import type { IconName } from '../Icon/Icon.tsx'
import { Tag } from '../Tag/Tag.tsx'
import './ItineraryCard.css'

/** ItineraryCard/Lead, /Option, /Proposal or /Inactive.
    `inactive` is the older look of an itinerary made inactive. Since the
    decision of 2026-12-05 the page no longer uses it: an inactive itinerary
    keeps its own variant and is passed the `inactive` prop instead. The
    variant is kept so nothing that names it breaks. */
export type ItineraryCardVariant = 'lead' | 'option' | 'proposal' | 'inactive'

/** LEAD'S JUDGMENT (2026-12-10; the owner has not decided): the one figure in
    the Cost Summary's heading row is drawn while the summary is folded, and
    not while it is open, where the same line is among the four under it.
    To keep it in the heading row when open too, set this to `true`. Nothing
    else needs to change. */
const COST_FIGURE_WHEN_OPEN = false

/** KEEPER'S PICK (2026-12-10; the owner has not decided; the lead's brief
    said "the `people` icon or none, say which"): the icon at the start of
    the Booking Team line. `people` keeps the line built as the three above
    it are, so its words start where theirs do; it is also the icon of the
    Travelers line, two lines up, and the words "Booking Team" tell the two
    apart. For no icon, set this to `null`: the line's words then start at
    the left edge of the lines, where the icons of the other lines are. */
const BOOKING_TEAM_ICON: IconName | null = 'people'

/** One stay on the stays line. */
export type Stay = {
  name: string
  /** Given, the stay is drawn as not confirmed: its name in the muted text colour (by colour, never see-through), then the small warning icon in amber. The words are what a screen reader hears after the name, for example "not confirmed"; they are not seen. Since 2026-12-10 (owner: "Yes, go ahead"; spec 004, section 6). */
  notConfirmed?: string
  /** Older: a Flag shown after the name ("Not confirmed"). Since the decision of 2026-12-10 a Flag is no longer used on a stay: new work passes `notConfirmed`. Still drawn when given, so nothing that passes it breaks. */
  flag?: ReactNode
}

/** The Booking Team line, under the stays line (since 2026-12-10; spec 004,
    section 5). The card draws the label, then the names; with no names, the
    `noneWords` in their place, muted; then the `action`. */
export type BookingTeam = {
  /** The words before the names: "Booking Team". From the page. */
  label: string
  /** The names, already written out, for example "Test agent Three, Test agent Two". Left out or empty when no one is on the team. */
  names?: string
  /** With no names: the words drawn in their place, in the muted text colour, for example "None yet". Ignored when there are names. */
  noneWords?: string
  /** Drawn last on the line, after the names or the `noneWords`: a Button/Text, for example "Edit". */
  action?: ReactNode
}

/** The one figure in the heading row of a folding Cost Summary: its name and
    its amount, already written out, for example "Sell Price" and
    "$30,450.00". Since 2026-12-10, fifth pass (owner, ledger F-64), both are
    drawn exactly as the title beside them is: the same size, weight and
    muted colour, the amount no heavier and no darker. */
export type CostFigure = {
  label: string
  value: ReactNode
}

export type ItineraryCardProps = {
  /** What the itinerary is in its opportunity. Left out, it is an option. */
  variant?: ItineraryCardVariant
  /** The level of the name in the page outline. */
  level: 3 | 4
  /** The itinerary's name. */
  name: string
  /** The Tags after the name: a Tag/Solid "Lead", a Tag/Label for the region ("Africa", "Rest of World"), a Tag/Outline "Proposal" or "Replaced by ...", a Tag/Favorite "Favorite". On an inactive card the card adds its own Tag/Grey after them (`inactiveLabel`). */
  tags?: ReactNode
  /** Older: something drawn before the name. New work uses `tags`. */
  label?: ReactNode
  /** Older: draws the small square picture tile before the name, with a picture icon in it. Ignored when `photo` is given. New work passes `photo`. */
  tile?: boolean
  /** The picture: an img with an empty `alt` (the name is beside it). Given, the card draws the wide thumbnail at the left of its top part, before the name, on every variant. The picture fills the thumbnail and is cropped, never stretched. Since 2026-12-10, fifth pass (owner, ledger F-63), the thumbnail is as tall as the name's column beside it and never shorter than its 9 : 5 shape, so the picture is cropped to whatever shape that makes. Left out, there is no thumbnail and the name starts at the card's content edge. */
  photo?: ReactNode
  /** PROVISIONAL (spec 004, row 1b; open item O-99: the look waits for the client's screenshot). The chip on the top right corner of the picture: a Tag/Outline holding the Booking Reference, which since 2026-12-23 is the Sand chip (owner: "All sand"; spec 010). Drawn only on a card that has a `photo`. On a faded card the picture fades and the chip does not: since 2026-12-23 it keeps its full colours there, words included, as every chip on a faded card. Since 2026-12-10. */
  photoChip?: ReactNode
  /** With `photoChip`: the words a screen reader hears before the chip, for example "Booking Reference". Not seen. */
  photoChipLabel?: string
  /** The travel dates, already written out. Left out, there is no dates line. */
  dates?: string
  /** The travelers, already written out, for example "2 Adults, 2 Children". Drawn on a line of its own under the dates, with the people icon. Left out, there is no travelers line. Since 2026-12-10 (spec 004, row 1d). */
  travelers?: string
  /** The stays: a list of names, each of which can be marked as not confirmed (`notConfirmed`); or one line of text. Left out when there are none. */
  stays?: string | Stay[]
  /** The Booking Team, on a line of its own under the stays line, set as the dates and travelers lines are: its label, then its names, then an optional action ("Edit"). With no names it draws `noneWords` ("None yet"), muted. Left out, or given with no names, no `noneWords` and no action, there is no Booking Team line. Since 2026-12-10 (spec 004, section 5; owner: "A, remove it"). */
  bookingTeam?: BookingTeam
  /** The Status, at the right of the name's row (row 1): a Status in its pill, which since 2026-12-23 has no dot and is coloured by its tone (spec 010). Since 2026-12-10, sixth pass (owner, ledger F-65), it is on one row with the name and the tags, above the dates, travelers, stays and Booking Team lines; it never goes under them. On a card too narrow for the name and the status and actions side by side, they go under the name, still inside row 1. */
  status?: ReactNode
  /** The actions, after the status, on the same row: the eye, a Button for Edit Itinerary and the More Menu. */
  actions?: ReactNode
  /** The handle: an ItineraryCardHandle. Drawn on Lead and Option only. Left out, a Lead or Option card still has its strip, in its own colour, empty: it is not a control and cannot be reached. So a lead always shows its dark green strip, and the words line up from card to card. */
  handle?: ReactNode
  /** The itinerary was made inactive. On any variant: the whole card is faded where it stands, by colour (every word in the muted text colour). Since 2026-12-23 the chips are not faded: the status in its pill and the tags keep their full colours, words included (owner: "Chips keep full colour"; spec 010, section 4). Nothing moves, the handle stays, and every control can still be pressed. */
  inactive?: boolean
  /** With `inactive`: a word or two drawn after the name as a Tag/Grey, the grey chip, for example "Inactive" (a Tag/Outline until 2026-12-23; owner: "Inactive, darker words"; spec 010). Ignored when the card is not inactive. */
  inactiveLabel?: string
  /** The card is the favorite: the top card of its list. Its 1 px edge is the kit's orange in place of the grey line, at rest, under the pointer and with the focus inside it; it does not turn to the hover green. The edge is no wider, so nothing moves. On an `inactive` card the orange edge is faded as the grey one is. On any variant. The card draws no word for it: the page passes the Tag/Favorite in `tags`. Left out, the card is exactly as it was. Since 2026-12-17 (owner, ledger F-75; spec 006, Revision 2, row R8). */
  favorite?: boolean
  /** The itinerary is in conflict: confirmed for the same dates as another confirmed one. The value is the words a screen reader hears for it, written by the page: "Confirmed for the same dates as Japan for Christmas". Given, the card has a 2 px edge in the kit's amber (`--color-flag-amber-edge`) in place of its 1 px line, at rest, under the pointer and with the focus inside it, and the words are read out after the card's name and tags; they are not seen. One prop for both, so the edge is never drawn without words. The second px is drawn round the outside of the card and takes no room: the card is no larger and nothing in it or beside it moves. With `favorite`, the amber takes the orange's place. On an `inactive` card the amber is faded as the favorite's orange is. On any variant. Left out, or empty, the card is exactly as it was. Since 2026-12-23 (owner, ledger F-89; spec 008, section 10). */
  conflict?: string
  /** What a proposal changes from its parent: a ChangeList (the table of changes, in ChangeList.tsx beside this file), or one line of words. Drawn at the foot of the card, under the facts and costs, on any variant. */
  changes?: ReactNode
  /** The card's foot: the last thing on the card, under the Cost Summary (and under `changes`, if both are given), behind a thin line. For what joins a proposal and its original: on a proposal a ProposalFoot (ProposalFoot.tsx beside this file), on an original a ProposalList (ProposalList.tsx). On any variant. Left out, the card is as it was. Since 2026-12-16 (owner; spec 006, sections 4 and 5). */
  foot?: ReactNode
  /** The facts, on the left under the line. Since the decision of 2026-12-10 (spec 004, section 5) the client page passes none: the Booking Team has its own line (`bookingTeam`) and the Assigned Agent is not on the card. Left out or empty, no facts box is drawn at all, and no room is kept for it: the Cost Summary stands alone and takes the full width. */
  facts?: Fact[]
  /** The heading of the cost block, for example "Cost Summary". */
  costTitle?: string
  /** The cost lines, on the right under the line, in two columns. Left out or empty, the cost block is not shown. */
  costs?: Fact[]
  /** The Cost Summary folds: its heading row is a FoldToggle, as the title of a ChangeList is, and the cost lines start folded away, every time the card is drawn. Each card keeps its own state. Needs `costTitle`: with none there is nothing to press, and the summary is drawn open as before. Since 2026-12-10 (spec 004, row 1f). */
  costFolds?: boolean
  /** With `costFolds`: the one figure at the right of the heading row, for example `{ label: 'Sell Price', value: '$30,450.00' }`. The page picks which. Drawn while the summary is folded, set as the title is. Left out, the row holds the title and the arrow only. */
  costFigure?: CostFigure
  /** While dragging. `dragging`: this card, dimmed where it was. `lifted`: the copy that follows the pointer. */
  state?: 'dragging' | 'lifted'
  /** Draws the landing-place line above (`before`) or below (`after`) this card. */
  landing?: 'before' | 'after'
  /** A few words on the landing-place line, for example "Drop here to make it the lead". */
  landingLabel?: string
  /** On a proposal: another proposal of the same parent follows, so the tail runs on down. */
  tailContinues?: boolean
  /** The card's outer box, for the page to measure while dragging. */
  ref?: Ref<HTMLDivElement>
  className?: string
}

export function ItineraryCard({
  variant = 'option',
  level,
  name,
  tags,
  label,
  tile = false,
  photo,
  photoChip,
  photoChipLabel,
  dates,
  travelers,
  stays,
  bookingTeam,
  status,
  actions,
  handle,
  inactive = false,
  inactiveLabel,
  favorite = false,
  conflict,
  changes,
  foot,
  facts,
  costTitle,
  costs,
  costFolds = false,
  costFigure,
  state,
  landing,
  landingLabel,
  tailContinues = false,
  ref,
  className,
}: ItineraryCardProps) {
  const Name = `h${level}` as const
  const CostTitle = `h${level === 3 ? 4 : 5}` as const
  // The folding Cost Summary (spec 004, row 1f) keeps its own state, as a ChangeList does: it
  // starts folded each time the card is drawn, and the page holds nothing for it.
  const costLinesId = useId()
  const [costOpen, setCostOpen] = useState(false)
  // A proposal moves with its parent, so it has no strip. Lead and Option always have one.
  const hasStrip = variant === 'lead' || variant === 'option'
  const showHandle = Boolean(handle) && hasStrip
  // With no handle the strip is still drawn, empty, so a lead keeps its dark green strip and
  // the words line up from card to card. The older Inactive variant has the same empty strip.
  const showEmptyStrip = (hasStrip && !showHandle) || variant === 'inactive'
  // The thumbnail (owner, 2026-12-08) is drawn when the page gives a picture. The older square
  // tile, with its picture icon, is drawn only when the page asks for it and gives no picture.
  const showThumbnail = Boolean(photo)
  const showTile = tile && !showThumbnail
  const hasStays = Array.isArray(stays) ? stays.length > 0 : Boolean(stays)
  // The Booking Team line is drawn when there is something to put after its label: names, the
  // words for "no one yet", or an action. A label alone is not drawn.
  const team =
    bookingTeam && (bookingTeam.names || bookingTeam.noneWords || bookingTeam.action) ? bookingTeam : null
  const factLines = facts ?? []
  const hasFacts = factLines.length > 0
  const costLines = costs ?? []
  const hasCosts = costLines.length > 0
  // With no title there is no row to press, so the summary does not fold.
  const costIsFoldable = costFolds && Boolean(costTitle)
  const showCostFigure = Boolean(costFigure) && (!costOpen || COST_FIGURE_WHEN_OPEN)
  // ItineraryCard/Proposal, slim: a proposal that is given no picture, dates, travelers, stays,
  // Booking Team, facts or costs. It draws the name, its tags, what it changes, the status and the actions.
  // Since 2026-12-08 a proposal is a full itinerary card; the slim form is kept for a page that
  // still passes none of these.
  const slim =
    variant === 'proposal' && !showThumbnail && !dates && !travelers && !hasStays && !team && !hasFacts && !hasCosts
  // What it changes is drawn at the foot of the card, under the facts and costs (since
  // 2026-12-08; on the full form it was under the name). On the slim form that is directly
  // under the top line, as before.
  const changesBlock = changes ? <div className="ds-itinerary-card__changes">{changes}</div> : null
  // The foot (since 2026-12-16; spec 006): a place of its own, not `changes`. `changes` is what a
  // proposal changes; an original's list of its proposals is not that, and a ProposalFoot needs
  // other room above and below it than a ChangeList does (see "The foot" in ItineraryCard.css).
  const footBlock = foot ? <div className="ds-itinerary-card__foot">{foot}</div> : null
  // The word "Inactive" (from the page) after the name, as a Tag/Grey, on an inactive card only.
  const inactiveTag = inactive && inactiveLabel ? <Tag variant="grey">{inactiveLabel}</Tag> : null

  const cardClasses = [
    'ds-itinerary-card',
    `ds-itinerary-card--${variant}`,
    slim ? 'ds-itinerary-card--slim' : null,
    inactive ? 'ds-itinerary-card--faded' : null,
    favorite ? 'ds-itinerary-card--favorite' : null,
    conflict ? 'ds-itinerary-card--conflict' : null,
  ]
    .filter(Boolean)
    .join(' ')

  const wrapClasses = [
    'ds-itinerary-card-wrap',
    `ds-itinerary-card-wrap--${variant}`,
    // The tail comes in level with the name, which sits higher on the slim form.
    slim ? 'ds-itinerary-card-wrap--slim' : null,
    tailContinues && variant === 'proposal' ? 'ds-itinerary-card-wrap--tail-continues' : null,
    inactive ? 'ds-itinerary-card-wrap--faded' : null,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const landingLine = landing ? (
    <div className={`ds-itinerary-card__landing ds-itinerary-card__landing--${landing}`} aria-hidden="true">
      {landingLabel ? <span className="ds-itinerary-card__landing-label">{landingLabel}</span> : null}
    </div>
  ) : null

  return (
    <div className={wrapClasses} ref={ref} data-state={state}>
      {landing === 'before' ? landingLine : null}
      <article className={cardClasses} aria-label={name}>
        {showHandle ? <div className="ds-itinerary-card__strip">{handle}</div> : null}
        {showEmptyStrip ? <div className="ds-itinerary-card__strip ds-itinerary-card__strip--empty" aria-hidden="true" /> : null}
        <div className="ds-itinerary-card__body">
          <div className="ds-itinerary-card__head">
            {showThumbnail ? (
              <div className="ds-itinerary-card__thumbnail">
                {/* The picture has a box of its own, so a faded card can fade the picture and
                    leave the chip at full strength. */}
                <div className="ds-itinerary-card__picture">{photo}</div>
                {photoChip ? (
                  <div className="ds-itinerary-card__photo-chip">
                    {photoChipLabel ? <span className="ds-itinerary-card__unseen">{`${photoChipLabel} `}</span> : null}
                    {photoChip}
                  </div>
                ) : null}
              </div>
            ) : null}
            {showTile ? (
              <div className="ds-itinerary-card__tile" aria-hidden="true">
                <Icon name="picture" />
              </div>
            ) : null}
            <div className="ds-itinerary-card__main">
              {/* Row 1 (owner, 2026-12-10; ledger F-65): the name and its tags at the left, the
                  status and the actions at the right, on one row. The four lines are stacked
                  under it. So the status and the actions come before the dates in the page's
                  order too, for the Tab key and for a screen reader. */}
              <div className="ds-itinerary-card__top">
                <div className="ds-itinerary-card__title">
                  {label}
                  <Name className="ds-itinerary-card__name">{name}</Name>
                  {tags || inactiveTag ? (
                    <span className="ds-itinerary-card__tags">
                      {tags}
                      {inactiveTag}
                    </span>
                  ) : null}
                  {/* In conflict (since 2026-12-23): the page's words for it, for a screen reader,
                      after the name and its tags. Not seen, and they take no room. */}
                  {conflict ? <span className="ds-itinerary-card__unseen">{`, ${conflict}`}</span> : null}
                </div>
                {status || actions ? (
                  <div className="ds-itinerary-card__aside">
                    {status}
                    {actions ? <div className="ds-itinerary-card__actions">{actions}</div> : null}
                  </div>
                ) : null}
              </div>
              {dates ? (
                <p className="ds-itinerary-card__line">
                  <Icon name="calendar" size="small" />
                  <span>{dates}</span>
                </p>
              ) : null}
              {travelers ? (
                <p className="ds-itinerary-card__line">
                  <Icon name="people" size="small" />
                  <span>{travelers}</span>
                </p>
              ) : null}
              {typeof stays === 'string' && stays !== '' ? (
                <p className="ds-itinerary-card__line">
                  <Icon name="place" size="small" />
                  <span>{stays}</span>
                </p>
              ) : null}
              {Array.isArray(stays) && stays.length > 0 ? (
                <div className="ds-itinerary-card__line">
                  <Icon name="place" size="small" />
                  <ul className="ds-itinerary-card__stays" role="list">
                    {stays.map((stay) => (
                      <li
                        className={
                          stay.notConfirmed
                            ? 'ds-itinerary-card__stay ds-itinerary-card__stay--not-confirmed'
                            : 'ds-itinerary-card__stay'
                        }
                        key={stay.name}
                      >
                        <span className="ds-itinerary-card__stay-name">{stay.name}</span>
                        {stay.notConfirmed ? (
                          <>
                            {/* For a screen reader only: "Benesse House Naoshima, not confirmed". */}
                            <span className="ds-itinerary-card__unseen">{`, ${stay.notConfirmed}`}</span>
                            <Icon name="warning" size="small" className="ds-itinerary-card__stay-mark" />
                          </>
                        ) : null}
                        {stay.flag}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {team ? (
                <div className="ds-itinerary-card__line">
                  {BOOKING_TEAM_ICON ? <Icon name={BOOKING_TEAM_ICON} size="small" /> : null}
                  <span className="ds-itinerary-card__team">
                    <span className="ds-itinerary-card__team-label">
                      {team.label}
                      {/* Punctuation for a screen reader only, between the label and the names. */}
                      <span className="ds-itinerary-card__unseen">{': '}</span>
                    </span>
                    {team.names ? <span>{team.names}</span> : null}
                    {!team.names && team.noneWords ? (
                      <span className="ds-itinerary-card__team-none">{team.noneWords}</span>
                    ) : null}
                    {team.action ? <span className="ds-itinerary-card__team-action">{team.action}</span> : null}
                  </span>
                </div>
              ) : null}
            </div>
          </div>
          {hasFacts || hasCosts ? (
            <div className="ds-itinerary-card__lower">
              {hasFacts ? (
                <div className="ds-itinerary-card__block ds-itinerary-card__facts">
                  <Facts layout="pairs" items={factLines} />
                </div>
              ) : null}
              {hasCosts && !costIsFoldable ? (
                <div className="ds-itinerary-card__block ds-itinerary-card__cost">
                  {costTitle ? <CostTitle className="ds-itinerary-card__cost-title">{costTitle}</CostTitle> : null}
                  <Facts layout="pairs" columns={2} items={costLines} />
                </div>
              ) : null}
              {hasCosts && costIsFoldable ? (
                <div
                  className={[
                    'ds-itinerary-card__block',
                    'ds-itinerary-card__cost',
                    'ds-itinerary-card__cost--folds',
                    costOpen ? null : 'ds-itinerary-card__cost--folded',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  <CostTitle className="ds-itinerary-card__cost-title">
                    <FoldToggle open={costOpen} onOpenChange={setCostOpen} controls={costLinesId}>
                      <span className="ds-itinerary-card__cost-head">
                        <span>
                          {costTitle}
                          {/* Punctuation for a screen reader only, between the title and the figure. */}
                          {showCostFigure ? <span className="ds-itinerary-card__unseen">{': '}</span> : null}
                        </span>
                        {showCostFigure && costFigure ? (
                          <span className="ds-itinerary-card__cost-figure">
                            <span className="ds-itinerary-card__cost-figure-label">{costFigure.label}</span>{' '}
                            <span className="ds-itinerary-card__cost-figure-value">{costFigure.value}</span>
                          </span>
                        ) : null}
                      </span>
                    </FoldToggle>
                  </CostTitle>
                  {/* A plain box that `hidden` can hide, as in a ChangeList. Folded, the cost lines
                      are not drawn and cannot be reached. */}
                  <div id={costLinesId} hidden={!costOpen}>
                    <Facts layout="pairs" columns={2} items={costLines} />
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}
          {changesBlock}
          {footBlock}
        </div>
      </article>
      {landing === 'after' ? landingLine : null}
    </div>
  )
}

export type ItineraryCardHandleProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children' | 'type' | 'aria-label'
> & {
  /** The handle's name for a screen reader: what it moves and how, for example "Move Botswana Adventure. Drag it, or use the up and down arrow keys." */
  label: string
  ref?: Ref<HTMLButtonElement>
}

/** The grip on the left side of a card. It is a button: the page gives it the
    pointer and key handlers that do the moving. Pass it as the card's `handle`. */
export function ItineraryCardHandle({ label, className, ref, ...rest }: ItineraryCardHandleProps) {
  const classes = ['ds-itinerary-card__handle', className].filter(Boolean).join(' ')
  return (
    <button {...rest} ref={ref} type="button" className={classes} aria-label={label}>
      <Icon name="grip" />
    </button>
  )
}

export type ItineraryCardsProps = {
  /** The list's name for a screen reader, for example "Itineraries". */
  label: string
  /** One `li` per card, each holding an ItineraryCard. */
  children: ReactNode
  ref?: Ref<HTMLUListElement>
  className?: string
}

/** The list that holds the cards and sets the gap between them. A proposal's
    tail and the landing-place line are measured from that gap. */
export function ItineraryCards({ label, children, ref, className }: ItineraryCardsProps) {
  const classes = ['ds-itinerary-cards', className].filter(Boolean).join(' ')
  return (
    <ul className={classes} ref={ref} aria-label={label}>
      {children}
    </ul>
  )
}
