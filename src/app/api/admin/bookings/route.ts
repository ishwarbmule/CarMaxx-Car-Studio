import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { isAuthed } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

const BOOKING_STATUSES = ["PENDING", "CONFIRMED", "IN_PROGRESS", "COMPLETED", "CANCELLED"] as const;
type BookingStatus = (typeof BOOKING_STATUSES)[number];

const MAX_LIST = 50;

/**
 * GET /api/admin/bookings?status=&q=&since=
 *  - status: one of BOOKING_STATUSES (optional)
 *  - q: search across name / phone / ref / carModel (optional, case-insensitive)
 *  - since: ISO string — only bookings with createdAt > since (for the alarm poller)
 * Auth: cookie or Bearer.
 */
export async function GET(req: Request) {
  if (!(await isAuthed(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const url = new URL(req.url);
  const status = url.searchParams.get("status");
  const q = (url.searchParams.get("q") || "").trim();
  const since = url.searchParams.get("since");

  if (status && !BOOKING_STATUSES.includes(status as BookingStatus)) {
    return NextResponse.json({ ok: false, error: "Invalid status filter" }, { status: 400 });
  }
  let sinceDate: Date | null = null;
  if (since) {
    const t = Date.parse(since);
    if (Number.isNaN(t)) {
      return NextResponse.json({ ok: false, error: "Invalid since parameter" }, { status: 400 });
    }
    sinceDate = new Date(t);
  }

  const where: Record<string, unknown> = {};
  if (status) where.status = status;
  if (sinceDate) where.createdAt = { gt: sinceDate };
  if (q) {
    where.OR = [
      { name: { contains: q } },
      { phone: { contains: q } },
      { ref: { contains: q } },
      { carModel: { contains: q } },
      { service: { contains: q } },
    ];
  }

  const bookings = await db.booking.findMany({
    where,
    orderBy: { createdAt: "desc" },
    take: MAX_LIST,
  });

  return NextResponse.json({ ok: true, bookings });
}
