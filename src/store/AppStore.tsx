import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type {
  AppState,
  CheckIn,
  ScanResult,
  ScoreResult,
  UserProfile,
} from "@/lib/types";
import { makeInitialState } from "@/lib/mockData";
import { computeScore } from "@/lib/scoring";

const STORAGE_KEY = "vision-ai-state-v1";

interface AppStoreValue {
  state: AppState;
  todayCheckIn: CheckIn | undefined;
  latestScan: ScanResult | undefined;
  reliefSessionsToday: number;
  todayScore: ScoreResult;
  completeOnboarding: (profile: Partial<UserProfile>) => void;
  addCheckIn: (c: Omit<CheckIn, "id" | "timestamp" | "score">) => CheckIn;
  addScan: (s: Omit<ScanResult, "id" | "timestamp">) => ScanResult;
  recordReliefSession: () => void;
  updateProfile: (p: Partial<UserProfile>) => void;
  reset: () => void;
}

const AppStoreContext = createContext<AppStoreValue | null>(null);

function load(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as AppState;
  } catch {
    // ignore corrupt storage
  }
  return makeInitialState();
}

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(load);
  const [reliefSessionsToday, setReliefSessionsToday] = useState<number>(() => {
    const raw = localStorage.getItem("vision-ai-relief-" + todayKey());
    return raw ? parseInt(raw, 10) : 0;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const value = useMemo<AppStoreValue>(() => {
    const today = todayKey();
    const todayCheckIn = [...state.checkIns]
      .reverse()
      .find((c) => c.date === today);
    const latestScan = [...state.scans].sort(
      (a, b) => b.timestamp - a.timestamp,
    )[0];

    const todayScore: ScoreResult = todayCheckIn
      ? computeScore({
          ...todayCheckIn,
          reliefSessions: reliefSessionsToday,
        })
      : computeScore({
          symptoms: [],
          screenHours: 0,
          sleepHours: 0,
          breaksTaken: 0,
          hydrated: false,
          eyewear: state.profile.eyewearPreference,
          reliefSessions: reliefSessionsToday,
        });

    return {
      state,
      todayCheckIn,
      latestScan,
      reliefSessionsToday,
      todayScore,
      completeOnboarding(profile) {
        setState((s) => ({
          ...s,
          onboarded: true,
          profile: { ...s.profile, ...profile },
        }));
      },
      addCheckIn(c) {
        const score = computeScore({
          ...c,
          reliefSessions: reliefSessionsToday,
        }).score;
        const checkIn: CheckIn = {
          ...c,
          id: crypto.randomUUID(),
          timestamp: Date.now(),
          score,
        };
        setState((s) => {
          const others = s.checkIns.filter((x) => x.date !== c.date);
          return {
            ...s,
            checkIns: [...others, checkIn].sort(
              (a, b) => a.timestamp - b.timestamp,
            ),
          };
        });
        return checkIn;
      },
      addScan(sc) {
        const scan: ScanResult = {
          ...sc,
          id: crypto.randomUUID(),
          timestamp: Date.now(),
        };
        setState((s) => ({ ...s, scans: [...s.scans, scan] }));
        return scan;
      },
      recordReliefSession() {
        setReliefSessionsToday((n) => {
          const next = n + 1;
          localStorage.setItem("vision-ai-relief-" + today, String(next));
          return next;
        });
      },
      updateProfile(p) {
        setState((s) => ({ ...s, profile: { ...s.profile, ...p } }));
      },
      reset() {
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem("vision-ai-relief-" + today);
        setReliefSessionsToday(0);
        setState({ ...makeInitialState(), onboarded: false });
      },
    };
  }, [state, reliefSessionsToday]);

  return (
    <AppStoreContext.Provider value={value}>
      {children}
    </AppStoreContext.Provider>
  );
}

export function useStore(): AppStoreValue {
  const ctx = useContext(AppStoreContext);
  if (!ctx) throw new Error("useStore must be used within AppStoreProvider");
  return ctx;
}
