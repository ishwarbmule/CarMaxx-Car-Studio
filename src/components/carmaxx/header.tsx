"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, Phone, CalendarCheck, MapPin, Star } from "lucide-react";
import { BrandLogo } from "./logo";
import { NAV_LINKS, SITE, waLink } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

/** Live open/closed status chip (IST). */
function OpenStatusChip({ className }: { className?: string }) {
  const [open, setOpen] = useState(true);
  useEffect(() => {
    const check = () => {
      const now = new Date();
      // IST = UTC+5:30
      const ist = new Date(now.getTime() + (330 + now.getTimezoneOffset()) * 60000);
      const h = ist.getHours() + ist.getMinutes() / 60;
      setOpen(h >= 10 && h < 21);
    };
    check();
    const t = setInterval(check, 60000);
    return () => clearInterval(t);
  }, []);

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium",
        open
          ? "border-emerald-400/25 bg-emerald-400/10 text-emerald-300"
          : "border-amber-400/25 bg-amber-400/10 text-amber-300",
        className
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full animate-pulse-dot",
          open ? "bg-emerald-400" : "bg-amber-400"
        )}
        style={{ animationName: "pulse-dot" }}
      />
      {open ? "Open now · till 9 PM" : "Opens 10 AM"}
    </span>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { scrollY } = useScroll();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    // Lenis scrolls the window, so body overflow alone can't hold it —
    // stop the smooth-scroll engine while the menu drawer is open.
    if (menuOpen) {
      window.__lenis?.stop();
    } else {
      window.__lenis?.start();
    }
    return () => {
      document.body.style.overflow = "";
      window.__lenis?.start();
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "glass border-b border-white/5 shadow-[0_8px_40px_rgba(0,0,0,0.45)]" : "bg-transparent"
        )}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label="CarMaxx — home" className="shrink-0">
            <BrandLogo priority className="h-9 w-auto sm:h-10" />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((l) => {
              const active = isActive(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors hover:bg-white/5 hover:text-foreground",
                    active ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  {l.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute inset-x-1/2 bottom-0.5 h-1 w-1 -translate-x-1/2 rounded-full brand-gradient"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <OpenStatusChip className="hidden md:inline-flex" />
            <a
              href={`tel:${SITE.phone}`}
              className="hidden items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-brand/50 hover:text-[#7FB0FF] sm:inline-flex"
              aria-label={`Call CarMaxx at ${SITE.phoneDisplay}`}
            >
              <Phone className="h-3.5 w-3.5" />
              {SITE.phoneDisplay}
            </a>
            <Button
              asChild
              className="hidden rounded-full brand-gradient px-5 py-2.5 text-sm font-bold text-white shadow-[0_0_24px_rgba(46,125,255,0.35)] transition-transform hover:scale-[1.03] md:inline-flex"
            >
              <a href="/#booking">
                <CalendarCheck className="h-4 w-4" />
                Book Now
              </a>
            </Button>
            <button
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-foreground lg:hidden"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm lg:hidden"
            onClick={() => setMenuOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-[#0A0D15] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-label="Mobile navigation"
            >
              <div className="flex items-center justify-between border-b border-white/5 px-5 py-4">
                <BrandLogo className="h-8 w-auto" />
                <button
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto px-4 py-6" aria-label="Mobile">
                {NAV_LINKS.map((l, i) => {
                  const active = isActive(l.href);
                  return (
                    <motion.div
                      key={l.href}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + i * 0.05 }}
                    >
                      <Link
                        href={l.href}
                        onClick={() => setMenuOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between border-b border-white/5 py-4 text-lg font-medium transition-colors hover:text-[#7FB0FF]",
                          active ? "text-[#7FB0FF]" : "text-foreground/90"
                        )}
                      >
                        {l.label}
                        <span className="text-xs text-muted-foreground">0{i + 1}</span>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>
              <div className="space-y-3 border-t border-white/5 px-5 py-5">
                <OpenStatusChip />
                <a
                  href={`tel:${SITE.phone}`}
                  className="flex items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-bold"
                >
                  <Phone className="h-4 w-4" /> Call {SITE.phoneDisplay}
                </a>
                <a
                  href={waLink("Hi CarMaxx! I'd like to know more about your detailing services.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-black"
                >
                  WhatsApp Us
                </a>
                <a
                  href="/#booking"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-full brand-gradient px-5 py-3 text-sm font-bold text-white"
                >
                  <CalendarCheck className="h-4 w-4" /> Book an Appointment
                </a>
                <p className="flex items-center gap-1.5 pt-1 text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3" /> {SITE.address.short}
                  <span className="mx-1">·</span>
                  <Star className="h-3 w-3 fill-gold text-gold" /> {SITE.rating.value} on Google
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
