"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Live open/closed status chip (IST 10:00–21:00, all 7 days).
 * Same logic as the header chip — reused as a local island on the Contact page.
 */
export function StudioStatusChip({ className }: { className?: string }) {
  const [open, setOpen] = useState(true);

  useEffect(() => {
    const check = () => {
      const now = new Date();
      // IST = UTC+5:30
      const ist = new Date(now.getTime() + (330 + now.getTimezoneOffset()) * 60000);
      const h = ist.getHours() + ist.getMinutes() / 60;
      setOpen(h >= 10 && h < 21);
    };
    check();
    const t = setInterval(check, 60000);
    return () => clearInterval(t);
  }, []);

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium",
        open
          ? "border-emerald-400/25 bg-emerald-400/10 text-emerald-300"
          : "border-amber-400/25 bg-amber-400/10 text-amber-300",
        className
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full animate-pulse-dot",
          open ? "bg-emerald-400" : "bg-amber-400"
        )}
        style={{ animationName: "pulse-dot" }}
      />
      {open ? "Open now · till 9 PM" : "Opens 10 AM"}
    </span>
  );
}
