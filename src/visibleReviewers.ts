import { reviews } from './data/index.ts'
import { isReleased } from './releasedMonths.ts'
import { getReviewers, type Reviewer } from './reviewers.ts'

/** Leaves out reviews of films that aren't revealed yet, in case someone picks the wrong month. */
export function getVisibleReviewers(): Reviewer[] {
  return getReviewers(reviews.filter(({ month }) => isReleased(month)))
}
