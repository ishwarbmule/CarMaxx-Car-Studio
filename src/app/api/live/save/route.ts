import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { isAuthed } from "@/lib/admin-auth";
import { applyText, withLock } from "@/lib/live-edit/matcher";

export const dynamic = "force-dynamic";

interface EditItem {
  old?: string;
  new?: string;
  selector?: string;
  html?: string;
  ctx?: string[];
}

interface OpItem {
  type?: string;
  tag?: string;
  text?: string;
  selector?: string;
  html?: string;
  parentText?: string[];
  name?: string;
  value?: boolean;
}

const norm = (s: string): string => s.replace(/\s+/g, " ").trim();

/**
 * DB fallback for text that lives in WorkItem rows (the /our-work gallery is
 * database-driven, so its card text never appears in source files).
 */
async function tryWorkItemEdit(
  oldText: string,
  newText: string
): Promise<{ status: "applied"; title: string; field: string } | { status: "ambiguous" } | { status: "notfound" }> {
  const items = await db.workItem.findMany();
  const o = norm(oldText);
  const hits: Array<{ id: string; title: string; field: "title" | "carModel" | "note" }> = [];
  for (const it of items) {
    for (const f of ["title", "carModel", "note"] as const) {
      const v = it[f];
      if (typeof v === "string" && norm(v) === o) hits.push({ id: it.id, title: it.title, field: f });
    }
  }
  if (hits.length === 1) {
    const hit = hits[0];
    await db.workItem.update({ where: { id: hit.id }, data: { [hit.field]: newText } });
    return { status: "applied", title: hit.title, field: hit.field };
  }
  if (hits.length > 1) return { status: "ambiguous" };
  return { status: "notfound" };
}

/**
 * POST /api/live/save — the visual editor overlay's "Save to code".
 * Text edits are located in source files and written directly; anything
 * un-locatable or structural is queued as a pending LiveEditChange row.
 * Auth: admin cookie or Bearer token.
 */
export async function POST(req: Request) {
  if (!(await isAuthed(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  let body: { edits?: EditItem[]; ops?: OpItem[]; page?: string };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body" }, { status: 400 });
  }

  const page = String(body.page ?? "/").slice(0, 200);
  const edits = (Array.isArray(body.edits) ? body.edits : []).slice(0, 100);
  const ops = (Array.isArray(body.ops) ? body.ops : []).slice(0, 100);

  return withLock(async () => {
    const applied: Array<{ old: string; new: string; file: string; line: number | null }> = [];
    const queued: Array<{
      type: string;
      reason?: string;
      old?: string;
      new?: string;
      candidates?: string[];
      tag?: string;
      text?: string;
    }> = [];
    let scanned = 0;

    /* ------------------------------ text edits ------------------------------ */
    for (const e of edits) {
      const oldText = String(e.old ?? "");
      const newText = String(e.new ?? "");
      if (!oldText.trim()) continue;
      const ctx = (Array.isArray(e.ctx) ? e.ctx : []).slice(0, 10).map((c) => String(c).slice(0, 300));
      const r = applyText(oldText, newText, ctx);
      scanned = r.scanned;

      if (r.status === "applied") {
        await db.liveEditChange.create({
          data: {
            type: "text",
            status: "applied",
            page,
            oldText: oldText.slice(0, 2000),
            newText: newText.slice(0, 2000),
            file: r.file,
            line: r.line,
          },
        });
        applied.push({ old: oldText, new: newText, file: r.file, line: r.line });
        continue;
      }

      // Source didn't match — maybe the text comes from the Work gallery (DB).
      if (r.status === "notfound") {
        const dbTry = await tryWorkItemEdit(oldText, newText);
        if (dbTry.status === "applied") {
          const file = `Our Work (database) — ${dbTry.field}`;
          await db.liveEditChange.create({
            data: {
              type: "text",
              status: "applied",
              page,
              oldText: oldText.slice(0, 2000),
              newText: newText.slice(0, 2000),
              file,
              hint: `Updated the ${dbTry.field} of work item "${dbTry.title}" in the database.`,
            },
          });
          applied.push({ old: oldText, new: newText, file, line: null });
          continue;
        }
        if (dbTry.status === "ambiguous") {
          const hint = "Several work items share this text — change the right one from the Our Work tab.";
          await db.liveEditChange.create({
            data: {
              type: "text",
              status: "pending",
              reason: "ambiguous",
              page,
              oldText: oldText.slice(0, 2000),
              newText: newText.slice(0, 2000),
              hint,
            },
          });
          queued.push({ type: "text", reason: "ambiguous", old: oldText, new: newText });
          continue;
        }
      }

      // Genuine notfound / ambiguous source text — queue for manual handling.
      await db.liveEditChange.create({
        data: {
          type: "text",
          status: "pending",
          reason: r.status,
          page,
          oldText: oldText.slice(0, 2000),
          newText: newText.slice(0, 2000),
          candidates: r.status === "ambiguous" ? JSON.stringify(r.candidates) : null,
          hint:
            r.status === "notfound"
              ? "This text isn't in the site code — it may come from the database or be composed at runtime."
              : null,
        },
      });
      queued.push({
        type: "text",
        reason: r.status,
        old: oldText,
        new: newText,
        candidates: r.status === "ambiguous" ? r.candidates : undefined,
      });
    }

    /* ---------------------------- structural ops ---------------------------- */
    for (const o of ops) {
      const type = String(o.type ?? "");
      if (!["duplicate", "delete", "attr"].includes(type)) continue;
      await db.liveEditChange.create({
        data: {
          type,
          status: "pending",
          page,
          tag: o.tag ? String(o.tag).slice(0, 40) : null,
          text: o.text ? String(o.text).slice(0, 500) : null,
          selector: o.selector ? String(o.selector).slice(0, 300) : null,
          html: o.html ? String(o.html).slice(0, 2000) : null,
          parentText: JSON.stringify(
            (Array.isArray(o.parentText) ? o.parentText : []).slice(0, 10).map((t) => String(t).slice(0, 300))
          ),
          attrName: type === "attr" ? String(o.name ?? "disabled").slice(0, 40) : null,
          attrValue: type === "attr" ? JSON.stringify(o.value ?? true) : null,
        },
      });
      queued.push({ type, tag: o.tag, text: o.text });
    }

    return NextResponse.json({
      ok: true,
      applied,
      queued,
      scanned,
      root: "the site code",
    });
  });
}
