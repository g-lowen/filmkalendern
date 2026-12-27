import assert from 'node:assert/strict'
import { test } from 'node:test'
import { getReleasedMonths } from '../src/calendar.ts'

test('reveals each film on the first day of its month', () => {
  assert.equal(getReleasedMonths(new Date(2026, 11, 31, 23, 59)), 0)
  assert.equal(getReleasedMonths(new Date(2027, 0, 1)), 1)
  assert.equal(getReleasedMonths(new Date(2027, 1, 28, 23, 59)), 2)
  assert.equal(getReleasedMonths(new Date(2027, 2, 1)), 3)
  assert.equal(getReleasedMonths(new Date(2027, 11, 31)), 12)
  assert.equal(getReleasedMonths(new Date(2028, 0, 1)), 12)
})
