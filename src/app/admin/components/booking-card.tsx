"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  CalendarClock,
  Car,
  Loader2,
  MessageCircle,
  Phone,
  Quote,
  Send,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  callHref,
  customerWhatsAppUrl,
  ownerWhatsAppUrl,
  prettyDate,
  slotLabel,
  STATUS_BADGE,
  STATUS_DOT,
  STATUS_LABEL,
  timeAgo,
  BOOKING_STATUSES,
  type AdminBooking,
  type BookingStatus,
} from "../lib";

const WA_SENT_KEY = "cmx_wa_sent_refs";

function markWaSent(ref: string): void {
  try {
    const raw = window.localStorage.getItem(WA_SENT_KEY);
    const set = new Set<string>(raw ? (JSON.parse(raw) as string[]) : []);
    set.add(ref);
    const arr = Array.from(set).slice(-400);
    window.localStorage.setItem(WA_SENT_KEY, JSON.stringify(arr));
  } catch {
    /* non-critical */
  }
}

function wasWaSent(ref: string): boolean {
  try {
    const raw = window.localStorage.getItem(WA_SENT_KEY);
    const set = new Set<string>(raw ? (JSON.parse(raw) as string[]) : []);
    return set.has(ref);
  } catch {
    return false;
  }
}

function displayPhone(phone: string): string {
  if (/^[6-9]\d{9}$/.test(phone)) {
    return `${phone.slice(0, 5)} ${phone.slice(5)}`;
  }
  if (/^91[6-9]\d{9}$/.test(phone)) {
    const p = phone.slice(2);
    return `+91 ${p.slice(0, 5)} ${p.slice(5)}`;
  }
  return phone;
}

