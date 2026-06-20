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
- **Eye Scan** — **real** device-camera capture analyzed by Claude's vision model
  (`claude-opus-4-8`), which returns a structured read of redness, puffiness, fatigue,
  openness, a plain-English summary, specific observations, and tailored suggestions —
  then tracks change-from-baseline over time.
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
- **Express backend** (`server/index.js`) holding the Claude API key and proxying the
  real eye-scan analysis (`@anthropic-ai/sdk`, structured outputs)
- Mock data + check-in/score state persisted to `localStorage`

## Getting started

```bash
npm install

# 1. Add your Claude API key (required for the real Eye Scan):
cp .env.example .env
#    then edit .env and set ANTHROPIC_API_KEY=sk-ant-...
#    get a key at https://console.anthropic.com/settings/keys

# 2. Run frontend + backend together:
npm run dev      # Vite on :5173, API on :8787 (proxied at /api)

npm run build    # typecheck + production build (frontend)
npm run lint     # typecheck only
```

The rest of the app (Home, check-ins, Trends, Relief, Soothing) works without a key —
only the AI Eye Scan calls the backend. Without `ANTHROPIC_API_KEY` set, the scan returns
a friendly "add your key" message instead of crashing.

### How the real Eye Scan works

1. The Scan screen opens your device camera (`getUserMedia`) with a framing guide.
2. On capture, the frame is drawn to a canvas and sent as a base64 JPEG to `POST /api/scan`.
3. The Express backend calls Claude vision (`claude-opus-4-8`) with a structured-output
   schema, so the analysis comes back as guaranteed-valid JSON (levels, summary,
   observations, suggestions, optional red-flags).
4. The result is rendered and stored, and its strain is compared to your baseline scans
   to compute the change-from-baseline shown in Trends.

The API key lives only in `.env` on the server and is never exposed to the browser.

## Safety framing

All copy uses non-diagnostic language ("commonly linked to", "may be associated with",
"consider contacting an eye care professional", "seek urgent care if…"). A disclaimer
component appears throughout, and an urgent-care red-flag list is surfaced in Relief and Profile.

> This is a wellness/demo MVP with mock data. It is not a medical device.
