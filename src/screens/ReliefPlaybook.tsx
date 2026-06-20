import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, AlertTriangle, Wind, Check } from "lucide-react";
import { Card, SectionTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Disclaimer } from "@/components/ui/Misc";
import { playbookById } from "@/lib/relief";

export function ReliefPlaybook() {
  const { id } = useParams();
  const navigate = useNavigate();
  const p = id ? playbookById(id) : undefined;

  if (!p) {
    return (
      <div className="px-5 pt-20 text-center">
        <p className="text-slate-400">Playbook not found.</p>
        <Button className="mt-4" onClick={() => navigate("/relief")}>
          Back to Relief
        </Button>
      </div>
    );
  }

  return (
    <div className="pb-4">
      {/* Hero */}
      <div
        className="relative -mx-5 mb-5 overflow-hidden px-5 pb-6 pt-[calc(env(safe-area-inset-top)+1rem)]"
        style={{
          background: `linear-gradient(160deg, ${p.accent}33, transparent 70%)`,
        }}
      >
        <button
          onClick={() => navigate("/relief")}
          className="grid h-10 w-10 place-items-center rounded-full bg-white/10"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="mt-5 text-5xl">{p.emoji}</div>
        <h1 className="mt-3 text-[28px] font-extrabold leading-tight">
          {p.title}
        </h1>
        <p className="mt-1 text-sm text-slate-300">{p.tagline}</p>
      </div>

      {/* Causes */}
      <div className="mb-3">
        <SectionTitle>Common non-diagnostic causes</SectionTitle>
      </div>
      <Card className="space-y-2.5">
        {p.causes.map((c) => (
          <div key={c} className="flex gap-2 text-sm text-slate-300">
            <span style={{ color: p.accent }}>•</span> {c}
          </div>
        ))}
      </Card>

      {/* Steps */}
      <div className="mb-3 mt-6">
        <SectionTitle>Quick relief steps</SectionTitle>
      </div>
      <Card className="space-y-4">
        {p.steps.map((s, i) => (
          <div key={s.title} className="flex gap-3">
            <div
              className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-sm font-bold"
              style={{ background: p.accent + "22", color: p.accent }}
            >
              {i + 1}
            </div>
            <div>
              <h4 className="font-semibold">{s.title}</h4>
              <p className="text-sm text-slate-400">{s.detail}</p>
            </div>
          </div>
        ))}
      </Card>

      {/* Soothing CTA */}
      <Card className="mt-6 flex items-center gap-4 border-accent-teal/20 bg-accent-teal/[0.06]">
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent-teal/15">
          <Wind className="h-6 w-6 text-accent-teal" />
        </div>
        <div className="flex-1">
          <h4 className="font-semibold">Guided soothing mode</h4>
          <p className="text-xs text-slate-400">
            A calming session to reset your eyes
          </p>
        </div>
      </Card>
      <Button
        full
        size="lg"
        className="mt-3"
        onClick={() => navigate(`/soothe/${p.soothing}`)}
      >
        Start soothing session
      </Button>

      {/* Seek care */}
      <Card className="mt-6 border-score-attention/30 bg-score-attention/[0.06]">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-score-attention" />
          <h3 className="font-bold text-score-attention">
            When to seek professional care
          </h3>
        </div>
        <ul className="mt-3 space-y-2">
          {p.seekCare.map((s) => (
            <li key={s} className="flex gap-2 text-sm text-slate-300">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-score-attention" />
              {s}
            </li>
          ))}
        </ul>
      </Card>

      <Disclaimer className="mt-5 px-1" />
    </div>
  );
}
