"use client";

import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { BrandLogo } from "./logo";
import {
  NAV_LINKS,
  HOME_SECTIONS,
  LEGAL_LINKS,
  SERVICES,
  SITE,
  waLink,
} from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 bg-[#05060A]" role="contentinfo">
      {/* Giant brand watermark */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 select-none overflow-hidden"
        aria-hidden="true"
      >
        <p className="font-display translate-y-[42%] text-center text-[22vw] font-bold leading-none tracking-tight text-white/[0.025]">
          CARMAXX
        </p>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.9fr_0.9fr_0.9fr_1fr]">
          {/* Brand */}
          <div>
            <Link href="/" aria-label="CarMaxx — home">
              <BrandLogo className="h-11 w-auto sm:h-12" />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {SITE.positioning}. PPF, ceramic &amp; graphene coatings, denting, painting and accessories —
              engineered for cars that deserve better than a roadside wash.
            </p>
            <p className="mt-3 text-xs text-muted-foreground">
              कार डिटेलिंग स्टुडिओ, लातूर · कारमैक्स
            </p>
            <p className="mt-4 flex items-center gap-2 text-xs font-semibold text-muted-foreground">
              <ShieldCheck className="h-4 w-4 text-[#7FB0FF]" />
              Garware Hi-Tech Films · Digital e-Warranty
            </p>
          </div>

          {/* Explore — site pages */}
          <nav aria-label="Site pages">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.25em] text-muted-foreground">Explore</h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-foreground/75 transition-colors hover:text-[#7FB0FF]">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href="/#booking" className="text-sm text-foreground/75 transition-colors hover:text-[#7FB0FF]">
                  Book a Service
                </a>
              </li>
            </ul>
          </nav>

          {/* Home sections */}
          <nav aria-label="Home page sections">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.25em] text-muted-foreground">On Home</h3>
            <ul className="mt-5 space-y-3">
              {HOME_SECTIONS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-foreground/75 transition-colors hover:text-[#7FB0FF]">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Services">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.25em] text-muted-foreground">Services</h3>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link href={`/services#${s.id}`} className="text-sm text-foreground/75 transition-colors hover:text-[#7FB0FF]">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.25em] text-muted-foreground">Studio</h3>
            <address className="mt-5 space-y-3 text-sm not-italic text-foreground/75">
              <p className="leading-relaxed">
                At Thormote Lawns, Ausa–Latur Rd,
                <br />
                in front of Tulsi Veg Hotel, Pragati Nagar,
                <br />
                Latur, Maharashtra 413531
              </p>
              <p>
                <a href={`tel:${SITE.phone}`} className="font-semibold transition-colors hover:text-[#7FB0FF]">
                  {SITE.phoneDisplay}
                </a>
              </p>
              <p>{SITE.hours.display} · All 7 days</p>
            </address>
            <div className="mt-5 flex gap-2.5">
              <a
                href={waLink("Hi CarMaxx!")}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#25D366]/35 bg-[#25D366]/10 text-[#25D366] transition-all hover:scale-105 hover:bg-[#25D366]/20"
              >
                <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="currentColor" aria-hidden="true">
                  <path d="M12.04 2c-5.5 0-9.98 4.48-9.98 9.98 0 1.76.46 3.42 1.26 4.86L2 22l5.28-1.28a9.94 9.94 0 0 0 4.76 1.2c5.5 0 9.98-4.48 9.98-9.98S17.54 2 12.04 2zm5.8 14.2c-.24.68-1.4 1.3-1.94 1.34-.5.04-1.13.06-1.82-.12-.42-.13-.96-.3-1.65-.6-2.9-1.26-4.8-4.2-4.94-4.4-.15-.2-1.2-1.6-1.2-3.05s.76-2.17 1.03-2.47c.27-.3.6-.37.8-.37s.4 0 .57.01c.19.01.44-.07.68.52.25.6.85 2.07.92 2.22.08.15.13.33.03.53-.1.2-.15.32-.3.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.6.17.3.76 1.26 1.64 2.04 1.12 1 2.07 1.31 2.37 1.46.3.15.47.13.65-.08.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.28.1 1.75.83 2.05.98.3.15.5.22.57.35.08.12.08.72-.16 1.4z" />
                </svg>
              </a>
              <a
                href={SITE.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F77CA6]/35 bg-[#E1306C]/10 text-[#F77CA6] transition-all hover:scale-105 hover:bg-[#E1306C]/20"
              >
                <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href={SITE.social.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Maps"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#7FB0FF]/35 bg-brand/10 text-[#7FB0FF] transition-all hover:scale-105 hover:bg-brand/20"
              >
                <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="gloss-line mt-14 w-full opacity-60" />

        <div className="mt-6 flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-muted-foreground">
            © {year} {SITE.name} · {SITE.address.city}, {SITE.address.state}. All rights reserved.
          </p>
          <nav aria-label="Legal" className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5">
            {LEGAL_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-[11px] text-muted-foreground/80 transition-colors hover:text-[#7FB0FF]"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className="font-display text-sm font-bold">
              <span className="text-[#2E7DFF]">CAR</span>
              <span className="text-[#FF3131]">MAXX</span>
            </span>
            — Gloss Beyond Limits · कारमैक्स
          </p>
        </div>
      </div>
    </footer>
  );
}
