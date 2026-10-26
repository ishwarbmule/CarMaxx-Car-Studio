"use client";

import { useState } from "react";
import { Check, MessageCircle, Sparkles } from "lucide-react";
import { Reveal, SectionHeading, StaggerGroup, StaggerItem } from "./reveal";
import { PACKAGES, waLink } from "@/lib/site";
import { cn } from "@/lib/utils";

type CarSize = "hatchback" | "sedan" | "suv";

const sizes: { id: CarSize; label: string; hint: string }[] = [
  { id: "hatchback", label: "Hatchback", hint: "Swift, i10, Baleno, Altroz" },
  { id: "sedan", label: "Sedan", hint: "Dzire, City, Verna, Slavia" },
  { id: "suv", label: "SUV", hint: "Brezza, Creta, XUV700, Scorpio-N" },
];

export function Packages() {
  const [size, setSize] = useState<CarSize>("suv");

  return (
    <section id="pricing" className="relative py-24 sm:py-32" aria-label="Packages and pricing">
      <div
        className="pointer-events-none absolute right-0 top-24 h-[380px] w-[560px] rounded-full bg-brand-red/10 blur-[140px]"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Transparent Pricing"
          title={
            <>
              Honest PPF &amp; coating prices in Latur. <span className="text-brand-gradient">Zero billing shocks.</span>
            </>
          }
          description="Published starting prices by car size — like we publish our e-warranty. Exact quote depends on film variant & paint condition; free inspection settles it in 15 minutes."
        />

        {/* Size selector */}
        <Reveal className="mt-12 flex justify-center">
          <div
            role="tablist"
            aria-label="Choose your car size"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] p-1.5"
          >
            {sizes.map((s) => (
              <button
                key={s.id}
                role="tab"
                aria-selected={size === s.id}
                onClick={() => setSize(s.id)}
                className={cn(
                  "rounded-full px-5 py-2.5 text-sm font-bold transition-all",
                  size === s.id
                    ? "brand-gradient text-white shadow-[0_6px_24px_rgba(46,125,255,0.4)]"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {s.label}
                <span className="ml-1.5 hidden text-[10px] font-medium opacity-70 sm:inline">{s.hint.split(",")[0]}</span>
              </button>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.08} className="mt-3 text-center">
          <p className="text-xs text-muted-foreground">
            {sizes.find((s) => s.id === size)?.hint} · prices include materials &amp; labour
          </p>
        </Reveal>

        {/* Cards */}
        <StaggerGroup className="mt-10 grid gap-6 lg:grid-cols-3" stagger={0.1}>
          {PACKAGES.map((p) => (
            <StaggerItem key={p.id}>
              <article
                className={cn(
                  "gloss-hover group relative h-full overflow-hidden rounded-3xl border p-7 transition-all duration-500 hover:-translate-y-1.5 sm:p-8",
                  p.highlight
                    ? "border-brand/45 bg-gradient-to-b from-[#0E1B33] to-[#0B0E16] shadow-[0_20px_60px_rgba(46,125,255,0.18)]"
                    : "border-white/6 bg-white/[0.03] hover:border-white/15"
                )}
              >
                {p.highlight && (
                  <span className="absolute right-5 top-5 inline-flex items-center gap-1 rounded-full brand-gradient px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
                    <Sparkles className="h-3 w-3" /> Best Protection
                  </span>
                )}
                <h3 className="font-display text-2xl font-bold text-foreground">{p.name}</h3>
                <p className="mt-1 text-[13px] font-medium text-muted-foreground">{p.subtitle}</p>

                <div className="mt-6 flex items-baseline gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                    Starting at
                  </span>
                </div>
                <div className="font-display mt-1 text-4xl font-bold tracking-tight text-foreground tabular-nums">
                  {p.prices[size]}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.description}</p>

                <div className="gloss-line my-6 w-full opacity-80" />

                <ul className="space-y-2.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-foreground/80">
                      <Check className={cn("mt-0.5 h-4 w-4 shrink-0", p.highlight ? "text-[#7FB0FF]" : "text-[#FF6B6B]")} />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex gap-2.5">
                  <a
                    href="#booking"
                    className={cn(
                      "inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-5 py-3 text-sm font-bold transition-all hover:scale-[1.02]",
                      p.highlight
                        ? "brand-gradient text-white shadow-[0_8px_32px_rgba(46,125,255,0.45)]"
                        : "border border-white/15 text-foreground hover:border-brand/50 hover:bg-brand/10"
                    )}
                  >
                    Book {p.name}
                  </a>
                  <a
                    href={waLink(
                      `Hi CarMaxx! I want an exact quote for the ${p.name} package (${p.subtitle}) for my ${size}. My car is a `
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Get exact ${p.name} quote on WhatsApp`}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#25D366]/35 bg-[#25D366]/10 text-[#25D366] transition-all hover:scale-105 hover:bg-[#25D366]/20"
                  >
                    <MessageCircle className="h-4.5 w-4.5" />
                  </a>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <Reveal className="mt-8" delay={0.1}>
          <p className="text-center text-xs leading-relaxed text-muted-foreground">
            Prices are indicative starting bands for standard paint condition — final quote after free inspection, before any work begins.
            Partial PPF (front-end only) from ₹19,999. Bike detailing available too. {" "}
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
              Easy EMI available
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
