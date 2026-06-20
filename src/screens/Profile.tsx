import { useNavigate } from "react-router-dom";
import {
  Glasses,
  Briefcase,
  Bell,
  Link2,
  ShieldCheck,
  RotateCcw,
  ChevronRight,
} from "lucide-react";
import { Card, SectionTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Pill, Disclaimer } from "@/components/ui/Misc";
import { ScreenHeader } from "@/components/AppShell";
import { useStore } from "@/store/AppStore";
import type { EyewearChoice, ScreenWorkType } from "@/lib/types";

const EYEWEAR: { id: EyewearChoice; label: string }[] = [
  { id: "contacts", label: "Contacts" },
  { id: "glasses", label: "Glasses" },
  { id: "both", label: "Both" },
  { id: "neither", label: "Neither" },
];

const WORK: { id: ScreenWorkType; label: string }[] = [
  { id: "developer", label: "Developer" },
  { id: "gamer", label: "Gamer" },
  { id: "designer", label: "Designer" },
  { id: "student", label: "Student" },
  { id: "office", label: "Office worker" },
];

export function Profile() {
  const navigate = useNavigate();
  const { state, updateProfile, reset } = useStore();
  const p = state.profile;

  return (
    <div>
      <ScreenHeader title="Profile" subtitle={p.name || "Your vision profile"} />

      {/* Vision profile */}
      <div className="mb-3 flex items-center gap-2">
        <Glasses className="h-4 w-4 text-accent-blue" />
        <SectionTitle>Vision profile</SectionTitle>
      </div>
      <Card className="space-y-5">
        <div>
          <p className="mb-2 text-sm text-slate-300">Glasses / contacts preference</p>
          <div className="grid grid-cols-4 gap-2">
            {EYEWEAR.map((e) => (
              <Pill
                key={e.id}
                active={p.eyewearPreference === e.id}
                onClick={() => updateProfile({ eyewearPreference: e.id })}
                className="px-2 py-2.5 text-xs"
              >
                {e.label}
              </Pill>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="text-slate-300">Contact lens wear limit</span>
            <span className="font-semibold text-accent-blue">
              {p.contactWearLimitHours}h
            </span>
          </div>
          <input
            type="range"
            min={4}
            max={14}
            step={1}
            value={p.contactWearLimitHours}
            onChange={(e) =>
              updateProfile({ contactWearLimitHours: +e.target.value })
            }
            className="w-full accent-accent-blue"
          />
        </div>
      </Card>

      {/* Work type */}
      <div className="mb-3 mt-6 flex items-center gap-2">
        <Briefcase className="h-4 w-4 text-accent-violet" />
        <SectionTitle>Screen work type</SectionTitle>
      </div>
      <Card>
        <div className="grid grid-cols-2 gap-2">
          {WORK.map((w) => (
            <Pill
              key={w.id}
              active={p.workType === w.id}
              onClick={() => updateProfile({ workType: w.id })}
            >
              {w.label}
            </Pill>
          ))}
        </div>
      </Card>

      {/* Connections */}
      <div className="mb-3 mt-6 flex items-center gap-2">
        <Link2 className="h-4 w-4 text-accent-teal" />
        <SectionTitle>Connected data</SectionTitle>
      </div>
      <Card className="space-y-1">
        {Object.keys(p.connections).map((key) => (
          <div
            key={key}
            className="flex items-center justify-between py-2.5"
          >
            <span className="text-sm text-slate-200">{key}</span>
            <Toggle
              on={p.connections[key]}
              onClick={() =>
                updateProfile({
                  connections: {
                    ...p.connections,
                    [key]: !p.connections[key],
                  },
                })
              }
            />
          </div>
        ))}
        <p className="pt-2 text-xs text-slate-500">
          Integrations are placeholders in this preview. Connecting would let
          Vision AI factor in sleep, activity, and screen time automatically.
        </p>
      </Card>

      {/* Reminders */}
      <div className="mb-3 mt-6 flex items-center gap-2">
        <Bell className="h-4 w-4 text-accent-blue" />
        <SectionTitle>Reminders</SectionTitle>
      </div>
      <Card className="space-y-1">
        <ReminderRow
          label="Daily eye check-in"
          on={p.reminders.dailyCheck}
          onClick={() =>
            updateProfile({
              reminders: { ...p.reminders, dailyCheck: !p.reminders.dailyCheck },
            })
          }
        />
        <ReminderRow
          label="Screen break nudges"
          on={p.reminders.breakNudges}
          onClick={() =>
            updateProfile({
              reminders: {
                ...p.reminders,
                breakNudges: !p.reminders.breakNudges,
              },
            })
          }
        />
        <ReminderRow
          label="Bedtime wind-down"
          on={p.reminders.bedtimeWindDown}
          onClick={() =>
            updateProfile({
              reminders: {
                ...p.reminders,
                bedtimeWindDown: !p.reminders.bedtimeWindDown,
              },
            })
          }
        />
      </Card>

      {/* Safety */}
      <div className="mb-3 mt-6 flex items-center gap-2">
        <ShieldCheck className="h-4 w-4 text-accent-teal" />
        <SectionTitle>Disclaimer & safety</SectionTitle>
      </div>
      <Card>
        <Disclaimer />
        <button
          onClick={() => navigate("/relief")}
          className="mt-4 flex w-full items-center justify-between rounded-2xl bg-white/[0.03] px-4 py-3 text-sm"
        >
          <span>Review urgent-care guidance</span>
          <ChevronRight className="h-4 w-4 text-slate-500" />
        </button>
      </Card>

      <Button
        full
        variant="danger"
        className="mt-6"
        onClick={() => {
          if (confirm("Reset all demo data and onboarding?")) {
            reset();
            navigate("/", { replace: true });
          }
        }}
      >
        <RotateCcw className="h-4 w-4" /> Reset demo data
      </Button>

      <p className="mt-6 text-center text-xs text-slate-600">
        Vision AI · wellness preview · v0.1
      </p>
    </div>
  );
}

function ReminderRow({
  label,
  on,
  onClick,
}: {
  label: string;
  on: boolean;
  onClick: () => void;
}) {
  return (
    <div className="flex items-center justify-between py-2.5">
      <span className="text-sm text-slate-200">{label}</span>
      <Toggle on={on} onClick={onClick} />
    </div>
  );
}

function Toggle({ on, onClick }: { on: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={
        "relative h-7 w-12 rounded-full transition-colors " +
        (on ? "bg-accent-blue" : "bg-white/10")
      }
    >
      <span
        className={
          "absolute top-1 h-5 w-5 rounded-full bg-white transition-all " +
          (on ? "left-6" : "left-1")
        }
      />
    </button>
  );
}
