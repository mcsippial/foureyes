import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Pill } from "@/components/ui/Misc";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { useStore } from "@/store/AppStore";
import {
  SYMPTOMS,
  type EyewearChoice,
  type Symptom,
} from "@/lib/types";
import { computeScore, statusColor } from "@/lib/scoring";
import { todayISO, cn } from "@/lib/utils";

const EYEWEAR: { id: EyewearChoice; label: string; emoji: string }[] = [
  { id: "contacts", label: "Contacts", emoji: "👁️" },
  { id: "glasses", label: "Glasses", emoji: "🤓" },
  { id: "both", label: "Both", emoji: "🔁" },
  { id: "neither", label: "Neither", emoji: "✨" },
];

const SLEEP_OPTIONS = [
  { label: "Poorly", hours: 4.5 },
  { label: "Okay", hours: 6 },
  { label: "Well", hours: 7.5 },
  { label: "Great", hours: 8.5 },
];

export function EyeCheck() {
  const navigate = useNavigate();
  const { addCheckIn, reliefSessionsToday } = useStore();
  const [step, setStep] = useState(0);

  const [symptoms, setSymptoms] = useState<Symptom[]>([]);
  const [eyewear, setEyewear] = useState<EyewearChoice>("both");
  const [screenHours, setScreenHours] = useState(6);
  const [sleepHours, setSleepHours] = useState(7.5);
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState<number | null>(null);

  const steps = 5;

  function toggleSymptom(s: Symptom) {
    setSymptoms((cur) =>
      cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s],
    );
  }

  function save() {
    const contactHours =
      eyewear === "contacts" || eyewear === "both"
        ? Math.min(screenHours, 10)
        : undefined;
    const breaksTaken = Math.max(0, Math.round((10 - screenHours) / 2));
    const checkIn = addCheckIn({
      date: todayISO(),
      symptoms,
      eyewear,
      screenHours,
      sleepHours,
      contactHours,
      breaksTaken,
      hydrated: true,
      note: note.trim() || undefined,
    });
    setSaved(checkIn.score);
  }

  if (saved !== null) {
    const result = computeScore({
      symptoms,
      screenHours,
      sleepHours,
      contactHours:
        eyewear === "contacts" || eyewear === "both" ? screenHours : undefined,
      breaksTaken: Math.max(0, Math.round((10 - screenHours) / 2)),
      hydrated: true,
      eyewear,
      reliefSessions: reliefSessionsToday,
    });
    const color = statusColor(result.status);
    return (
      <div className="mx-auto flex min-h-full max-w-md flex-col items-center justify-center px-6 py-10 text-center">
        <div className="mb-2 grid h-14 w-14 place-items-center rounded-full bg-accent-teal/15">
          <Check className="h-7 w-7 text-accent-teal" />
        </div>
        <h1 className="text-2xl font-extrabold">Check-in saved</h1>
        <p className="mt-1 text-sm text-slate-400">
          Today's Eye Score is updated.
        </p>
        <ScoreRing
          value={result.score}
          color={color}
          label={result.status}
          sublabel="out of 100"
          className="my-6"
        />
        <p className="max-w-xs text-sm text-slate-300">
          {symptoms.length > 0
            ? "We noticed a few symptoms — check Relief for soothing playbooks tailored to how you feel."
            : "Nice — no symptoms logged today. Keep your habits steady."}
        </p>
        <div className="mt-8 w-full space-y-3">
          {symptoms.length > 0 && (
            <Button full size="lg" onClick={() => navigate("/relief")}>
              See relief suggestions
            </Button>
          )}
          <Button
            full
            size="lg"
            variant={symptoms.length > 0 ? "secondary" : "primary"}
            onClick={() => navigate("/home")}
          >
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-full max-w-md flex-col px-5 pb-8 pt-[calc(env(safe-area-inset-top)+1rem)]">
      <div className="mb-5 flex items-center gap-3">
        <button
          onClick={() => (step === 0 ? navigate(-1) : setStep((s) => s - 1))}
          className="grid h-10 w-10 place-items-center rounded-full bg-white/5"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="flex flex-1 gap-1.5">
          {Array.from({ length: steps }).map((_, i) => (
            <div
              key={i}
              className={cn(
                "h-1.5 flex-1 rounded-full",
                i <= step ? "bg-accent-blue" : "bg-white/10",
              )}
            />
          ))}
        </div>
      </div>

      <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-accent-blue">
        30-second check-in
      </p>

      <div className="flex flex-1 flex-col animate-fadeUp" key={step}>
        {step === 0 && (
          <>
            <h1 className="text-[26px] font-extrabold leading-tight">
              How do your eyes feel?
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Select all that apply — or none.
            </p>
            <div className="mt-5 grid grid-cols-3 gap-3">
              {SYMPTOMS.map((s) => (
                <Pill
                  key={s.id}
                  active={symptoms.includes(s.id)}
                  onClick={() => toggleSymptom(s.id)}
                  className="flex flex-col items-center gap-1 py-4"
                >
                  <span className="text-xl">{s.emoji}</span>
                  <span className="text-xs">{s.label}</span>
                </Pill>
              ))}
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <h1 className="text-[26px] font-extrabold leading-tight">
              Wearing contacts, glasses, both, or neither?
            </h1>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {EYEWEAR.map((e) => (
                <Pill
                  key={e.id}
                  active={eyewear === e.id}
                  onClick={() => setEyewear(e.id)}
                  className="flex items-center gap-2 py-5"
                >
                  <span className="text-xl">{e.emoji}</span> {e.label}
                </Pill>
              ))}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h1 className="text-[26px] font-extrabold leading-tight">
              How many hours of screen time today?
            </h1>
            <div className="mt-10 text-center">
              <span className="text-6xl font-extrabold tracking-tight">
                {screenHours}
              </span>
              <span className="ml-1 text-xl text-slate-400">hrs</span>
            </div>
            <input
              type="range"
              min={0}
              max={16}
              step={1}
              value={screenHours}
              onChange={(e) => setScreenHours(+e.target.value)}
              className="mt-8 w-full accent-accent-blue"
            />
            <div className="mt-2 flex justify-between text-xs text-slate-500">
              <span>0h</span>
              <span>8h</span>
              <span>16h</span>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <h1 className="text-[26px] font-extrabold leading-tight">
              How did you sleep?
            </h1>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {SLEEP_OPTIONS.map((o) => (
                <Pill
                  key={o.label}
                  active={sleepHours === o.hours}
                  onClick={() => setSleepHours(o.hours)}
                  className="py-6"
                >
                  <div>
                    <div className="text-base font-semibold">{o.label}</div>
                    <div className="text-xs text-slate-400">~{o.hours}h</div>
                  </div>
                </Pill>
              ))}
            </div>
          </>
        )}

        {step === 4 && (
          <>
            <h1 className="text-[26px] font-extrabold leading-tight">
              Anything to note?
            </h1>
            <p className="mt-1 text-sm text-slate-400">Optional — for your own log.</p>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={5}
              placeholder="e.g. long deadline crunch, forgot to take breaks…"
              className="mt-5 w-full resize-none rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-base outline-none placeholder:text-slate-500 focus:border-accent-blue/60"
            />
          </>
        )}
      </div>

      <div className="mt-8">
        {step < steps - 1 ? (
          <Button full size="lg" onClick={() => setStep((s) => s + 1)}>
            Continue
          </Button>
        ) : (
          <Button full size="lg" onClick={save}>
            Save check-in
          </Button>
        )}
      </div>
    </div>
  );
}
