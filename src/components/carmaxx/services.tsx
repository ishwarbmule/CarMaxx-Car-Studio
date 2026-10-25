"use client";

import Image from "next/image";
import { ArrowRight, Clock, MessageCircle, ShieldCheck } from "lucide-react";
import { Reveal, SectionHeading, StaggerGroup, StaggerItem } from "./reveal";
import { SERVICES, waLink } from "@/lib/site";
import { Badge } from "@/components/ui/badge";

export function Services() {
  return (
    <section id="services" className="relative overflow-hidden py-24 sm:py-32" aria-label="Detailing services">
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[860px] -translate-x-1/2 rounded-full bg-brand/10 blur-[140px]"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Craft"
          title={
            <>
              Every detailing service your car needs, <span className="text-brand-gradient">here in Latur</span>
            </>
          }
          description="Six studio-grade services under one roof — from invisible paint armour to showcar-grade finishing. Pick one, or let us build a plan for your car."
        />

        <StaggerGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.09}>
          {SERVICES.map((s) => (
            <StaggerItem key={s.id}>
              <article className="gloss-hover group relative h-full overflow-hidden rounded-3xl border border-white/5 bg-card transition-all duration-500 hover:-translate-y-1.5 hover:border-brand/30 hover:shadow-[0_24px_70px_rgba(0,0,0,0.5)]">
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={s.image}
                    alt={s.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E16] via-transparent to-transparent" />
                  {s.popular && (
                    <Badge className="absolute left-4 top-4 rounded-full brand-gradient border-0 text-[11px] font-bold text-white shadow-lg">
                      Most Booked
                    </Badge>
                  )}
                  <span className="absolute right-4 top-4 rounded-full border border-white/15 bg-black/45 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-md">
                    from {s.priceFrom}
                  </span>
                </div>

                {/* Body */}
                <div className="p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl font-bold text-foreground">{s.name}</h3>
                      <p className="mt-0.5 text-xs font-medium text-muted-foreground">{s.hindi} · {s.tagline}</p>
                    </div>
                  </div>

                  <p className="mt-3.5 text-sm leading-relaxed text-muted-foreground line-clamp-3">
                    {s.description}
                  </p>

                  <ul className="mt-4 space-y-1.5">
                    {s.highlights.slice(0, 3).map((h) => (
                      <li key={h} className="flex items-center gap-2 text-[13px] text-foreground/75">
                        <span className="h-1 w-1 shrink-0 rounded-full bg-brand" />
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-medium text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3 w-3" /> {s.duration}
                    </span>
                    {s.warranty && (
                      <span className="flex items-center gap-1.5 text-[#7FB0FF]">
                        <ShieldCheck className="h-3 w-3" /> {s.warranty}
                      </span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="mt-6 flex items-center gap-2.5">
                    <a
                      href="#booking"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-white/12 px-4 py-2.5 text-sm font-bold text-foreground transition-colors group-hover:border-brand/50 group-hover:bg-brand/10"
                    >
                      Book now
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </a>
                    <a
                      href={waLink(
                        `Hi CarMaxx! I'm interested in ${s.name} (${s.tagline}). Please share a quote for my car.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Ask about ${s.name} on WhatsApp`}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#25D366]/35 bg-[#25D366]/10 text-[#25D366] transition-all hover:scale-105 hover:bg-[#25D366]/20"
                    >
                      <MessageCircle className="h-4.5 w-4.5" />
                    </a>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <Reveal className="mt-10 text-center" delay={0.1}>
          <p className="text-sm text-muted-foreground">
            Not sure what your car needs?{" "}
            <a
              href={waLink("Hi CarMaxx! Can you help me choose the right service for my car?")}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#7FB0FF] underline-offset-4 hover:underline"
            >
              Ask us on WhatsApp
            </a>{" "}
            — free inspection, honest advice, zero pressure.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
