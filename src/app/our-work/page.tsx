import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, Instagram, Sparkles, Star } from "lucide-react";
import { PageShell } from "@/components/carmaxx/page-shell";
import { PageHero } from "@/components/carmaxx/page-hero";
import { CtaBand } from "@/components/carmaxx/cta-band";
import { Reveal, SectionHeading, StaggerGroup, StaggerItem } from "@/components/carmaxx/reveal";
import { ReelsGrid } from "@/components/carmaxx/work-grid";
import { db } from "@/lib/db";
import { SITE } from "@/lib/site";

/** Fresh data on every request — new jobs published from the studio show up immediately. */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Our Work — Real Car Detailing Jobs in Latur",
  description:
    "Every CarMaxx job, published fresh: PPF wraps, ceramic & graphene coatings, dent repairs and more — plus all 12 real reels from @carmaxxofficial. See the gloss for yourself.",
  alternates: { canonical: "/our-work" },
  openGraph: {
    title: "Our Work — Real Car Detailing Jobs in Latur | CarMaxx",
    description:
      "Real jobs, real gloss, nothing staged — PPF, ceramic, graphene, denting and interior work from the CarMaxx studio floor in Latur.",
    url: `${SITE.url}/our-work`,
    siteName: "CarMaxx Car Detailing Studio",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/og-card.jpg",
        width: 1152,
        height: 864,
        alt: "Real CarMaxx detailing jobs in Latur — PPF, ceramic, graphene",
      },
    ],
  },
};

/** Serializable slice of the WorkItem rows for rendering. */
type WorkCard = {
  id: string;
  title: string;
  carModel: string | null;
  service: string;
  note: string | null;
  imageUrl: string | null;
  instagramUrl: string | null;
  featured: boolean;
};

async function getWorkItems(): Promise<WorkCard[]> {
  try {
    const rows = await db.workItem.findMany({ orderBy: { createdAt: "desc" }, take: 12 });
    return rows.map((r) => ({
      id: r.id,
      title: r.title,
      carModel: r.carModel,
      service: r.service,
      note: r.note,
      imageUrl: r.imageUrl,
      instagramUrl: r.instagramUrl,
      featured: r.featured,
    }));
  } catch {
    // DB not reachable → render the page with reels only; never a broken route.
    return [];
  }
}

