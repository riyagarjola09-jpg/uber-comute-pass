# Uber Commute Pass — Prototype

A front-end prototype of the "Uber Commute" concept: a user sets a recurring
route, Uber predicts the weekly fare, and offers a fixed-price weekly pass.

## Tech stack
Matches Uber's own web front-end stack at a prototype scale:
- **React 18** (Uber's web client is React-based)
- **Vite** for the dev server / bundler
- **Tailwind CSS** for styling, with a small token set (`tailwind.config.js`)
  matching Uber's visual language: black/white palette, pill buttons,
  rounded 12px cards, Uber Move font stack with system fallbacks.

Fare prediction is mocked client-side (`src/App.jsx`, `predictFares`) since
this is a UI prototype, not a connection to Uber's real pricing/ML services.

## Run it
```bash
npm install
npm run dev
```
Then open the printed local URL (usually http://localhost:5173).

To build a static production bundle:
```bash
npm run build
npm run preview
```

## Flow
1. **Set up your commute** — enter From/To, pick days, set morning/evening
   departure times (mirrors Uber's pickup/dropoff input pattern).
2. **Your weekly commute** — per-day fare, ETA, and surge forecast, plus an
   expected weekly total.
3. **Commute Pass offer** — fixed ₹999/week price against the pay-per-ride
   total, with a subscribe action and pass benefits.

## Notes
- All data is mocked and deterministic for demo purposes — no backend calls.
- Colors/typography approximate Uber's public brand system; "Uber Move" is
  Uber's proprietary typeface, so the CSS falls back to Helvetica
  Neue/Arial/system sans-serif since the font file isn't publicly licensed
  for redistribution.
