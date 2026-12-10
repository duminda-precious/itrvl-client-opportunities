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

/** "10 Nights", "1 Night": a proposal's changes and the changelog. */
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

/** "Sell Price $30,450.00" */
export function formatSellPrice(amount: number): string {
  return `Sell Price ${formatMoney(amount)}`
}

/** A date and time for the changelog, month first: "Oct 3, 2026, 10:12 AM".
    Takes year-month-day, a T, then hour:minute on a 24-hour clock. */
export function formatDateTime(stamp: string): string {
  const [date, time = '00:00'] = stamp.split('T')
  const { day, month, year } = parts(date)
  const [hour, minute] = time.split(':').map(Number)
  const hour12 = hour % 12 === 0 ? 12 : hour % 12
  return `${month} ${day}, ${year}, ${hour12}:${String(minute).padStart(2, '0')} ${hour < 12 ? 'AM' : 'PM'}`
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
