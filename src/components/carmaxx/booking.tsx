"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarCheck,
  Car,
  CheckCircle2,
  Clock3,
  ExternalLink,
  Loader2,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SERVICES, SITE, waLink } from "@/lib/site";
import { Reveal, SectionHeading } from "./reveal";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type FormState = {
  name: string;
  phone: string;
  carModel: string;
  carSize: string;
  service: string;
  preferredDate: string;
  preferredSlot: string;
  message: string;
  company: string;
};

const initialForm: FormState = {
  name: "",
  phone: "",
  carModel: "",
  carSize: "suv",
  service: "Paint Protection Film (PPF)",
  preferredDate: "",
  preferredSlot: "morning",
  message: "",
  company: "",
};

const serviceOptions = [
  ...SERVICES.map((s) => `${s.name} (${s.tagline})`),
  "Full Detailing Package",
  "Free Inspection / Quote",
  "Something else",
];

const sizeOptions = [
  { id: "hatchback", label: "Hatchback" },
  { id: "sedan", label: "Sedan" },
  { id: "suv", label: "SUV" },
  { id: "other", label: "Other / Bike" },
];

const slotOptions = [
  { id: "morning", label: "Morning", hint: "10 AM – 1 PM" },
  { id: "afternoon", label: "Afternoon", hint: "1 PM – 5 PM" },
  { id: "evening", label: "Evening", hint: "5 PM – 9 PM" },
];

