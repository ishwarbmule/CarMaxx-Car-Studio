"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { CalendarCheck, ChevronDown, MapPin, MessageCircle, ShieldCheck, Star } from "lucide-react";
import { SITE, waLink } from "@/lib/site";

const headlineWords = ["Gloss", "Beyond", "Limits."];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  // Fixed-pixel drift (NOT %-of-content): a percentage of a tall content block
  // lags so far down on mobile that the next section's solid background visibly
  // swallows the CTA buttons before they fade. 160px drift can never lose the
  // race with the section's bottom edge on any viewport.
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  // Dissolve fully by half-progress so nothing is still visibly sinking
  // when the TrustBar slides up over the hero.
  const fade = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="grain relative flex min-h-[100svh] flex-col overflow-hidden"
      aria-label="CarMaxx Car Detailing Studio Latur — hero"
    >
      {/* Video background */}
      <motion.div style={{ y: videoY }} className="absolute inset-0 scale-[1.08]" aria-hidden="true">
        <video
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/real/hero-poster.jpg"
        >
          <source src="/videos/real/hero-graphene.mp4" type="video/mp4" />
        </video>
        {/* Cinematic overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#05060A]/80 via-[#05060A]/45 to-[#05060A]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#05060A]/85 via-transparent to-[#05060A]/60" />
        <div className="spotlight absolute inset-0 opacity-80" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity: fade }}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pb-24 pt-28 sm:px-6 sm:pt-32 lg:px-8"
      >
        <div className="max-w-3xl">
          {/* Badges */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-2.5"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md">
              <ShieldCheck className="h-3.5 w-3.5 text-[#7FB0FF]" />
              Garware-Authorized PPF Studio
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md">
              <Star className="h-3.5 w-3.5 fill-gold text-gold" />
              {SITE.rating.value} on Google
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md">
              <MapPin className="h-3.5 w-3.5 text-[#FF6B6B]" />
              Latur, Maharashtra
            </span>
          </motion.div>

          {/* Headline — carries the local SEO keyword */}
          <h1 className="font-display mt-6 text-[13.5vw] font-bold leading-[0.95] tracking-tight text-foreground sm:text-6xl lg:text-[4.9rem]">
            <span className="sr-only">CarMaxx — Car Detailing Studio in Latur. </span>
            {headlineWords.map((w, i) => (
              <span key={w} className="mr-[0.22em] inline-block overflow-hidden pb-[0.08em] align-bottom">
                <motion.span
                  initial={{ y: "110%", rotate: 4 }}
                  animate={{ y: 0, rotate: 0 }}
                  transition={{ delay: 0.3 + i * 0.13, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  className={i === 2 ? "text-brand-gradient" : "inline-block"}
                  aria-hidden="true"
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-display mt-3 text-sm font-bold uppercase tracking-[0.24em] text-[#7FB0FF] sm:text-base"
          >
            Car Detailing Studio · Latur
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-foreground/75 sm:text-lg"
          >
            Latur&apos;s premium car detailing studio — <span className="font-semibold text-foreground">Garware PPF,</span>{" "}
            <span className="font-semibold text-foreground">ceramic &amp; graphene coatings</span>, denting,
            painting and accessories. Your car&apos;s gloss, engineered to outlast everything else on the road.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center [@media(max-height:700px)]:mt-7"
          >
            <a
              href="#booking"
              className="group inline-flex items-center justify-center gap-2 rounded-full brand-gradient px-8 py-4 text-base font-bold text-white shadow-[0_8px_40px_rgba(46,125,255,0.45)] transition-all hover:scale-[1.03] hover:shadow-[0_8px_56px_rgba(46,125,255,0.6)]"
            >
              <CalendarCheck className="h-5 w-5 transition-transform group-hover:-rotate-6" />
              Book Your Service
            </a>
            <a
              href={waLink(
                "Hi CarMaxx! I'd like a free consultation for my car. Could you share quotes for PPF and coating?"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-4 text-base font-bold text-foreground backdrop-blur-md transition-all hover:border-[#25D366]/60 hover:bg-[#25D366]/10"
            >
              <MessageCircle className="h-5 w-5 text-[#25D366]" />
              WhatsApp Instantly
            </a>
          </motion.div>

          {/* Micro trust row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.25, duration: 0.9 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-muted-foreground [@media(max-height:700px)]:mt-6"
          >
            <span className="flex items-center gap-1.5">
              <span className="h-1 w-1 rounded-full bg-brand" /> Free inspection &amp; quote
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-1 w-1 rounded-full bg-brand" /> Transparent pricing, no hidden charges
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-1 w-1 rounded-full bg-brand" /> Open all 7 days · 10 AM – 9 PM
            </span>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll cue — wrapper fades with scroll so the chevron is never
          lapped by the next section either (anchor keeps its own entrance) */}
      <motion.div
        style={{ opacity: fade }}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 sm:block [@media(max-height:760px)]:hidden"
      >
        <motion.a
          href="#services"
          aria-label="Scroll to services"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.3em]">Scroll</span>
          <motion.span animate={{ y: [0, 7, 0] }} transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}>
            <ChevronDown className="h-4 w-4" />
          </motion.span>
        </motion.a>
      </motion.div>
    </section>
  );
}
