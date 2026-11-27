// How dates, money, nights and counts are written out on the client page
// (spec 001, "Formats").

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function dayAndMonth(isoDate: string): { day: number; month: string; year: number } {
  const [year, month, day] = isoDate.split('-').map(Number)
  return { day, month: MONTHS[month - 1], year }
}

/** "12 Mar to 22 Mar 2027" */
export function formatDates(start: string, end: string): string {
  const from = dayAndMonth(start)
  const to = dayAndMonth(end)
  const first = from.year === to.year ? `${from.day} ${from.month}` : `${from.day} ${from.month} ${from.year}`
  return `${first} to ${to.day} ${to.month} ${to.year}`
}

/** "$30,450", no cents */
export function formatMoney(amount: number): string {
  return `$${Math.round(amount).toLocaleString('en-US')}`
}

/** "10 Nights", "1 Night" */
export function formatNights(nights: number): string {
  return `${nights} ${nights === 1 ? 'Night' : 'Nights'}`
}

/** "Sell Price $30,450" */
export function formatSellPrice(amount: number): string {
  return `Sell Price ${formatMoney(amount)}`
}

/** A date and time for the changelog: "3 Oct 2026, 10:12 AM".
    Takes year-month-day, a T, then hour:minute on a 24-hour clock. */
export function formatDateTime(stamp: string): string {
  const [date, time = '00:00'] = stamp.split('T')
  const { day, month, year } = dayAndMonth(date)
  const [hour, minute] = time.split(':').map(Number)
  const hour12 = hour % 12 === 0 ? 12 : hour % 12
  return `${day} ${month} ${year}, ${hour12}:${String(minute).padStart(2, '0')} ${hour < 12 ? 'AM' : 'PM'}`
}

/** The date and time now, in the form the changelog keeps: "2026-11-28T16:05". */
export function nowStamp(): string {
  const now = new Date()
  const two = (value: number) => String(value).padStart(2, '0')
  return `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}T${two(now.getHours())}:${two(now.getMinutes())}`
}

/** "4 itineraries", "1 itinerary" */
export function formatItineraryCount(count: number): string {
  return `${count} ${count === 1 ? 'itinerary' : 'itineraries'}`
}
