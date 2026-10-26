/**
 * CarMaxx — shared WhatsApp message builders (client + server safe).
 *
 * NOTE: `formatOwnerWhatsAppMessage` intentionally duplicates the function of the
 * same name in src/app/api/bookings/route.ts (that file is frozen by another task).
 * Keep both in sync if the copy ever changes. This shared copy powers the admin panel.
 */

export interface BookingMessageInput {
  ref: string;
  name: string;
  phone: string;
  carModel: string;
  service: string;
  preferredDate?: string | null;
  preferredSlot?: string | null;
  message?: string | null;
}

/**
 * Formats the WhatsApp message sent to the owner/manager for a booking.
 * Mirrors api/bookings/route.ts (kept in sync deliberately).
 * Uses only ≤3-byte UTF-8 chars (no emojis) — wa.me redirects mangle 4-byte chars.
 */
export function formatOwnerWhatsAppMessage(b: BookingMessageInput): string {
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

/**
 * Confirmation template the owner can 1-tap send to the CUSTOMER from the admin panel.
 * Ref is echoed so the owner's chat log stays organized.
 */
export function formatCustomerWhatsAppMessage(b: {
  ref: string;
  name: string;
  carModel: string;
  service: string;
  preferredDate?: string | null;
  preferredSlot?: string | null;
}): string {
  const first = b.name.split(/\s+/)[0] || b.name;
  const when = b.preferredDate
    ? ` on ${b.preferredDate}${b.preferredSlot ? ` (${b.preferredSlot})` : ""}`
    : "";
  return [
    `Hello ${first}! This is CarMaxx Car Detailing Studio, Latur.`,
    ``,
    `We have received your booking request (${b.ref}) for *${b.service}* on your ${b.carModel}${when}.`,
    `Our team will confirm your slot shortly. You can also call us at +91 99237 51091.`,
    ``,
    `Studio address: Ausa – Latur Rd, in front of Tulsi Veg Hotel, Pragati Nagar, Latur.`,
    `Thank you for choosing CarMaxx — Gloss Beyond Limits.`,
  ].join("\n");
}

/**
 * Normalizes a stored phone value to a wa.me-ready country-coded number (digits only).
 * Handles: 10-digit Indian mobile → 91…, 0-prefixed 11-digit → 91…,
 * already-91-prefixed 12-digit, and generic international numbers (kept as-is).
 */
export function normalizeWhatsAppPhone(raw: string): string {
  let digits = (raw || "").replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  if (digits.length === 10 && /^[6-9]/.test(digits)) digits = `91${digits}`;
  return digits;
}

/** tel: friendly format — ensures a "+" country-code prefix. */
export function telHref(raw: string): string {
  const digits = normalizeWhatsAppPhone(raw);
  if (!digits) return `tel:${raw}`;
  return `tel:+${digits}`;
}

/** Builds a wa.me deep link with a pre-filled (encoded) message. */
export function waLink(phone: string, message: string): string {
  return `https://wa.me/${normalizeWhatsAppPhone(phone)}?text=${encodeURIComponent(message)}`;
}
