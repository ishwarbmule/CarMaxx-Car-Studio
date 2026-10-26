import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { isAuthed } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

/**
 * GET /api/admin/stats
 * { pending, today, inProgress, completed, total }
 *  - pending: PENDING bookings created today ("New today")
 *  - today: all bookings created today
 *  - inProgress: IN_PROGRESS (all-time)
 *  - completed: COMPLETED (all-time)
 *  - total: every booking
 */
export async function GET(req: Request) {
  if (!(await isAuthed(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);

  const [pending, today, inProgress, completed, total] = await Promise.all([
    db.booking.count({ where: { status: "PENDING", createdAt: { gte: startOfToday } } }),
    db.booking.count({ where: { createdAt: { gte: startOfToday } } }),
    db.booking.count({ where: { status: "IN_PROGRESS" } }),
    db.booking.count({ where: { status: "COMPLETED" } }),
    db.booking.count(),
  ]);

  return NextResponse.json({ ok: true, pending, today, inProgress, completed, total });
}
