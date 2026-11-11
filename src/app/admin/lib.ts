/**
 * CarMaxx Admin — shared client types, constants and helpers.
 * Client-safe (no server imports).
 */
import { SITE } from "@/lib/site";
import {
  formatCustomerWhatsAppMessage,
  formatOwnerWhatsAppMessage,
  telHref,
  waLink,
} from "@/lib/booking-message";

/* ------------------------------- types ------------------------------- */

export const BOOKING_STATUSES = [
  "PENDING",
  "CONFIRMED",
  "IN_PROGRESS",
  "COMPLETED",
  "CANCELLED",
] as const;
export type BookingStatus = (typeof BOOKING_STATUSES)[number];

export interface AdminBooking {
  id: string;
  ref: string;
  name: string;
  phone: string;
  carModel: string;
  carSize: string | null;
  service: string;
  preferredDate: string | null;
  preferredSlot: string | null;
  message: string | null;
  status: BookingStatus;
  source: string;
  createdAt: string;
  updatedAt: string;
}

export interface WorkItemRow {
  id: string;
  title: string;
  carModel: string | null;
  service: string;
  note: string | null;
  imageUrl: string | null;
  instagramUrl: string | null;
  featured: boolean;
  createdAt: string;
}

export interface AdminStats {
  pending: number;
  today: number;
  inProgress: number;
  completed: number;
  total: number;
}

/* ------------------------- website management (live-edit) ------------------------- */

/** localStorage flag that arms the visual editor overlay on public site pages. */
export const LIVE_KEY = "cmx_live_edit";

export type LiveChangeType = "text" | "duplicate" | "delete" | "attr";
export type LiveChangeStatus = "pending" | "applied" | "resolved";

/** One row of the visual-edit queue / history (serialized from the API). */
export interface LiveChangeRow {
  id: string;
  type: LiveChangeType;
  status: LiveChangeStatus;
  page: string | null;
  oldText: string | null;
  newText: string | null;
  file: string | null;
  line: number | null;
  reason: string | null;
  candidates: string[];
  hint: string | null;
  tag: string | null;
  text: string | null;
  selector: string | null;
  parentText: string[];
  attrName: string | null;
  attrValue: string | null;
  createdAt: string;
  resolvedAt: string | null;
}

export const WORK_SERVICES = [
  "PPF",
  "Ceramic",
  "Graphene",
  "Denting",
  "Painting",
  "Interior",
  "Accessories",
  "Other",
] as const;

/* ------------------------------ constants ------------------------------ */

export const TOKEN_KEY = "cmx_admin_token";
export const CURSOR_KEY = "cmx_alarm_cursor";
export const SOUND_KEY = "cmx_alarm_sound";

export const STATUS_LABEL: Record<BookingStatus, string> = {
  PENDING: "New",
  CONFIRMED: "Confirmed",
  IN_PROGRESS: "In work",
  COMPLETED: "Done",
  CANCELLED: "Cancelled",
};

export const STATUS_BADGE: Record<BookingStatus, string> = {
  PENDING: "border-amber-500/40 bg-amber-500/15 text-amber-400",
  CONFIRMED: "border-[#2E7DFF]/40 bg-[#2E7DFF]/15 text-[#7EB3FF]",
  IN_PROGRESS: "border-violet-500/40 bg-violet-500/15 text-violet-400",
  COMPLETED: "border-emerald-500/40 bg-emerald-500/15 text-emerald-400",
  CANCELLED: "border-zinc-500/40 bg-zinc-500/15 text-zinc-400",
};

export const STATUS_DOT: Record<BookingStatus, string> = {
  PENDING: "bg-amber-400",
  CONFIRMED: "bg-[#2E7DFF]",
  IN_PROGRESS: "bg-violet-400",
  COMPLETED: "bg-emerald-400",
  CANCELLED: "bg-zinc-400",
};

/* ------------------------------- fetch ------------------------------- */

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

function bearerToken(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(TOKEN_KEY);
}

