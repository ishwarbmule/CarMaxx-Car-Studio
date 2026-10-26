"use client";

import { AnimatePresence, motion } from "framer-motion";
import { BellRing, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  prettyDate,
  slotLabel,
  STATUS_BADGE,
  STATUS_LABEL,
  type AdminBooking,
} from "../lib";
import { WhatsAppOwnerButton } from "./booking-card";

/**
 * Full-screen alarm sheet — shown the moment a NEW booking is detected.
 * Red pulsing border + details + the same WhatsApp/Call actions.
 */
export function AlarmSheet({
  booking,
  queueLength,
  onDismiss,
  onView,
}: {
  booking: AdminBooking;
  queueLength: number;
  onDismiss: () => void;
  onView: () => void;
}) {
  const date = prettyDate(booking.preferredDate);
  const slot = slotLabel(booking.preferredSlot);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="alertdialog"
      aria-modal="true"
      aria-label="New booking alarm"
    >
      {/* pulsing red border */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 border-4 border-[#FF3131]"
        initial={{ opacity: 0.4 }}
        animate={{ opacity: [1, 0.3, 1] }}
        transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        initial={{ scale: 0.92, y: 24 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 12 }}
        transition={{ type: "spring", stiffness: 380, damping: 30 }}
        className="relative w-full max-w-sm overflow-hidden rounded-3xl border border-[#FF3131]/50 bg-card shadow-[0_0_60px_rgba(255,49,49,0.25)]"
      >
        {/* header */}
        <div className="flex items-center gap-3 border-b border-[#FF3131]/25 bg-[#FF3131]/10 px-4 py-3">
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#FF3131]/15">
            <motion.span
              aria-hidden
              className="absolute inset-0 rounded-full bg-[#FF3131]/20"
              animate={{ scale: [1, 1.5], opacity: [0.6, 0] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
            <BellRing className="h-5 w-5 text-[#FF3131]" aria-hidden />
          </span>
          <div className="flex-1">
            <p className="font-display text-[15px] font-bold leading-none tracking-wide text-[#FF6B6B]">
              NEW BOOKING
            </p>
            <p className="mt-1 font-mono text-[12px] text-muted-foreground">{booking.ref}</p>
          </div>
          {queueLength > 1 && (
            <span className="rounded-full border border-[#FF3131]/40 bg-[#FF3131]/15 px-2 py-0.5 text-[11px] font-bold text-[#FF8A8A]">
              1 of {queueLength}
            </span>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={onDismiss}
            aria-label="Dismiss alarm"
            className="h-11 w-11 rounded-xl text-muted-foreground hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* details */}
        <div className="space-y-3 px-4 py-4 text-[13px]">
          <div className="flex items-baseline justify-between gap-3">
            <span className="truncate text-[16px] font-bold text-foreground">{booking.name}</span>
            <span
              className={`shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-bold ${STATUS_BADGE[booking.status]}`}
            >
              {STATUS_LABEL[booking.status]}
            </span>
          </div>
          <dl className="space-y-1.5 text-muted-foreground">
            <div className="flex gap-2">
              <dt className="w-16 shrink-0 text-[12px] uppercase tracking-wide text-zinc-500">Phone</dt>
              <dd className="font-mono text-[13px] text-[#7EB3FF]">{booking.phone}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="w-16 shrink-0 text-[12px] uppercase tracking-wide text-zinc-500">Car</dt>
              <dd className="font-medium text-foreground/90">{booking.carModel}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="w-16 shrink-0 text-[12px] uppercase tracking-wide text-zinc-500">Service</dt>
              <dd className="font-semibold text-foreground">{booking.service}</dd>
            </div>
            {(date || slot) && (
              <div className="flex gap-2">
                <dt className="w-16 shrink-0 text-[12px] uppercase tracking-wide text-zinc-500">When</dt>
                <dd className="text-foreground/90">
                  {date}
                  {date && slot ? " · " : ""}
                  {slot}
                </dd>
              </div>
            )}
            {booking.message && (
              <div className="flex gap-2">
                <dt className="w-16 shrink-0 text-[12px] uppercase tracking-wide text-zinc-500">Note</dt>
                <dd className="italic text-muted-foreground">{booking.message}</dd>
              </div>
            )}
          </dl>
        </div>

        {/* actions */}
        <div className="space-y-2 px-4 pb-5">
          <WhatsAppOwnerButton booking={booking} />
          <div className="flex gap-2">
            <Button
              asChild
              className="h-11 flex-1 gap-1.5 rounded-xl text-[13px] font-medium"
              variant="secondary"
            >
              <a href={`tel:${booking.phone}`} aria-label={`Call ${booking.name}`}>
                <Phone className="h-4 w-4" aria-hidden /> Call customer
              </a>
            </Button>
            <Button
              variant="outline"
              onClick={onView}
              className="h-11 flex-1 rounded-xl border-border text-[13px] font-medium"
            >
              View in list
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
