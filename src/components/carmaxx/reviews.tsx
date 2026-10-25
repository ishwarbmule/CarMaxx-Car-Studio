"use client";

import { Quote, Star } from "lucide-react";
import { Reveal, SectionHeading } from "./reveal";
import { REVIEWS, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

function Stars({ n }: { n: number }) {
  return (
    <span className="flex gap-0.5" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn("h-3.5 w-3.5", i < n ? "fill-gold text-gold" : "text-white/20")}
        />
      ))}
    </span>
  );
}

export function Reviews() {
  const row1 = REVIEWS.slice(0, 3);
  const row2 = REVIEWS.slice(3);

  return (
    <section id="reviews" className="relative py-24 sm:py-32" aria-label="Customer reviews">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="4.7★ on Google"
          title={
            <>
              What Latur&apos;s car owners <span className="text-brand-gradient">say about us</span>
            </>
          }
          description="Voices from the driveways of Latur — representative of our 4.7★ Google rating. Read the verified listing reviews via the button below."
        />

        {/* Marquee rows — reverse directions */}
        <div className="marquee-paused relative mt-14 space-y-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
          <div className="animate-marquee flex w-max gap-5 pr-5" style={{ "--marquee-duration": "48s" } as React.CSSProperties}>
            {[...row1, ...row1, ...row1].map((r, i) => (
              <ReviewCard key={`r1-${i}`} name={r.name} car={r.car} stars={r.stars} text={r.text} service={r.service} />
            ))}
          </div>
          <div
            className="animate-marquee-reverse flex w-max gap-5 pr-5"
            style={{ "--marquee-duration": "56s" } as React.CSSProperties}
          >
            {[...row2, ...row2, ...row2].map((r, i) => (
              <ReviewCard key={`r2-${i}`} name={r.name} car={r.car} stars={r.stars} text={r.text} service={r.service} />
            ))}
          </div>
        </div>

        {/* Google CTA */}
        <Reveal className="mt-12 text-center">
          <a
            href={SITE.social.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/[0.03] px-6 py-3.5 transition-all hover:border-gold/50 hover:bg-gold/5"
          >
            <span className="font-display text-2xl font-bold">{SITE.rating.value}</span>
            <Stars n={5} />
            <span className="text-sm font-medium text-muted-foreground transition-colors group-hover:text-foreground">
              Read verified reviews on Google →
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function ReviewCard({
  name,
  car,
  stars,
  text,
  service,
}: {
  name: string;
  car: string;
  stars: number;
  text: string;
  service: string;
}) {
  return (
    <figure className="w-[320px] shrink-0 rounded-3xl border border-white/6 bg-white/[0.03] p-6 sm:w-[360px]">
      <Quote className="h-5 w-5 text-brand/60" aria-hidden="true" />
      <blockquote className="mt-3 text-[13.5px] leading-relaxed text-foreground/85">{text}</blockquote>
      <figcaption className="mt-5 border-t border-white/6 pt-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-foreground">{name}</p>
            <p className="text-xs text-muted-foreground">{car}</p>
          </div>
          <Stars n={stars} />
        </div>
        <span className="mt-3 inline-block rounded-full border border-brand/25 bg-brand/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#7FB0FF]">
          {service}
        </span>
      </figcaption>
    </figure>
  );
}
