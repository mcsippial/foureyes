import { useNavigate } from "react-router-dom";
import { ChevronRight, AlertTriangle } from "lucide-react";
import { Card, SectionTitle } from "@/components/ui/Card";
import { ScreenHeader } from "@/components/AppShell";
import { PLAYBOOKS, SYMPTOM_TO_PLAYBOOK, URGENT_CARE_FLAGS } from "@/lib/relief";
import { useStore } from "@/store/AppStore";

export function Relief() {
  const navigate = useNavigate();
  const { todayCheckIn } = useStore();

  // Suggest playbooks for today's reported symptoms first.
  const suggestedIds = new Set(
    (todayCheckIn?.symptoms ?? []).map((s) => SYMPTOM_TO_PLAYBOOK[s]),
  );
  const suggested = PLAYBOOKS.filter((p) => suggestedIds.has(p.id));
  const rest = PLAYBOOKS.filter((p) => !suggestedIds.has(p.id));

  return (
    <div>
      <ScreenHeader
        title="Relief"
        subtitle="Scenario playbooks to soothe your eyes"
      />

      {suggested.length > 0 && (
        <>
          <div className="mb-3">
            <SectionTitle>Suggested for you today</SectionTitle>
          </div>
          <div className="space-y-3">
            {suggested.map((p) => (
              <PlaybookRow
                key={p.id}
                p={p}
                onClick={() => navigate(`/relief/${p.id}`)}
                highlight
              />
            ))}
          </div>
          <div className="mb-3 mt-6">
            <SectionTitle>All playbooks</SectionTitle>
          </div>
        </>
      )}

      <div className="space-y-3">
        {rest.map((p) => (
          <PlaybookRow
            key={p.id}
            p={p}
            onClick={() => navigate(`/relief/${p.id}`)}
          />
        ))}
      </div>

      {/* Urgent care safety card */}
      <Card className="mt-6 border-score-attention/30 bg-score-attention/[0.06]">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-score-attention" />
          <h3 className="font-bold text-score-attention">Seek urgent care if…</h3>
        </div>
        <ul className="mt-3 space-y-2">
          {URGENT_CARE_FLAGS.map((f) => (
            <li key={f} className="flex gap-2 text-sm text-slate-300">
              <span className="text-score-attention">•</span> {f}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-slate-500">
          This is wellness guidance, not medical advice. When in doubt, contact
          an eye care professional or emergency services.
        </p>
      </Card>
    </div>
  );
}

function PlaybookRow({
  p,
  onClick,
  highlight,
}: {
  p: (typeof PLAYBOOKS)[number];
  onClick: () => void;
  highlight?: boolean;
}) {
  return (
    <button onClick={onClick} className="w-full text-left">
      <Card
        className="flex items-center gap-4 py-4 transition-transform active:scale-[0.99]"
        style={
          highlight
            ? { borderColor: p.accent + "55", background: p.accent + "12" }
            : undefined
        }
      >
        <div
          className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-2xl"
          style={{ background: p.accent + "22" }}
        >
          {p.emoji}
        </div>
        <div className="flex-1">
          <h3 className="font-semibold">{p.title}</h3>
          <p className="text-xs text-slate-400">{p.tagline}</p>
        </div>
        <ChevronRight className="h-5 w-5 text-slate-500" />
      </Card>
    </button>
  );
}
