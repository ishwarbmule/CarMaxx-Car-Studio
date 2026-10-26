"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Check,
  FileCheck2,
  Gauge,
  IndianRupee,
  MapPin,
  MessageCircle,
  ShieldCheck,
  X,
} from "lucide-react";
import { Reveal, SectionHeading, StaggerGroup, StaggerItem } from "./reveal";
import { SITE, waLink } from "@/lib/site";

/** The six reasons a CarMaxx install outlives a roadside one. */
const pillars = [
  {
    icon: ShieldCheck,
    title: "Garware-Authorized Studio",
    desc: "The only authorized Garware PPF application studio in Latur. Genuine Hi-Tech Films, machine-cut patterns, and installs that honour warranty at any authorized studio in India.",
    accent: "text-[#7FB0FF]",
    chipAccent: "border-[#7FB0FF]/25 bg-[#7FB0FF]/8 text-[#7FB0FF]",
    chips: ["Plus · Premium · Titanium", "Pan-India warranty"],
  },
  {
    icon: FileCheck2,
    title: "Digital e-Warranty",
    desc: "Every PPF install is registered digitally under YOUR name with Garware — claim verification from any authorized studio in India, not just ours. Zero paperwork to lose.",
    accent: "text-[#FF6B6B]",
    chipAccent: "border-[#FF6B6B]/25 bg-[#FF6B6B]/8 text-[#FF9B9B]",
    chips: ["Registered to your name", "Nothing to misplace"],
  },
  {
    icon: IndianRupee,
    title: "Transparent Pricing",
    desc: "Published price bands by car size — right here on the website, before you even visit. The quote we confirm on WhatsApp is the number you pay at billing.",
    accent: "text-[#7FB0FF]",
    chipAccent: "border-[#7FB0FF]/25 bg-[#7FB0FF]/8 text-[#7FB0FF]",
    chips: ["Size-wise price bands", "No 'sir, extra' billing"],
  },
  {
    icon: Gauge,
    title: "Studio-Grade Environment",
    desc: "A dust-controlled, well-lit detailing bay with proper lifts, steamers and colour-correct inspection lighting. Films and coatings hate dust — we never give dust the chance.",
    accent: "text-[#FF6B6B]",
    chipAccent: "border-[#FF6B6B]/25 bg-[#FF6B6B]/8 text-[#FF9B9B]",
    chips: ["Dust-controlled bay", "Inspection lighting"],
  },
  {
    icon: Award,
    title: "Trained Technicians",
    desc: "Certified installers for film patterns, multi-stage paint correction and coating layers. Craftsmen with lamps and levels — not buckets and mops.",
    accent: "text-[#7FB0FF]",
    chipAccent: "border-[#7FB0FF]/25 bg-[#7FB0FF]/8 text-[#7FB0FF]",
    chips: ["Certified installers", "Multi-stage correction"],
  },
  {
    icon: BadgeCheck,
    title: "4.7★ Customer Trust",
    desc: "Rated 4.7 on Google by Latur's car owners — and you don't have to take our word for it. The gallery carries real video reviews, in customers' own words.",
    accent: "text-[#FF6B6B]",
    chipAccent: "border-[#FF6B6B]/25 bg-[#FF6B6B]/8 text-[#FF9B9B]",
    chips: ["4.7★ on Google", "Real video reviews"],
  },
];

/** Real jobs — proof, not promises. */
const proofShots = [
  {
    src: "/images/real/real-graphene-grandvitara.jpg",
    alt: "Maruti Grand Vitara with mirror-gloss graphene coating done at CarMaxx Latur — real job photo from our Instagram",
    tag: "Graphene Coating",
    caption: "Graphene gloss on a Grand Vitara",
  },
  {
    src: "/images/real/real-dent-xuv.jpg",
    alt: "Mahindra XUV dent repaired and refinished at CarMaxx Latur — real denting job photo from our Instagram",
    tag: "Denting (PDR)",
    caption: "XUV dent — pulled, finished, flawless",
  },
  {
    src: "/images/real/real-interior-brush.jpg",
    alt: "Deep interior scrubbing detail work in progress at CarMaxx studio Latur — real photo from our Instagram",
    tag: "Interior Detailing",
    caption: "Interior scrubbed to a mirror finish",
  },
];

/** The standard, spelled out. CarMaxx vs the typical roadside option. */
const comparison: { aspect: string; carmaxx: string; roadside: string }[] = [
  {
    aspect: "Film & coating quality",
    carmaxx: "Genuine Garware Hi-Tech films — Plus, Premium & Titanium variants",
    roadside: "Unbranded imported rolls with zero manufacturer backing",
  },
  {
    aspect: "Warranty",
    carmaxx: "Digital e-warranty registered to your name, verifiable pan-India",
    roadside: "A verbal promise that vanishes with the shop",
  },
  {
    aspect: "Environment",
    carmaxx: "Dust-controlled studio bay with lifts and inspection lighting",
    roadside: "Open road, tarpaulin, dust trapped under the film",
  },
  {
    aspect: "Pricing",
    carmaxx: "Published size-wise bands, confirmed before work begins",
    roadside: "Starts cheap — 'extra sir' appears at billing",
  },
  {
    aspect: "People",
    carmaxx: "Certified PPF installers and paint-correction technicians",
    roadside: "Weekend car-wash crew with a bucket and mop",
  },
  {
    aspect: "Aftercare",
    carmaxx: "Maintenance kit, care guide and free periodic checkups",
    roadside: "Pay again for every single visit",
  },
];

