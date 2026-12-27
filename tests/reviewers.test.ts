import assert from 'node:assert/strict'
import { test } from 'node:test'
import { getReviewers } from '../src/reviewers.ts'

const review = (userId: string, firstName: string, month: number, rating: number) => ({
  userId,
  firstName,
  initials: firstName[0],
  month,
  rating,
  createdAt: '2027-01-01T12:00:00.000Z',
})

test('lists each reviewer once, with most films first and then by name', () => {
  const reviewers = getReviewers([
    review('user-1', 'Örjan', 1, 5),
    review('user-2', 'Zara', 1, 6),
    review('user-3', 'Anna', 1, 7),
    review('user-3', 'Anna', 2, 10),
    review('user-4', 'Anna', 1, 4),
  ])
  assert.deepEqual(
    reviewers.map(({ userId, reviews, averageRating }) => [userId, reviews.length, averageRating]),
    [
      ['user-3', 2, 8.5],
      ['user-4', 1, 4],
      ['user-2', 1, 6],
      ['user-1', 1, 5],
    ],
  )
})
