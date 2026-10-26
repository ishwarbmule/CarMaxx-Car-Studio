"use client";

import { CalendarClock, Hammer, Inbox, ListChecks, Sparkles } from "lucide-react";
import type { AdminStats } from "../lib";

/**
 * Stats chip row — New (PENDING today), Today total, In progress, Completed, All.
 */
export function StatsRow({ stats }: { stats: AdminStats | null }) {
  const chips: Array<{
    label: string;
    value: number | null;
    icon: React.ReactNode;
    cls: string;
  }> = [
    {
      label: "New",
      value: stats?.pending ?? null,
      icon: <Sparkles className="h-3.5 w-3.5" aria-hidden />,
      cls: "border-amber-500/30 bg-amber-500/10 text-amber-400",
    },
    {
      label: "Today",
      value: stats?.today ?? null,
      icon: <CalendarClock className="h-3.5 w-3.5" aria-hidden />,
      cls: "border-[#2E7DFF]/30 bg-[#2E7DFF]/10 text-[#7EB3FF]",
    },
    {
      label: "In work",
      value: stats?.inProgress ?? null,
      icon: <Hammer className="h-3.5 w-3.5" aria-hidden />,
      cls: "border-violet-500/30 bg-violet-500/10 text-violet-400",
    },
    {
      label: "Done",
      value: stats?.completed ?? null,
      icon: <ListChecks className="h-3.5 w-3.5" aria-hidden />,
      cls: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    },
    {
      label: "All",
      value: stats?.total ?? null,
      icon: <Inbox className="h-3.5 w-3.5" aria-hidden />,
      cls: "border-zinc-500/30 bg-zinc-500/10 text-zinc-300",
    },
  ];

  return (
    <div
      className="-mx-4 flex gap-2 overflow-x-auto px-4 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      aria-label="Booking stats"
    >
      {chips.map((c) => (
        <div
          key={c.label}
          className={`flex min-w-[72px] shrink-0 flex-col items-center gap-0.5 rounded-xl border px-3 py-2 ${c.cls}`}
        >
          <span className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider opacity-90">
            {c.icon}
            {c.label}
          </span>
          <span className="font-display text-lg font-bold leading-none tabular-nums">
            {c.value === null ? "–" : c.value}
          </span>
        </div>
      ))}
    </div>
  );
}
