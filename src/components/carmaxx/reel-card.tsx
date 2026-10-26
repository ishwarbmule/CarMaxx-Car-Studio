"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Instagram, Play, X } from "lucide-react";
import type { Reel } from "@/lib/site";

/**
 * Standalone reel playback card — used on the Our Work page grid.
 * Poster renders instantly; the real Instagram video streams on demand.
 */
export function ReelCard({ reel, eager = false }: { reel: Reel; eager?: boolean }) {
  const [playing, setPlaying] = useState(false);
  const vidRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (playing) vidRef.current?.play().catch(() => {});
  }, [playing]);

  return (
    <figure className="gloss-hover group relative aspect-[9/16] overflow-hidden rounded-3xl border border-white/5">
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
            aria-label={`Playing reel: ${reel.title}`}
          >
            <source src={reel.video} type="video/mp4" />
          </video>
          <button
            type="button"
            onClick={() => setPlaying(false)}
            aria-label="Close reel video"
            className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-md transition-colors hover:bg-black"
          >
            <X className="h-4 w-4" />
          </button>
        </>
      ) : (
        <>
          <Image
            src={reel.poster}
            alt={`${reel.title} — real CarMaxx work from Instagram`}
            fill
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
            loading={eager ? "eager" : "lazy"}
            className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/30" />

          <a
            href={reel.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open this reel on Instagram (${reel.title})`}
            className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white opacity-0 backdrop-blur-md transition-opacity duration-300 focus-visible:opacity-100 group-hover:opacity-100"
          >
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md">
            {reel.tag}
          </span>

          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play reel: ${reel.title}`}
            className="absolute inset-0 z-10 flex items-center justify-center"
          >
            <span className="flex h-14 w-14 translate-y-2 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:scale-110 group-hover:border-brand/60 group-hover:bg-brand/25 group-hover:shadow-[0_0_40px_rgba(46,125,255,0.5)]">
              <Play className="ml-0.5 h-5 w-5 fill-white text-white" />
            </span>
          </button>

          <figcaption className="absolute inset-x-0 bottom-0 p-4">
            <p className="line-clamp-2 text-[13px] font-semibold leading-snug text-white">{reel.title}</p>
            <p className="mt-1 flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.18em] text-white/55">
              <Instagram className="h-3 w-3" aria-hidden="true" /> @carmaxxofficial
            </p>
          </figcaption>
        </>
      )}
    </figure>
  );
}
