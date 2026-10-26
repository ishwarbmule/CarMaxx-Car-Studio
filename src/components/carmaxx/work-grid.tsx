"use client";

import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ReelCard } from "./reel-card";
import { REELS } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Filter chips for the reel wall — matches the tags on the real reels. */
const FILTERS = [
  "All",
  "PPF",
  "Ceramic",
  "Graphene",
  "Denting",
  "Interior",
  "Review",
  "Showcase",
  "Offer",
  "Studio",
] as const;

type Filter = (typeof FILTERS)[number];

/**
 * All 12 real reels from @carmaxxofficial in a filterable, animated grid.
 * Server passes nothing — REELS is static site data; the client island
 * only owns the filter state + layout animations.
 */
export function ReelsGrid() {
  const [filter, setFilter] = useState<Filter>("All");

  const reels = filter === "All" ? REELS : REELS.filter((r) => r.tag === filter);

  return (
    <MotionConfig reducedMotion="user">
      {/* Filter bar */}
      <div
        role="group"
        aria-label="Filter reels by tag"
        className="flex flex-wrap items-center justify-center gap-2"
      >
        {FILTERS.map((f) => {
          const active = filter === f;
          const count = f === "All" ? REELS.length : REELS.filter((r) => r.tag === f).length;
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={active}
              className={cn(
                "inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 py-2.5 text-sm font-bold transition-all",
                active
                  ? "brand-gradient border-transparent text-white shadow-[0_6px_24px_rgba(46,125,255,0.4)]"
                  : "border-white/10 bg-white/[0.03] text-muted-foreground hover:border-brand/40 hover:text-foreground"
              )}
            >
              {f}
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums",
                  active ? "bg-white/20 text-white" : "bg-white/8 text-muted-foreground"
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Animated grid */}
      <motion.div layout className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {reels.map((r, i) => (
            <motion.div
              key={r.id}
              layout
              initial={{ opacity: 0, scale: 0.92, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <ReelCard reel={r} eager={i < 4} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <p className="mt-7 text-center text-xs text-muted-foreground" aria-live="polite">
        Showing {reels.length} of {REELS.length} real reels from Instagram · every job shot at our Latur studio
      </p>
    </MotionConfig>
  );
}
