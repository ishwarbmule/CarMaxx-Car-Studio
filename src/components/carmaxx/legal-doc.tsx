"use client";

import type { ReactNode } from "react";
import { Reveal } from "./reveal";
import { PageHero } from "./page-hero";

/**
 * Shared frame for legal pages (Privacy Policy, Terms, etc.) —
 * clean dark editorial typography, sticky via PageShell.
 */
export function LegalDoc({
  eyebrow,
  title,
  intro,
  updated = "Last updated: October 2026",
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: string;
  updated?: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} description={intro}>
        <span className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-muted-foreground">
          {updated}
        </span>
      </PageHero>
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="space-y-10">{children}</div>
        <Reveal className="mt-14 rounded-2xl border border-white/8 bg-white/[0.03] p-6">
          <h2 className="font-display text-lg font-bold text-foreground">Questions about this page?</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Reach us on WhatsApp or call during studio hours — we&apos;ll explain anything here in plain words,
            in English, Hindi or Marathi.
          </p>
        </Reveal>
      </section>
    </>
  );
}

/** One numbered block inside a LegalDoc. */
export function LegalSection({
  n,
  heading,
  children,
}: {
  n: number;
  heading: string;
  children: ReactNode;
}) {
  return (
    <Reveal className="scroll-mt-24">
      <div className="flex items-center gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-brand/30 bg-brand/10 font-display text-xs font-bold text-[#7FB0FF]">
          {String(n).padStart(2, "0")}
        </span>
        <h2 className="font-display text-xl font-bold text-foreground">{heading}</h2>
      </div>
      <div className="mt-4 space-y-3 border-l border-white/8 pl-4 text-[15px] leading-relaxed text-muted-foreground sm:pl-6">
        {children}
      </div>
    </Reveal>
  );
}

/** Bulleted list inside a LegalSection. */
export function LegalList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-[#7FB0FF]">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}