export function Booking() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const [waUrl, setWaUrl] = useState("");
  const [bookingRef, setBookingRef] = useState("");

  const set = (k: keyof FormState, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: "" }));
  };

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (form.name.trim().length < 2) e.name = "Please enter your name";
    const raw = form.phone.replace(/[\s\-()+]/g, "");
    if (!/^(\+?91)?[6-9]\d{9}$|^\+?\d{10,14}$/.test(raw)) e.phone = "Enter a valid mobile number";
    if (form.carModel.trim().length < 2) e.carModel = "Tell us your car model";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    setServerError("");
    if (!validate()) return;

    setStatus("submitting");
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          carModel: form.carModel,
          carSize: form.carSize,
          service: form.service,
          preferredDate: form.preferredDate || null,
          preferredSlot: form.preferredSlot,
          message: form.message || "",
          company: form.company || "",
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setServerError(data.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      // Booking saved — now auto-open WhatsApp to the owner with the
      // pre-filled booking message (the "tap send" delivery step).
      setBookingRef(data.booking.ref);
      setWaUrl(data.whatsappUrl);
      setStatus("success");
      window.open(data.whatsappUrl, "_blank", "noopener,noreferrer");
    } catch {
      setServerError("Network error — check your connection and try again, or WhatsApp us directly.");
      setStatus("error");
    }
  }

  const reset = () => {
    setForm(initialForm);
    setStatus("idle");
    setBookingRef("");
    setWaUrl("");
  };

  return (
    <section id="booking" className="relative overflow-hidden py-24 sm:py-32" aria-label="Book your service">
      {/* Ambient */}
      <div
        className="pointer-events-none absolute left-1/2 top-16 h-[460px] w-[900px] -translate-x-1/2 rounded-full bg-brand/10 blur-[150px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Book Your Slot"
          title={
            <>
              Your car&apos;s glow-up <span className="text-brand-gradient">starts here</span>
            </>
          }
          description="Fill this 30-second form — we confirm on WhatsApp within studio hours. Prefer talking? Call or WhatsApp us directly."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          {/* ── Form card ── */}
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-white/8 bg-card shadow-[0_30px_90px_rgba(0,0,0,0.45)]">
              <div className="gloss-line absolute inset-x-0 top-0" />
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex min-h-[560px] flex-col items-center justify-center px-8 py-14 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
                    >
                      <span className="flex h-20 w-20 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10">
                        <CheckCircle2 className="h-10 w-10 text-emerald-400" />
                      </span>
                    </motion.div>
                    <h3 className="font-display mt-6 text-2xl font-bold sm:text-3xl">
                      Booking received{bookingRef && <> — #{bookingRef}</>}
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                      We&apos;ve opened WhatsApp with your booking message ready for{" "}
                      <span className="font-semibold text-foreground">+91 99237 51091 (owner)</span>. Just tap{" "}
                      <span className="font-semibold text-foreground">Send</span> — the studio gets your details
                      instantly and confirms your slot.
                    </p>
                    <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
                      {waUrl && (
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-bold text-black transition-transform hover:scale-[1.03]"
                        >
                          <MessageCircle className="h-4.5 w-4.5" />
                          Open WhatsApp Again
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                      <button
                        onClick={reset}
                        className="rounded-full border border-white/15 px-7 py-3.5 text-sm font-bold text-foreground transition-colors hover:bg-white/5"
                      >
                        Book Another Car
                      </button>
                    </div>
                    <p className="mt-6 text-xs text-muted-foreground">
                      Didn&apos;t open automatically? Popups may be blocked — use the green button above.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={onSubmit}
                    noValidate
                    className="p-6 sm:p-9"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="bk-name">Your Name *</Label>
                        <Input
                          id="bk-name"
                          autoComplete="name"
                          placeholder="e.g. Rohit Pawar"
                          value={form.name}
                          onChange={(e) => set("name", e.target.value)}
                          aria-invalid={!!errors.name}
                          className={cn("h-12 rounded-xl border-white/10 bg-white/[0.04]", errors.name && "border-red-500/60")}
                        />
                        {errors.name && <p className="text-xs text-red-400">{errors.name}</p>}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="bk-phone">Mobile Number *</Label>
                        <Input
                          id="bk-phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          placeholder="98XXXXXXXX"
                          value={form.phone}
                          onChange={(e) => set("phone", e.target.value)}
                          aria-invalid={!!errors.phone}
                          className={cn("h-12 rounded-xl border-white/10 bg-white/[0.04]", errors.phone && "border-red-500/60")}
                        />
                        {errors.phone && <p className="text-xs text-red-400">{errors.phone}</p>}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="bk-car">Car Model *</Label>
                        <Input
                          id="bk-car"
                          placeholder="e.g. Mahindra XUV700"
                          value={form.carModel}
                          onChange={(e) => set("carModel", e.target.value)}
                          aria-invalid={!!errors.carModel}
                          className={cn("h-12 rounded-xl border-white/10 bg-white/[0.04]", errors.carModel && "border-red-500/60")}
                        />
                        {errors.carModel && <p className="text-xs text-red-400">{errors.carModel}</p>}
                      </div>
                      <div className="space-y-2">
                        <Label>Car Size</Label>
                        <div className="flex gap-1.5">
                          {sizeOptions.map((s) => (
                            <button
                              key={s.id}
                              type="button"
                              onClick={() => set("carSize", s.id)}
                              className={cn(
                                "flex-1 rounded-xl border px-2 py-2.5 text-xs font-bold transition-all",
                                form.carSize === s.id
                                  ? "border-brand/60 bg-brand/15 text-[#9DC4FF]"
                                  : "border-white/10 bg-white/[0.04] text-muted-foreground hover:border-white/25"
                              )}
                            >
                              {s.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Service picker */}
                    <div className="mt-5 space-y-2">
                      <Label>Service *</Label>
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {SERVICES.map((s) => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => set("service", s.name)}
                            className={cn(
                              "rounded-xl border px-3 py-3 text-left text-xs font-bold leading-tight transition-all",
                              form.service === s.name
                                ? "border-brand/60 bg-brand/15 text-[#9DC4FF]"
                                : "border-white/10 bg-white/[0.04] text-muted-foreground hover:border-white/25"
                            )}
                          >
                            {s.name}
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={() => set("service", "Free Inspection / Quote")}
                          className={cn(
                            "rounded-xl border px-3 py-3 text-left text-xs font-bold leading-tight transition-all",
                            form.service === "Free Inspection / Quote"
                              ? "border-brand/60 bg-brand/15 text-[#9DC4FF]"
                              : "border-white/10 bg-white/[0.04] text-muted-foreground hover:border-white/25"
                          )}
                        >
                          Free Inspection / Quote
                        </button>
                      </div>
                    </div>

                    <div className="mt-5 grid gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="bk-date">
                          <span className="inline-flex items-center gap-1.5">
                            <CalendarCheck className="h-3.5 w-3.5" /> Preferred Date
                          </span>
                        </Label>
                        <Input
                          id="bk-date"
                          type="date"
                          ref={(el) => {
                            if (el && !el.min) el.min = new Date().toISOString().split("T")[0];
                          }}
                          value={form.preferredDate}
                          onChange={(e) => set("preferredDate", e.target.value)}
                          className="h-12 rounded-xl border-white/10 bg-white/[0.04] [color-scheme:dark]"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>
                          <span className="inline-flex items-center gap-1.5">
                            <Clock3 className="h-3.5 w-3.5" /> Preferred Time
                          </span>
                        </Label>
                        <div className="flex gap-1.5">
                          {slotOptions.map((s) => (
                            <button
                              key={s.id}
                              type="button"
                              onClick={() => set("preferredSlot", s.id)}
                              className={cn(
                                "flex-1 rounded-xl border px-2 py-2.5 text-xs font-bold transition-all",
                                form.preferredSlot === s.id
                                  ? "border-brand/60 bg-brand/15 text-[#9DC4FF]"
                                  : "border-white/10 bg-white/[0.04] text-muted-foreground hover:border-white/25"
                              )}
                            >
                              {s.label}
                              <span className="mt-0.5 block text-[9px] font-medium opacity-60">{s.hint}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 space-y-2">
                      <Label htmlFor="bk-msg">Anything we should know? (optional)</Label>
                      <Textarea
                        id="bk-msg"
                        rows={3}
                        placeholder="e.g. Deep scratches on left door, want matte PPF, EMI option…"
                        value={form.message}
                        onChange={(e) => set("message", e.target.value)}
                        className="resize-none rounded-xl border-white/10 bg-white/[0.04]"
                      />
                    </div>

                    {/* Honeypot — invisible to humans, catches bots */}
                    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0">
                      <label htmlFor="bk-company">Company</label>
                      <input
                        id="bk-company"
                        name="company"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={form.company}
                        onChange={(e) => set("company", e.target.value)}
                      />
                    </div>

                    {status === "error" && serverError && (
                      <p className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                        {serverError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="group mt-7 inline-flex w-full items-center justify-center gap-2.5 rounded-full brand-gradient px-8 py-4 text-base font-bold text-white shadow-[0_10px_44px_rgba(46,125,255,0.45)] transition-all hover:scale-[1.01] hover:shadow-[0_10px_60px_rgba(46,125,255,0.6)] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin" />
                          Reserving your slot…
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-5 w-5" />
                          Confirm Booking via WhatsApp
                        </>
                      )}
                    </button>

                    <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#7FB0FF]" />
                      Your details go straight to the studio&apos;s WhatsApp — never shared, never spammed.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>

          {/* ── Info side panel ── */}
          <Reveal delay={0.12}>
            <div className="flex h-full flex-col gap-5">
              {/* Direct action */}
              <div className="gloss-hover rounded-3xl border border-[#25D366]/25 bg-gradient-to-b from-[#25D366]/12 to-transparent p-6 sm:p-7">
                <h3 className="font-display text-lg font-bold">Prefer instant booking?</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  Skip the form — message us your car &amp; service directly.
                </p>
                <a
                  href={waLink("Hi CarMaxx! I want to book a service for my car. My car is ___ and I want ___.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-black transition-transform hover:scale-[1.02]"
                >
                  <MessageCircle className="h-4.5 w-4.5" />
                  WhatsApp: {SITE.phoneDisplay}
                </a>
                <a
                  href={`tel:${SITE.phone}`}
                  className="mt-2.5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-bold text-foreground transition-colors hover:border-brand/50"
                >
                  <Phone className="h-4.5 w-4.5" />
                  Call the studio
                </a>
              </div>

              {/* Hours & location */}
              <div className="flex-1 rounded-3xl border border-white/6 bg-white/[0.03] p-6 sm:p-7">
                <h3 className="font-display text-lg font-bold">Studio hours &amp; location</h3>
                <ul className="mt-4 space-y-3.5 text-sm">
                  <li className="flex items-start justify-between gap-3">
                    <span className="text-muted-foreground">Mon – Sun</span>
                    <span className="font-bold text-foreground">{SITE.hours.display}</span>
                  </li>
                  <li className="flex items-start justify-between gap-3">
                    <span className="text-muted-foreground">Address</span>
                    <span className="text-right font-medium text-foreground">
                      At Thormote Lawns, Ausa–Latur Rd,
                      <br />
                      near Tulsi Veg Hotel, Pragati Nagar, Latur 413531
                    </span>
                  </li>
                  <li className="flex items-start justify-between gap-3">
                    <span className="text-muted-foreground">Plus code</span>
                    <span className="font-medium text-foreground">9HC4+CG Latur</span>
                  </li>
                </ul>
                <div className="gloss-line my-5 w-full opacity-60" />
                <p className="text-xs leading-relaxed text-muted-foreground">
                  <span className="font-semibold text-foreground">Walk-ins welcome</span> for free inspections —
                  booked slots get priority lifts. We&apos;ll WhatsApp you live progress while your car is
                  with us.
                </p>
                <a
                  href={SITE.social.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#7FB0FF] underline-offset-4 hover:underline"
                >
                  <Car className="h-4 w-4" />
                  Get directions on Google Maps →
                </a>
              </div>

              {/* Assurance chips */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Free inspection", icon: ShieldCheck },
                  { label: "e-Warranty", icon: Sparkles },
                  { label: "7 days open", icon: CalendarCheck },
                ].map((c) => (
                  <div
                    key={c.label}
                    className="flex flex-col items-center gap-2 rounded-2xl border border-white/6 bg-white/[0.03] px-2 py-4 text-center"
                  >
                    <c.icon className="h-4.5 w-4.5 text-[#7FB0FF]" />
                    <span className="text-[10.5px] font-bold uppercase tracking-wider text-muted-foreground">
                      {c.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
