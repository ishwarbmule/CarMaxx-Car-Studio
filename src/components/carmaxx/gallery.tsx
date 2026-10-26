"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Instagram, Play, X } from "lucide-react";
import { Reveal, SectionHeading } from "./reveal";
import { REELS, SITE } from "@/lib/site";

/**
 * Real-work gallery — every card is an actual reel pulled from
 * @carmaxxofficial (Instagram). Videos stream on demand (preload="none")
 * so the page stays light; posters render instantly.
 */
export function Gallery() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start", skipSnaps: false });
  const progressRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState<string | null>(null);
  const vidRef = useRef<HTMLVideoElement>(null);

  // Kick off playback when a reel mounts (real user click provides activation;
  // if blocked, native controls let the visitor press play).
  useEffect(() => {
    vidRef.current?.play().catch(() => {});
  }, [playing]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  // Progress bar
  useEffect(() => {
    if (!emblaApi) return;
    const update = () => {
      const p = emblaApi.scrollProgress();
      if (progressRef.current) progressRef.current.style.width = `${Math.max(8, p * 100)}%`;
    };
    emblaApi.on("select", update);
    emblaApi.on("scroll", update);
    update();
  }, [emblaApi]);

  // Autoplay the carousel — pauses while a reel plays or if user prefers reduced motion
  useEffect(() => {
    if (!emblaApi || playing) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => emblaApi.scrollNext(), 4200);
    return () => clearInterval(t);
  }, [emblaApi, playing]);

  return (
    <section
      id="gallery"
      className="relative overflow-hidden border-y border-white/5 bg-[#07090F] py-24 sm:py-32"
      aria-label="Real work reels from CarMaxx Instagram"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={
            <span className="inline-flex items-center gap-2">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#25D366]" />
              </span>
              Live from @carmaxxofficial
            </span>
          }
          title={
            <>
              Real cars. Real jobs. <span className="text-brand-gradient">Real gloss.</span>
            </>
          }
          description="Every reel below is an actual CarMaxx job, shot on our studio floor in Latur and posted to Instagram. Tap a card to watch it play right here — no filters, no stock footage."
        />

        <Reveal className="mt-12">
          <div className="relative">
            <div ref={emblaRef} className="overflow-hidden" dir="ltr">
              <div className="flex gap-5">
                {REELS.map((r) => {
                  const isPlaying = playing === r.id;
                  return (
                    <figure
                      key={r.id}
                      className="gloss-hover group relative aspect-[9/16] min-w-0 flex-[0_0_68%] overflow-hidden rounded-3xl border border-white/5 sm:flex-[0_0_31%] lg:flex-[0_0_23.5%]"
                    >
                      {isPlaying ? (
                        <>
                          <video
                            ref={vidRef}
                            className="absolute inset-0 h-full w-full bg-black object-cover"
                            controls
                            autoPlay
                            playsInline
                            preload="none"
                            poster={r.poster}
                            onEnded={() => setPlaying(null)}
                            aria-label={`Playing reel: ${r.title}`}
                          >
                            <source src={r.video} type="video/mp4" />
                          </video>
                          <button
                            type="button"
                            onClick={() => setPlaying(null)}
                            aria-label="Close reel video"
                            className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-md transition-colors hover:bg-black"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </>
                      ) : (
                        <>
                          <Image
                            src={r.poster}
                            alt={`${r.title} — real CarMaxx work from Instagram`}
                            fill
                            sizes="(max-width: 640px) 68vw, (max-width: 1024px) 31vw, 24vw"
                            loading="eager"
                            className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/30" />

                          {/* Instagram source link */}
                          <a
                            href={r.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open this reel on Instagram (${r.title})`}
                            className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white opacity-0 backdrop-blur-md transition-opacity duration-300 focus-visible:opacity-100 group-hover:opacity-100"
                          >
                            <ArrowUpRight className="h-4 w-4" />
                          </a>

                          <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md">
                            {r.tag}
                          </span>

                          {/* Play trigger — 44px touch target */}
                          <button
                            type="button"
                            onClick={() => setPlaying(r.id)}
                            aria-label={`Play reel: ${r.title}`}
                            className="absolute inset-0 z-10 flex items-center justify-center"
                          >
                            <span className="flex h-14 w-14 translate-y-2 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:scale-110 group-hover:border-brand/60 group-hover:bg-brand/25 group-hover:shadow-[0_0_40px_rgba(46,125,255,0.5)]">
                              <Play className="ml-0.5 h-5 w-5 fill-white text-white" />
                            </span>
                          </button>

                          <figcaption className="absolute inset-x-0 bottom-0 p-4">
                            <p className="line-clamp-2 text-[13px] font-semibold leading-snug text-white">
                              {r.title}
                            </p>
                            <p className="mt-1 flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.18em] text-white/55">
                              <Instagram className="h-3 w-3" aria-hidden="true" /> @carmaxxofficial
                            </p>
                          </figcaption>
                        </>
                      )}
                    </figure>
                  );
                })}
              </div>
            </div>

            {/* Controls */}
            <div className="mt-7 flex items-center gap-4">
              <button
                onClick={scrollPrev}
                aria-label="Previous reels"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 text-foreground transition-all hover:border-brand/50 hover:bg-brand/10"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={scrollNext}
                aria-label="Next reels"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 text-foreground transition-all hover:border-brand/50 hover:bg-brand/10"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/8">
                <div
                  ref={progressRef}
                  className="absolute inset-y-0 left-0 rounded-full brand-gradient transition-[width] duration-200"
                  style={{ width: "12%" }}
                />
              </div>
              <a
                href={SITE.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2.5 text-sm font-bold text-foreground transition-all hover:border-[#E1306C]/60 hover:bg-[#E1306C]/10 hover:text-[#F77CA6]"
              >
                <Instagram className="h-4 w-4" />
                <span className="hidden sm:inline">Follow @carmaxxofficial</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
