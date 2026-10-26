"use client";

import type { ReactNode } from "react";
import { Reveal } from "./reveal";

/**
 * Compact hero band for sub-pages (clears the 72px fixed header via PageShell).
 */
export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/5 bg-[#07090F] pb-14 pt-16 sm:pb-16 sm:pt-20">
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-brand/10 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 top-10 h-64 w-64 rounded-full bg-[#FF3131]/8 blur-[100px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/25 bg-brand/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7FB0FF]">
            <span
              className="h-1.5 w-1.5 rounded-full bg-brand animate-pulse-dot"
              style={{ animationName: "pulse-dot" }}
            />
            {eyebrow}
          </span>
          <h1 className="font-display mt-5 text-4xl font-bold leading-[1.06] tracking-tight text-foreground sm:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {description}
            </p>
          )}
          {children && <div className="mt-7 flex flex-wrap items-center justify-center gap-3">{children}</div>}
          <div className="gloss-line mx-auto mt-8 w-40" />
        </Reveal>
      </div>
    </section>
  );
}
