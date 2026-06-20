import { NavLink } from "react-router-dom";
import { Home, ScanEye, LineChart, HeartPulse, User } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { to: "/home", label: "Home", icon: Home },
  { to: "/scan", label: "Scan", icon: ScanEye },
  { to: "/trends", label: "Trends", icon: LineChart },
  { to: "/relief", label: "Relief", icon: HeartPulse },
  { to: "/profile", label: "Profile", icon: User },
];

export function TabBar() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 mx-auto max-w-md">
      <div className="mx-3 mb-3 flex items-center justify-around rounded-3xl border border-white/8 bg-ink-soft/90 px-2 py-2 shadow-card backdrop-blur-xl">
        {tabs.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                "flex flex-1 flex-col items-center gap-1 rounded-2xl py-2 text-[10px] font-medium transition-colors",
                isActive ? "text-white" : "text-slate-500",
              )
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={cn(
                    "grid h-9 w-9 place-items-center rounded-xl transition-all",
                    isActive &&
                      "bg-gradient-to-br from-accent-blue/30 to-accent-violet/30 shadow-glow",
                  )}
                >
                  <Icon
                    size={20}
                    strokeWidth={isActive ? 2.4 : 2}
                    className={isActive ? "text-accent-blue" : ""}
                  />
                </span>
                {label}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
