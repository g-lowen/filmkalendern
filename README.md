# Filmkalendern

A film calendar for 2027: one film per month, with reviews from Google Forms.

## Run locally

```sh
nvm use
npm install   # first time only
npm run dev
```

Films are revealed on the first day of their month. To see the app in another month, choose it in the
top bar. The choice is remembered in the browser. The picker only exists in `npm run dev`, never on the
published site.

## Update reviews

1. In Google Forms, export **all** responses as CSV. The import replaces every existing review.
2. Put the CSV file in this folder. CSV files are ignored by git, since they contain last names.
3. Run `npm run import-reviews`. It uses the newest CSV file in the folder.
4. Check the changes in `src/data/reviews.json`.

If a response is invalid, the import lists the problem and changes nothing.
If you rename a question in the form, update `columns` in `scripts/parseReviews.ts`.

## Update films

Edit `src/data/films.json` and put the poster in `public/posters`, with a small blurred copy
(120 × 180 px) under the same name in `public/posters/blurred`. There must be exactly one film per
month (1–12).

## Checks

```sh
npm test
npm run lint
npm run build
```
