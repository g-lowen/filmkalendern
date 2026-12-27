export interface Film {
  /** 1 = January, 12 = December. There is exactly one film per month. */
  month: number
  title: string
  director: string
  releaseYear: number
}

export interface Review {
  /** Anonymous id, the same for every review by one person. */
  userId: string
  firstName: string
  initials: string
  /** Month of the reviewed film, see Film.month. */
  month: number
  /** Whole number, 1-10. */
  rating: number
  comment?: string
  /** ISO 8601, UTC. */
  createdAt: string
}
