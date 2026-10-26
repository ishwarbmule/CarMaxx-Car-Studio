import type { Metadata } from "next";
import Image from "next/image";
import {
  Check,
  ClipboardCheck,
  Clock,
  Droplets,
  IndianRupee,
  KeyRound,
  MessageCircle,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PageShell } from "@/components/carmaxx/page-shell";
import { PageHero } from "@/components/carmaxx/page-hero";
import { CtaBand } from "@/components/carmaxx/cta-band";
import { Reveal, SectionHeading, StaggerGroup, StaggerItem } from "@/components/carmaxx/reveal";
import { PACKAGES, SERVICES, SITE, waLink } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Car Detailing Services in Latur — PPF, Ceramic, Graphene",
  description:
    "The full CarMaxx service menu: Garware PPF from ₹19,999 with up to 10-yr e-warranty, 9H ceramic from ₹9,999, graphene coating, PDR denting, painting and accessories — Ausa–Latur Road, Latur.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Car Detailing Services in Latur — PPF, Ceramic, Graphene | CarMaxx",
    description:
      "Garware PPF, ceramic & graphene coatings, PDR denting, painting and accessories — transparent prices, fixed written quotes. CarMaxx, Latur.",
    url: `${SITE.url}/services`,
    siteName: "CarMaxx Car Detailing Studio",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/og-card.jpg",
        width: 1152,
        height: 864,
        alt: "CarMaxx car detailing services in Latur — PPF, ceramic, graphene",
      },
    ],
  },
};

const PROCESS_STEPS = [
  {
    icon: Search,
    title: "Inspection",
    text: "Free paint inspection under colour-corrected lights. We show you what we find — swirls, chips, etching — and what it honestly needs.",
  },
  {
    icon: ClipboardCheck,
    title: "Quote",
    text: "A fixed written quote: film or coating variant, coverage, timeline, price. You sign off before a single tool touches the car.",
  },
  {
    icon: Droplets,
    title: "Execution",
    text: "Dust-controlled bay, certified installers, multi-stage correction. You get WhatsApp progress as the work happens.",
  },
  {
    icon: KeyRound,
    title: "Delivery + walkthrough",
    text: "Final inspection under the light bars, e-warranty registered, care kit handed over — plus a walkthrough of everything we did.",
  },
];

const SERVICE_FAQS = [
  {
    q: "How long does a full-body PPF job take?",
    a: "Plan for 1–3 days depending on coverage and film variant: day one is wash, decontamination and paint correction; wrapping and edge work follow. Partial coverage (front-end, luggage zone) can finish same-day. You get a committed timeline at booking and WhatsApp progress until handover.",
  },
  {
    q: "Is ceramic coating worth it in Latur's conditions?",
    a: "Yes — Latur is exactly the climate ceramic was made for. Hard water spots, dust, strong sun and highway grit are what the 9H layer absorbs so your clear coat doesn't. From ₹9,999 it's the best gloss-per-rupee upgrade we offer; graphene pushes that gloss and heat resistance further if you want the flagship finish.",
  },
  {
    q: "Do you handle insurance claims for denting and painting?",
    a: "We assist with claim documentation — damage photographs, repair estimates and cause-of-damage notes — so your cashless or reimbursement claim with your insurer goes smoothly. The claim itself runs between you and your insurance company; our part is making sure the paperwork is airtight.",
  },
  {
    q: "Which Garware film variant is right for my car?",
    a: "Plus is the honest value pick for daily drivers. Premium adds gloss and stronger self-healing — our most-booked variant. Titanium is the flagship with the longest coverage, up to a 10-year Garware e-warranty. We recommend after inspecting your paint condition and how you use the car — the free inspection settles it in 15 minutes.",
  },
];