export function WhyCarmaxx() {
  return (
    <section
      id="why-carmaxx"
      className="relative overflow-hidden border-y border-white/5 bg-[#07090F] py-24 sm:py-32"
      aria-label="Why choose CarMaxx"
    >
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute -right-40 top-24 h-96 w-96 rounded-full bg-brand/10 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-40 bottom-40 h-96 w-96 rounded-full bg-[#FF3131]/8 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why CarMaxx"
          title={
            <>
              Anyone can wash a car. <span className="text-brand-gradient">Very few can protect one.</span>
            </>
          }
          description="Your car's paint is its most valuable — and most abused — asset. Stone chips, sun, birds, careless washes. Here's the armour we build around it, and why it outlasts everything cheaper."
        />

        {/* Pillars + studio photo bento */}
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          <Reveal className="lg:row-span-2">
            <figure className="gloss-hover group relative h-full min-h-[480px] overflow-hidden rounded-3xl border border-white/5">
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
              <StaggerItem key={p.title}>
                <div className="gloss-hover group h-full rounded-3xl border border-white/5 bg-white/[0.03] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-brand/25 sm:p-7">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 transition-colors group-hover:border-brand/40">
                      <p.icon className={`h-5 w-5 ${p.accent}`} />
                    </span>
                    <h3 className="font-display text-lg font-bold leading-snug text-foreground">{p.title}</h3>
                  </div>
                  <p className="mt-3.5 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.chips.map((c) => (
                      <span
                        key={c}
                        className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${p.chipAccent}`}
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                  <p className="mt-4 font-display text-[11px] font-bold uppercase tracking-[0.25em] text-foreground/20">
                    0{i + 1} — CarMaxx Standard
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        {/* Proof strip — real job photos */}
        <StaggerGroup className="mt-5 grid gap-5 sm:grid-cols-3" stagger={0.1}>
          {proofShots.map((s) => (
            <StaggerItem key={s.src}>
              <figure className="gloss-hover group relative aspect-[16/11] overflow-hidden rounded-3xl border border-white/5">
                <Image
                  src={s.src}
                  alt={s.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md">
                  {s.tag}
                </span>
                <figcaption className="absolute inset-x-0 bottom-0 p-4">
                  <p className="text-sm font-semibold leading-snug text-white">{s.caption}</p>
                  <p className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.18em] text-white/55">
                    Real job · @carmaxxofficial
                  </p>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* Comparison — the standard vs the alternative */}
        <Reveal className="mt-16">
          <div className="overflow-hidden rounded-3xl border border-white/8 bg-white/[0.02]">
            <div className="border-b border-white/8 px-6 py-6 sm:px-8">
              <h3 className="font-display text-xl font-bold text-foreground sm:text-2xl">
                The CarMaxx Standard <span className="text-muted-foreground">vs</span>{" "}
                <span className="text-brand-gradient">a roadside wash</span>
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Detailing is one of those trades where the cheap option costs the most. Here&apos;s the difference, row by row.
              </p>
            </div>
            <div className="hidden grid-cols-[170px_1fr_1fr] gap-px bg-white/5 text-[11px] font-bold uppercase tracking-[0.22em] text-muted-foreground sm:grid">
              <div className="bg-[#0A0D15] px-6 py-4">Compare</div>
              <div className="flex items-center gap-2 bg-[#0A0D15] px-6 py-4 text-[#7FB0FF]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" /> CarMaxx
              </div>
              <div className="flex items-center gap-2 bg-[#0A0D15] px-6 py-4 text-[#FF9B9B]">
                <X className="h-4 w-4" aria-hidden="true" /> Roadside
              </div>
            </div>
            <StaggerGroup className="divide-y divide-white/5" stagger={0.05}>
              {comparison.map((row) => (
                <StaggerItem key={row.aspect}>
                  <div className="grid gap-3 px-6 py-5 sm:grid-cols-[170px_1fr_1fr] sm:gap-px sm:bg-transparent">
                    <p className="font-display text-sm font-bold text-foreground sm:pt-1">{row.aspect}</p>
                    <p className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/80">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#25D366]" aria-hidden="true" />
                      {row.carmaxx}
                    </p>
                    <p className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground/75">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B6B]" aria-hidden="true" />
                      {row.roadside}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </Reveal>

        {/* Walk-in CTA band */}
        <Reveal className="mt-10">
          <div className="relative overflow-hidden rounded-3xl border border-brand/20 bg-gradient-to-br from-brand/12 via-white/[0.03] to-[#FF3131]/10 px-6 py-8 sm:px-10 sm:py-10">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <h3 className="font-display text-xl font-bold text-foreground sm:text-2xl">
                  Judge us in person — the first paint inspection is free.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Bring your car in. We&apos;ll put it under inspection lamps, mark every swirl and chip on a checklist,
                  and hand you a written recommendation — whether you book with us or not.
                </p>
              </div>
              <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
                <a
                  href={SITE.social.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full brand-gradient px-6 py-3.5 text-sm font-bold text-white transition-transform hover:scale-[1.02]"
                >
                  <MapPin className="h-4 w-4" /> Get Directions
                </a>
                <a
                  href={waLink("Hi CarMaxx! I'd like to book a free paint inspection for my car.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-6 py-3.5 text-sm font-bold text-[#25D366] transition-colors hover:bg-[#25D366]/20"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-8 text-center">
          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7FB0FF] transition-colors hover:text-foreground"
          >
            Read our full story
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
