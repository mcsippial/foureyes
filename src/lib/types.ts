// Core domain types for Vision AI.
// This is a non-medical wellness app — types model self-reported comfort,
// not clinical measurements.

export type Symptom =
  | "dry"
  | "puffy"
  | "scratchy"
  | "watery"
  | "itchy"
  | "cloudy"
  | "tired"
  | "blurry"
  | "stuck";

export const SYMPTOMS: { id: Symptom; label: string; emoji: string }[] = [
  { id: "dry", label: "Dry", emoji: "🏜️" },
  { id: "puffy", label: "Puffy", emoji: "🫧" },
  { id: "scratchy", label: "Scratchy", emoji: "🪵" },
  { id: "watery", label: "Watery", emoji: "💧" },
  { id: "itchy", label: "Itchy", emoji: "🌿" },
  { id: "cloudy", label: "Cloudy", emoji: "🌫️" },
  { id: "tired", label: "Tired", emoji: "😴" },
  { id: "blurry", label: "Blurry", emoji: "🌀" },
  { id: "stuck", label: "Something stuck", emoji: "✨" },
];

export type EyewearChoice = "contacts" | "glasses" | "both" | "neither";

export type ScreenWorkType =
  | "developer"
  | "gamer"
  | "designer"
  | "student"
  | "office";

export type Level = "low" | "medium" | "high";

export interface CheckIn {
  id: string;
  date: string; // ISO date (yyyy-mm-dd)
  timestamp: number;
  symptoms: Symptom[];
  eyewear: EyewearChoice;
  screenHours: number;
  sleepHours: number;
  contactHours?: number;
  breaksTaken: number;
  hydrated: boolean;
  note?: string;
  score: number;
}

export interface ScanResult {
  id: string;
  date: string;
  timestamp: number;
  redness: Level;
  puffiness: Level;
  fatigue: Level;
  openness: number; // 0-100
  irritationTrend: "improving" | "stable" | "worsening";
  confidence: number; // 0-100
  changeFromBaseline: number; // signed delta vs baseline strain
  // Populated by the Claude vision analysis (absent on seeded mock scans):
  source?: "ai" | "mock";
  summary?: string;
  observations?: string[];
  suggestions?: string[];
  redFlags?: string[];
}

// Shape returned by the /api/scan backend (Claude vision structured output).
export interface ScanAnalysis {
  eyesDetected: boolean;
  redness: Level;
  puffiness: Level;
  fatigue: Level;
  openness: number;
  irritationTrend: "improving" | "stable" | "worsening";
  confidence: number;
  summary: string;
  observations: string[];
  suggestions: string[];
  redFlags: string[];
}

export type ReliefGoal =
  | "screen-fatigue"
  | "dry-eyes"
  | "contact-discomfort"
  | "puffy-eyes"
  | "eye-strain"
  | "floaters"
  | "better-habits";

export interface UserProfile {
  name: string;
  eyewearPreference: EyewearChoice;
  contactWearLimitHours: number;
  workType: ScreenWorkType;
  goals: ReliefGoal[];
  reminders: {
    dailyCheck: boolean;
    breakNudges: boolean;
    bedtimeWindDown: boolean;
  };
  connections: Record<string, boolean>;
}

export interface ScoreBreakdownItem {
  label: string;
  delta: number;
  detail: string;
}

export interface ScoreResult {
  score: number;
  status: "Great" | "Good" | "Strained" | "Needs attention";
  breakdown: ScoreBreakdownItem[];
}

export interface AppState {
  onboarded: boolean;
  profile: UserProfile;
  checkIns: CheckIn[];
  scans: ScanResult[];
}
