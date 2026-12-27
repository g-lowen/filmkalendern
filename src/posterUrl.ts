import type { Film } from './types.ts'

export function getPosterUrl(film: Film): string | undefined {
  return film.poster && `${import.meta.env.BASE_URL}posters/${film.poster}`
}