function carSizeLabel(s: string | null): string | null {
  if (!s || s === "other") return null;
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/* --------------------------- shared action buttons --------------------------- */

export function WhatsAppOwnerButton({
  booking,
  className,
  label = "Send on WhatsApp",
  onSent,
}: {
  booking: AdminBooking;
  className?: string;
  label?: string;
  onSent?: () => void;
}) {
  return (
    <Button
      asChild
      className={`h-11 w-full gap-2 bg-[#20BD5A] text-[15px] font-semibold text-[#04120A] shadow-[0_0_20px_rgba(32,189,90,0.25)] transition-colors hover:bg-[#25D366] active:bg-[#1AA84E] ${className ?? ""}`}
    >
      <a
        href={ownerWhatsAppUrl(booking)}
        target="_blank"
        rel="noopener"
        onClick={() => {
          markWaSent(booking.ref);
          onSent?.();
        }}
        aria-label={`Send booking ${booking.ref} to owner WhatsApp`}
      >
        <Send className="h-4 w-4" aria-hidden />
        {label}
      </a>
    </Button>
  );
}

export function MessageCustomerButton({ booking }: { booking: AdminBooking }) {
  return (
    <Button
      asChild
      variant="secondary"
      className="h-11 flex-1 gap-1.5 rounded-xl border border-border text-[13px] font-medium"
    >
      <a
        href={customerWhatsAppUrl(booking)}
        target="_blank"
        rel="noopener"
        aria-label={`Message ${booking.name} on WhatsApp`}
      >
        <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden />
        Message customer
      </a>
    </Button>
  );
}

export function CallCustomerButton({
  booking,
  variant = "secondary",
  fullLabel = false,
}: {
  booking: AdminBooking;
  variant?: "secondary" | "default";
  fullLabel?: boolean;
}) {
  return (
    <Button
      asChild
      variant={variant}
      className={
        variant === "secondary"
          ? "h-11 gap-1.5 rounded-xl border border-border text-[13px] font-medium"
          : "h-11 flex-1 gap-1.5 text-[13px] font-medium"
      }
    >
      <a href={callHref(booking.phone)} aria-label={`Call ${booking.name}`}>
        <Phone className="h-4 w-4" aria-hidden />
        {fullLabel ? "Call customer" : "Call"}
      </a>
    </Button>
  );
}

/* ------------------------------ status chip row ------------------------------ */

function StatusChipRow({
  booking,
  busyStatus,
  onStatusChange,
}: {
  booking: AdminBooking;
  busyStatus: BookingStatus | null;
  onStatusChange: (id: string, status: BookingStatus) => void;
}) {
  return (
    <div
      className="-mx-1 flex gap-1.5 overflow-x-auto px-1 py-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      role="group"
      aria-label={`Change status for booking ${booking.ref}`}
    >
      {BOOKING_STATUSES.map((s) => {
        const active = booking.status === s;
        const busy = active && busyStatus === s;
        return (
          <button
            key={s}
            type="button"
            disabled={busy}
            onClick={() => !active && onStatusChange(booking.id, s)}
            aria-pressed={active}
            aria-label={`Set status ${STATUS_LABEL[s]}`}
            className={`flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3 text-[12px] font-semibold transition-colors ${
              active
                ? STATUS_BADGE[s]
                : "border-border bg-card text-muted-foreground hover:border-foreground/25 hover:text-foreground active:bg-muted"
            } ${busy ? "opacity-70" : ""}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${active ? STATUS_DOT[s] : "bg-zinc-600"}`} aria-hidden />
            {STATUS_LABEL[s]}
            {busy && <Loader2 className="h-3 w-3 animate-spin" aria-hidden />}
          </button>
        );
      })}
    </div>
  );
}

/* -------------------------------- booking card -------------------------------- */

export function BookingCard({
  booking,
  busyStatus,
  onStatusChange,
}: {
  booking: AdminBooking;
  busyStatus: BookingStatus | null;
  onStatusChange: (id: string, status: BookingStatus) => void;
}) {
  const [waSent, setWaSent] = useState(() => wasWaSent(booking.ref));
  const date = prettyDate(booking.preferredDate);
  const slot = slotLabel(booking.preferredSlot);
  const size = carSizeLabel(booking.carSize);

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="rounded-2xl border border-border bg-card p-4"
    >
      {/* ref + status + time */}
      <div className="mb-3 flex items-center gap-2">
        <span
          className={`rounded-full border px-2.5 py-1 text-[11px] font-bold tracking-wide ${STATUS_BADGE[booking.status]}`}
        >
          {STATUS_LABEL[booking.status]}
        </span>
        <span className="font-mono text-[12px] font-medium text-muted-foreground">{booking.ref}</span>
        <span className="ml-auto text-[11px] text-muted-foreground">{timeAgo(booking.createdAt)}</span>
      </div>

      {/* name + phone */}
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="truncate text-[15px] font-bold leading-tight">{booking.name}</h3>
        <a
          href={callHref(booking.phone)}
          className="shrink-0 font-mono text-[13px] font-medium text-[#7EB3FF] underline-offset-4 hover:underline"
          aria-label={`Call ${booking.name} at ${displayPhone(booking.phone)}`}
        >
          {displayPhone(booking.phone)}
        </a>
      </div>

      {/* car + service */}
      <div className="mt-2 space-y-1.5 text-[13px]">
        <p className="flex items-center gap-2 text-muted-foreground">
          <Car className="h-3.5 w-3.5 shrink-0 text-zinc-500" aria-hidden />
          <span className="font-medium text-foreground/90">{booking.carModel}</span>
          {size && (
            <span className="rounded-md border border-border bg-background px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
              {size}
            </span>
          )}
        </p>
        <p className="flex items-center gap-2">
          <Wrench className="h-3.5 w-3.5 shrink-0 text-zinc-500" aria-hidden />
          <span className="font-semibold text-foreground">{booking.service}</span>
        </p>
        {(date || slot) && (
          <p className="flex items-center gap-2 text-muted-foreground">
            <CalendarClock className="h-3.5 w-3.5 shrink-0 text-zinc-500" aria-hidden />
            {date}
            {date && slot ? " · " : ""}
            {slot}
          </p>
        )}
        {booking.message && (
          <p className="flex items-start gap-2 rounded-lg border border-border/70 bg-background px-2.5 py-2 text-[12px] italic leading-relaxed text-muted-foreground">
            <Quote className="mt-0.5 h-3 w-3 shrink-0 text-zinc-600" aria-hidden />
            <span className="line-clamp-3">{booking.message}</span>
          </p>
        )}
      </div>

      {/* actions */}
      <div className="mt-3.5 space-y-2">
        <div className="flex items-center gap-2">
          <WhatsAppOwnerButton booking={booking} className="flex-1" onSent={() => setWaSent(true)} />
          {waSent && (
            <span className="flex items-center gap-1 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2 py-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-400">
              Logged
            </span>
          )}
        </div>
        <div className="flex gap-2">
          <MessageCustomerButton booking={booking} />
          <CallCustomerButton booking={booking} />
        </div>
      </div>

      <div className="mt-3 border-t border-border/70 pt-3">
        <StatusChipRow booking={booking} busyStatus={busyStatus} onStatusChange={onStatusChange} />
      </div>
    </motion.article>
  );
}
