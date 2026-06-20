import type { Level } from "@/lib/types";
import { cn } from "@/lib/utils";

export function LevelBadge({ level }: { level: Level }) {
  const map: Record<Level, string> = {
    low: "bg-accent-teal/15 text-accent-teal",
    medium: "bg-score-strained/15 text-score-strained",
    high: "bg-score-attention/15 text-score-attention",
  };
  const label = level.charAt(0).toUpperCase() + level.slice(1);
  return (
    <span
      className={cn(
        "rounded-full px-3 py-1 text-xs font-semibold",
        map[level],
      )}
    >
      {label}
    </span>
  );
}

export function Pill({
  active,
  children,
  onClick,
  className,
}: {
  active?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-2xl border px-4 py-3 text-sm font-medium transition-all active:scale-[0.97]",
        active
          ? "border-accent-blue/60 bg-accent-blue/15 text-white shadow-glow"
          : "border-white/8 bg-white/[0.03] text-slate-300 hover:bg-white/[0.07]",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function MiniBar({
  value,
  color = "#5b8def",
}: {
  value: number;
  color?: string;
}) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-white/8">
      <div
        className="h-full rounded-full transition-all duration-700"
        style={{ width: `${Math.max(4, Math.min(100, value))}%`, background: color }}
      />
    </div>
  );
}

export function Disclaimer({ className }: { className?: string }) {
  return (
    <p
      className={cn(
        "text-[11px] leading-relaxed text-slate-500",
        className,
      )}
    >
      Vision AI offers wellness guidance, not medical advice. It does not
      diagnose, prescribe, or replace an eye care professional. If symptoms are
      severe, sudden, or persistent, consider contacting an eye care
      professional.
    </p>
  );
}
