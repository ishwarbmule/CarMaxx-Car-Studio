import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { isAuthed } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

/**
 * DELETE /api/admin/work-items/[id]
 * Auth: cookie or Bearer.
 */
export async function DELETE(req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!(await isAuthed(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await ctx.params;

  try {
    await db.workItem.delete({ where: { id } });
  } catch {
    return NextResponse.json({ ok: false, error: "Work item not found" }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
