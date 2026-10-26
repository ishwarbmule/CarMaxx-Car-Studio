"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Play, Sparkles, Wrench, X } from "lucide-react";
import { SectionHeading } from "./reveal";
import { REELS } from "@/lib/site";

/** The real dent-repair reel from @carmaxxofficial shown next to the slider. */
const dentReel = REELS.find((r) => r.id === "dent-repair")!;

/**
 * Interactive before/after drag slider (pointer + keyboard accessible)
 * paired with a REAL repair reel pulled from the studio's Instagram.
 */
export function BeforeAfter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const [active, setActive] = useState(false);
  const [showRealVideo, setShowRealVideo] = useState(false);
  const vidRef = useRef<HTMLVideoElement>(null);

  // Start the real reel as soon as it mounts (click = user activation).
  useEffect(() => {
    vidRef.current?.play().catch(() => {});
  }, [showRealVideo]);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(98, Math.max(2, p)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    setActive(true);
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (active || e.pointerType === "mouse") updateFromClientX(e.clientX);
  };

  return (
    <section id="results" className="relative py-24 sm:py-32" aria-label="Before and after results">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The Transformation"
          title={
            <>
              Drag the handle. <span className="text-brand-gradient">Then watch the real job.</span>
            </>
          }
          description="See what a CarMaxx finish does to tired, swirled paint — then watch an actual 55-second dent-repair reel filmed inside our Latur studio."
        />

        <div className="relative mt-14 grid select-none items-stretch gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          {/* Interactive demo slider */}
          <div
            ref={containerRef}
            className="relative aspect-[4/3] w-full cursor-ew-resize overflow-hidden rounded-3xl border border-white/10 shadow-[0_30px_90px_rgba(0,0,0,0.55)] sm:aspect-[16/10]"
            onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={() => setActive(false)}
              onPointerLeave={() => setActive(false)}
              role="slider"
              aria-label="Before and after comparison slider"
              aria-valuenow={Math.round(pos)}
              aria-valuemin={0}
              aria-valuemax={100}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft") setPos((p) => Math.max(2, p - 4));
                if (e.key === "ArrowRight") setPos((p) => Math.min(98, p + 4));
              }}
          >
            {/* AFTER (base layer) */}
              <Image
                src="/images/after.jpg"
                alt="After CarMaxx: white sedan with flawless mirror-gloss ceramic coated paint"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
                priority
              />
              {/* BEFORE (clipped overlay) */}
              <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
                <Image
                  src="/images/before.jpg"
                  alt="Before CarMaxx: same white sedan with dull, swirled, oxidised paint"
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                  priority
                />
              </div>

              {/* Labels */}
              <span className="absolute left-4 top-4 rounded-full bg-black/55 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md sm:left-6 sm:top-6">
                Before
              </span>
              <span className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full brand-gradient px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white shadow-lg sm:right-6 sm:top-6">
                After
                <span className="rounded-full bg-black/30 px-1.5 py-0.5 text-[9px] tracking-[0.12em]">Illustration</span>
              </span>

              {/* Handle */}
              <div className="ba-handle absolute inset-y-0 z-10" style={{ left: `${pos}%` }} aria-hidden="true">
                <div className="absolute inset-y-0 -left-px w-0.5 bg-white/90 shadow-[0_0_20px_rgba(255,255,255,0.7)]" />
                <div
                  className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 ${
                    active ? "scale-110" : ""
                  } transition-transform`}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-black/60 shadow-[0_0_30px_rgba(0,0,0,0.6)] backdrop-blur-md sm:h-14 sm:w-14">
                    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
                      <path d="M10 7l-5 6 5 6M16 7l5 6-5 6" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </div>
          </div>

          {/* REAL reel card — actual job from Instagram */}
          <figure className="gloss-hover group relative aspect-[9/13] overflow-hidden rounded-3xl border border-white/10 shadow-[0_30px_90px_rgba(0,0,0,0.55)] sm:aspect-[9/12] lg:aspect-[3/4]">
            {showRealVideo ? (
              <>
                <video
                  ref={vidRef}
                  className="absolute inset-0 h-full w-full bg-black object-cover"
                  controls
                  autoPlay
                  playsInline
                  preload="none"
                  poster={dentReel.poster}
                  onEnded={() => setShowRealVideo(false)}
                  aria-label="Playing the real dent repair job video"
                >
                  <source src={dentReel.video} type="video/mp4" />
                </video>
                <button
                  type="button"
                  onClick={() => setShowRealVideo(false)}
                  aria-label="Close the real dent repair video"
                  className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-md transition-colors hover:bg-black"
                >
                  <X className="h-4 w-4" />
                </button>
              </>
            ) : (
              <>
                <Image
                  src={dentReel.poster}
                  alt="Real dented car fender before repair at CarMaxx Latur — from our Instagram reel"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-black/30" />
                <span className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full border border-[#25D366]/40 bg-[#25D366]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#7BE8A2] backdrop-blur-md">
                  <Wrench className="h-3 w-3" aria-hidden="true" /> Real job
                </span>
                <a
                  href={dentReel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open this reel on Instagram"
                  className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white backdrop-blur-md transition-colors hover:bg-black"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setShowRealVideo(true)}
                  aria-label="Play the real dent repair job from our Instagram"
                  className="absolute inset-0 z-10 flex items-center justify-center"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-[#25D366]/60 group-hover:bg-[#25D366]/25 group-hover:shadow-[0_0_44px_rgba(37,211,102,0.45)]">
                    <Play className="ml-0.5 h-5 w-5 fill-white text-white" />
                  </span>
                </button>
                <figcaption className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-display text-base font-bold leading-snug text-white">
                    {dentReel.title}
                  </p>
                  <p className="mt-1 text-xs text-white/60">
                    Watch the full 55-second repair — actual footage from our Instagram.
                  </p>
                </figcaption>
              </>
            )}
          </figure>
        </div>

        {/* Caption strip */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/5 bg-white/[0.03] px-6 py-5 sm:flex-row">
          <div className="flex items-center gap-3">
            <Sparkles className="h-4.5 w-4.5 text-[#7FB0FF]" />
            <p className="text-sm text-muted-foreground">
              3-stage paint correction + graphene coating · delivered in{" "}
              <span className="font-semibold text-foreground">2 days</span>
            </p>
          </div>
          <a
            href="#booking"
            className="text-sm font-bold text-[#7FB0FF] underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            Get this finish for your car →
          </a>
        </div>
      </div>
    </section>
  );
}
