"use client";

import Image from "next/image";
import { Award, BadgeCheck, FileCheck2, Gauge, IndianRupee, ShieldCheck } from "lucide-react";
import { Reveal, SectionHeading, StaggerGroup, StaggerItem } from "./reveal";

const pillars = [
  {
    icon: ShieldCheck,
    title: "Garware-Authorized Studio",
    desc: "The only authorized Garware PPF application studio in Latur. Genuine films, verified installs, warranty honoured anywhere in India.",
    accent: "text-[#7FB0FF]",
    span: "lg:col-span-2",
  },
  {
    icon: FileCheck2,
    title: "Digital e-Warranty",
    desc: "Every PPF job is registered under your name with Garware's digital e-warranty — claim verification from any authorized studio, pan-India.",
    accent: "text-[#FF6B6B]",
    span: "",
  },
  {
    icon: IndianRupee,
    title: "Transparent Pricing",
    desc: "Published price bands by car size. No surprise additions, no 'sir paint extra' at billing — what we quote is what you pay.",
    accent: "text-[#7FB0FF]",
    span: "",
  },
  {
    icon: Gauge,
    title: "Studio-Grade Environment",
    desc: "Dust-controlled, well-lit detailing bay with proper lifts, tools and inspection lighting — not a tarpaulin on the road.",
    accent: "text-[#FF6B6B]",
    span: "lg:col-span-2",
  },
  {
    icon: Award,
    title: "Trained Technicians",
    desc: "Certified installers for PPF patterns, multi-stage paint correction and coating applications — craftsmen, not car washers.",
    accent: "text-[#7FB0FF]",
    span: "",
  },
  {
    icon: BadgeCheck,
    title: "4.7★ Customer Trust",
    desc: "Rated 4.7 on Google by Latur's car owners — earned one flawless delivery at a time.",
    accent: "text-[#FF6B6B]",
    span: "",
  },
];

export function WhyCarmaxx() {
  return (
    <section
      id="why-carmaxx"
      className="relative border-y border-white/5 bg-[#07090F] py-24 sm:py-32"
      aria-label="Why choose CarMaxx"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why CarMaxx"
          title={
            <>
              Anyone can wash a car. <span className="text-brand-gradient">Very few can protect one.</span>
            </>
          }
          description="We built CarMaxx around one belief: your car's paint is its most valuable — and most abused — asset. Here's how we defend it."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {/* Bento: real storefront photo card spans 1 col on lg */}
          <Reveal className="lg:row-span-2">
            <figure className="gloss-hover group relative h-full min-h-[420px] overflow-hidden rounded-3xl border border-white/5">
              <Image
                src="/brand/gmaps-cover.jpg"
                alt="CarMaxx Car Detailing Studio storefront at night with illuminated GARWARE PPF Application Studio and CARMAXX signage on Ausa-Latur Road, Latur"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/10" />
              <figcaption className="absolute inset-x-0 bottom-0 p-6">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/50 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF3131]" /> Our Studio · Ausa–Latur Rd
                </span>
                <p className="font-display mt-3 text-xl font-bold text-white">
                  The studio behind your car&apos;s shine
                </p>
                <p className="mt-1 text-[13px] text-white/70">
                  Walk in for a free paint inspection — see the films, coatings and booth yourself.
                </p>
              </figcaption>
            </figure>
          </Reveal>

          <StaggerGroup className="contents" stagger={0.07}>
            {pillars.map((p, i) => (
              <StaggerItem key={p.title} className={p.span}>
                <div className="gloss-hover group h-full rounded-3xl border border-white/5 bg-white/[0.03] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-brand/25 sm:p-7">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 transition-colors group-hover:border-brand/40">
                      <p.icon className={`h-5 w-5 ${p.accent}`} />
                    </span>
                    <h3 className="font-display text-lg font-bold leading-snug text-foreground">{p.title}</h3>
                  </div>
                  <p className="mt-3.5 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                  <p className="mt-4 font-display text-[11px] font-bold uppercase tracking-[0.25em] text-foreground/20">
                    0{i + 1} — CarMaxx Standard
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
