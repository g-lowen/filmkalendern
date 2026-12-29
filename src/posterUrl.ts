import type { Film } from './types.ts'

export function getPosterUrl(film: Film): string | undefined {
  return film.poster && `${import.meta.env.BASE_URL}posters/${film.poster}`
}

/** A small copy that is already blurred, since phones struggle to draw many blur filters at once. */
export function getBlurredPosterUrl(film: Film): string | undefined {
  return film.poster && `${import.meta.env.BASE_URL}posters/blurred/${film.poster}`
}
