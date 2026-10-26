import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck, FileBadge, Globe2, Layers, Lightbulb, MapPin, Star } from "lucide-react";
import { PageShell } from "@/components/carmaxx/page-shell";
import { PageHero } from "@/components/carmaxx/page-hero";
import { CtaBand } from "@/components/carmaxx/cta-band";
import { Counter, Reveal, SectionHeading, StaggerGroup, StaggerItem } from "@/components/carmaxx/reveal";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us — Car Detailing Studio in Latur",
  description:
    "The story of CarMaxx — Latur's only Garware-authorized PPF Application Studio. 1,800+ cars detailed, 650+ PPF installs, 4.7★ on Google. Visit us on Ausa–Latur Road, Latur.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About CarMaxx — Car Detailing Studio in Latur",
    description:
      "Latur's only Garware-authorized PPF Application Studio: 1,800+ cars detailed, 650+ PPF installs, 4.7★ on Google. Gloss Beyond Limits.",
    url: `${SITE.url}/about`,
    siteName: "CarMaxx Car Detailing Studio",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/og-card.jpg",
        width: 1152,
        height: 864,
        alt: "CarMaxx Car Detailing Studio Latur — Gloss Beyond Limits",
      },
    ],
  },
};

/** Studio milestones — honest, no inflated dates or borrowed numbers. */
const MILESTONES = [
  {
    chip: "2020",
    title: "The first bay",
    text: "CarMaxx opens on the Ausa–Latur Road with one belief: a car's paint deserves better than a roadside bucket wash.",
  },
  {
    chip: "Authorization",
    title: "Garware comes calling",
    text: "Install quality earns us the badge — Latur's only Garware-authorized PPF Application Studio. Genuine films, digital e-warranty, no unbranded rolls.",
  },
  {
    chip: "1,000th car",
    title: "The counter that matters",
    text: "Crossed a thousand cars the honest way — one inspected, corrected, sealed delivery at a time. No shortcuts, no inflating.",
  },
  {
    chip: "Today",
    title: "Same standard, bigger floor",
    text: "1,800+ cars detailed, 650+ PPF installs and a 4.7★ Google rating — defended car by car, every single day.",
  },
];

const AUTH_POINTS = [
  {
    icon: BadgeCheck,
    title: "Genuine Garware Hi-Tech Films",
    text: "Every panel we wrap uses factory-tracked Garware film — Plus, Premium or Titanium — with the batch tied to your job sheet. No unbranded imported rolls, ever.",
  },
  {
    icon: FileBadge,
    title: "e-Warranty in your name",
    text: "Each install is registered digitally under the owner's name — up to 10 years of coverage against yellowing, peeling, cracking and bubbling, depending on the film variant.",
  },
  {
    icon: Globe2,
    title: "Pan-India claim verification",
    text: "Your warranty is not locked to Latur. Any Garware-authorized studio in India can verify and honour a claim — useful if work or family takes you elsewhere.",
  },
];

