import { NextResponse } from "next/server";
import { ADMIN_COOKIE, isAuthed } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!(await isAuthed(req))) {
    // Always clear the cookie anyway (logging out with a stale token is fine).
    const res = NextResponse.json({ ok: true, cleared: true });
    res.cookies.set(ADMIN_COOKIE, "", { httpOnly: true, sameSite: "lax", path: "/", maxAge: 0 });
    return res;
  }
  const res = NextResponse.json({ ok: true, cleared: true });
  res.cookies.set(ADMIN_COOKIE, "", { httpOnly: true, sameSite: "lax", path: "/", maxAge: 0 });
  return res;
}
