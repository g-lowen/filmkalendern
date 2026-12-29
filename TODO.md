# Filmkalender – TODO

## 1. Setup
- [x] Node LTS via nvm (`.nvmrc`)
- [x] Vite + React + TypeScript + MUI + MUI icons
- [x] Git repo + `.gitignore` (exclude raw CSV exports)
- [x] Deploy workflow (GitHub Actions)
- [x] Ask search engines not to list the site
- [ ] Later: make repo public, enable Pages, deploy on push

## 2. Backend (data)
- [x] Define types: `Film`, `Review`
- [x] `films.json`: one film per month
- [x] Script: Google Forms CSV → `reviews.json` (first name + initials, no last name)
- [x] Validate in script: unknown month, invalid rating, duplicate reviews
- [x] Replace dummy films with the real ones, remove dummy reviews
- [ ] Import the first real reviews

## 3. Frontend (Swedish, mobile first)
- [x] Theme + layout + navigation
- [x] Empty pages
- [x] Calendar: browse months, spoiler free, upcoming months locked, link to Google Form
- [x] Film page: top part (poster, facts, IMDb)
- [x] Film page: genres, accordions with our reviews, IMDb and Rotten Tomatoes
- [x] About page
- [x] Films: poster grid with a switch for our average ratings
- [x] Reviewers: list
- [x] Reviewers: one page per person
- [x] Update favicon and review the logo
- [ ] Test on mobile
