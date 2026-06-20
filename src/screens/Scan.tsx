import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Camera,
  Upload,
  ScanEye,
  Sparkles,
  TrendingUp,
  TrendingDown,
  Minus,
  AlertTriangle,
  RefreshCw,
  CameraOff,
} from "lucide-react";
import { Card, SectionTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { LevelBadge } from "@/components/ui/Misc";
import { ScreenHeader } from "@/components/AppShell";
import { useStore } from "@/store/AppStore";
import type { Level, ScanAnalysis, ScanResult } from "@/lib/types";

type Phase = "intro" | "analyzing" | "result" | "error";

function lvl(l: Level): number {
  return l === "low" ? 1 : l === "medium" ? 2 : 3;
}

export function Scan() {
  const navigate = useNavigate();
  const { state, addScan } = useStore();

  const [phase, setPhase] = useState<Phase>("intro");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [result, setResult] = useState<ScanResult | null>(null);
  const [cameraReady, setCameraReady] = useState(false);
  const [cameraError, setCameraError] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const stopCamera = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setCameraReady(false);
  }, []);

  const startCamera = useCallback(async () => {
    setCameraError(false);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play().catch(() => {});
      }
      setCameraReady(true);
    } catch {
      setCameraError(true);
      setCameraReady(false);
    }
  }, []);

  // Start camera while on the intro screen; tear down otherwise.
  useEffect(() => {
    if (phase === "intro") startCamera();
    return () => stopCamera();
  }, [phase, startCamera, stopCamera]);

  // Turn a metric set into a baseline-relative change using prior scans.
  function buildResult(a: ScanAnalysis): ScanResult {
    const strain = lvl(a.redness) + lvl(a.puffiness) + lvl(a.fatigue);
    const priors = state.scans;
    const baseline =
      priors.length > 0
        ? priors.reduce(
            (sum, s) => sum + lvl(s.redness) + lvl(s.puffiness) + lvl(s.fatigue),
            0,
          ) / priors.length
        : 5;
    const change = Math.round(strain - baseline);
    return addScan({
      date: new Date().toISOString().slice(0, 10),
      redness: a.redness,
      puffiness: a.puffiness,
      fatigue: a.fatigue,
      openness: a.openness,
      irritationTrend: a.irritationTrend,
      confidence: a.confidence,
      changeFromBaseline: change,
      source: "ai",
      summary: a.summary,
      observations: a.observations,
      suggestions: a.suggestions,
      redFlags: a.redFlags,
    });
  }

  async function analyze(imageDataUrl: string) {
    setPhase("analyzing");
    try {
      const res = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: imageDataUrl }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || `Request failed (${res.status})`);
      }
      const analysis = (await res.json()) as ScanAnalysis;
      if (!analysis.eyesDetected) {
        setErrorMsg(
          "We couldn't clearly see your eyes in that shot. Get a bit closer, find good light, and look at the camera.",
        );
        setPhase("error");
        return;
      }
      setResult(buildResult(analysis));
      setPhase("result");
    } catch (e) {
      setErrorMsg(
        e instanceof Error ? e.message : "Something went wrong analyzing your eyes.",
      );
      setPhase("error");
    }
  }

  function captureFromCamera() {
    const video = videoRef.current;
    if (!video || !cameraReady) return;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth || 1280;
    canvas.height = video.videoHeight || 720;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
    stopCamera();
    analyze(dataUrl);
  }

  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      stopCamera();
      analyze(String(reader.result));
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  // ----- Analyzing -----
  if (phase === "analyzing") {
    return (
      <div className="mx-auto flex min-h-full max-w-md flex-col items-center justify-center px-6 text-center">
        <div className="relative grid h-56 w-56 place-items-center">
          <div className="grid h-44 w-44 place-items-center rounded-full bg-ink-card">
            <ScanEye className="h-16 w-16 text-accent-blue/60" />
          </div>
          <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-accent-blue [animation-duration:1.4s]" />
          <div className="absolute inset-4 animate-spin rounded-full border-2 border-transparent border-b-accent-violet [animation-duration:2s] [animation-direction:reverse]" />
        </div>
        <h1 className="mt-8 text-xl font-bold">Reading your eyes…</h1>
        <p className="mt-2 max-w-xs text-sm text-slate-400">
          Our AI is looking at redness, puffiness and fatigue cues. This takes a few
          seconds.
        </p>
      </div>
    );
  }

  // ----- Error -----
  if (phase === "error") {
    return (
      <div className="mx-auto flex min-h-full max-w-md flex-col items-center justify-center px-6 text-center">
        <div className="mb-4 grid h-14 w-14 place-items-center rounded-full bg-score-strained/15">
          <AlertTriangle className="h-7 w-7 text-score-strained" />
        </div>
        <h1 className="text-xl font-bold">Couldn't complete the scan</h1>
        <p className="mt-2 max-w-xs text-sm text-slate-400">{errorMsg}</p>
        <Button
          full
          size="lg"
          className="mt-8 max-w-xs"
          onClick={() => setPhase("intro")}
        >
          <RefreshCw className="h-5 w-5" /> Try again
        </Button>
      </div>
    );
  }

  // ----- Result -----
  if (phase === "result" && result) {
    return (
      <ScanResultView
        result={result}
        onDone={() => navigate("/trends")}
        onRetry={() => setPhase("intro")}
      />
    );
  }

  // ----- Intro / capture -----
  return (
    <div>
      <ScreenHeader title="Eye Scan" subtitle="AI-powered look at how your eyes are doing" />

      <Card className="relative overflow-hidden p-3">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-ink-soft">
          <video
            ref={videoRef}
            playsInline
            muted
            className="h-full w-full -scale-x-100 object-cover"
          />
          {!cameraReady && !cameraError && (
            <div className="absolute inset-0 grid place-items-center text-slate-500">
              <div className="text-center">
                <Camera className="mx-auto h-8 w-8 animate-pulse" />
                <p className="mt-2 text-xs">Starting camera…</p>
              </div>
            </div>
          )}
          {cameraError && (
            <div className="absolute inset-0 grid place-items-center px-6 text-center text-slate-400">
              <div>
                <CameraOff className="mx-auto h-8 w-8" />
                <p className="mt-2 text-sm font-medium text-slate-300">
                  Camera unavailable
                </p>
                <p className="mt-1 text-xs">
                  Allow camera access, or upload a photo below.
                </p>
              </div>
            </div>
          )}
          {/* Framing guide */}
          {cameraReady && (
            <div className="pointer-events-none absolute inset-0 grid place-items-center">
              <div className="h-24 w-56 rounded-[50%] border-2 border-white/40" />
              <p className="absolute bottom-3 left-0 right-0 text-center text-xs text-white/70">
                Center your eyes in the oval
              </p>
            </div>
          )}
        </div>
      </Card>

      <div className="mt-4 space-y-3">
        <Button
          full
          size="lg"
          onClick={captureFromCamera}
          disabled={!cameraReady}
        >
          <Camera className="h-5 w-5" /> Capture &amp; analyze
        </Button>
        <Button full size="lg" variant="secondary" onClick={() => fileRef.current?.click()}>
          <Upload className="h-5 w-5" /> Upload a photo instead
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

      <Card className="mt-4 flex items-start gap-3 border-accent-violet/20">
        <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-accent-violet" />
        <p className="text-sm text-slate-300">
          A real AI model looks at your photo and describes how your eyes appear, then tracks
          changes against your baseline over time.
        </p>
      </Card>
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
  const headline =
    result.summary ||
    (strainUp
      ? "Your eyes look a bit more strained than your baseline"
      : "Your eyes look close to your baseline");

  const metrics = [
    { label: "Redness", level: result.redness },
    { label: "Puffiness", level: result.puffiness },
    { label: "Fatigue", level: result.fatigue },
  ];

  const suggestions =
    result.suggestions && result.suggestions.length > 0
      ? result.suggestions
      : ["Blink reset", "Hydrate", "Take a screen break"];

  return (
    <div className="pb-4">
      <ScreenHeader title="Scan result" subtitle="AI analysis vs your baseline" />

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
          <span className="ml-auto text-xs text-slate-500">
            {result.confidence}% confidence
          </span>
        </div>
        <p className="mt-2 text-[17px] font-semibold leading-snug">{headline}</p>
      </Card>

      <div className="mt-4 grid grid-cols-3 gap-3">
        {metrics.map((m) => (
          <Card key={m.label} className="flex flex-col items-center gap-2 py-5">
            <span className="text-xs text-slate-400">{m.label}</span>
            <LevelBadge level={m.level} />
          </Card>
        ))}
      </div>

      {result.observations && result.observations.length > 0 && (
        <>
          <div className="mb-3 mt-6">
            <SectionTitle>What the AI noticed</SectionTitle>
          </div>
          <Card className="space-y-2.5">
            {result.observations.map((o, i) => (
              <div key={i} className="flex gap-2 text-sm text-slate-300">
                <span className="text-accent-violet">•</span> {o}
              </div>
            ))}
            <div className="flex items-center justify-between border-t border-white/8 pt-3 text-sm">
              <span className="text-slate-400">Eye openness</span>
              <span className="font-semibold">{result.openness}%</span>
            </div>
          </Card>
        </>
      )}

      <div className="mb-3 mt-6">
        <SectionTitle>Suggested next step</SectionTitle>
      </div>
      <Card className="space-y-2.5">
        {suggestions.map((s, i) => (
          <button
            key={i}
            onClick={() => navigate("/soothe/blink-reset")}
            className="flex w-full items-center justify-between rounded-2xl bg-white/[0.03] px-4 py-3 text-left text-sm transition-colors hover:bg-white/[0.07]"
          >
            <span>{s}</span>
            <span className="text-accent-blue">→</span>
          </button>
        ))}
      </Card>

      {result.redFlags && result.redFlags.length > 0 && (
        <Card className="mt-6 border-score-attention/30 bg-score-attention/[0.06]">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-score-attention" />
            <h3 className="font-bold text-score-attention">Worth getting checked</h3>
          </div>
          <ul className="mt-3 space-y-2">
            {result.redFlags.map((f, i) => (
              <li key={i} className="flex gap-2 text-sm text-slate-300">
                <span className="text-score-attention">•</span> {f}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-slate-400">
            If anything feels sudden, severe, or painful, contact an eye care professional or
            urgent care.
          </p>
        </Card>
      )}

      <div className="mt-6 space-y-3">
        <Button full size="lg" onClick={onDone}>
          See scan trends
        </Button>
        <Button full size="lg" variant="secondary" onClick={onRetry}>
          Scan again
        </Button>
      </div>
    </div>
  );
}
