import { NextResponse } from "next/server";
import { z } from "zod";
import { ADMIN_COOKIE, checkPassword, createToken, usingDefaultPassword } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

/** In-memory per-IP FAILED-attempt rate limit (single-instance; resets on restart
 *  and on module hot-reload in dev — intended for brute-force protection only). */
const RATE_LIMIT_MAX = 10;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const fails = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const arr = (fails.get(ip) || []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (arr.length >= RATE_LIMIT_MAX) {
    fails.set(ip, arr);
    return true;
  }
  fails.set(ip, arr);
  if (fails.size > 500) {
    for (const [k, v] of fails) {
      if (v.every((t) => now - t >= RATE_LIMIT_WINDOW_MS)) fails.delete(k);
    }
  }
  return false;
}

function recordFail(ip: string): void {
  const now = Date.now();
  const arr = (fails.get(ip) || []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  arr.push(now);
  fails.set(ip, arr);
}

const bodySchema = z.object({ password: z.string().min(1).max(200) });

export async function POST(req: Request) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "local";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many attempts. Try again in a few minutes." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body" }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Password required" }, { status: 400 });
  }

  if (!checkPassword(parsed.data.password)) {
    recordFail(ip);
    return NextResponse.json({ ok: false, error: "Incorrect password" }, { status: 401 });
  }

  const token = await createToken();
  const res = NextResponse.json({
    ok: true,
    token,
    defaultPassword: usingDefaultPassword(),
  });
  res.cookies.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 365 * 24 * 60 * 60, // 365 days — persistent "all-time" login
  });
  return res;
}
