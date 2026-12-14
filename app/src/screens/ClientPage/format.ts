// How dates, money, nights and counts are written out on the client page
// (spec 002, "Formats").

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function parts(isoDate: string): { day: number; month: string; year: number } {
  const [year, month, day] = isoDate.split('-').map(Number)
  return { day, month: MONTHS[month - 1], year }
}

/** "Mar 12 – Mar 22, 2027". A range across two years gives both years:
    "Dec 28, 2027 – Jan 4, 2028". */
export function formatDates(start: string, end: string): string {
  const from = parts(start)
  const to = parts(end)
  const first = from.year === to.year ? `${from.month} ${from.day}` : `${from.month} ${from.day}, ${from.year}`
  return `${first} – ${to.month} ${to.day}, ${to.year}`
}

/** "$30,450.00", always with cents. */
export function formatMoney(amount: number): string {
  return `$${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

/** "10 Nights", "1 Night": the rows of what changed. */
export function formatNights(nights: number): string {
  return `${nights} ${nights === 1 ? 'Night' : 'Nights'}`
}

/** "12 nights", "1 night": after the dates on a card's dates line (spec 004,
    row 1c and "Copy"). The space is a no-break space (U+00A0), so a narrow
    card never leaves the number at the end of one line and "nights" at the
    start of the next. It looks and reads as a plain space. */
export function formatNightCount(nights: number): string {
  return `${nights}\u00A0${nights === 1 ? 'night' : 'nights'}`
}

/** "Sell Price $30,450.00": a fact in the changelog. */
export function formatSellPrice(amount: number): string {
  return `Sell Price ${formatMoney(amount)}`
}

// The changelog's moments are kept as year-month-day, a T, then hour:minute
// on a 24-hour clock: "2026-10-03T10:12".

/** The day of a moment, without its time: "2026-10-03". */
export function dayOf(stamp: string): string {
  return stamp.split('T')[0]
}

/** A day in the changelog: "Nov 24, 2026". */
export function formatDay(isoDate: string): string {
  const { day, month, year } = parts(isoDate)
  return `${month} ${day}, ${year}`
}

/** The time of a moment: "10:12 AM". */
export function formatTime(stamp: string): string {
  const [hour, minute] = (stamp.split('T')[1] ?? '00:00').split(':').map(Number)
  const hour12 = hour % 12 === 0 ? 12 : hour % 12
  return `${hour12}:${String(minute).padStart(2, '0')} ${hour < 12 ? 'AM' : 'PM'}`
}

/** The day before this one, as year-month-day. */
export function dayBefore(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number)
  return new Date(Date.UTC(year, month - 1, day - 1)).toISOString().slice(0, 10)
}

/** The date and time now, in the form the changelog keeps: "2026-11-28T16:05". */
export function nowStamp(): string {
  const now = new Date()
  const two = (value: number) => String(value).padStart(2, '0')
  return `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}T${two(now.getHours())}:${two(now.getMinutes())}`
}

/** "5 itineraries", "1 itinerary" */
export function formatItineraryCount(count: number): string {
  return `${count} ${count === 1 ? 'itinerary' : 'itineraries'}`
}
