import type { Metadata } from "next";
import { Clock3, Instagram, MapPin, MessageCircle, Navigation, Phone, Zap } from "lucide-react";
import { PageShell } from "@/components/carmaxx/page-shell";
import { PageHero } from "@/components/carmaxx/page-hero";
import { CtaBand } from "@/components/carmaxx/cta-band";
import { Booking } from "@/components/carmaxx/booking";
import { Reveal, SectionHeading, StaggerGroup, StaggerItem } from "@/components/carmaxx/reveal";
import { StudioStatusChip } from "@/components/carmaxx/studio-status";
import { SITE, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us — Phone, WhatsApp, Location",
  description:
    "Reach CarMaxx Latur: call or WhatsApp +91 99237 51091 (10 AM – 9 PM, all 7 days), or visit the Garware-authorized studio at Thormote Lawns, Ausa–Latur Road, Pragati Nagar, Latur. Get directions & book a slot.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact CarMaxx Latur — Phone, WhatsApp, Location",
    description:
      "Call or WhatsApp +91 99237 51091, or visit us on Ausa–Latur Road, Latur — open 10 AM to 9 PM, all 7 days. Bookings confirmed within minutes.",
    url: `${SITE.url}/contact`,
    siteName: "CarMaxx Car Detailing Studio",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/og-card.jpg",
        width: 1152,
        height: 864,
        alt: "Contact CarMaxx Car Detailing Studio, Latur",
      },
    ],
  },
};

const CONTACT_METHODS = [
  {
    icon: Phone,
    title: "Call the studio",
    main: SITE.phoneDisplay,
    sub: "Bookings, quotes, film questions — a human answers, not a menu.",
    action: "Call now",
    href: `tel:${SITE.phone}`,
    accent: "#7FB0FF",
    external: false,
  },
  {
    icon: MessageCircle,
    title: "WhatsApp us",
    main: SITE.phoneDisplay,
    sub: "Fastest — replies within minutes during studio hours. Send photos of your car for a quick quote.",
    action: "Open WhatsApp",
    href: waLink("Hi CarMaxx! I have a question about my car: "),
    accent: "#25D366",
    external: true,
  },
  {
    icon: MapPin,
    title: "Visit the studio",
    main: "Thormote Lawns, Ausa – Latur Rd",
    sub: "In front of Tulsi Veg Hotel, Pragati Nagar, Latur, Maharashtra 413531. Look for the glowing GARWARE + CARMAXX signage.",
    action: "Get directions",
    href: SITE.social.mapsUrl,
    accent: "#FF6B6B",
    external: true,
  },
  {
    icon: Instagram,
    title: "Instagram DM",
    main: "@carmaxxofficial",
    sub: "DMs open — daily transformations, offers and new film drops land there first.",
    action: "Send a DM",
    href: SITE.social.instagram,
    accent: "#F77CA6",
    external: true,
  },
];

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;