export default async function OurWorkPage() {
  const workItems = await getWorkItems();

  return (
    <PageShell>
      <PageHero
        eyebrow="Our Work"
        title={
          <>
            Real jobs. Real gloss. <span className="text-brand-gradient">Nothing staged.</span>
          </>
        }
        description="Every frame on this page was shot on our studio floor in Latur — the cars belong to real customers, the gloss is real work, and the reels come straight from @carmaxxofficial."
      />

      {/* ── Latest jobs (dynamic, from the studio) ── */}
      <section className="py-20 sm:py-24" aria-label="Latest jobs from the studio">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="left"
            eyebrow={
              <span className="inline-flex items-center gap-2">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#25D366]" />
                </span>
                Live
              </span>
            }
            title="Latest from the studio"
            description="Fresh off the floor — every finished job gets published here the same day, so the wall grows as the work does."
          />

          {workItems.length > 0 ? (
            <StaggerGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
              {workItems.map((w) => (
                <StaggerItem key={w.id}>
                  <article className="gloss-hover group flex h-full flex-col overflow-hidden rounded-3xl border border-white/6 bg-card transition-all duration-500 hover:-translate-y-1.5 hover:border-brand/30 hover:shadow-[0_24px_70px_rgba(0,0,0,0.5)]">
                    {w.imageUrl ? (
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <Image
                          src={w.imageUrl}
                          alt={`${w.title} — real CarMaxx ${w.service} job${w.carModel ? ` on a ${w.carModel}` : ""} in Latur`}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E16] via-transparent to-transparent" />
                      </div>
                    ) : (
                      <div
                        className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-gradient-to-br from-[#0E1B33] to-[#0B0E16]"
                        aria-hidden="true"
                      >
                        <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px gloss-line opacity-60" />
                        <p className="font-display text-2xl font-bold tracking-tight">
                          <span className="text-[#2E7DFF]">CAR</span>
                          <span className="text-[#FF3131]">MAXX</span>
                        </p>
                      </div>
                    )}
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-brand/25 bg-brand/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#7FB0FF]">
                          {w.service}
                        </span>
                        {w.featured && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-gold/40 bg-gold/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold">
                            <Star className="h-3 w-3 fill-gold text-gold" aria-hidden="true" /> Featured
                          </span>
                        )}
                      </div>
                      <h3 className="font-display mt-3 text-lg font-bold leading-snug text-foreground">{w.title}</h3>
                      {w.carModel && (
                        <p className="mt-1 text-xs font-semibold text-muted-foreground">{w.carModel}</p>
                      )}
                      {w.note && (
                        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">{w.note}</p>
                      )}
                      {w.instagramUrl && (
                        <a
                          href={w.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#F77CA6] underline-offset-4 transition-colors hover:underline"
                        >
                          <Instagram className="h-4 w-4" aria-hidden="true" />
                          Watch this job on Instagram
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGroup>
          ) : (
            <Reveal className="mt-12">
              <div className="rounded-3xl border border-dashed border-white/15 bg-white/[0.02] px-6 py-16 text-center sm:py-20">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-brand/25 bg-brand/10 text-[#7FB0FF]">
                  <Sparkles className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="font-display mt-5 text-xl font-bold text-foreground sm:text-2xl">
                  Fresh jobs land here
                </h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                  Every finished job gets published the same day, straight from the studio floor. Meanwhile —
                  the twelve real reels below need no introduction.
                </p>
                <a
                  href="#reels"
                  className="mt-7 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-bold text-foreground transition-colors hover:border-brand/50 hover:bg-brand/10"
                >
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  Watch the real reels
                </a>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* ── Twelve real reels ── */}
      <section
        id="reels"
        className="border-y border-white/5 bg-[#07090F] py-20 sm:py-28"
        aria-label="Twelve real reels from Instagram"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={
              <span className="inline-flex items-center gap-2">
                <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                From @carmaxxofficial
              </span>
            }
            title={
              <>
                Twelve real reels. <span className="text-brand-gradient">Zero retakes.</span>
              </>
            }
            description="Filter by what your car needs, then tap any card to watch the actual job video play right here — pulled from our Instagram, not a stock library."
          />
          <Reveal className="mt-12">
            <ReelsGrid />
          </Reveal>
        </div>
      </section>

      {/* ── Before / After teaser ── */}
      <section className="py-20 sm:py-28" aria-label="Before and after">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Before & After"
            title="The difference, side by side"
            description="A taste of the transformation — the full interactive slider and the real 55-second dent-to-finish reel live on the home page."
          />
          <Reveal className="mx-auto mt-14 max-w-4xl">
            <div className="grid gap-5 sm:grid-cols-2">
              {[
                {
                  src: "/images/before.jpg",
                  label: "Before",
                  alt: "Car paint before CarMaxx detailing — swirls, dullness and daily-driver wear visible under studio light",
                  caption: "Swirls, dullness, daily-driver wear.",
                },
                {
                  src: "/images/after.jpg",
                  label: "After",
                  alt: "Car paint after CarMaxx detailing — corrected, coated and reflecting with mirror gloss under studio light",
                  caption: "Corrected, coated, mirror-gloss.",
                },
              ].map((t) => (
                <figure
                  key={t.label}
                  className="gloss-hover group relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.45)]"
                >
                  <Image
                    src={t.src}
                    alt={t.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span
                    className={
                      t.label === "After"
                        ? "absolute left-4 top-4 rounded-full brand-gradient px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white"
                        : "absolute left-4 top-4 rounded-full border border-white/15 bg-black/55 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md"
                    }
                  >
                    {t.label}
                  </span>
                  <figcaption className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-sm font-semibold text-white">{t.caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="mt-9 text-center">
              <a
                href="/#results"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full brand-gradient px-7 py-3.5 text-sm font-bold text-white shadow-[0_0_32px_rgba(46,125,255,0.35)] transition-transform hover:scale-[1.02]"
              >
                Drag the full before / after slider
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Follow the work live ── */}
      <section className="pb-20 sm:pb-28" aria-label="Follow the work live on Instagram">
        <Reveal className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-[#E1306C]/30 bg-gradient-to-br from-[#E1306C]/12 via-[#0B0E16] to-[#2E7DFF]/12 p-8 text-center shadow-[0_24px_70px_rgba(0,0,0,0.45)] sm:p-14">
            <div
              className="pointer-events-none absolute -top-20 left-1/2 h-48 w-[28rem] -translate-x-1/2 rounded-full bg-[#E1306C]/15 blur-[100px]"
              aria-hidden="true"
            />
            <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#F77CA6]/35 bg-[#E1306C]/15 text-[#F77CA6]">
              <Instagram className="h-7 w-7" aria-hidden="true" />
            </span>
            <h2 className="font-display relative mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Follow the work live
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              New jobs, offers and film drops hit Instagram first — @carmaxxofficial, straight from the
              studio floor in Latur. This page updates as jobs finish; the feed is where they appear first.
            </p>
            <a
              href={SITE.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="relative mt-8 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#F77CA6]/40 bg-[#E1306C]/15 px-7 py-3.5 text-sm font-bold text-[#F77CA6] transition-colors hover:bg-[#E1306C]/25"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              Follow @carmaxxofficial
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </section>

      <CtaBand
        title="Want your car on this page?"
        subtitle="Book a slot — your car could be the next before/after that Latur talks about. Free inspection included on every first visit."
      />
    </PageShell>
  );
}
