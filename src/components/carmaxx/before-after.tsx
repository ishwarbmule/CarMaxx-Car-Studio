"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { Sparkles } from "lucide-react";
import { SectionHeading } from "./reveal";

/**
 * Interactive before/after drag slider — pointer + keyboard accessible.
 */
export function BeforeAfter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const [active, setActive] = useState(false);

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
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The Transformation"
          title={
            <>
              Drag the handle. <span className="text-brand-gradient">Believe the gloss.</span>
            </>
          }
          description="Real paint correction + ceramic transformation. Swipe left and right — this is what a CarMaxx finish does to tired, swirled paint."
        />

        <div className="relative mt-14 select-none" data-pos={pos}>
          <div
            ref={containerRef}
            className="relative aspect-[4/3] w-full cursor-ew-resize overflow-hidden rounded-3xl border border-white/10 shadow-[0_30px_90px_rgba(0,0,0,0.55)] sm:aspect-[16/9]"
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
              sizes="(max-width: 768px) 100vw, 1152px"
              className="object-cover"
              priority
            />
            {/* BEFORE (clipped overlay) */}
            <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
              <Image
                src="/images/before.jpg"
                alt="Before CarMaxx: same white sedan with dull, swirled, oxidised paint"
                fill
                sizes="(max-width: 768px) 100vw, 1152px"
                className="object-cover"
                priority
              />
            </div>

            {/* Labels */}
            <span className="absolute left-4 top-4 rounded-full bg-black/55 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md sm:left-6 sm:top-6">
              Before
            </span>
            <span className="absolute right-4 top-4 rounded-full brand-gradient px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white shadow-lg sm:right-6 sm:top-6">
              After
            </span>

            {/* Handle */}
            <div
              className="ba-handle absolute inset-y-0 z-10"
              style={{ left: `${pos}%` }}
              aria-hidden="true"
            >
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

          {/* Caption strip */}
          <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/5 bg-white/[0.03] px-6 py-5 sm:flex-row">
            <div className="flex items-center gap-3">
              <Sparkles className="h-4.5 w-4.5 text-[#7FB0FF]" />
              <p className="text-sm text-muted-foreground">
                3-stage paint correction + graphene coating · delivered in <span className="font-semibold text-foreground">2 days</span>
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
      </div>
    </section>
  );
}
