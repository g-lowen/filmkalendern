import { getReleasedMonths } from './calendar.ts'

/** VITE_TODAY lets you preview another date during development, see README. */
export function getToday(): Date {
  const override = import.meta.env.DEV ? import.meta.env.VITE_TODAY : undefined
  return override ? new Date(`${override}T12:00:00`) : new Date()
}

export function isReleased(month: number): boolean {
  return month <= getReleasedMonths(getToday())
}

/** The month the calendar opens on. January before the calendar year, December after it. */
export function getStartMonth(): number {
  return Math.max(1, getReleasedMonths(getToday()))
}
