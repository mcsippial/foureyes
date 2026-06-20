import type { CheckIn, ScoreBreakdownItem, ScoreResult } from "./types";

// Transparent, intentionally simple mock scoring model.
// Starts at a baseline and adjusts based on self-reported lifestyle inputs.
// This is wellness guidance, NOT a medical measurement.

const BASELINE = 85;

export interface ScoreInputs {
  symptoms: string[];
  screenHours: number;
  sleepHours: number;
  contactHours?: number;
  breaksTaken: number;
  hydrated: boolean;
  eyewear: string;
  reliefSessions?: number;
}

export function computeScore(input: ScoreInputs): ScoreResult {
  const breakdown: ScoreBreakdownItem[] = [];
  let score = BASELINE;

  breakdown.push({
    label: "Baseline",
    delta: BASELINE,
    detail: "Every day starts here",
  });

  // Screen time — gentle penalty past 6h, steeper past 9h.
  if (input.screenHours > 0) {
    const over6 = Math.max(0, input.screenHours - 6);
    const over9 = Math.max(0, input.screenHours - 9);
    const penalty = Math.round(over6 * 1.6 + over9 * 1.4);
    if (penalty > 0) {
      score -= penalty;
      breakdown.push({
        label: "Screen time",
        delta: -penalty,
        detail: `${input.screenHours}h of screen time today`,
      });
    }
  }

  // Sleep — reward 7-9h, penalize short nights.
  if (input.sleepHours > 0) {
    if (input.sleepHours < 6) {
      const penalty = Math.round((6 - input.sleepHours) * 5);
      score -= penalty;
      breakdown.push({
        label: "Sleep",
        delta: -penalty,
        detail: `Only ${input.sleepHours}h of sleep`,
      });
    } else if (input.sleepHours >= 7 && input.sleepHours <= 9) {
      score += 4;
      breakdown.push({
        label: "Sleep",
        delta: +4,
        detail: `${input.sleepHours}h — well rested`,
      });
    }
  }

  // Contacts worn over the comfort window.
  if (input.contactHours && input.contactHours > 8) {
    const penalty = Math.round((input.contactHours - 8) * 2.2);
    score -= penalty;
    breakdown.push({
      label: "Contact lens wear",
      delta: -penalty,
      detail: `Contacts worn ${input.contactHours}h (over 8h)`,
    });
  }

  // Symptoms — each reported symptom nudges comfort down.
  if (input.symptoms.length > 0) {
    const penalty = Math.min(24, input.symptoms.length * 4);
    score -= penalty;
    breakdown.push({
      label: "Symptoms",
      delta: -penalty,
      detail: `${input.symptoms.length} symptom${
        input.symptoms.length > 1 ? "s" : ""
      } reported`,
    });
  }

  // Positive habits.
  if (input.breaksTaken > 0) {
    const bonus = Math.min(8, input.breaksTaken * 2);
    score += bonus;
    breakdown.push({
      label: "Breaks taken",
      delta: +bonus,
      detail: `${input.breaksTaken} screen break${
        input.breaksTaken > 1 ? "s" : ""
      }`,
    });
  }

  if (input.eyewear === "glasses" || input.eyewear === "both") {
    score += 2;
    breakdown.push({
      label: "Glasses use",
      delta: +2,
      detail: "Giving your eyes a rest from lenses",
    });
  }

  if (input.hydrated) {
    score += 3;
    breakdown.push({
      label: "Hydration",
      delta: +3,
      detail: "Staying hydrated supports tear film",
    });
  }

  if (input.reliefSessions && input.reliefSessions > 0) {
    const bonus = Math.min(6, input.reliefSessions * 3);
    score += bonus;
    breakdown.push({
      label: "Relief exercises",
      delta: +bonus,
      detail: `${input.reliefSessions} soothing session${
        input.reliefSessions > 1 ? "s" : ""
      } completed`,
    });
  }

  score = Math.max(0, Math.min(100, Math.round(score)));

  return { score, status: statusFor(score), breakdown };
}

export function statusFor(score: number): ScoreResult["status"] {
  if (score >= 85) return "Great";
  if (score >= 70) return "Good";
  if (score >= 50) return "Strained";
  return "Needs attention";
}

export function statusColor(status: ScoreResult["status"]): string {
  switch (status) {
    case "Great":
      return "#4fd1c5";
    case "Good":
      return "#5b8def";
    case "Strained":
      return "#f2b65a";
    case "Needs attention":
      return "#f0707d";
  }
}

export function scoreFromCheckIn(c: {
  symptoms: string[];
  screenHours: number;
  sleepHours: number;
  contactHours?: number;
  breaksTaken: number;
  hydrated: boolean;
  eyewear: string;
}): number {
  return computeScore(c).score;
}

// Lightweight contributor summary (0-100 each) for the Home dashboard rings.
export function contributors(c: CheckIn) {
  const sleep = clamp((c.sleepHours / 8) * 100);
  const screen = clamp(100 - Math.max(0, c.screenHours - 4) * 11);
  const contacts =
    c.eyewear === "contacts" || c.eyewear === "both"
      ? clamp(100 - Math.max(0, (c.contactHours ?? 0) - 6) * 12)
      : 100;
  const symptoms = clamp(100 - c.symptoms.length * 12);
  const breaks = clamp(40 + c.breaksTaken * 18);
  return { sleep, screen, contacts, symptoms, breaks };
}

function clamp(n: number) {
  return Math.max(0, Math.min(100, Math.round(n)));
}
