# Filmkalendern

A film calendar for 2027: one film per month, with reviews from Google Forms.

## Run locally

```sh
nvm use
npm install   # first time only
npm run dev
```

## Update reviews

1. In Google Forms, export **all** responses as CSV. The import replaces every existing review.
2. Put the CSV file in this folder. CSV files are ignored by git, since they contain last names.
3. Run `npm run import-reviews`. It uses the newest CSV file in the folder.
4. Check the changes in `src/data/reviews.json`.

If a response is invalid, the import lists the problem and changes nothing.
If you rename a question in the form, update `columns` in `scripts/parseReviews.ts`.

## Update films

Edit `src/data/films.json`. There must be exactly one film per month (1–12).

## Checks

```sh
npm test
npm run lint
npm run build
```
