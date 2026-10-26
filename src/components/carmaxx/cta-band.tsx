"use client";

import { CalendarCheck, MessageCircle } from "lucide-react";
import { Reveal } from "./reveal";
import { SITE, waLink } from "@/lib/site";

/**
 * Booking CTA strip used at the bottom of sub-pages.
 * Primary: jump to the home booking form. Secondary: WhatsApp deep link.
 */
export function CtaBand({
  title = "Ready to protect your car?",
  subtitle = "Tell us your car and service — we confirm your slot on WhatsApp within minutes during studio hours.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden border-t border-white/5 bg-[#07090F] py-16 sm:py-20">
      <div
        className="pointer-events-none absolute -bottom-32 left-1/2 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-brand/10 blur-[110px]"
        aria-hidden="true"
      />
      <Reveal className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">{subtitle}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="/#booking"
            className="inline-flex items-center justify-center gap-2 rounded-full brand-gradient px-7 py-3.5 text-sm font-bold text-white shadow-[0_0_32px_rgba(46,125,255,0.35)] transition-transform hover:scale-[1.02]"
          >
            <CalendarCheck className="h-4 w-4" />
            Book a Service
          </a>
          <a
            href={waLink("Hi CarMaxx! I'd like to book a service for my car.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-7 py-3.5 text-sm font-bold text-[#25D366] transition-colors hover:bg-[#25D366]/20"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp {SITE.phoneDisplay}
          </a>
        </div>
        <p className="mt-5 text-xs text-muted-foreground">
          {SITE.hours.display} · All 7 days · {SITE.address.short}
        </p>
      </Reveal>
    </section>
  );
}
