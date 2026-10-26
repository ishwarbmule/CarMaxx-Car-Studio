"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { CalendarCheck, ClipboardCheck, Droplets, KeyRound, MessageSquareText, Search } from "lucide-react";
import { Reveal, SectionHeading } from "./reveal";

const steps = [
  {
    icon: CalendarCheck,
    title: "Book in 30 seconds",
    desc: "Fill the booking form or WhatsApp us. We confirm your slot the same day — with a free paint inspection thrown in.",
  },
  {
    icon: Search,
    title: "Inspection & plan",
    desc: "We inspect your paint under dedicated lighting, show you what we find, and agree a fixed plan + price. No ambushes.",
  },
  {
    icon: Droplets,
    title: "Studio work begins",
    desc: "Decontamination wash, paint correction, film/coating application — all inside our dust-controlled bay. You get WhatsApp progress updates.",
  },
  {
    icon: KeyRound,
    title: "Delivery & walkthrough",
    desc: "Final inspection under light bars, care kit handed over, warranty registered, and a walkthrough of what was done. Drive out glowing.",
  },
];

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.5"] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0.02, 1]);

  return (
    <section
      id="process"
      className="relative border-y border-white/5 bg-[#07090F] py-24 sm:py-32"
      aria-label="How booking and service works"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How It Works"
          title={
            <>
              From booking to <span className="text-brand-gradient">showroom shine</span> in 4 steps
            </>
          }
          description="Zero mystery, zero upsell stress — a process designed so you always know what's happening to your car."
        />

        <div ref={ref} className="relative mx-auto mt-16 max-w-3xl">
          {/* Scroll progress line */}
          <div className="absolute left-[27px] top-0 h-full w-px bg-white/8" aria-hidden="true">
            <motion.div
              style={{ scaleY: lineScale }}
              className="h-full w-px origin-top brand-gradient shadow-[0_0_12px_rgba(46,125,255,0.6)]"
            />
          </div>

          <ol className="space-y-12">
            {steps.map((s, i) => (
              <li key={s.title} className="relative pl-20">
                {/* Node */}
                <motion.span
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.1 }}
                  className="absolute left-0 top-0 flex h-14 w-14 items-center justify-center rounded-2xl border border-brand/30 bg-[#0B0E16] shadow-[0_0_24px_rgba(46,125,255,0.25)]"
                >
                  <s.icon className="h-5.5 w-5.5 text-[#7FB0FF]" />
                </motion.span>
                <Reveal delay={0.12 + i * 0.05}>
                  <p className="font-display text-[11px] font-bold uppercase tracking-[0.28em] text-muted-foreground">
                    Step 0{i + 1}
                  </p>
                  <h3 className="font-display mt-1.5 text-xl font-bold text-foreground sm:text-2xl">{s.title}</h3>
                  <p className="mt-2.5 max-w-xl text-[15px] leading-relaxed text-muted-foreground">{s.desc}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        {/* Trust actions */}
        <Reveal className="mt-14" delay={0.1}>
          <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-4 rounded-3xl border border-white/5 bg-white/[0.03] px-7 py-6 sm:flex-row">
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <ClipboardCheck className="h-5 w-5 text-[#7FB0FF]" />
              <p>
                Every job includes a <span className="font-semibold text-foreground">written scope &amp; price</span> agreed before work starts.
              </p>
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <MessageSquareText className="h-5 w-5 text-[#7FB0FF]" />
              <p>
                Live <span className="font-semibold text-foreground">WhatsApp updates</span> while your car is with us.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
