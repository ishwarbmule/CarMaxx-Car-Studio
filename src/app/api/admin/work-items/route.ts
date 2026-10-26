import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { isAuthed } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

const SERVICES = ["PPF", "Ceramic", "Graphene", "Denting", "Painting", "Interior", "Accessories", "Other"] as const;

const createSchema = z.object({
  title: z.string().trim().min(2, "Title is required").max(140),
  carModel: z.string().trim().max(80).optional().or(z.literal("")),
  service: z.enum(SERVICES).default("Other"),
  note: z.string().trim().max(600).optional().or(z.literal("")),
  imageUrl: z
    .string()
    .trim()
    .max(600)
    .regex(/^https?:\/\/\S+$/i, "Image URL must start with http(s)://")
    .optional()
    .or(z.literal("")),
  instagramUrl: z
    .string()
    .trim()
    .max(600)
    .regex(/^https?:\/\/\S+$/i, "Instagram URL must start with http(s)://")
    .optional()
    .or(z.literal("")),
});

/**
 * GET /api/admin/work-items — latest items (newest first) for the admin manager.
 * Auth: cookie or Bearer.
 */
export async function GET(req: Request) {
  if (!(await isAuthed(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const items = await db.workItem.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
  });

  return NextResponse.json({ ok: true, items });
}

/**
 * POST /api/admin/work-items — add a studio work item (appears on public /our-work).
 * Auth: cookie or Bearer.
 */
export async function POST(req: Request) {
  if (!(await isAuthed(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body" }, { status: 400 });
  }

  const parsed = createSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path.join(".");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return NextResponse.json({ ok: false, error: "Please fix the fields", fieldErrors }, { status: 422 });
  }

  const d = parsed.data;
  const item = await db.workItem.create({
    data: {
      title: d.title,
      carModel: d.carModel || null,
      service: d.service,
      note: d.note || null,
      imageUrl: d.imageUrl || null,
      instagramUrl: d.instagramUrl || null,
    },
  });

  return NextResponse.json({ ok: true, item }, { status: 201 });
}
