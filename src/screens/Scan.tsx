import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Camera,
  Upload,
  ScanEye,
  Sparkles,
  TrendingUp,
  TrendingDown,
  Minus,
} from "lucide-react";
import { Card, SectionTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { LevelBadge, Disclaimer } from "@/components/ui/Misc";
import { ScreenHeader } from "@/components/AppShell";
import { useStore } from "@/store/AppStore";
import type { Level, ScanResult } from "@/lib/types";

type Phase = "intro" | "scanning" | "result";

function randomLevel(weights: [number, number, number]): Level {
  const r = Math.random() * (weights[0] + weights[1] + weights[2]);
  if (r < weights[0]) return "low";
  if (r < weights[0] + weights[1]) return "medium";
  return "high";
}

export function Scan() {
  const navigate = useNavigate();
  const { addScan } = useStore();
  const [phase, setPhase] = useState<Phase>("intro");
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<ScanResult | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
    runScan();
  }

  function runScan() {
    setPhase("scanning");
    window.setTimeout(() => {
      const redness = randomLevel([5, 3, 2]);
      const puffiness = randomLevel([5, 3, 2]);
      const fatigue = randomLevel([4, 4, 2]);
      const strainScore =
        levelVal(redness) + levelVal(puffiness) + levelVal(fatigue);
      const scan = addScan({
        date: new Date().toISOString().slice(0, 10),
        redness,
        puffiness,
        fatigue,
        openness: 82 - strainScore * 6,
        irritationTrend:
          strainScore >= 5 ? "worsening" : strainScore <= 2 ? "improving" : "stable",
        confidence: 70 + Math.floor(Math.random() * 18),
        changeFromBaseline: strainScore - 3,
      });
      setResult(scan);
      setPhase("result");
    }, 2600);
  }

  if (phase === "scanning") {
    return (
      <div className="mx-auto flex min-h-full max-w-md flex-col items-center justify-center px-6 text-center">
        <div className="relative grid h-56 w-56 place-items-center">
          {preview ? (
            <img
              src={preview}
              alt="scan"
              className="h-44 w-44 rounded-full object-cover opacity-70"
            />
          ) : (
            <div className="grid h-44 w-44 place-items-center rounded-full bg-ink-card">
              <ScanEye className="h-16 w-16 text-accent-blue/60" />
            </div>
          )}
          <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-accent-blue [animation-duration:1.4s]" />
          <div className="absolute inset-4 animate-spin rounded-full border-2 border-transparent border-b-accent-violet [animation-duration:2s] [animation-direction:reverse]" />
        </div>
        <h1 className="mt-8 text-xl font-bold">Analyzing visual signals…</h1>
        <p className="mt-2 max-w-xs text-sm text-slate-400">
          Reading redness, puffiness and fatigue cues to compare with your
          baseline.
        </p>
      </div>
    );
  }

  if (phase === "result" && result) {
    return <ScanResultView result={result} onDone={() => navigate("/trends")} onRetry={() => setPhase("intro")} />;
  }

  return (
    <div>
      <ScreenHeader
        title="Eye Scan"
        subtitle="Visual trend tracking — not disease detection"
      />

      <Card className="relative overflow-hidden text-center">
        <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full bg-accent-blue/20 blur-3xl" />
        <div className="mx-auto mb-5 grid h-28 w-28 place-items-center rounded-full border border-white/10 bg-white/[0.03] animate-floatSlow">
          <ScanEye className="h-12 w-12 text-accent-blue" />
        </div>
        <h2 className="text-lg font-bold">Capture a quick eye selfie</h2>
        <p className="mx-auto mt-2 max-w-xs text-sm text-slate-400">
          We track how your eyes look over time — redness, puffiness and
          fatigue cues — to spot changes from your baseline.
        </p>

        <div className="mt-6 space-y-3">
          <Button full size="lg" onClick={() => fileRef.current?.click()}>
            <Camera className="h-5 w-5" /> Take / choose a photo
          </Button>
          <Button full size="lg" variant="secondary" onClick={runScan}>
            <Upload className="h-5 w-5" /> Use a demo scan
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            capture="user"
            className="hidden"
            onChange={onFile}
          />
        </div>
      </Card>

      <Card className="mt-4 flex items-start gap-3 border-accent-violet/20">
        <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-accent-violet" />
        <p className="text-sm text-slate-300">
          Vision AI looks for <span className="text-white">trends</span>, not
          conditions. It can't and won't diagnose eye disease.
        </p>
      </Card>

      <Disclaimer className="mt-5 px-1" />
    </div>
  );
}

