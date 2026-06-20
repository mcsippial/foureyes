import { useNavigate } from "react-router-dom";
import {
  Moon,
  MonitorSmartphone,
  Contact,
  Activity,
  Coffee,
  Sparkles,
  ScanEye,
  HeartPulse,
  ChevronRight,
} from "lucide-react";
import { Card, SectionTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { MiniBar } from "@/components/ui/Misc";
import { useStore } from "@/store/AppStore";
import { statusColor, contributors } from "@/lib/scoring";
import { pickInsight } from "@/lib/mockData";
import { ScreenHeader } from "@/components/AppShell";

export function Home() {
  const navigate = useNavigate();
  const { state, todayScore, todayCheckIn } = useStore();
  const color = statusColor(todayScore.status);
  const insight = pickInsight(state);

  const greeting = getGreeting();
  const firstName = state.profile.name?.split(" ")[0] || "there";

  // Use the most recent check-in (today's if present) for contributor rings.
  const reference = todayCheckIn ?? state.checkIns[state.checkIns.length - 1];
  const c = reference ? contributors(reference) : null;

  const contributorRows = c
    ? [
        { label: "Sleep", value: c.sleep, icon: Moon, color: "#9b8cff" },
        {
          label: "Screen time",
          value: c.screen,
          icon: MonitorSmartphone,
          color: "#5b8def",
        },
        {
          label: "Contact lens wear",
          value: c.contacts,
          icon: Contact,
          color: "#4fd1c5",
        },
        { label: "Symptoms", value: c.symptoms, icon: Activity, color: "#f2b65a" },
        { label: "Breaks taken", value: c.breaks, icon: Coffee, color: "#5b8def" },
      ]
    : [];

  return (
    <div>
      <ScreenHeader
        title={`${greeting}, ${firstName}`}
        subtitle={
          todayCheckIn
            ? "Here's how your eyes are doing today"
            : "Start a check-in to refresh today's score"
        }
      />

      {/* Eye Score hero */}
      <Card className="relative overflow-hidden animate-fadeUp">
        <div
          className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full blur-3xl opacity-40"
          style={{ background: color }}
        />
        <div className="flex flex-col items-center">
          <SectionTitle className="self-start">Eye Score</SectionTitle>
          <ScoreRing
            value={todayScore.score}
            size={210}
            color={color}
            label={todayScore.status}
            sublabel="out of 100"
            className="my-2"
          />
          <p className="mt-1 max-w-[16rem] text-center text-sm text-slate-400">
            {statusLine(todayScore.status)}
          </p>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <Button onClick={() => navigate("/check")} size="lg">
            <ScanEye className="h-5 w-5" /> Start Eye Check
          </Button>
          <Button
            onClick={() => navigate("/relief")}
            variant="soft"
            size="lg"
          >
            <HeartPulse className="h-5 w-5" /> Need relief
          </Button>
        </div>
      </Card>

      {/* AI insight */}
      <Card className="mt-4 animate-fadeUp border-accent-violet/20 bg-gradient-to-br from-accent-violet/10 to-transparent">
        <div className="flex items-start gap-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-accent-violet/20">
            <Sparkles className="h-5 w-5 text-accent-violet" />
          </div>
          <div>
            <SectionTitle>Today's AI insight</SectionTitle>
            <p className="mt-1.5 text-[15px] leading-relaxed text-slate-200">
              {insight}
            </p>
          </div>
        </div>
      </Card>

      {/* Contributors */}
      <div className="mt-6 mb-3 flex items-center justify-between">
        <SectionTitle>Contributors</SectionTitle>
        <button
          onClick={() => navigate("/trends")}
          className="flex items-center text-xs font-medium text-slate-400"
        >
          View trends <ChevronRight className="h-4 w-4" />
        </button>
      </div>
      <Card className="space-y-4">
        {contributorRows.map((row) => (
          <div key={row.label} className="flex items-center gap-3">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/5">
              <row.icon className="h-4.5 w-4.5 text-slate-300" size={18} />
            </div>
            <div className="flex-1">
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <span className="text-slate-300">{row.label}</span>
                <span className="font-semibold text-slate-400">
                  {row.value}
                </span>
              </div>
              <MiniBar value={row.value} color={row.color} />
            </div>
          </div>
        ))}
      </Card>

      {/* Transparent breakdown */}
      <div className="mt-6 mb-3">
        <SectionTitle>How today's score is built</SectionTitle>
      </div>
      <Card className="space-y-2.5">
        {todayScore.breakdown.map((b, i) => (
          <div
            key={i}
            className="flex items-center justify-between text-sm"
          >
            <div>
              <span className="text-slate-200">{b.label}</span>
              <span className="ml-2 text-xs text-slate-500">{b.detail}</span>
            </div>
            <span
              className={
                b.delta > 0
                  ? "font-semibold text-accent-teal"
                  : b.delta < 0
                    ? "font-semibold text-score-attention"
                    : "font-semibold text-slate-400"
              }
            >
              {b.label === "Baseline"
                ? b.delta
                : `${b.delta > 0 ? "+" : ""}${b.delta}`}
            </span>
          </div>
        ))}
        <div className="mt-2 flex items-center justify-between border-t border-white/8 pt-3 text-sm font-bold">
          <span>Eye Score</span>
          <span style={{ color }}>{todayScore.score}</span>
        </div>
      </Card>
    </div>
  );
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

function statusLine(status: string) {
  switch (status) {
    case "Great":
      return "Your eyes look well-rested and comfortable. Keep it up.";
    case "Good":
      return "Comfortable overall — a few small habits could lift you higher.";
    case "Strained":
      return "Your eyes are showing some strain. A relief break may help.";
    default:
      return "Your eyes need some care today. Try a soothing session and rest.";
  }
}