export default function ContactPage() {
  const mapSrc = `https://www.google.com/maps?q=${SITE.address.geo.lat},${SITE.address.geo.lng}&z=17&output=embed`;

  return (
    <PageShell>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Talk to the studio <span className="text-brand-gradient">directly</span>
          </>
        }
        description="No call centres, no ticket numbers — your message lands straight on the studio desk on Ausa–Latur Road. Pick whatever's fastest for you."
      />

      {/* ── Contact method cards ── */}
      <section className="py-14 sm:py-20" aria-label="Ways to reach the studio">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerGroup className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4" stagger={0.08}>
            {CONTACT_METHODS.map((c) => (
              <StaggerItem key={c.title}>
                <article className="gloss-hover flex h-full flex-col rounded-3xl border border-white/6 bg-white/[0.03] p-6 transition-all hover:-translate-y-1 hover:border-brand/25">
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5"
                    style={{ color: c.accent }}
                  >
                    <c.icon className="h-5.5 w-5.5" aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                    {c.title}
                  </h2>
                  <p className="font-display mt-2 text-lg font-bold leading-snug text-foreground">{c.main}</p>
                  <p className="mt-2 flex-1 text-[13px] leading-relaxed text-muted-foreground">{c.sub}</p>
                  <a
                    href={c.href}
                    target={c.external ? "_blank" : undefined}
                    rel={c.external ? "noopener noreferrer" : undefined}
                    className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-full border px-5 py-3 text-sm font-bold transition-all hover:scale-[1.02]"
                    style={{ borderColor: `${c.accent}55`, color: c.accent, background: `${c.accent}14` }}
                  >
                    {c.action}
                    <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ── Hours + open-now ── */}
      <section
        className="border-y border-white/5 bg-[#07090F] py-16 sm:py-20"
        aria-label="Studio hours and open-now status"
      >
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8">
          <Reveal>
            <div className="h-full rounded-3xl border border-white/6 bg-white/[0.03] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="flex items-center gap-2.5 font-display text-lg font-bold text-foreground">
                  <Clock3 className="h-5 w-5 text-[#7FB0FF]" aria-hidden="true" />
                  Studio hours
                </h2>
                <StudioStatusChip />
              </div>
              <table className="mt-6 w-full text-sm">
                <caption className="sr-only">CarMaxx studio hours — open all 7 days, 10 AM to 9 PM</caption>
                <tbody>
                  {DAYS.map((d) => (
                    <tr key={d} className="border-b border-white/5 last:border-0">
                      <th scope="row" className="py-2.5 text-left font-medium text-muted-foreground">
                        {d}
                      </th>
                      <td className="py-2.5 text-right font-bold text-foreground">{SITE.hours.display}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
                {SITE.hours.days} — no weekly off, no lunch break. Bookings get priority lifts; walk-ins are
                welcome for free inspections.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex h-full flex-col gap-5">
              <div className="gloss-hover rounded-3xl border border-brand/25 bg-gradient-to-b from-[#0E1B33] to-transparent p-6 sm:p-8">
                <h2 className="flex items-center gap-2.5 font-display text-lg font-bold text-foreground">
                  <Zap className="h-5 w-5 text-[#7FB0FF]" aria-hidden="true" />
                  Planning your visit
                </h2>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
                  <li className="flex gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                    Weekends run busiest — booking ahead guarantees your lift and slot.
                  </li>
                  <li className="flex gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                    Every job comes with WhatsApp progress updates while your car is with us.
                  </li>
                  <li className="flex gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                    Free paint inspection under our light bars — even if you only come to look.
                  </li>
                </ul>
              </div>
              <div className="flex-1 rounded-3xl border border-white/6 bg-white/[0.03] p-6 sm:p-8">
                <h2 className="font-display text-lg font-bold text-foreground">Plus code &amp; landmark</h2>
                <p className="mt-4 text-sm leading-relaxed text-foreground/80">{SITE.address.full}</p>
                <p className="mt-3 text-sm font-semibold text-[#7FB0FF]">Plus code: {SITE.address.plusCode}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Map ── */}
      <section className="py-16 sm:py-20" aria-label="Find the studio on the map">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Find Us"
            title={
              <>
                On Ausa Road, <span className="text-brand-gradient">impossible to miss</span>
              </>
            }
            description="The glowing GARWARE + CARMAXX signage sits right opposite Tulsi Veg Hotel — parking is easy, and the chai is on us."
          />
          <Reveal className="mt-12">
            <div className="relative h-[420px] overflow-hidden rounded-3xl border border-white/10 shadow-[0_24px_70px_rgba(0,0,0,0.5)]">
              <iframe
                title="CarMaxx Car Detailing Studio location map — Ausa–Latur Road, Latur"
                src={mapSrc}
                className="absolute inset-0 h-full w-full grayscale-[35%] contrast-[1.05] invert-[0.9] hue-rotate-180"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <div className="absolute bottom-4 left-4 max-w-[calc(100%-2rem)] rounded-2xl border border-white/15 bg-black/75 p-4 backdrop-blur-md sm:max-w-sm">
                <p className="font-display text-sm font-bold text-white">CarMaxx Car Detailing Studio</p>
                <p className="mt-1 text-xs leading-relaxed text-white/70">
                  {SITE.address.short} · Opposite Tulsi Veg Hotel · Open {SITE.hours.display}
                </p>
                <a
                  href={SITE.social.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full border border-[#7FB0FF]/40 bg-brand/15 px-4 py-2.5 text-xs font-bold text-[#7FB0FF] transition-colors hover:bg-brand/25"
                >
                  <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                  Get directions
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Booking form (shared component — posts to /api/bookings) ── */}
      <Booking />

      <CtaBand
        title="Still deciding? Come see for yourself."
        subtitle="Walk in for a free inspection any day between 10 AM and 9 PM — or book ahead on WhatsApp and skip the wait."
      />
    </PageShell>
  );
}
