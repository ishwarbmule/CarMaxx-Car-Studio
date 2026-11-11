/**
 * Serialization for LiveEditChange rows — shared by the Website Management
 * admin APIs. Server-only.
 */
import type { LiveEditChange } from "@prisma/client";

export function safeJsonArray(v: string | null): string[] {
  if (!v) return [];
  try {
    const a: unknown = JSON.parse(v);
    return Array.isArray(a) ? a.map((x) => String(x)) : [];
  } catch {
    return [];
  }
}

export function serializeChange(c: LiveEditChange) {
  return {
    id: c.id,
    type: c.type as "text" | "duplicate" | "delete" | "attr",
    status: c.status as "pending" | "applied" | "resolved",
    page: c.page,
    oldText: c.oldText,
    newText: c.newText,
    file: c.file,
    line: c.line,
    reason: c.reason,
    candidates: safeJsonArray(c.candidates),
    hint: c.hint,
    tag: c.tag,
    text: c.text,
    selector: c.selector,
    parentText: safeJsonArray(c.parentText),
    attrName: c.attrName,
    attrValue: c.attrValue,
    createdAt: c.createdAt.toISOString(),
    resolvedAt: c.resolvedAt ? c.resolvedAt.toISOString() : null,
  };
}
