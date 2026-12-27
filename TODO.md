# Filmkalender – TODO

## 1. Setup
- [x] Node LTS via nvm (`.nvmrc`)
- [x] Vite + React + TypeScript + MUI + MUI icons
- [x] Git repo + `.gitignore` (exclude raw CSV exports)
- [x] Deploy workflow (GitHub Actions)
- [ ] Later: push, make repo public, enable Pages, deploy on push

## 2. Backend (data)
- [x] Define types: `Film`, `Review`
- [x] `films.json`: one film per month, dummy films until the real ones are chosen
- [x] Script: Google Forms CSV → `reviews.json` (first name + initials, no last name)
- [x] Validate in script: unknown month, invalid rating, duplicate reviews
- [ ] Replace dummy films with the real ones

## 3. Frontend (Swedish, mobile first)
- [ ] Theme + layout + navigation
- [ ] Decide on pages
- [ ] Build pages, one at a time
- [ ] Test on mobile
