"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Instagram, Play, Quote, Star, X } from "lucide-react";
import { Reveal, SectionHeading } from "./reveal";
import { REELS, REVIEWS, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

/** The two real customer-testimonial reels from @carmaxxofficial. */
const VIDEO_REVIEWS = [REELS.find((r) => r.id === "review-fortuner")!, REELS.find((r) => r.id === "review-jeep")!];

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

/** Click-to-play card for a real customer video review from Instagram. */
function VideoReviewCard({ reel }: { reel: (typeof VIDEO_REVIEWS)[number] }) {
  const [playing, setPlaying] = useState(false);
  const vidRef = useRef<HTMLVideoElement>(null);

  // Start playback on mount (click = user activation; controls are the fallback).
  useEffect(() => {
    vidRef.current?.play().catch(() => {});
  }, [playing]);

  return (
    <figure className="gloss-hover group relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/8 shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
      {playing ? (
        <>
          <video
            ref={vidRef}
            className="absolute inset-0 h-full w-full bg-black object-cover"
            controls
            autoPlay
            playsInline
            preload="none"
            poster={reel.poster}
            onEnded={() => setPlaying(false)}
            aria-label={`Playing video review: ${reel.title}`}
          >
            <source src={reel.video} type="video/mp4" />
          </video>
          <button
            type="button"
            onClick={() => setPlaying(false)}
            aria-label="Close video review"
            className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-md transition-colors hover:bg-black"
          >
            <X className="h-4 w-4" />
          </button>
        </>
      ) : (
        <>
          <Image
            src={reel.poster}
            alt={`${reel.title} — real customer video review from CarMaxx Instagram`}
            fill
            sizes="(max-width: 640px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/25" />
          <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-gold backdrop-blur-md">
            <Instagram className="h-3 w-3" aria-hidden="true" /> Video review
          </span>
          <a
            href={reel.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open this video review on Instagram"
            className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white backdrop-blur-md transition-colors hover:bg-black"
          >
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play video review: ${reel.title}`}
            className="absolute inset-0 z-10 flex items-center justify-center"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-gold/60 group-hover:bg-gold/25 group-hover:shadow-[0_0_44px_rgba(255,190,60,0.4)]">
              <Play className="ml-0.5 h-5 w-5 fill-white text-white" />
            </span>
          </button>
          <figcaption className="absolute inset-x-0 bottom-0 p-4">
            <p className="line-clamp-2 text-[13px] font-semibold leading-snug text-white">{reel.title}</p>
            <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-white/55">
              Filmed at CarMaxx Latur
            </p>
          </figcaption>
        </>
      )}
    </figure>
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
          description="Real video reviews from the studio floor, plus voices from the driveways of Latur — representative of our 4.7★ Google rating. Read the verified listing reviews via the button below."
        />

        {/* REAL video reviews — actual reels from Instagram */}
        <Reveal className="mx-auto mt-14 max-w-2xl">
          <div className="grid gap-6 sm:grid-cols-2">
            {VIDEO_REVIEWS.map((r) => (
              <VideoReviewCard key={r.id} reel={r} />
            ))}
          </div>
        </Reveal>

        {/* Marquee rows — reverse directions */}
        <div className="marquee-paused relative mt-10 space-y-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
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
