export interface Film {
  /** 1 = January, 12 = December. There is exactly one film per month. */
  month: number
  title: string
  director: string
  releaseYear: number
  runtimeMinutes: number
  genres: string[]
  imdbId: string
  /** The part of the URL after playpilot.com/, e.g. "se/movie/sexy-beast-pptisQn". */
  playPilotId: string
  /** IMDb score when the film was added, not updated automatically. */
  imdbRating: number
  imdbVotes: number
  /** Also from when the film was added. */
  rottenTomatoes?: {
    /** The part of the URL after rottentomatoes.com/, e.g. "m/pulp_fiction". */
    id: string
    /** Percentage of critics' reviews that are positive. */
    score: number
    reviewCount: number
  }
  /** File name in public/posters. */
  poster?: string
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
