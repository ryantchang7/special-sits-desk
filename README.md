# Special Sits Desk

A visual analyst cockpit for learning special situations investing through live-style signals, historical analogs, memo reps, and IC drills.

Built to practice the analyst workflow for Bain Capital Special Situations using only public data and mock scenarios.

---

## Guardrails

- **Educational use only.** This is not investment advice, legal advice, tax advice, or trading recommendations.
- Does not reflect Bain Capital's internal processes, proprietary data, or investment decisions.
- All case data is for educational simulation only.
- All progress, memos, and IC drill data are saved **only in your browser** via localStorage. Nothing is sent to a server.

---

## Features

- **Market Radar** — 10 mock daily signals with priority and Bain relevance scores (distress, LMEs, growth capital, Chapter 11)
- **Case Library** — 6 deep-dive cases: Lincoln Financial, Duravent, Power Home Remodeling, WeWork, Hertz, Carvana
- **Case Cockpit** — Capital stack, stakeholders, stress signals, structure ideas, timeline, and matched historical analogs per case
- **Study Tracker** — 8-item checklist per case, saved to localStorage, with progress bar
- **Memo Editor** — 11-section structured analyst memo with auto-save and copy-to-clipboard
- **IC Simulator** — 4 personas (Credit Skeptic, Structuring Partner, Value Creation, Risk) × 3 questions each. Self-score 1–5 with summary and study recommendation.
- **Historical Analog Library** — 30+ deals from the 1960s to 2023, filterable by decade, situation type, asset class, structure, and investor
- **Dashboard** — Progress across all cases, weakest study areas, recommended next case

---

## Local Setup

**Requirements:** Node.js 18+

```bash
git clone <your-repo-url>
cd special-sits-desk
npm install
npm run dev -- -p 3001
```

Open [http://localhost:3001](http://localhost:3001).

---

## Deploy to Vercel

### Option A: Vercel CLI (recommended)

```bash
npm run build          # verify build passes
vercel                 # follow prompts (framework: Next.js, root: .)
vercel --prod          # promote to production
```

### Option B: Vercel Dashboard

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import from GitHub
3. Framework: Next.js — leave all defaults
4. Click Deploy

---

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- localStorage (no database, no auth, no external APIs)
