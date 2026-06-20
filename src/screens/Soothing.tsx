import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { X, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useStore } from "@/store/AppStore";
import { cn } from "@/lib/utils";

const DURATION = 60; // seconds

const MODES: Record<
  string,
  { title: string; cues: { at: number; text: string }[] }
> = {
  "blink-reset": {
    title: "60-second blink reset",
    cues: [
      { at: 0, text: "Settle in. Let your shoulders drop." },
      { at: 10, text: "Blink slowly… and fully." },
      { at: 25, text: "Soften your gaze into the distance." },
      { at: 40, text: "Keep blinking gently with each breath." },
      { at: 52, text: "Almost there — relax your brow." },
    ],
  },
  breathing: {
    title: "Calming breath",
    cues: [
      { at: 0, text: "Breathe in as the light grows." },
      { at: 15, text: "Out as it fades. Let it lead you." },
      { at: 35, text: "Let your eyes rest fully closed." },
      { at: 50, text: "One more slow breath." },
    ],
  },
  rest: {
    title: "Eye relaxation",
    cues: [
      { at: 0, text: "Close your eyes and palm them lightly." },
      { at: 18, text: "Feel the warmth and darkness." },
      { at: 40, text: "Release any tension around your eyes." },
      { at: 52, text: "Gently return when you're ready." },
    ],
  },
};

export function Soothing() {
  const { mode = "blink-reset" } = useParams();
  const navigate = useNavigate();
  const { recordReliefSession } = useStore();
  const cfg = MODES[mode] ?? MODES["blink-reset"];

  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(true);
  const [done, setDone] = useState(false);
  const recorded = useRef(false);

  useEffect(() => {
    if (!running || done) return;
    const t = window.setInterval(() => {
      setElapsed((e) => {
        if (e + 0.1 >= DURATION) {
          window.clearInterval(t);
          setDone(true);
          return DURATION;
        }
        return +(e + 0.1).toFixed(1);
      });
    }, 100);
    return () => window.clearInterval(t);
  }, [running, done]);

  useEffect(() => {
    if (done && !recorded.current) {
      recorded.current = true;
      recordReliefSession();
    }
  }, [done, recordReliefSession]);

  const progress = elapsed / DURATION;
  const remaining = Math.ceil(DURATION - elapsed);
  const cue = [...cfg.cues].reverse().find((c) => elapsed >= c.at)?.text ?? "";

  if (done) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-ink px-8 text-center">
        <div className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-accent-teal/20 blur-3xl" />
        <div className="mb-4 grid h-16 w-16 place-items-center rounded-full bg-accent-teal/20 animate-fadeUp">
          <Check className="h-8 w-8 text-accent-teal" />
        </div>
        <h1 className="text-2xl font-extrabold animate-fadeUp">Session complete</h1>
        <p className="mt-2 max-w-xs text-slate-400 animate-fadeUp">
          Nicely done. We added{" "}
          <span className="font-semibold text-accent-teal">+3 points</span> to
          today's Eye Score for caring for your eyes.
        </p>
        <div className="mt-10 w-full max-w-xs space-y-3">
          <Button full size="lg" onClick={() => navigate("/home")}>
            Back to Home
          </Button>
          <Button
            full
            size="lg"
            variant="ghost"
            onClick={() => {
              setElapsed(0);
              setDone(false);
              recorded.current = false;
              setRunning(true);
            }}
          >
            Go again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center bg-ink px-6 pb-10 pt-[calc(env(safe-area-inset-top)+1.5rem)]">
      <div className="flex w-full max-w-md items-center justify-between">
        <span className="text-sm font-semibold text-slate-400">{cfg.title}</span>
        <button
          onClick={() => navigate(-1)}
          className="grid h-10 w-10 place-items-center rounded-full bg-white/5"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center">
        {/* Breathing orb + progress ring */}
        <div className="relative grid h-72 w-72 place-items-center">
          <svg className="absolute inset-0 -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="46"
              fill="none"
              stroke="rgba(255,255,255,0.07)"
              strokeWidth="3"
            />
            <circle
              cx="50"
              cy="50"
              r="46"
              fill="none"
              stroke="url(#sgrad)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 46}
              strokeDashoffset={2 * Math.PI * 46 * (1 - progress)}
              style={{ transition: "stroke-dashoffset 0.1s linear" }}
            />
            <defs>
              <linearGradient id="sgrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#4fd1c5" />
                <stop offset="100%" stopColor="#9b8cff" />
              </linearGradient>
            </defs>
          </svg>

          <div
            className={cn(
              "h-40 w-40 rounded-full bg-gradient-to-br from-accent-teal/40 to-accent-violet/40 blur-md animate-breathe",
              !running && "[animation-play-state:paused]",
            )}
          />
          <div className="absolute text-center">
            <div className="text-5xl font-extrabold tabular-nums">
              {remaining}
            </div>
            <div className="text-xs uppercase tracking-widest text-slate-400">
              seconds
            </div>
          </div>
        </div>

        <p className="mt-12 h-12 max-w-xs text-center text-lg font-medium text-slate-200 transition-opacity">
          {cue}
        </p>
      </div>

      <div className="w-full max-w-md">
        <Button
          full
          size="lg"
          variant="secondary"
          onClick={() => setRunning((r) => !r)}
        >
          {running ? "Pause" : "Resume"}
        </Button>
      </div>
    </div>
  );
}
