import { parse } from 'csv-parse/sync'
import { monthNames } from '../src/months.ts'
import type { Review } from '../src/types.ts'

// Must match the question titles in the Google Form.
const columns = {
  timestamp: 'Tidstämpel',
  firstName: 'Förnamn',
  lastName: 'Efternamn',
  film: 'Välj vilken "månadensfilm" du sett',
  rating: 'Betyg',
  comment: 'Valfri kommentar',
}

interface User {
  userId: string
  firstName: string
  initials: string
}

/** Parses e.g. "2026/12/27 7:43:21 em CET", where fm/em is Swedish for AM/PM. */
export function parseTimestamp(value: string): Date {
  const match =
    /^(\d{4})\/(\d{1,2})\/(\d{1,2}) (\d{1,2}):(\d{2}):(\d{2}) (fm|em) (CET|CEST|GMT[+-]\d{1,2})$/.exec(
      value.trim().replace(/\s+/g, ' '),
    )
  if (!match) throw new Error(`okänd tidstämpel "${value}"`)

  const [year, month, day, hour, minute, second] = match.slice(1, 7).map(Number)
  const zone = match[8]
  const offset = zone === 'CET' ? 1 : zone === 'CEST' ? 2 : Number(zone.slice(3))
  const hour24 = (hour % 12) + (match[7] === 'em' ? 12 : 0)
  return new Date(Date.UTC(year, month - 1, day, hour24 - offset, minute, second))
}

/** Parses a month as written in the form, with or without genitive s: "Januaris", "Mars". */
export function parseMonth(value: string): number {
  const name = value.trim().toLowerCase()
  const index = monthNames.findIndex((month) => name === month || name === `${month}s`)
  if (index === -1) throw new Error(`okänd månad "${value}"`)
  return index + 1
}

function parseRating(value: string): number {
  const rating = Number(value)
  if (!Number.isInteger(rating) || rating < 1 || rating > 10) {
    throw new Error(`ogiltigt betyg "${value}"`)
  }
  return rating
}

function parseName(value: string): string {
  const name = value.trim().replace(/\s+/g, ' ')
  if (!name) throw new Error('namn saknas')
  return name
}

const maxInitials = 4

// Written in lowercase in last names, e.g. "van Dijk" and "af Ek".
const particles = new Set(
  ['af', 'av', 'da', 'de', 'den', 'der', 'dos', 'du', 'ten', 'ter', 'van', 'von', 'zu'],
)

/** One letter per part of the name: "Eva-Lisa Ek" is ELE, "Jan van Dijk" is JvD. */
function getInitials(firstName: string, lastName: string): string {
  const getParts = (name: string) => name.split(/[\s-]+/).filter((part) => /^\p{L}/u.test(part))
  const upper = (part: string) => [...part][0].toLocaleUpperCase('sv')

  const lastNameInitials = getParts(lastName).map((part, index, parts) => {
    const isParticle = index < parts.length - 1 && particles.has(part.toLowerCase())
    return isParticle ? part[0].toLowerCase() : upper(part)
  })
  return [...getParts(firstName).map(upper), ...lastNameInitials].slice(0, maxInitials).join('')
}

/**
 * Converts a Google Forms export to reviews, oldest first. Last names are only used to
 * tell users apart and to build initials, and are never part of the result.
 * Throws one error listing every invalid response.
 */
export function parseReviews(csv: string): Review[] {
  const [header = [], ...rows] = parse(csv, { bom: true, skip_empty_lines: true })
  const missing = Object.values(columns).filter((column) => !header.includes(column))
  if (missing.length > 0) throw new Error(`Kolumner saknas i CSV-filen: ${missing.join(', ')}`)

  const errors: string[] = []
  const responses = rows.flatMap((row, index) => {
    const get = (column: string) => row[header.indexOf(column)]
    try {
      return [
        {
          createdAt: parseTimestamp(get(columns.timestamp)).toISOString(),
          firstName: parseName(get(columns.firstName)),
          lastName: parseName(get(columns.lastName)),
          month: parseMonth(get(columns.film)),
          rating: parseRating(get(columns.rating)),
          comment: get(columns.comment).trim(),
        },
      ]
    } catch (error) {
      errors.push(`Svar ${index + 1}: ${(error as Error).message}`)
      return []
    }
  })
  if (errors.length > 0) throw new Error(errors.join('\n'))

  responses.sort((a, b) => a.createdAt.localeCompare(b.createdAt))

  const users = new Map<string, User>()
  const reviews = new Map<string, Review>()
  for (const { firstName, lastName, month, rating, comment, createdAt } of responses) {
    const nameKey = `${firstName}|${lastName}`.toLocaleLowerCase('sv')
    let user = users.get(nameKey)
    if (!user) {
      user = {
        userId: `user-${users.size + 1}`,
        firstName,
        initials: getInitials(firstName, lastName),
      }
      users.set(nameKey, user)
    }

    // The latest review wins. Deleting first keeps the result in date order.
    const reviewKey = `${user.userId}|${month}`
    reviews.delete(reviewKey)
    reviews.set(reviewKey, { ...user, month, rating, ...(comment && { comment }), createdAt })
  }
  return [...reviews.values()]
}