function ScanResultView({
  result,
  onDone,
  onRetry,
}: {
  result: ScanResult;
  onDone: () => void;
  onRetry: () => void;
}) {
  const navigate = useNavigate();
  const strainUp = result.changeFromBaseline > 0;
  const headline = strainUp
    ? "Your eyes look more strained than your baseline"
    : result.changeFromBaseline < 0
      ? "Your eyes look more rested than your baseline"
      : "Your eyes look close to your baseline";

  const metrics = [
    { label: "Redness", level: result.redness },
    { label: "Puffiness", level: result.puffiness },
    { label: "Fatigue", level: result.fatigue },
  ];

  const steps = strainUp
    ? ["Rest mode", "Blink reset", "Hydrate", "Take a screen break"]
    : ["Keep your rhythm", "Hydrate", "Blink reset"];

  return (
    <div className="pb-4">
      <ScreenHeader title="Scan result" subtitle="Compared with your baseline" />

      <Card
        className={
          strainUp
            ? "border-score-strained/30 bg-gradient-to-br from-score-strained/10 to-transparent"
            : "border-accent-teal/30 bg-gradient-to-br from-accent-teal/10 to-transparent"
        }
      >
        <div className="flex items-center gap-2 text-sm font-semibold">
          {strainUp ? (
            <TrendingUp className="h-4 w-4 text-score-strained" />
          ) : result.changeFromBaseline < 0 ? (
            <TrendingDown className="h-4 w-4 text-accent-teal" />
          ) : (
            <Minus className="h-4 w-4 text-slate-400" />
          )}
          <span className="text-slate-300">
            {Math.abs(result.changeFromBaseline)} pt change from baseline
          </span>
        </div>
        <h2 className="mt-2 text-xl font-bold leading-snug">{headline}</h2>
      </Card>

      <div className="mt-4 grid grid-cols-3 gap-3">
        {metrics.map((m) => (
          <Card key={m.label} className="flex flex-col items-center gap-2 py-5">
            <span className="text-xs text-slate-400">{m.label}</span>
            <LevelBadge level={m.level} />
          </Card>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <Card className="py-4">
          <SectionTitle>Eye openness</SectionTitle>
          <p className="mt-1 text-2xl font-bold">{result.openness}%</p>
        </Card>
        <Card className="py-4">
          <SectionTitle>Confidence</SectionTitle>
          <p className="mt-1 text-2xl font-bold">{result.confidence}%</p>
        </Card>
      </div>

      <div className="mt-6 mb-3">
        <SectionTitle>Suggested next step</SectionTitle>
      </div>
      <Card className="space-y-2.5">
        {steps.map((s) => (
          <button
            key={s}
            onClick={() => navigate("/soothe/blink-reset")}
            className="flex w-full items-center justify-between rounded-2xl bg-white/[0.03] px-4 py-3 text-left text-sm transition-colors hover:bg-white/[0.07]"
          >
            <span>{s}</span>
            <span className="text-accent-blue">→</span>
          </button>
        ))}
        <p className="pt-2 text-xs text-slate-500">
          Consider professional care if symptoms are severe or sudden.
        </p>
      </Card>

      <div className="mt-6 space-y-3">
        <Button full size="lg" onClick={onDone}>
          See scan trends
        </Button>
        <Button full size="lg" variant="secondary" onClick={onRetry}>
          Scan again
        </Button>
      </div>

      <Disclaimer className="mt-5 px-1" />
    </div>
  );
}

function levelVal(l: Level): number {
  return l === "low" ? 1 : l === "medium" ? 2 : 3;
}
