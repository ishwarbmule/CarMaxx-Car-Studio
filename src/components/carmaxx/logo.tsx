import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * The official CarMaxx brand logo — the real uploaded brand asset
 * (transparent background, defringed for the dark theme).
 * Source: public/brand/logo.png (802×363).
 */
export function BrandLogo({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/brand/logo.png"
      alt="CarMaxx logo"
      width={802}
      height={363}
      priority={priority}
      draggable={false}
      className={cn("h-9 w-auto select-none", className)}
    />
  );
}

/**
 * CarMaxx wordmark — recreates storefront signage:
 * "CAR" electric blue + "MAXX" signal red, tagline "GLOSS BEYOND LIMITS".
 */
export function LogoWordmark({
  className,
  showTagline = true,
  size = "md",
}: {
  className?: string;
  showTagline?: boolean;
  size?: "sm" | "md" | "lg";
}) {
  const sizes = {
    sm: { text: "text-xl", tagline: "text-[7px]", gap: "gap-0.5" },
    md: { text: "text-2xl", tagline: "text-[9px]", gap: "gap-1" },
    lg: { text: "text-4xl sm:text-5xl", tagline: "text-xs", gap: "gap-1.5" },
  };
  const s = sizes[size];

  return (
    <div className={cn("font-display font-bold leading-none select-none", className)}>
      <div className={cn("flex flex-col", s.gap)}>
        <span className={cn("tracking-tight whitespace-nowrap", s.text)}>
          <span className="text-[#2E7DFF]">CAR</span>
          <span className="text-[#FF3131]">MAXX</span>
          <span className="text-foreground">.</span>
        </span>
        {showTagline && (
          <span
            className={cn(
              "font-sans font-semibold tracking-[0.32em] text-muted-foreground uppercase",
              s.tagline
            )}
          >
            Gloss Beyond Limits
          </span>
        )}
      </div>
    </div>
  );
}

/** Icon variant for favicons/badges — the MAXX hex badge. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="cmx-g" x1="6" y1="6" x2="42" y2="42">
          <stop offset="0%" stopColor="#2E7DFF" />
          <stop offset="55%" stopColor="#5B9BFF" />
          <stop offset="100%" stopColor="#FF3131" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="40" height="40" rx="12" fill="url(#cmx-g)" opacity="0.16" />
      <rect x="4.75" y="4.75" width="38.5" height="38.5" rx="11.25" stroke="url(#cmx-g)" strokeWidth="1.5" opacity="0.7" />
      <path
        d="M13 17l7.5 14L28 17"
        stroke="#2E7DFF"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M35 17l-7.5 14L20 17"
        stroke="#FF3131"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.95"
      />
      <circle cx="24" cy="17" r="2.1" fill="#F4F6FB" />
    </svg>
  );
}