/** Relative-path fetch with the Bearer token attached (cookie also sent same-origin). */
export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers);
  const token = bearerToken();
  if (token) headers.set("Authorization", `Bearer ${token}`);
  const res = await fetch(path, { ...init, headers });
  const data = (await res.json().catch(() => null)) as
    | (T & { ok?: boolean; error?: string })
    | null;
  if (!res.ok) {
    if (res.status === 401 && !path.includes("/api/admin/session")) {
      // Session invalid/expired — drop the local token so the login gate re-arms.
      window.localStorage.removeItem(TOKEN_KEY);
    }
    throw new ApiError(data?.error || `Request failed (${res.status})`, res.status);
  }
  return data as T;
}

export function postJson<T>(path: string, body: unknown, method = "POST"): Promise<T> {
  return api<T>(path, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

/* ------------------------------ time / text ------------------------------ */

export function timeAgo(iso: string): string {
  const s = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 60) return `${Math.floor(s)}s ago`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  if (d < 7) return `${d}d ago`;
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

export function prettyDate(iso: string | null): string | null {
  if (!iso) return null;
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
}

export function slotLabel(slot: string | null): string | null {
  if (!slot) return null;
  return slot.charAt(0).toUpperCase() + slot.slice(1);
}

/* --------------------------- WhatsApp deep links --------------------------- */

/** Owner log: sends the full booking to the owner's own WhatsApp (wa.me/91…). */
export function ownerWhatsAppUrl(b: AdminBooking): string {
  return waLink(SITE.whatsapp, formatOwnerWhatsAppMessage(b));
}

/** Customer confirmation template, pre-filled to the customer's number. */
export function customerWhatsAppUrl(b: AdminBooking): string {
  return waLink(b.phone, formatCustomerWhatsAppMessage(b));
}

export function callHref(phone: string): string {
  return telHref(phone);
}

/* ------------------------------- alarm kit ------------------------------- */

let audioCtx: AudioContext | null = null;

/** Urgent synthesized triple-beep via WebAudio (no external file). Needs a prior
 *  user gesture on iOS; the sound toggle / any tap usually unlocks it. */
export function playAlarmBeep(): void {
  try {
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    if (!audioCtx) audioCtx = new AC();
    const c = audioCtx;
    if (c.state === "suspended") void c.resume();
    const t0 = c.currentTime + 0.02;
    const beepAt = (offset: number, freq: number) => {
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(freq, t0 + offset);
      gain.gain.setValueAtTime(0.0001, t0 + offset);
      gain.gain.exponentialRampToValueAtTime(0.25, t0 + offset + 0.02);
      gain.gain.setValueAtTime(0.25, t0 + offset + 0.15);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + offset + 0.23);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(t0 + offset);
      osc.stop(t0 + offset + 0.25);
    };
    beepAt(0, 940);
    beepAt(0.3, 1180);
    beepAt(0.6, 940);
  } catch {
    // Audio unavailable — alarm continues via vibrate + notification + sheet.
  }
}

export function vibrateAlarm(): void {
  try {
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate([250, 120, 250, 120, 250]);
    }
  } catch {
    /* noop */
  }
}

/** System notification via the service worker registration (fallback: Notification ctor). */
export async function pushBookingNotification(b: AdminBooking): Promise<void> {
  if (typeof window === "undefined" || !("Notification" in window)) return;
  if (Notification.permission !== "granted") return;
  const title = "🔔 New CarMaxx booking";
  const options: NotificationOptions = {
    body: `${b.name} — ${b.service}, ${b.carModel}`,
    tag: b.ref,
    data: { ref: b.ref, id: b.id },
    icon: "/brand/logo-square-white.png",
    badge: "/brand/logo-square-white.png",
  };
  try {
    if ("serviceWorker" in navigator) {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg) {
        reg.showNotification(title, options);
        return;
      }
    }
    new Notification(title, options);
  } catch {
    // Android Chrome forbids the Notification constructor — SW path covers it.
  }
}

export function alarmSoundEnabled(): boolean {
  if (typeof window === "undefined") return true;
  return window.localStorage.getItem(SOUND_KEY) !== "0";
}

export function setAlarmSoundEnabled(on: boolean): void {
  window.localStorage.setItem(SOUND_KEY, on ? "1" : "0");
}

/* ------------------------------ misc helpers ------------------------------ */

export function noScrollbarClass(): string {
  return "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden";
}
