import { Outlet } from "react-router-dom";
import { TabBar } from "./TabBar";

export function AppShell() {
  return (
    <div className="relative mx-auto min-h-full max-w-md">
      <main className="px-5 pb-28 pt-[calc(env(safe-area-inset-top)+1.25rem)]">
        <Outlet />
      </main>
      <TabBar />
    </div>
  );
}

export function ScreenHeader({
  title,
  subtitle,
  right,
}: {
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
}) {
  return (
    <header className="mb-6 flex items-end justify-between gap-3 animate-fadeUp">
      <div>
        <h1 className="text-[28px] font-extrabold leading-tight tracking-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-1 text-sm text-slate-400">{subtitle}</p>
        )}
      </div>
      {right}
    </header>
  );
}
