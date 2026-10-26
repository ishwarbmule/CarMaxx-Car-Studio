import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

/** In-memory per-IP rate limit (single-instance dev/prod; resets on restart). */
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  arr.push(now);
  hits.set(ip, arr);
  if (hits.size > 500) {
    for (const [k, v] of hits) {
      if (v.every((t) => now - t >= RATE_LIMIT_WINDOW_MS)) hits.delete(k);
    }
  }
  return arr.length > RATE_LIMIT_MAX;
}

/** Short booking reference like CMX-7K2F9Q */
function makeRef(): string {
  const chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < 6; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return `CMX-${s}`;
}

const bookingSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name")
    .max(60)
    .regex(/^[\p{L}\p{M} .'-]+$/u, "Name contains invalid characters"),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s\-()+]/g, ""))
    .pipe(
      z
        .string()
        .regex(/^(\+?91)?[6-9]\d{9}$|^\+?\d{10,14}$/, "Enter a valid mobile number")
    ),
  carModel: z
    .string()
    .trim()
    .min(2, "Tell us your car make/model")
    .max(60),
  carSize: z.enum(["hatchback", "sedan", "suv", "other"]).optional().default("other"),
  service: z
    .string()
    .trim()
    .min(2, "Choose a service")
    .max(80),
  preferredDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date")
    .optional()
    .nullable(),
  preferredSlot: z.enum(["morning", "afternoon", "evening"]).optional().default("morning"),
  message: z.string().trim().max(600).optional().or(z.literal("")),
  /** Honeypot: humans never fill this hidden field. */
  company: z.string().max(120).optional(),
});

export type BookingInput = z.infer<typeof bookingSchema>;

/** Fallback wa.me home link for honeypot responses. */
function waHome(): string {
  return `https://wa.me/${SITE.whatsapp}`;
}

/**
 * Formats the WhatsApp message that gets delivered to the owner/manager.
 */
export function formatOwnerWhatsAppMessage(b: {
  ref: string;
  name: string;
  phone: string;
  carModel: string;
  service: string;
  preferredDate?: string | null;
  preferredSlot?: string | null;
  message?: string | null;
}): string {
  const lines = [
    "*NEW BOOKING REQUEST — CARMAXX*",
    "──────────────",
    `Booking Ref: *${b.ref}*`,
    `Name: ${b.name}`,
    `Phone: ${b.phone}`,
    `Car: ${b.carModel}`,
    `Service: ${b.service}`,
  ];
  if (b.preferredDate) lines.push(`Date: ${b.preferredDate}`);
  if (b.preferredSlot) lines.push(`Time: ${b.preferredSlot}`);
  if (b.message) lines.push(`Notes: ${b.message}`);
  lines.push("──────────────", "— Sent from the CarMaxx website booking form");
  return lines.join("\n");
}

export async function POST(req: Request) {
  // Rate limit by IP (best-effort: forwarded header on gateway, fallback localhost)
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "local";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please try again in a few minutes or WhatsApp us directly." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body" }, { status: 400 });
  }

  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path.join(".");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return NextResponse.json(
      { ok: false, error: "Please fix the highlighted fields", fieldErrors },
      { status: 422 }
    );
  }

  const b = parsed.data;

  // Honeypot tripped → pretend success to bots, save nothing.
  if (b.company && b.company.length > 0) {
    return NextResponse.json({ ok: true, booking: { ref: "CMX-000000" }, whatsappUrl: waHome() }, { status: 201 });
  }

  // Create booking record (retry on ref collision)
  let booking;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      booking = await db.booking.create({
        data: {
          ref: makeRef(),
          name: b.name,
          phone: b.phone,
          carModel: b.carModel,
          carSize: b.carSize,
          service: b.service,
          preferredDate: b.preferredDate ?? null,
          preferredSlot: b.preferredSlot,
          message: b.message || null,
        },
      });
      break;
    } catch (err) {
      const isRefCollision =
        err instanceof Error &&
        (err.message.includes("Unique constraint") || err.message.includes("P2002"));
      if (!isRefCollision || attempt === 2) {
        console.error("Booking create failed:", err);
        return NextResponse.json(
          { ok: false, error: "Could not save your booking. Please WhatsApp us directly." },
          { status: 500 }
        );
      }
    }
  }

  if (!booking) {
    return NextResponse.json(
      { ok: false, error: "Could not save your booking. Please WhatsApp us directly." },
      { status: 500 }
    );
  }

  // Build owner WhatsApp deep link with the formatted booking message.
  // wa.me click-to-chat opens the owner's chat with this message pre-typed —
  // the customer just taps send, and the owner receives it instantly on WhatsApp.
  const message = formatOwnerWhatsAppMessage({
    ref: booking.ref,
    name: b.name,
    phone: b.phone,
    carModel: b.carModel,
    service: b.service,
    preferredDate: b.preferredDate,
    preferredSlot: b.preferredSlot,
    message: b.message,
  });

  const whatsappUrl = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;

  return NextResponse.json(
    {
      ok: true,
      booking: { ref: booking.ref, name: booking.name, service: booking.service },
      whatsappUrl,
    },
    { status: 201 }
  );
}
