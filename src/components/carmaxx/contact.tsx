"use client";

import { Clock3, MapPin, MessageCircle, Phone, Instagram, Navigation } from "lucide-react";
import { Reveal, SectionHeading } from "./reveal";
import { SITE, waLink } from "@/lib/site";

export function Contact() {
  const mapSrc = `https://www.google.com/maps?q=${SITE.address.geo.lat},${SITE.address.geo.lng}&z=17&output=embed`;

  return (
    <section
      id="contact"
      className="relative border-t border-white/5 bg-[#07090F] py-24 sm:py-28"
      aria-label="Contact and location"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Visit The Studio"
          title={
            <>
              On Ausa Road, <span className="text-brand-gradient">impossible to miss</span>
            </>
          }
          description="Look for the glowing GARWARE + CARMAXX signage opposite Tulsi Veg Hotel. Parking's easy, chai's on us."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* Map */}
          <Reveal className="min-h-[380px]">
            <div className="relative h-full min-h-[380px] overflow-hidden rounded-3xl border border-white/10 shadow-[0_24px_70px_rgba(0,0,0,0.5)]">
              <iframe
                title="CarMaxx Car Detailing Studio location map — Ausa-Latur Road, Latur"
                src={mapSrc}
                className="absolute inset-0 h-full w-full grayscale-[35%] contrast-[1.05] invert-[0.9] hue-rotate-180"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <a
                href={SITE.social.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/70 px-4 py-2.5 text-xs font-bold text-white backdrop-blur-md transition-all hover:scale-[1.03] hover:border-brand/50"
              >
                <Navigation className="h-3.5 w-3.5" />
                Open in Google Maps
              </a>
            </div>
          </Reveal>

          {/* Contact cards */}
          <Reveal delay={0.1}>
            <div className="grid h-full content-start gap-4">
              {[
                {
                  icon: MapPin,
                  title: "Studio address",
                  main: "At Thormote Lawns, Ausa – Latur Rd, in front of Tulsi Veg Hotel, Pragati Nagar, Latur, Wasangoan, Maharashtra 413531",
                  sub: `Plus code: ${SITE.address.plusCode}`,
                  href: SITE.social.mapsUrl,
                  action: "Get directions",
                  accent: "#FF6B6B",
                },
                {
                  icon: Phone,
                  title: "Call the studio",
                  main: SITE.phoneDisplay,
                  sub: "Booking, quotes, anything — a human answers",
                  href: `tel:${SITE.phone}`,
                  action: "Call now",
                  accent: "#7FB0FF",
                },
                {
                  icon: MessageCircle,
                  title: "WhatsApp us",
                  main: SITE.phoneDisplay,
                  sub: "Fastest way — send photos of your car for a quick quote",
                  href: waLink("Hi CarMaxx! I have a question about my car: "),
                  action: "Open WhatsApp",
                  accent: "#25D366",
                },
                {
                  icon: Instagram,
                  title: "Follow the gloss",
                  main: "@carmaxxofficial",
                  sub: "Daily transformations, offers & new film drops",
                  href: SITE.social.instagram,
                  action: "Follow on Instagram",
                  accent: "#F77CA6",
                },
              ].map((c) => (
                <a
                  key={c.title}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="gloss-hover group flex items-start gap-4 rounded-3xl border border-white/6 bg-white/[0.03] p-6 transition-all hover:-translate-y-0.5 hover:border-brand/25"
                >
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5"
                    style={{ color: c.accent }}
                  >
                    <c.icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                      {c.title}
                    </span>
                    <span className="mt-1.5 block text-sm font-semibold leading-snug text-foreground">{c.main}</span>
                    <span className="mt-1 block text-xs text-muted-foreground">{c.sub}</span>
                    <span className="mt-2.5 inline-block text-xs font-bold" style={{ color: c.accent }}>
                      {c.action} →
                    </span>
                  </span>
                </a>
              ))}

              <div className="flex items-center gap-3 rounded-3xl border border-white/6 bg-white/[0.03] px-6 py-5">
                <Clock3 className="h-5 w-5 shrink-0 text-[#7FB0FF]" />
                <p className="text-sm text-muted-foreground">
                  <span className="font-bold text-foreground">{SITE.hours.display}</span> · {SITE.hours.days}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
