import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, SectionTitle } from "@/components/ui/Card";
import { ScreenHeader } from "@/components/AppShell";
import { useStore } from "@/store/AppStore";
import { formatDayLabel } from "@/lib/utils";
import { SYMPTOMS } from "@/lib/types";

const RANGES = [
  { id: 7, label: "7d" },
  { id: 14, label: "14d" },
  { id: 30, label: "30d" },
];

export function Trends() {
  const { state } = useStore();
  const [range, setRange] = useState(14);

  const checkIns = useMemo(
    () => state.checkIns.slice(-range),
    [state.checkIns, range],
  );

  const scoreSeries = checkIns.map((c) => ({
    date: formatDayLabel(c.date),
    score: c.score,
    sleep: c.sleepHours,
    screen: c.screenHours,
  }));

  const symptomFreq = useMemo(() => {
    const counts: Record<string, number> = {};
    checkIns.forEach((c) =>
      c.symptoms.forEach((s) => (counts[s] = (counts[s] ?? 0) + 1)),
    );
    return SYMPTOMS.map((s) => ({
      name: s.label,
      count: counts[s.id] ?? 0,
    })).filter((x) => x.count > 0);
  }, [checkIns]);

  const sleepVsScore = checkIns.map((c) => ({ x: c.sleepHours, y: c.score }));
  const screenVsScore = checkIns.map((c) => ({ x: c.screenHours, y: c.score }));

  const contactsVsDiscomfort = checkIns
    .filter((c) => c.eyewear === "contacts" || c.eyewear === "both")
    .map((c) => ({
      x: c.contactHours ?? 0,
      y: c.symptoms.length,
    }));

  const scanSeries = state.scans
    .slice(-8)
    .map((s) => ({
      date: formatDayLabel(s.date),
      strain:
        lvl(s.redness) + lvl(s.puffiness) + lvl(s.fatigue),
    }));

  const avgScore =
    checkIns.length > 0
      ? Math.round(
          checkIns.reduce((a, c) => a + c.score, 0) / checkIns.length,
        )
      : 0;

  return (
    <div>
      <ScreenHeader
        title="Trends"
        subtitle="Patterns across your eye comfort"
        right={
          <div className="flex gap-1 rounded-full bg-white/5 p-1">
            {RANGES.map((r) => (
              <button
                key={r.id}
                onClick={() => setRange(r.id)}
                className={
                  "rounded-full px-3 py-1.5 text-xs font-semibold transition-colors " +
                  (range === r.id
                    ? "bg-accent-blue text-white"
                    : "text-slate-400")
                }
              >
                {r.label}
              </button>
            ))}
          </div>
        }
      />

      <div className="mb-4 grid grid-cols-2 gap-3">
        <Card className="py-4">
          <SectionTitle>Avg Eye Score</SectionTitle>
          <p className="mt-1 text-3xl font-extrabold text-gradient">
            {avgScore}
          </p>
        </Card>
        <Card className="py-4">
          <SectionTitle>Check-ins</SectionTitle>
          <p className="mt-1 text-3xl font-extrabold">{checkIns.length}</p>
        </Card>
      </div>

      <ChartCard title="Eye Score over time">
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={scoreSeries} margin={chartMargin}>
            <defs>
              <linearGradient id="scoreFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#5b8def" stopOpacity={0.5} />
                <stop offset="100%" stopColor="#5b8def" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid {...gridProps} />
            <XAxis dataKey="date" {...axisProps} interval="preserveStartEnd" />
            <YAxis domain={[0, 100]} {...axisProps} width={28} />
            <Tooltip {...tooltipProps} />
            <Area
              type="monotone"
              dataKey="score"
              stroke="#5b8def"
              strokeWidth={2.5}
              fill="url(#scoreFill)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>

      {symptomFreq.length > 0 && (
        <ChartCard title="Symptom frequency">
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={symptomFreq} margin={chartMargin}>
              <CartesianGrid {...gridProps} />
              <XAxis dataKey="name" {...axisProps} interval={0} angle={-25} textAnchor="end" height={50} />
              <YAxis {...axisProps} width={24} allowDecimals={false} />
              <Tooltip {...tooltipProps} cursor={{ fill: "rgba(255,255,255,0.04)" }} />
              <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                {symptomFreq.map((_, i) => (
                  <Cell key={i} fill={["#5b8def", "#9b8cff", "#4fd1c5"][i % 3]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      )}

      <ChartCard title="Sleep vs Eye Score">
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={scoreSeries} margin={chartMargin}>
            <CartesianGrid {...gridProps} />
            <XAxis dataKey="date" {...axisProps} interval="preserveStartEnd" />
            <YAxis {...axisProps} width={28} />
            <Tooltip {...tooltipProps} />
            <Line type="monotone" dataKey="score" stroke="#5b8def" strokeWidth={2.5} dot={false} name="Score" />
            <Line type="monotone" dataKey="sleep" stroke="#9b8cff" strokeWidth={2.5} dot={false} name="Sleep (h)" />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Screen time vs Eye Score">
        <ResponsiveContainer width="100%" height={180}>
          <ScatterChart margin={chartMargin}>
            <CartesianGrid {...gridProps} />
            <XAxis type="number" dataKey="x" name="Screen h" {...axisProps} />
            <YAxis type="number" dataKey="y" name="Score" domain={[0, 100]} {...axisProps} width={28} />
            <Tooltip {...tooltipProps} cursor={{ strokeDasharray: "3 3" }} />
            <Scatter data={screenVsScore} fill="#4fd1c5" />
          </ScatterChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Sleep vs Eye Score (correlation)">
        <ResponsiveContainer width="100%" height={180}>
          <ScatterChart margin={chartMargin}>
            <CartesianGrid {...gridProps} />
            <XAxis type="number" dataKey="x" name="Sleep h" {...axisProps} />
            <YAxis type="number" dataKey="y" name="Score" domain={[0, 100]} {...axisProps} width={28} />
            <Tooltip {...tooltipProps} cursor={{ strokeDasharray: "3 3" }} />
            <Scatter data={sleepVsScore} fill="#9b8cff" />
          </ScatterChart>
        </ResponsiveContainer>
      </ChartCard>

      {contactsVsDiscomfort.length > 0 && (
        <ChartCard title="Contacts vs discomfort">
          <ResponsiveContainer width="100%" height={180}>
            <ScatterChart margin={chartMargin}>
              <CartesianGrid {...gridProps} />
              <XAxis type="number" dataKey="x" name="Contact h" {...axisProps} />
              <YAxis type="number" dataKey="y" name="Symptoms" {...axisProps} width={24} allowDecimals={false} />
              <Tooltip {...tooltipProps} cursor={{ strokeDasharray: "3 3" }} />
              <Scatter data={contactsVsDiscomfort} fill="#f2b65a" />
            </ScatterChart>
          </ResponsiveContainer>
        </ChartCard>
      )}

      <ChartCard title="Scan strain trend">
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={scanSeries} margin={chartMargin}>
            <defs>
              <linearGradient id="scanFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f2b65a" stopOpacity={0.5} />
                <stop offset="100%" stopColor="#f2b65a" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid {...gridProps} />
            <XAxis dataKey="date" {...axisProps} />
            <YAxis domain={[0, 9]} {...axisProps} width={24} />
            <Tooltip {...tooltipProps} />
            <Area type="monotone" dataKey="strain" stroke="#f2b65a" strokeWidth={2.5} fill="url(#scanFill)" />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>

      <p className="mt-2 px-1 text-[11px] text-slate-500">
        Trends are based on your self-reported check-ins and visual scans. They
        describe patterns, not diagnoses.
      </p>
    </div>
  );
}

function ChartCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Card className="mt-4 px-2 py-4">
      <SectionTitle className="px-3">{title}</SectionTitle>
      <div className="mt-3">{children}</div>
    </Card>
  );
}

function lvl(l: string) {
  return l === "low" ? 1 : l === "medium" ? 2 : 3;
}

const chartMargin = { top: 6, right: 12, bottom: 0, left: 0 };
const gridProps = { stroke: "rgba(255,255,255,0.06)", vertical: false } as const;
const axisProps = {
  stroke: "rgba(255,255,255,0.25)",
  tick: { fill: "#94a3b8", fontSize: 11 },
  tickLine: false,
  axisLine: false,
} as const;
const tooltipProps = {
  contentStyle: {
    background: "#121a30",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 12,
    fontSize: 12,
  },
  labelStyle: { color: "#cbd5e1" },
} as const;
