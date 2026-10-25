"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal, SectionHeading } from "./reveal";
import { FAQS, waLink } from "@/lib/site";

export function Faq() {
  return (
    <section
      id="faq"
      className="relative border-y border-white/5 bg-[#07090F] py-24 sm:py-32"
      aria-label="Frequently asked questions"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Good Questions"
          title={
            <>
              Things every car owner <span className="text-brand-gradient">should ask</span> — answered
            </>
          }
          description="Straight answers about films, coatings, warranties and pricing. If yours isn't here, WhatsApp us — we reply fast during studio hours."
        />

        <Reveal className="mt-12">
          <Accordion type="single" collapsible defaultValue="faq-0" className="space-y-3.5">
            {FAQS.map((f, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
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

        <Reveal className="mt-8 text-center" delay={0.08}>
          <p className="text-sm text-muted-foreground">
            Still unsure?{" "}
            <a
              href={waLink("Hi CarMaxx! I have a question about your services: ")}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#7FB0FF] underline-offset-4 hover:underline"
            >
              Ask on WhatsApp
            </a>{" "}
            — a human (not a bot) answers.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
