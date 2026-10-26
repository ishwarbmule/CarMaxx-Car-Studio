/**
 * CarMaxx Admin auth — server-only library.
 * Stateless HMAC-SHA256 signed tokens (Web Crypto API) + cookie/Bearer helpers.
 *
 * Token format: base64url(JSON payload) + "." + base64url(HMAC-SHA256(payload segment))
 * Payload: { role: "admin", exp: <ms epoch, 365 days> }
 *
 * SECRET: env ADMIN_SECRET, with a dev-friendly fallback derived from ADMIN_PASSWORD
 * so a bare `bun dev` works without extra configuration.
 *
 * IMPORTANT: import this ONLY from server-side code (route handlers / server components).
 */

const PASSWORD_DEFAULT = "carmaxx@admin2026";
const TOKEN_TTL_MS = 365 * 24 * 60 * 60 * 1000; // 365 days — "all-time login"

export const ADMIN_COOKIE = "cmx_admin";

/* ------------------------------ env helpers ------------------------------ */

function adminPassword(): string {
  const pw = process.env.ADMIN_PASSWORD;
  return pw && pw.length > 0 ? pw : PASSWORD_DEFAULT;
}

let cachedSecret: Uint8Array | null = null;

async function getSecret(): Promise<Uint8Array> {
  if (cachedSecret) return cachedSecret;
  const raw =
    process.env.ADMIN_SECRET && process.env.ADMIN_SECRET.length > 0
      ? process.env.ADMIN_SECRET
      : `cmx-admin-secret::${adminPassword()}`;
  const bytes = new TextEncoder().encode(raw);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  cachedSecret = new Uint8Array(digest);
  return cachedSecret;
}

/* --------------------------- base64url helpers --------------------------- */

function toBase64Url(bytes: Uint8Array): string {
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(s: string): Uint8Array {
  const b64 = s.replace(/-/g, "+").replace(/_/g, "/");
  const pad = b64.length % 4 === 0 ? "" : "=".repeat(4 - (b64.length % 4));
  const bin = atob(b64 + pad);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

/* ------------------------------ HMAC signing ------------------------------ */

async function hmac(payloadSegment: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    (await getSecret()) as unknown as ArrayBuffer,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(payloadSegment) as unknown as ArrayBuffer
  );
  return toBase64Url(new Uint8Array(sig));
}

/* ------------------------------ token public API ------------------------- */

export interface AdminPayload {
  role: "admin";
  exp: number;
}

/** Creates a 365-day admin token. */
export async function createToken(): Promise<string> {
  const payload: AdminPayload = {
    role: "admin",
    exp: Date.now() + TOKEN_TTL_MS,
  };
  const payloadSegment = toBase64Url(new TextEncoder().encode(JSON.stringify(payload)));
  const sigSegment = await hmac(payloadSegment);
  return `${payloadSegment}.${sigSegment}`;
}

/** Constant-time-ish string comparison (early length check, then full scan). */
function timingSafeEqualStr(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/** Verifies signature (constant-time-ish) + expiry. */
export async function verifyToken(token: string | null | undefined): Promise<boolean> {
  if (!token || typeof token !== "string") return false;
  const dot = token.lastIndexOf(".");
  if (dot <= 0 || dot === token.length - 1) return false;
  const payloadSegment = token.slice(0, dot);
  const sigSegment = token.slice(dot + 1);
  try {
    const expected = await hmac(payloadSegment);
    if (!timingSafeEqualStr(expected, sigSegment)) return false;
    const payload = JSON.parse(new TextDecoder().decode(fromBase64Url(payloadSegment))) as AdminPayload;
    return payload.role === "admin" && typeof payload.exp === "number" && payload.exp > Date.now();
  } catch {
    return false;
  }
}

/* ------------------------------ request guards ---------------------------- */

function bearerToken(req: Request): string | null {
  const h = req.headers.get("authorization");
  if (!h) return null;
  const m = /^Bearer\s+(.+)$/i.exec(h.trim());
  return m ? m[1] : null;
}

function cookieToken(req: Request, name: string): string | null {
  const cookieHeader = req.headers.get("cookie");
  if (!cookieHeader) return null;
  for (const part of cookieHeader.split(";")) {
    const [k, ...v] = part.trim().split("=");
    if (k === name) return decodeURIComponent(v.join("="));
  }
  return null;
}

/**
 * Auth guard for admin API routes — accepts either the httpOnly cookie
 * `cmx_admin` or an `Authorization: Bearer <token>` header (webview/APK path).
 */
export async function isAuthed(req: Request): Promise<boolean> {
  const token = cookieToken(req, ADMIN_COOKIE) ?? bearerToken(req);
  return verifyToken(token);
}

/** Constant-time-ish password check against the configured admin password. */
export function checkPassword(input: string): boolean {
  const expected = adminPassword();
  return timingSafeEqualStr(input, expected);
}

/** Whether the admin password is the built-in default (for "change it" hints). */
export function usingDefaultPassword(): boolean {
  return adminPassword() === PASSWORD_DEFAULT;
}
