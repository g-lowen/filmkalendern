import assert from 'node:assert/strict'
import { test } from 'node:test'
import { monthNames } from '../src/months.ts'
import { parseMonth, parseReviews, parseTimestamp } from './parseReviews.ts'

const header =
  '"Tidstämpel","Förnamn","Efternamn","Välj vilken ""månadensfilm"" du sett","Betyg","Valfri kommentar"'
const csv = (...rows: string[]) => [header, ...rows].join('\n')

test('converts a response without exposing the last name', () => {
  const reviews = parseReviews(
    csv('"2026/12/27 7:43:21 em CET","Test","Testsson","Januaris","7","Bra, ""mycket"" bra\nfilm"'),
  )
  assert.deepEqual(reviews, [
    {
      userId: 'user-1',
      firstName: 'Test',
      initials: 'TT',
      month: 1,
      rating: 7,
      comment: 'Bra, "mycket" bra\nfilm',
      createdAt: '2026-12-27T18:43:21.000Z',
    },
  ])
})

test('handles noon, midnight and summer time', () => {
  const iso = (value: string) => parseTimestamp(value).toISOString()
  assert.equal(iso('2027/01/01 12:00:00 em CET'), '2027-01-01T11:00:00.000Z')
  assert.equal(iso('2027/01/01 12:30:00 fm CET'), '2026-12-31T23:30:00.000Z')
  assert.equal(iso('2027/07/01 9:00:00 fm CEST'), '2027-07-01T07:00:00.000Z')
  assert.equal(iso('2027/07/01 9:00:00 fm GMT+2'), '2027-07-01T07:00:00.000Z')
})

test('recognises every month with and without genitive s', () => {
  monthNames.forEach((name, index) => {
    assert.equal(parseMonth(name), index + 1)
    assert.equal(parseMonth(`${name}s`), index + 1)
  })
})

test('keeps the latest review per user and film, whatever the row order', () => {
  const reviews = parseReviews(
    csv(
      '"2027/02/02 1:00:00 em CET","anna ","ek","Januaris","9",""',
      '"2027/02/01 1:00:00 em CET","Anna","Ek","Januaris","3","Nja"',
      '"2027/02/03 1:00:00 em CET","Anna","Ek","Februaris","5",""',
      '"2027/02/04 1:00:00 em CET","Anna","Berg","Januaris","6",""',
    ),
  )
  assert.deepEqual(
    reviews.map(({ userId, initials, month, rating }) => [userId, initials, month, rating]),
    [
      ['user-1', 'AE', 1, 9],
      ['user-1', 'AE', 2, 5],
      ['user-2', 'AB', 1, 6],
    ],
  )
  assert.equal('comment' in reviews[0], false)
})

test('reports every invalid response', () => {
  assert.throws(
    () =>
      parseReviews(
        csv(
          '"2027/02/01 1:00:00 em CET","Anna","Ek","Januaris","11",""',
          '"2027/02/01 1:00:00 em CET","Anna","Ek","Smarch","5",""',
        ),
      ),
    /Svar 1: ogiltigt betyg "11"\nSvar 2: okänd månad "Smarch"/,
  )
})

test('reports renamed form questions', () => {
  assert.throws(() => parseReviews('"Tidstämpel","Namn"\n'), /Kolumner saknas.*Förnamn/)
})
