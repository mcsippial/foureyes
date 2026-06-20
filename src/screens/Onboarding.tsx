import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, ShieldCheck, Sparkles, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Pill, Disclaimer } from "@/components/ui/Misc";
import { useStore } from "@/store/AppStore";
import type { ReliefGoal, ScreenWorkType } from "@/lib/types";
import { cn } from "@/lib/utils";

const GOALS: { id: ReliefGoal; label: string }[] = [
  { id: "screen-fatigue", label: "Screen fatigue" },
  { id: "dry-eyes", label: "Dry eyes" },
  { id: "contact-discomfort", label: "Contact lens discomfort" },
  { id: "puffy-eyes", label: "Puffy eyes" },
  { id: "eye-strain", label: "Eye strain" },
  { id: "floaters", label: "Floaters / tracking changes" },
  { id: "better-habits", label: "Better habits" },
];

const WORK_TYPES: { id: ScreenWorkType; label: string }[] = [
  { id: "developer", label: "Developer" },
  { id: "gamer", label: "Gamer" },
  { id: "designer", label: "Designer" },
  { id: "student", label: "Student" },
  { id: "office", label: "Office worker" },
];

export function Onboarding() {
  const navigate = useNavigate();
  const { completeOnboarding } = useStore();
  const [step, setStep] = useState(0);
  const [goals, setGoals] = useState<ReliefGoal[]>([]);
  const [workType, setWorkType] = useState<ScreenWorkType>("developer");
  const [name, setName] = useState("");

  const total = 5;

  function next() {
    if (step < total - 1) setStep((s) => s + 1);
  }

  function finish() {
    completeOnboarding({ name: name.trim() || "Friend", goals, workType });
    navigate("/home", { replace: true });
  }

  function toggleGoal(g: ReliefGoal) {
    setGoals((cur) =>
      cur.includes(g) ? cur.filter((x) => x !== g) : [...cur, g],
    );
  }

  return (
    <div className="relative mx-auto flex min-h-full max-w-md flex-col px-6 pb-8 pt-[calc(env(safe-area-inset-top)+2rem)]">
      {/* Ambient eye gradient */}
      <div className="pointer-events-none absolute left-1/2 top-24 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-accent-violet/20 blur-3xl animate-floatSlow" />

      <div className="mb-8 flex items-center gap-1.5">
        {Array.from({ length: total }).map((_, i) => (
          <div
            key={i}
            className={cn(
              "h-1.5 flex-1 rounded-full transition-colors duration-300",
              i <= step ? "bg-accent-blue" : "bg-white/10",
            )}
          />
        ))}
      </div>

      <div className="flex flex-1 flex-col animate-fadeUp" key={step}>
        {step === 0 && (
          <Intro
            icon={<Eye className="h-10 w-10 text-accent-blue" />}
            badge="Welcome"
            title="Meet Vision AI"
            body="Your calm companion for eye comfort and screen fatigue. Think of it as Whoop, but for your eyes."
          />
        )}

        {step === 1 && (
          <Intro
            icon={<Sparkles className="h-10 w-10 text-accent-violet" />}
            badge="What it does"
            title="Track eye comfort, screen fatigue, and daily patterns"
            body="A 30-second daily check-in connects how your eyes feel to your sleep, screen time, and contact lens habits."
          />
        )}

        {step === 2 && (
          <Intro
            icon={<ShieldCheck className="h-10 w-10 text-accent-teal" />}
            badge="Good to know"
            title="Not medical advice — just smarter eye wellness"
            body="Vision AI never diagnoses or prescribes. It offers gentle, non-medical guidance and points you to a professional when something needs real care."
          >
            <Disclaimer className="mt-6" />
          </Intro>
        )}

        {step === 3 && (
          <div className="flex flex-1 flex-col">
            <h2 className="text-[26px] font-extrabold leading-tight">
              What would you like help with?
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Pick anything that fits. You can change this later.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {GOALS.map((g) => (
                <Pill
                  key={g.id}
                  active={goals.includes(g.id)}
                  onClick={() => toggleGoal(g.id)}
                  className="text-left"
                >
                  {g.label}
                </Pill>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="flex flex-1 flex-col">
            <h2 className="text-[26px] font-extrabold leading-tight">
              Create your first baseline
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              A baseline lets us notice when your eyes drift from their normal.
            </p>

            <label className="mt-6 block text-xs font-semibold uppercase tracking-wider text-slate-400">
              What should we call you?
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="mt-2 w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-base outline-none placeholder:text-slate-500 focus:border-accent-blue/60"
            />

            <label className="mt-5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
              Your screen work style
            </label>
            <div className="mt-2 grid grid-cols-2 gap-3">
              {WORK_TYPES.map((w) => (
                <Pill
                  key={w.id}
                  active={workType === w.id}
                  onClick={() => setWorkType(w.id)}
                >
                  {w.label}
                </Pill>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mt-8 space-y-3">
        {step < total - 1 ? (
          <Button full size="lg" onClick={next}>
            Continue <ChevronRight className="h-5 w-5" />
          </Button>
        ) : (
          <Button full size="lg" onClick={finish}>
            Start my baseline
          </Button>
        )}
        {step < total - 1 && (
          <button
            onClick={finish}
            className="w-full text-center text-sm text-slate-500"
          >
            Skip for now
          </button>
        )}
      </div>
    </div>
  );
}

function Intro({
  icon,
  badge,
  title,
  body,
  children,
}: {
  icon: React.ReactNode;
  badge: string;
  title: string;
  body: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-1 flex-col justify-center">
      <div className="mb-6 grid h-20 w-20 place-items-center rounded-3xl bg-white/[0.04] shadow-glow">
        {icon}
      </div>
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-blue">
        {badge}
      </span>
      <h1 className="mt-3 text-[34px] font-extrabold leading-[1.1] tracking-tight">
        {title}
      </h1>
      <p className="mt-4 text-base leading-relaxed text-slate-300">{body}</p>
      {children}
    </div>
  );
}
