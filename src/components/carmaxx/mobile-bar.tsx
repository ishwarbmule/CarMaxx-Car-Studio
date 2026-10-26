"use client";

import { useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { SITE, waLink } from "@/lib/site";

/**
 * Sticky mobile action bar: Call · WhatsApp · Book (hidden on desktop).
 * Also a floating WhatsApp bubble for desktop, appearing after scroll.
 */
export function MobileBar() {
  const [show, setShow] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setShow(v > 320));

  return (
    <>
      {/* Mobile sticky bottom bar */}
      <AnimatePresence>
        {show && (
          <motion.nav
            initial={{ y: 90 }}
            animate={{ y: 0 }}
            exit={{ y: 90 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            className="glass fixed inset-x-0 bottom-0 z-50 border-t border-white/10 pb-[env(safe-area-inset-bottom)] lg:hidden"
            aria-label="Quick actions"
          >
            <div className="grid grid-cols-3 divide-x divide-white/8">
              <a
                href={`tel:${SITE.phone}`}
                className="flex flex-col items-center justify-center gap-1 py-3 text-[11px] font-bold text-foreground/85 active:bg-white/5"
                aria-label={`Call ${SITE.phoneDisplay}`}
              >
                <Phone className="h-5 w-5" />
                Call
              </a>
              <a
                href={waLink("Hi CarMaxx! I'd like to book a service for my car.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center gap-1 py-3 text-[11px] font-bold text-[#25D366] active:bg-white/5"
                aria-label="WhatsApp us"
              >
                <MessageCircle className="h-5 w-5" />
                WhatsApp
              </a>
              <a
                href="/#booking"
                className="flex flex-col items-center justify-center gap-1 py-3 text-[11px] font-bold text-white active:opacity-80"
                aria-label="Book now"
              >
                <span className="flex h-7 w-12 items-center justify-center rounded-full brand-gradient">
                  <CalendarCheck className="h-4.5 w-4.5" />
                </span>
                Book Now
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Desktop floating WhatsApp bubble */}
      <AnimatePresence>
        {show && (
          <motion.a
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            href={waLink("Hi CarMaxx! I'd like to book a service for my car.")}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="fixed bottom-7 right-7 z-50 hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-black shadow-[0_10px_36px_rgba(37,211,102,0.45)] transition-transform hover:scale-110 lg:flex"
          >
            <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/30 [animation-duration:2.4s]" aria-hidden="true" />
            <svg viewBox="0 0 24 24" className="relative h-6.5 w-6.5" fill="currentColor" aria-hidden="true">
              <path d="M12.04 2c-5.5 0-9.98 4.48-9.98 9.98 0 1.76.46 3.42 1.26 4.86L2 22l5.28-1.28a9.94 9.94 0 0 0 4.76 1.2c5.5 0 9.98-4.48 9.98-9.98S17.54 2 12.04 2zm5.8 14.2c-.24.68-1.4 1.3-1.94 1.34-.5.04-1.13.06-1.82-.12-.42-.13-.96-.3-1.65-.6-2.9-1.26-4.8-4.2-4.94-4.4-.15-.2-1.2-1.6-1.2-3.05s.76-2.17 1.03-2.47c.27-.3.6-.37.8-.37s.4 0 .57.01c.19.01.44-.07.68.52.25.6.85 2.07.92 2.22.08.15.13.33.03.53-.1.2-.15.32-.3.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.6.17.3.76 1.26 1.64 2.04 1.12 1 2.07 1.31 2.37 1.46.3.15.47.13.65-.08.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.28.1 1.75.83 2.05.98.3.15.5.22.57.35.08.12.08.72-.16 1.4z" />
            </svg>
          </motion.a>
        )}
      </AnimatePresence>
    </>
  );
}
