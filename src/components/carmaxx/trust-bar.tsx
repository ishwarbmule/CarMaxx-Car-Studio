"use client";

import { ShieldCheck, Sparkles, Star, Wrench } from "lucide-react";
import { Counter, Reveal } from "./reveal";
import { SITE } from "@/lib/site";

const stats = [
  { value: SITE.stats.carsDetailed, suffix: "+", label: "Cars detailed & protected" },
  { value: SITE.stats.ppfInstalled, suffix: "+", label: "PPF installs with e-warranty" },
  { value: SITE.stats.years, suffix: "+ yrs", label: "Detailing craftsmanship" },
  { value: SITE.stats.rating, suffix: "★", label: "Google rating — and counting", decimals: 1 },
];

export function TrustBar() {
  return (
    <section className="relative border-y border-white/5 bg-[#07090F]" aria-label="Trust indicators">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="text-center">
              <div className="font-display text-3xl font-bold text-foreground sm:text-4xl">
                <Counter to={s.value} suffix={s.suffix} decimals={s.decimals ?? 0} className="tabular-nums" />
              </div>
              <p className="mt-2 text-xs font-medium uppercase tracking-wider text-muted-foreground sm:text-[13px]">
                {s.label}
              </p>
              <div className="gloss-line mx-auto mt-4 w-10 opacity-70" />
            </Reveal>
          ))}
        </div>

        {/* Brand marquee */}
        <Reveal delay={0.15} className="mt-12">
          <p className="mb-5 text-center text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
            Trusted by every brand on Latur&apos;s roads
          </p>
          <div
            className="marquee-paused relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]"
            aria-hidden="true"
          >
            <div className="animate-marquee flex w-max items-center gap-10 pr-10" style={{ "--marquee-duration": "42s" } as React.CSSProperties}>
              {[...SITE.brands, ...SITE.brands].map((b, i) => (
                <span
                  key={`${b}-${i}`}
                  className="font-display whitespace-nowrap text-lg font-bold uppercase tracking-widest text-foreground/25 transition-colors hover:text-foreground/60 sm:text-xl"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Authority strip */}
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: "Garware-Authorized Studio",
              desc: "Genuine films, digital e-warranty, verified installs.",
            },
            {
              icon: Star,
              title: "4.7★ Rated on Google",
              desc: "Real reviews from Latur's car owners, not paid bots.",
            },
            {
              icon: Wrench,
              title: "Trained Studio Technicians",
              desc: "Controlled-environment bay — no roadside shortcuts.",
            },
          ].map((f, i) => (
            <Reveal key={f.title} delay={0.1 + i * 0.08}>
              <div className="gloss-hover flex items-start gap-4 rounded-2xl border border-white/5 bg-white/[0.03] p-5 transition-colors hover:border-brand/25">
                <f.icon className="mt-0.5 h-5 w-5 shrink-0 text-[#7FB0FF]" />
                <div>
                  <p className="text-sm font-bold text-foreground">{f.title}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">{f.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <Sparkles className="absolute right-6 top-6 h-4 w-4 text-foreground/15" aria-hidden="true" />
    </section>
  );
}
