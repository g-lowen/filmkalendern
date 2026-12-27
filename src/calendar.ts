export const calendarYear = 2027

/** Number of months whose film is revealed: 0 before the calendar year, 12 after it. */
export function getReleasedMonths(today: Date): number {
  const year = today.getFullYear()
  if (year < calendarYear) return 0
  if (year > calendarYear) return 12
  return today.getMonth() + 1
}