export default function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Services"
        title={
          <>
            Every way we <span className="text-brand-gradient">protect your paint</span>
          </>
        }
        description="Six studio-grade services, transparent starting prices, and a fixed written quote before any tool touches your car. Scroll the full menu or jump straight to what your car needs."
      >
        {SERVICES.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="inline-flex min-h-11 items-center rounded-full border border-white/12 bg-white/[0.03] px-4 py-3 text-xs font-bold text-muted-foreground transition-all hover:border-brand/50 hover:bg-brand/10 hover:text-[#7FB0FF]"
          >
            {s.name}
          </a>
        ))}
      </PageHero>

      {/* ── Six service detail sections ── */}
      {SERVICES.map((s, i) => (
        <section
          key={s.id}
          id={s.id}
          aria-label={`${s.name} — car detailing service in Latur`}
          className={cn(
            "relative overflow-hidden py-16 sm:py-24",
            i % 2 === 1 && "border-y border-white/5 bg-[#07090F]"
          )}
        >
          {i % 2 === 0 && (
            <div
              className="pointer-events-none absolute -right-40 top-10 h-72 w-72 rounded-full bg-brand/8 blur-[120px]"
              aria-hidden="true"
            />
          )}
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              {/* Image */}
              <Reveal className={cn(i % 2 === 1 && "lg:order-2")}>
                <div className="gloss-hover group relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/10 shadow-[0_24px_70px_rgba(0,0,0,0.5)]">
                  <Image
                    src={s.image}
                    alt={s.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    priority={i === 0}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  {s.popular && (
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full brand-gradient px-3 py-1.5 text-[11px] font-bold text-white shadow-lg">
                      <Sparkles className="h-3 w-3" aria-hidden="true" /> Most Booked
                    </span>
                  )}
                  <span className="absolute bottom-4 right-4 rounded-full border border-white/15 bg-black/55 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur-md">
                    from {s.priceFrom}
                  </span>
                </div>
              </Reveal>

              {/* Copy */}
              <div className={cn(i % 2 === 1 && "lg:order-1")}>
                <Reveal delay={0.08}>
                  <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#7FB0FF]">
                    <span className="gloss-line w-8" aria-hidden="true" />0{i + 1} · {s.hindi}
                  </p>
                  <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                    {s.name}
                  </h2>
                  <p className="mt-2 text-lg font-medium text-brand-gradient">{s.tagline}</p>
                  <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">
                    {s.description}
                  </p>
                </Reveal>

                <Reveal delay={0.14}>
                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {s.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm text-foreground/80">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#7FB0FF]" aria-hidden="true" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </Reveal>

                <Reveal delay={0.2}>
                  <div className="mt-7 flex flex-wrap gap-2.5">
                    <span className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-bold text-foreground">
                      <IndianRupee className="h-4 w-4 text-[#7FB0FF]" aria-hidden="true" />
                      From {s.priceFrom}
                    </span>
                    <span className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-bold text-foreground">
                      <Clock className="h-4 w-4 text-[#7FB0FF]" aria-hidden="true" />
                      {s.duration}
                    </span>
                    {s.warranty && (
                      <span className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-brand/25 bg-brand/10 px-4 py-2.5 text-sm font-bold text-[#7FB0FF]">
                        <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                        {s.warranty}
                      </span>
                    )}
                  </div>
                </Reveal>

                <Reveal delay={0.26}>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <a
                      href="/#booking"
                      className="inline-flex items-center justify-center gap-2 rounded-full brand-gradient px-7 py-3.5 text-sm font-bold text-white shadow-[0_0_32px_rgba(46,125,255,0.35)] transition-transform hover:scale-[1.02]"
                    >
                      Book this service
                    </a>
                    <a
                      href={waLink(
                        `Hi CarMaxx! I'd like a quote for ${s.name} (${s.tagline}). My car is a `
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Get a ${s.name} quote on WhatsApp`}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-7 py-3.5 text-sm font-bold text-[#25D366] transition-colors hover:bg-[#25D366]/20"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      WhatsApp enquiry
                    </a>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* ── Named packages ── */}
      <section
        id="packages"
        className="relative overflow-hidden py-20 sm:py-28"
        aria-label="Detailing packages and pricing in Latur"
      >
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-[380px] w-[860px] -translate-x-1/2 rounded-full bg-brand/10 blur-[140px]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Transparent Pricing"
            title={
              <>
                Three ways to <span className="text-brand-gradient">max out your gloss</span>
              </>
            }
            description="Our most-booked bundles with honest size-tier pricing — the final quote is fixed after a free 15-minute inspection, before any work begins."
          />

          <StaggerGroup className="mt-14 grid gap-6 lg:grid-cols-3" stagger={0.1}>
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
                      <Sparkles className="h-3 w-3" aria-hidden="true" /> Best Protection
                    </span>
                  )}
                  <h3 className="font-display text-2xl font-bold text-foreground">{p.name}</h3>
                  <p className="mt-1 text-[13px] font-medium text-muted-foreground">{p.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.description}</p>

                  {/* Size-tier prices */}
                  <div className="mt-6 grid grid-cols-3 gap-2 rounded-2xl border border-white/6 bg-white/[0.03] p-3">
                    {(
                      [
                        { id: "hatchback", label: "Hatchback" },
                        { id: "sedan", label: "Sedan" },
                        { id: "suv", label: "SUV" },
                      ] as const
                    ).map((tier) => (
                      <div key={tier.id} className="text-center">
                        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                          {tier.label}
                        </p>
                        <p className="font-display mt-1 text-sm font-bold tabular-nums text-foreground sm:text-base">
                          {p.prices[tier.id]}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="gloss-line my-6 w-full opacity-80" />

                  <ul className="space-y-2.5">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-foreground/80">
                        <Check
                          className={cn("mt-0.5 h-4 w-4 shrink-0", p.highlight ? "text-[#7FB0FF]" : "text-[#FF6B6B]")}
                          aria-hidden="true"
                        />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex gap-2.5">
                    <a
                      href="/#booking"
                      className={cn(
                        "inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-5 py-3.5 text-sm font-bold transition-all hover:scale-[1.02]",
                        p.highlight
                          ? "brand-gradient text-white shadow-[0_8px_32px_rgba(46,125,255,0.45)]"
                          : "border border-white/15 text-foreground hover:border-brand/50 hover:bg-brand/10"
                      )}
                    >
                      Book {p.name}
                    </a>
                    <a
                      href={waLink(
                        `Hi CarMaxx! I want an exact quote for the ${p.name} package (${p.subtitle}). My car is a `
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Get an exact ${p.name} quote on WhatsApp`}
                      className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#25D366]/35 bg-[#25D366]/10 text-[#25D366] transition-all hover:scale-105 hover:bg-[#25D366]/20"
                    >
                      <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <Reveal className="mt-8" delay={0.1}>
            <p className="text-center text-xs leading-relaxed text-muted-foreground">
              Prices include materials &amp; labour and are indicative starting bands for standard paint condition.
              Partial PPF (front-end only) from ₹19,999. Bike detailing available too.{" "}
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                Easy EMI available
              </span>
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── Process strip ── */}
      <section
        className="border-y border-white/5 bg-[#07090F] py-20 sm:py-28"
        aria-label="How every CarMaxx job runs"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="The Process"
            title={
              <>
                Inspection to handover, <span className="text-brand-gradient">zero mystery</span>
              </>
            }
            description="Every CarMaxx job — from a single dent to a full-body wrap — runs the same disciplined line, so you always know what's happening to your car."
          />
          <StaggerGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.1}>
            {PROCESS_STEPS.map((step, i) => (
              <StaggerItem key={step.title}>
                <article className="gloss-hover relative h-full rounded-3xl border border-white/6 bg-white/[0.03] p-7 transition-all hover:-translate-y-1 hover:border-brand/30">
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-brand/25 bg-brand/10 text-[#7FB0FF]">
                      <step.icon className="h-5.5 w-5.5" aria-hidden="true" />
                    </span>
                    <span className="font-display text-4xl font-bold tabular-nums text-white/8" aria-hidden="true">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="font-display mt-5 text-lg font-bold text-foreground">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ── Service FAQs ── */}
      <section className="py-20 sm:py-28" aria-label="Service questions">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Service Questions"
            title={
              <>
                Asked before every booking — <span className="text-brand-gradient">answered straight</span>
              </>
            }
            description="Timelines, value, insurance and film variants. If yours isn't covered here, WhatsApp us — a human replies within minutes during studio hours."
          />
          <Reveal className="mt-12">
            <Accordion type="single" collapsible defaultValue="sfaq-0" className="space-y-3.5">
              {SERVICE_FAQS.map((f, i) => (
                <AccordionItem
                  key={f.q}
                  value={`sfaq-${i}`}
                  className="gloss-hover rounded-2xl border border-white/6 bg-white/[0.03] px-5 transition-colors data-[state=open]:border-brand/35 sm:px-6"
                >
                  <AccordionTrigger className="py-5 text-left font-display text-[15px] font-bold leading-snug text-foreground hover:no-underline sm:text-base">
                    <span className="flex items-center gap-3">
                      <span className="hidden font-mono text-xs font-bold text-brand/70 sm:inline">0{i + 1}</span>
                      {f.q}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Pick a service. We'll handle the rest."
        subtitle="Tell us your car and what it needs — we confirm your slot on WhatsApp within minutes, free inspection included."
      />
    </PageShell>
  );
}
