"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Instagram } from "lucide-react";
import { Reveal, SectionHeading } from "./reveal";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

const slides = [
  {
    src: "/images/gallery-1.jpg",
    alt: "Machine polishing a black car hood with dual-action polisher at CarMaxx Latur",
    caption: "Paint correction in progress",
    tag: "Studio Floor",
  },
  {
    src: "/images/service-ppf.jpg",
    alt: "Garware PPF being applied precisely on car hood at CarMaxx Latur",
    caption: "Garware PPF application",
    tag: "PPF Bay",
  },
  {
    src: "/images/service-ceramic.jpg",
    alt: "Hydrophobic water beading after ceramic coating at CarMaxx",
    caption: "Ceramic hydrophobic test",
    tag: "Coating Lab",
  },
  {
    src: "/images/gallery-3.jpg",
    alt: "Thick snow foam wash covering a white SUV at CarMaxx detailing bay",
    caption: "Deep decontamination foam",
    tag: "Wash Bay",
  },
  {
    src: "/images/gallery-2.jpg",
    alt: "Coating applicator levelling ceramic coating on sports car panel",
    caption: "Coating levelling pass",
    tag: "Coating Lab",
  },
  {
    src: "/images/gallery-4.jpg",
    alt: "PPF wrapped around a side mirror edge with heat gun at CarMaxx",
    caption: "Edge-wrap craft",
    tag: "PPF Bay",
  },
];

export function Gallery() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start", skipSnaps: false });
  const progressRef = useRef<HTMLDivElement>(null);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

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

  // Autoplay
  useEffect(() => {
    if (!emblaApi) return;
    const t = setInterval(() => emblaApi.scrollNext(), 3800);
    return () => clearInterval(t);
  }, [emblaApi]);

  return (
    <section
      id="gallery"
      className="relative overflow-hidden border-y border-white/5 bg-[#07090F] py-24 sm:py-32"
      aria-label="Work gallery"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Inside The Studio"
          title={
            <>
              Straight from the <span className="text-brand-gradient">CarMaxx studio floor</span>
            </>
          }
          description="Real work, real cars, real gloss. Follow @carmaxxofficial for daily transformations."
        />

        <Reveal className="mt-12">
          <div className="relative">
            <div ref={emblaRef} className="overflow-hidden" dir="ltr">
              <div className="flex gap-5">
                {slides.map((s) => (
                  <figure
                    key={s.src + s.tag}
                    className="gloss-hover group relative aspect-[4/3] min-w-0 flex-[0_0_86%] overflow-hidden rounded-3xl border border-white/5 sm:flex-[0_0_46%] lg:flex-[0_0_32%]"
                  >
                    <Image
                      src={s.src}
                      alt={s.alt}
                      fill
                      sizes="(max-width: 640px) 86vw, (max-width: 1024px) 46vw, 32vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/20" />
                    <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md">
                      {s.tag}
                    </span>
                    <figcaption className="absolute inset-x-0 bottom-0 p-5">
                      <p className="font-display text-base font-bold text-white">{s.caption}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>

            {/* Controls */}
            <div className="mt-7 flex items-center gap-4">
              <button
                onClick={scrollPrev}
                aria-label="Previous gallery images"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 text-foreground transition-all hover:border-brand/50 hover:bg-brand/10"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={scrollNext}
                aria-label="Next gallery images"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 text-foreground transition-all hover:border-brand/50 hover:bg-brand/10"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/8">
                <div ref={progressRef} className="absolute inset-y-0 left-0 rounded-full brand-gradient transition-[width] duration-200" style={{ width: "12%" }} />
              </div>
              <a
                href={SITE.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2.5 text-sm font-bold text-foreground transition-all hover:border-[#E1306C]/60 hover:bg-[#E1306C]/10 hover:text-[#F77CA6]"
              >
                <Instagram className="h-4 w-4" />
                <span className="hidden sm:inline">@carmaxxofficial</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
