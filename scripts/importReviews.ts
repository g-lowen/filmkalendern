// Usage: npm run import-reviews [-- path/to/export.csv]
// Without a path, the most recently modified CSV file in the repo root is used.
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { parseReviews } from './parseReviews.ts'

const root = join(import.meta.dirname, '..')

function findLatestCsv(): string | undefined {
  return readdirSync(root)
    .filter((name) => name.toLowerCase().endsWith('.csv'))
    .map((name) => join(root, name))
    .sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs)[0]
}

try {
  const input = process.argv[2] ?? findLatestCsv()
  if (!input) throw new Error('Ingen CSV-fil hittades.')

  const reviews = parseReviews(readFileSync(input, 'utf8'))
  writeFileSync(join(root, 'src/data/reviews.json'), `${JSON.stringify(reviews, null, 2)}\n`)
  console.log(`${reviews.length} recensioner importerade från ${input}`)
} catch (error) {
  console.error(`Importen avbröts, inget har ändrats.\n${(error as Error).message}`)
  process.exitCode = 1
}