const CRAFT_POINTS = [
  {
    icon: BadgeCheck,
    title: "Certified, trained installers",
    text: "Film application is a trade we train for — plotted patterns per panel, wrapped edges, and hands that have sealed 650+ cars' worth of film.",
  },
  {
    icon: Layers,
    title: "Multi-stage paint correction",
    text: "Before any film or coating touches your car, we machine-polish in measured stages until swirls and oxidation are gone — not just hidden underneath.",
  },
  {
    icon: Lightbulb,
    title: "Inspection lighting",
    text: "Colour-corrected light bars reveal every defect before we start and prove the finish at delivery. What you approve under the light is exactly what we work to.",
  },
];

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About CarMaxx"
        title={
          <>
            Latur&apos;s studio for cars that{" "}
            <span className="text-brand-gradient">deserve better</span>
          </>
        }
        description="CarMaxx began with a simple irritation: great cars in Latur getting roadside washes and being told that was detailing. Five years on, we are the city's Garware-authorized PPF Application Studio — a proper studio built around paint, not shortcuts."
      />

      {/* ── Story ── */}
      <section className="relative overflow-hidden py-20 sm:py-28" aria-label="The CarMaxx story">
        <div
          className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-brand/10 blur-[130px]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            {/* Copy */}
            <div>
              <SectionHeading
                align="left"
                eyebrow="The Story"
                title={
                  <>
                    One bay on Ausa Road. One belief:{" "}
                    <span className="text-brand-gradient">Gloss Beyond Limits.</span>
                  </>
                }
              />
              <Reveal delay={0.12}>
                <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
                  <p>
                    Around five years ago, CarMaxx opened its shutters on the Ausa–Latur Road with a modest setup
                    and an immodest goal — give Latur&apos;s car owners a place where paint is treated like the
                    asset it is. Not an open stretch of road. Not a bucket-and-foam compromise. A real studio.
                  </p>
                  <p>
                    So we built it that way from day one: dust-controlled application bays so film never traps a
                    fleck, dedicated inspection lighting so defects have nowhere to hide, and lifts for proper
                    full-panel access. Every investment since has answered one question — does it make the
                    finish better?
                  </p>
                  <p>
                    Today CarMaxx is the only Garware-authorized PPF Application Studio in Latur — a title earned
                    through install quality and defended with every car that rolls out glowing.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={0.2}>
                <blockquote className="mt-8 border-l-2 border-brand/60 pl-5">
                  <p className="font-display text-lg font-bold leading-relaxed text-foreground sm:text-xl">
                    कारमैक्स — लातूरचा अधिकृत डिटेलिंग स्टुडिओ
                  </p>
                  <cite className="mt-1.5 block text-xs font-medium not-italic text-muted-foreground">
                    CarMaxx — Latur&apos;s authorized detailing studio.
                  </cite>
                </blockquote>
              </Reveal>
            </div>

            {/* Image collage — real storefront + real studio-floor frame */}
            <Reveal delay={0.1}>
              <div className="relative mx-auto max-w-xl lg:max-w-none">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
                  <Image
                    src="/brand/gmaps-cover.jpg"
                    alt="CarMaxx Car Detailing Studio storefront on Ausa–Latur Road, Latur — the actual studio building with its signage"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-3.5 py-1.5 text-[11px] font-bold text-white backdrop-blur-md">
                    <MapPin className="h-3 w-3 text-[#7FB0FF]" aria-hidden="true" />
                    The studio, as it stands on Ausa–Latur Road
                  </span>
                </div>
                <div className="absolute -bottom-8 -right-3 aspect-[9/16] w-32 overflow-hidden rounded-2xl border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.6)] sm:-right-6 sm:w-40">
                  <Image
                    src="/images/real/real-byd-studio.jpg"
                    alt="Mahindra BE6 inside the CarMaxx detailing bay getting a graphene coating — real photo from our Instagram"
                    fill
                    sizes="(max-width: 640px) 128px, 160px"
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Stats counters ── */}
      <section className="border-y border-white/5 bg-[#07090F] py-14 sm:py-16" aria-label="CarMaxx by the numbers">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerGroup className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4" stagger={0.09}>
            {[
              { to: SITE.stats.carsDetailed, suffix: "+", decimals: 0, label: "Cars detailed & delivered" },
              { to: SITE.stats.ppfInstalled, suffix: "+", decimals: 0, label: "Garware PPF installs" },
              { to: SITE.stats.rating, suffix: "★", decimals: 1, label: "Rating on Google" },
              { to: SITE.stats.years, suffix: "+", decimals: 0, label: "Years of the craft" },
            ].map((s) => (
              <StaggerItem key={s.label}>
                <div className="gloss-hover rounded-3xl border border-white/6 bg-white/[0.03] p-6 text-center sm:p-8">
                  <p className="font-display text-4xl font-bold tabular-nums text-foreground sm:text-5xl">
                    <Counter to={s.to} suffix={s.suffix} decimals={s.decimals} className="text-brand-gradient" />
                  </p>
                  <p className="mt-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    {s.label}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
          <Reveal className="mt-8 text-center" delay={0.1}>
            <a
              href={SITE.social.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-[#7FB0FF]"
            >
              <Star className="h-4 w-4 fill-gold text-gold" aria-hidden="true" />
              Verified by real customers on Google Maps
            </a>
          </Reveal>
        </div>
      </section>

      {/* ── Garware authorization ── */}
      <section className="relative overflow-hidden py-20 sm:py-28" aria-label="What Garware authorization means">
        <div
          className="pointer-events-none absolute -right-40 top-24 h-96 w-96 rounded-full bg-brand-red/8 blur-[140px]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Garware-Authorized"
            title="What authorization actually means"
            description="Anyone can buy film online. Not anyone gets named an authorized Application Studio. Here is what the badge carries — and what it protects you from."
          />
          <StaggerGroup className="mt-14 grid gap-5 md:grid-cols-3" stagger={0.1}>
            {AUTH_POINTS.map((p) => (
              <StaggerItem key={p.title}>
                <article className="gloss-hover group h-full rounded-3xl border border-white/6 bg-white/[0.03] p-7 transition-all hover:-translate-y-1 hover:border-brand/30">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-brand/25 bg-brand/10 text-[#7FB0FF]">
                    <p.icon className="h-5.5 w-5.5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display mt-5 text-lg font-bold text-foreground">{p.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
          <Reveal className="mt-10 text-center" delay={0.1}>
            <p className="mx-auto inline-flex max-w-2xl items-center gap-2.5 rounded-full border border-brand/25 bg-brand/10 px-5 py-3 text-sm font-semibold text-[#7FB0FF]">
              <Star className="h-4 w-4 shrink-0" aria-hidden="true" />
              CarMaxx is the only Garware-authorized PPF Application Studio in Latur.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── The craft / team ── */}
      <section
        className="border-y border-white/5 bg-[#07090F] py-20 sm:py-28"
        aria-label="The craft behind every finish"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal className="order-1">
              <figure className="relative mx-auto aspect-[9/16] max-w-sm overflow-hidden rounded-3xl border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
                <Image
                  src="/images/real/real-interior-brush.jpg"
                  alt="Deep interior scrubbing at the CarMaxx studio in Latur — a real reel frame from our Instagram"
                  fill
                  sizes="(max-width: 1024px) 90vw, 384px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
                <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/55 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md">
                  Real job · Studio floor
                </span>
                <figcaption className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-sm font-semibold leading-snug text-white">
                    Interior detail, mid-scrub — brushes, extractors and patience, not shortcuts.
                  </p>
                </figcaption>
              </figure>
            </Reveal>
            <div className="order-2">
              <SectionHeading
                align="left"
                eyebrow="The Craft"
                title={
                  <>
                    Machines polish. <span className="text-brand-gradient">People perfect.</span>
                  </>
                }
                description="Equipment sets the floor; the crew sets the ceiling. Ours is trained, certified and obsessive about the last five percent — the edge, the corner, the bit under the light."
              />
              <StaggerGroup className="mt-9 space-y-5" stagger={0.09}>
                {CRAFT_POINTS.map((p) => (
                  <StaggerItem key={p.title}>
                    <div className="flex gap-4 rounded-3xl border border-white/6 bg-white/[0.03] p-5 sm:p-6">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-brand/25 bg-brand/10 text-[#7FB0FF]">
                        <p.icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-display text-base font-bold text-foreground">{p.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="py-20 sm:py-28" aria-label="The journey so far">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="The Journey"
            title="Five years, one standard"
            description="Honest milestones, in order — no borrowed photos, no inflated numbers."
          />
          <StaggerGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.1}>
            {MILESTONES.map((m, i) => (
              <StaggerItem key={m.title}>
                <article className="relative h-full rounded-3xl border border-white/6 bg-white/[0.03] p-7">
                  <span className="inline-flex items-center rounded-full brand-gradient px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-white">
                    {m.chip}
                  </span>
                  <h3 className="font-display mt-4 text-lg font-bold text-foreground">{m.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{m.text}</p>
                  <span
                    className="font-display pointer-events-none absolute -top-2 right-5 select-none text-5xl font-bold text-white/[0.04]"
                    aria-hidden="true"
                  >
                    0{i + 1}
                  </span>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <CtaBand
        title="Come see the studio for yourself"
        subtitle="Free paint inspection under our light bars — walk in any day between 10 AM and 9 PM, or book ahead for a priority lift on WhatsApp."
      />
    </PageShell>
  );
}
