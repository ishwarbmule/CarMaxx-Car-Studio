import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { isAuthed } from "@/lib/admin-auth";
import { serializeChange } from "@/lib/live-edit/serialize";

export const dynamic = "force-dynamic";

/**
 * GET /api/live/changes — the Website Management tab's poll.
 * Returns pending queue items (asc) + recent history (desc).
 * Auth: admin cookie or Bearer token.
 */
export async function GET(req: Request) {
  if (!(await isAuthed(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const [pending, recent] = await Promise.all([
    db.liveEditChange.findMany({
      where: { status: "pending" },
      orderBy: { createdAt: "asc" },
      take: 50,
    }),
    db.liveEditChange.findMany({
      where: { status: { not: "pending" } },
      orderBy: { createdAt: "desc" },
      take: 15,
    }),
  ]);

  return NextResponse.json({
    ok: true,
    pending: pending.map(serializeChange),
    recent: recent.map(serializeChange),
  });
}
