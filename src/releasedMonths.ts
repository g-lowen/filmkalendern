import { getReleasedMonths } from './calendar.ts'
import { getPreviewMonth } from './previewMonth.ts'

/** During development, another month can be chosen in the top bar. */
export function getToday(): Date {
  const previewMonth = import.meta.env.DEV && getPreviewMonth()
  return previewMonth ? new Date(`${previewMonth}-15T12:00:00`) : new Date()
}

export function isReleased(month: number): boolean {
  return month <= getReleasedMonths(getToday())
}

/** The month the calendar opens on. January before the calendar year, December after it. */
export function getStartMonth(): number {
  return Math.max(1, getReleasedMonths(getToday()))
}
