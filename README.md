# TipSplit

A tip calculator and bill splitter built with React + Vite. No backend, no database.

## Getting started

```bash
npm install
npm run dev     # start the dev server
npm test        # run unit tests (Vitest)
npm run build   # production build
```

Calculation logic lives in `src/lib/calc.js` (pure functions, unit tested). The UI is in `src/App.jsx`.

---

## Backlog

Work through these one at a time. Each item should land as its own branch / pull request, with a test where it makes sense.

### 🐛 Bugs

#### BUG-1: Split amount loses cents, so the group pays too little
**Steps:** Bill $100, tip 0%, 3 people.
**Expected:** Each person pays $33.34, so the bill is fully covered.
**Actual:** Each person pays $33.33. 3 × $33.33 = $99.99, one cent short. Per-person amounts should round **up** to the next cent.

#### BUG-2: People count can go to zero or negative
**Steps:** With people = 1, press **−**.
**Expected:** The count stays at 1 (minimum).
**Actual:** The count goes to 0 and "Each person pays" shows `$Infinity`. Pressing again gives negative people.

#### BUG-3: Custom tip box shows a stale value after picking a preset
**Steps:** Type `12` in the custom tip box, then click the **20%** preset.
**Expected:** The custom box clears, and 20% is applied.
**Actual:** 20% is applied but the custom box still shows `12`, so it's unclear which tip is used.

### ✨ Features

#### FEAT-1: Reset button
Add a **Reset** button that sets the bill to empty, tip back to 15%, custom tip empty and people back to 1. Disable it when everything is already at its default.

#### FEAT-2: Currency selector
Let the user pick USD ($), EUR (€) or GBP (£). All amounts update to the chosen symbol. Use `Intl.NumberFormat` rather than string concatenation.

#### FEAT-3: Show the total per person broken down
Under "Each person pays", show the per-person share of the bill and of the tip separately (e.g. "$25.00 bill + $3.75 tip").
