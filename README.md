# Vision AI 👁️

A mobile-first, **non-medical** eye comfort & screen fatigue companion — *"Whoop for your eyes."*

Vision AI helps you track how your eyes feel, scan visual trends over time, connect
lifestyle factors like sleep and screen time, and get calming relief suggestions.
It does **not** diagnose, prescribe, or replace an eye care professional. Everything
here is wellness guidance, not medical advice.

## Features

- **Onboarding** — 5-step intro, goal selection, and first baseline.
- **Home dashboard** — large Eye Score (0–100) with Great / Good / Strained / Needs
  attention status, contributor breakdown, a transparent score ledger, and an AI insight card.
- **Daily Eye Check** — a 30-second check-in (symptoms, eyewear, screen time, sleep, note).
- **Eye Scan** — camera/upload UI with mock visual-trend analysis (redness, puffiness,
  fatigue, openness, confidence, change-from-baseline). Framed as trend tracking, *not*
  disease detection.
- **Trends** — charts for Eye Score, symptom frequency, sleep vs score, screen vs score,
  contacts vs discomfort, and scan strain (recharts).
- **Relief** — 10 scenario playbooks (non-diagnostic causes, relief steps, when-to-seek-care)
  plus an always-visible **urgent care** safety card.
- **Soothing mode** — full-screen 60s guided blink reset / breathing / rest with a breathing
  orb, progress ring, cue text, and a completion screen that adds points to your Eye Score.
- **Profile** — vision profile, contact wear limit, work type, integration placeholders
  (Apple Health, Oura, Whoop, Google Fit, Screen Time), reminders, safety info, and demo reset.

## Eye Score model

Transparent mock model in `src/lib/scoring.ts`: starts at **85**, subtracts for high screen
time, short sleep, contacts worn over 8h, and symptoms; adds for breaks, glasses use,
hydration, and completed relief sessions. The Home screen shows the full ledger.

## Tech

- React 18 + TypeScript + Vite
- Tailwind CSS (custom calm/navy theme, eye-inspired gradients)
- React Router for navigation and full-screen flows
- recharts for Trends
- lucide-react icons
- Mock data + state persisted to `localStorage` (no backend)

## Getting started

```bash
npm install
npm run dev      # start dev server
npm run build    # typecheck + production build
npm run lint     # typecheck only
```

## Safety framing

All copy uses non-diagnostic language ("commonly linked to", "may be associated with",
"consider contacting an eye care professional", "seek urgent care if…"). A disclaimer
component appears throughout, and an urgent-care red-flag list is surfaced in Relief and Profile.

> This is a wellness/demo MVP with mock data. It is not a medical device.
