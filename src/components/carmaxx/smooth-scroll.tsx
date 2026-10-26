"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

declare global {
  interface Window {
    /** Active Lenis instance — set while smooth scrolling runs on a public page. */
    __lenis?: Lenis;
  }
}

/**
 * Buttery smooth scrolling for the whole public website (Lenis).
 *
 * - Active on every route except `/admin` — the admin PWA manages its own
 *   scroll containers, pull sheets and alarm UI and must stay native.
 * - Skips entirely for visitors who prefer reduced motion.
 * - `anchors: true` intercepts same-page #hash links (e.g. #booking,
 *   #services, #main) and glides to them, honouring the site-wide
 *   96px `scroll-padding-top` so the fixed 72px header never covers targets.
 * - Cross-page hash links (e.g. /about → /#booking) fall through to the
 *   router + native scroll, which lands on the same 96px offset.
 * - Google Maps embed iframes are left fully interactive: wheel events over
 *   an iframe never reach Lenis, and the `iframe { pointer-events: none }`
 *   shortcut is intentionally NOT applied site-wide.
 */
export function SmoothScroll() {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  useEffect(() => {
    if (isAdmin) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      anchors: true,
      autoRaf: true,
    });

    // Expose so overlays (mobile menu, etc.) can stop/start page scroll.
    window.__lenis = lenis;

    return () => {
      lenis.destroy();
      delete window.__lenis;
    };
  }, [isAdmin]);

  /**
   * Every page starts from the top. Lenis keeps its momentum across
   * client-side navigations and would otherwise drag the previous page's
   * scroll position onto the newly opened page (reproduced: mid-glide
   * navigation landed the /about page at 1200px).
   * Hash navigations (e.g. /about → /#booking) only drop the stale
   * momentum — the router + browser handle landing on the hash target.
   */
  useEffect(() => {
    if (isAdmin) return;
    const lenis = window.__lenis;
    if (!lenis) return;
    if (window.location.hash) {
      lenis.reset();
    } else {
      lenis.scrollTo(0, { immediate: true });
    }
  }, [pathname, isAdmin]);

  return null;
}
