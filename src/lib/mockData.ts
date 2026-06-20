import type {
  AppState,
  CheckIn,
  ScanResult,
  Symptom,
  UserProfile,
} from "./types";
import { scoreFromCheckIn } from "./scoring";

function isoDaysAgo(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString().slice(0, 10);
}

const SYMPTOM_POOL: Symptom[] = [
  "dry",
  "tired",
  "scratchy",
  "blurry",
  "itchy",
  "puffy",
];

// Deterministic-ish pseudo data so the demo always looks alive.
function seededCheckIns(): CheckIn[] {
  const days = 21;
  const out: CheckIn[] = [];
  for (let i = days; i >= 0; i--) {
    const wave = Math.sin(i / 2.5);
    const sleepHours = +(6.4 + wave * 1.3 + (i % 3 === 0 ? -0.8 : 0.4)).toFixed(
      1,
    );
    const screenHours = +(7 + Math.abs(Math.cos(i / 1.7)) * 4).toFixed(1);
    const eyewear = i % 4 === 0 ? "contacts" : i % 3 === 0 ? "glasses" : "both";
    const contactHours =
      eyewear === "contacts" || eyewear === "both"
        ? +(6 + Math.abs(wave) * 5).toFixed(1)
        : 0;
    const symptomCount =
      screenHours > 9 || sleepHours < 6 ? 2 + (i % 2) : i % 3 === 0 ? 1 : 0;
    const symptoms = SYMPTOM_POOL.slice(0, symptomCount);
    const breaksTaken = (i % 4) + (screenHours > 9 ? 0 : 1);
    const hydrated = i % 2 === 0;

    const base = {
      symptoms,
      eyewear: eyewear as CheckIn["eyewear"],
      screenHours,
      sleepHours,
      contactHours,
      breaksTaken,
      hydrated,
    };
    const score = scoreFromCheckIn(base);
    out.push({
      id: `seed-${i}`,
      date: isoDaysAgo(i),
      timestamp: Date.now() - i * 86400000,
      ...base,
      score,
    });
  }
  return out;
}

function seededScans(): ScanResult[] {
  const points = [14, 10, 6, 3, 1];
  const levels = ["low", "medium", "high"] as const;
  return points.map((d, idx) => {
    const strain = idx >= 3 ? 1 : idx === 2 ? 2 : 0;
    return {
      id: `scan-${d}`,
      date: isoDaysAgo(d),
      timestamp: Date.now() - d * 86400000,
      redness: levels[Math.min(2, strain)],
      puffiness: levels[Math.min(2, (strain + 1) % 3)],
      fatigue: levels[strain],
      openness: 78 - strain * 9,
      irritationTrend:
        idx === 0 ? "improving" : strain >= 2 ? "worsening" : "stable",
      confidence: 72 + idx * 3,
      changeFromBaseline: strain === 0 ? -3 : strain * 6,
    };
  });
}

export const DEFAULT_PROFILE: UserProfile = {
  name: "",
  eyewearPreference: "both",
  contactWearLimitHours: 8,
  workType: "developer",
  goals: [],
  reminders: {
    dailyCheck: true,
    breakNudges: true,
    bedtimeWindDown: false,
  },
  connections: {
    "Apple Health": false,
    Oura: false,
    Whoop: false,
    "Google Fit": false,
    "Screen Time": false,
  },
};

export function makeInitialState(): AppState {
  return {
    onboarded: false,
    profile: { ...DEFAULT_PROFILE },
    checkIns: seededCheckIns(),
    scans: seededScans(),
  };
}

export const AI_INSIGHTS: string[] = [
  "Your Eye Score tends to dip after nights under 6 hours of sleep.",
  "Your eyes report more dryness on days when contacts are worn longer than 8 hours.",
  "Your latest scan shows slightly more puffiness than your baseline. Poor sleep may be contributing.",
  "You logged screen fatigue 4 times this week. Try Relief Mode after long work blocks.",
  "Days with at least 3 screen breaks trend toward a higher comfort score for you.",
  "Hydration days are commonly linked to less dryness in your check-ins.",
];

export function pickInsight(state: AppState): string {
  const recent = state.checkIns.slice(-5);
  const avgSleep =
    recent.reduce((s, c) => s + c.sleepHours, 0) / Math.max(1, recent.length);
  const longContacts = recent.some((c) => (c.contactHours ?? 0) > 8);
  const fatigueCount = state.checkIns
    .slice(-7)
    .filter((c) => c.symptoms.includes("tired")).length;

  if (avgSleep < 6.2) return AI_INSIGHTS[0];
  if (longContacts) return AI_INSIGHTS[1];
  if (fatigueCount >= 3) return AI_INSIGHTS[3];
  return AI_INSIGHTS[4];
}
