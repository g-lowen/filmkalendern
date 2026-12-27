import type { Review } from './types.ts'

export interface Reviewer {
  userId: string
  firstName: string
  initials: string
  reviews: Review[]
  averageRating: number
}

/** The reviews must not be empty. */
export function getAverageRating(reviews: Review[]): number {
  return reviews.reduce((sum, { rating }) => sum + rating, 0) / reviews.length
}

/** Everyone who has written a review. Most films seen first, then by name. */
export function getReviewers(reviews: Review[]): Reviewer[] {
  const reviewsByUser = new Map<string, Review[]>()
  for (const review of reviews) {
    reviewsByUser.set(review.userId, [...(reviewsByUser.get(review.userId) ?? []), review])
  }

  return [...reviewsByUser.values()]
    .map((userReviews) => {
      const { userId, firstName, initials } = userReviews[0]
      return {
        userId,
        firstName,
        initials,
        reviews: userReviews,
        averageRating: getAverageRating(userReviews),
      }
    })
    .sort(
      (a, b) =>
        b.reviews.length - a.reviews.length ||
        a.firstName.localeCompare(b.firstName, 'sv') ||
        a.initials.localeCompare(b.initials, 'sv'),
    )
}
