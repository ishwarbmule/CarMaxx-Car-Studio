import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { isAuthed } from "@/lib/admin-auth";
import { autoApplyStructural, matchDbCard } from "@/lib/live-edit/auto-apply";
import { withLock } from "@/lib/live-edit/matcher";
import { safeJsonArray } from "@/lib/live-edit/serialize";

export const dynamic = "force-dynamic";

const actionSchema = z.object({
  action: z.enum(["resolve", "auto"]),
});

/**
 * POST /api/live/changes/[id]  body: { action: "resolve" | "auto" }
 *  - resolve: marks a pending item handled (admin edited code manually / dismissed)
 *  - auto:    applies a duplicate/delete op — first against source data arrays
 *             via the AST engine, then falls back to DB WorkItem rows
 * Auth: admin cookie or Bearer token.
 */
export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!(await isAuthed(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body" }, { status: 400 });
  }
  const parsed = actionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Invalid action" }, { status: 422 });
  }

  const { id } = await ctx.params;
  const item = await db.liveEditChange.findUnique({ where: { id } });
  if (!item || item.status !== "pending") {
    return NextResponse.json({ ok: false, error: "Item not found or already handled" }, { status: 404 });
  }

  if (parsed.data.action === "resolve") {
    await db.liveEditChange.update({
      where: { id },
      data: { status: "resolved", resolvedAt: new Date() },
    });
    return NextResponse.json({ ok: true });
  }

  /* ------------------------------ auto-apply ------------------------------ */
  if (item.type !== "duplicate" && item.type !== "delete") {
    return NextResponse.json({
      ok: false,
      error: "Only card duplicate/delete changes can be auto-applied",
    });
  }

  const op = {
    type: item.type as "duplicate" | "delete",
    text: item.text,
    parentText: safeJsonArray(item.parentText),
  };

  // 1) source data arrays / static JSX
  const result = await withLock(() => Promise.resolve(autoApplyStructural(op)));
  if (result.ok) {
    await db.liveEditChange.update({
      where: { id },
      data: { status: "applied", file: result.file, line: result.line, reason: null, resolvedAt: new Date() },
    });
    return NextResponse.json({ ok: true, file: result.file, line: result.line });
  }

  // 2) database-backed cards (Our Work gallery)
  try {
    const items = await db.workItem.findMany();
    const match = matchDbCard(items, op);
    if (match) {
      let file: string;
      if (op.type === "delete") {
        await db.workItem.delete({ where: { id: match.id } });
        file = "Our Work (database)";
      } else {
        await db.workItem.create({
          data: {
            title: `${match.title} (copy)`,
            carModel: match.carModel,
            service: match.service,
            note: match.note,
            imageUrl: match.imageUrl,
            instagramUrl: match.instagramUrl,
            featured: false,
          },
        });
        file = "Our Work (database)";
      }
      await db.liveEditChange.update({
        where: { id },
        data: { status: "applied", file, line: null, reason: null, resolvedAt: new Date() },
      });
      return NextResponse.json({ ok: true, file });
    }
  } catch {
    /* fall through to the failure path below */
  }

  await db.liveEditChange.update({ where: { id }, data: { reason: result.error } });
  return NextResponse.json({ ok: false, error: result.error });
}
