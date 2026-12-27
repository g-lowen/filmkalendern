/** Swedish month names, January first. */
export const monthNames = [
  'januari',
  'februari',
  'mars',
  'april',
  'maj',
  'juni',
  'juli',
  'augusti',
  'september',
  'oktober',
  'november',
  'december',
]

/** What we call the film of a month, e.g. "Januarifilmen". */
export function getMonthFilmName(month: number): string {
  const name = monthNames[month - 1]
  return `${name[0].toUpperCase()}${name.slice(1)}filmen`
}
