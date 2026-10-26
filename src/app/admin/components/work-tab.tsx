"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ChevronDown,
  ExternalLink,
  ImageIcon,
  Instagram,
  Loader2,
  Plus,
  Sparkles,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { api, postJson, timeAgo, WORK_SERVICES, type WorkItemRow } from "../lib";

const SERVICE_BADGE: Record<string, string> = {
  PPF: "border-[#2E7DFF]/40 bg-[#2E7DFF]/10 text-[#7EB3FF]",
  Ceramic: "border-sky-500/40 bg-sky-500/10 text-sky-400",
  Graphene: "border-violet-500/40 bg-violet-500/10 text-violet-400",
  Denting: "border-amber-500/40 bg-amber-500/10 text-amber-400",
  Painting: "border-rose-500/40 bg-rose-500/10 text-rose-400",
  Interior: "border-teal-500/40 bg-teal-500/10 text-teal-400",
  Accessories: "border-zinc-500/40 bg-zinc-500/10 text-zinc-400",
  Other: "border-zinc-500/40 bg-zinc-500/10 text-zinc-400",
};

const emptyForm = {
  title: "",
  carModel: "",
  service: "Other",
  note: "",
  imageUrl: "",
  instagramUrl: "",
};

/**
 * Our Work tab — manage WorkItem rows shown on the public /our-work page.
 */
export function WorkTab() {
  const [items, setItems] = useState<WorkItemRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState<typeof emptyForm>(emptyForm);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<WorkItemRow | null>(null);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(async () => {
    try {
      const data = await api<{ ok: boolean; items: WorkItemRow[] }>("/api/admin/work-items");
      if (data.ok && data.items) setItems(data.items);
    } catch {
      /* keep stale list */
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  function set<K extends keyof typeof emptyForm>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
    setFieldErrors((e) => {
      if (!e[key]) return e;
      const next = { ...e };
      delete next[key as string];
      return next;
    });
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (saving) return;
    const errs: Record<string, string> = {};
    if (form.title.trim().length < 2) errs.title = "Give this job a title";
    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSaving(true);
    try {
      await postJson("/api/admin/work-items", {
        title: form.title.trim(),
        carModel: form.carModel.trim() || undefined,
        service: form.service,
        note: form.note.trim() || undefined,
        imageUrl: form.imageUrl.trim() || undefined,
        instagramUrl: form.instagramUrl.trim() || undefined,
      });
      toast.success("Work added — it's live on /our-work");
      setForm(emptyForm);
      setFieldErrors({});
      setFormOpen(false);
      await load();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Could not add work";
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await api(`/api/admin/work-items/${deleteTarget.id}`, { method: "DELETE" });
      toast.success(`Removed "${deleteTarget.title}"`);
      setItems((list) => list.filter((i) => i.id !== deleteTarget.id));
    } catch {
      toast.error("Could not delete — try again");
    } finally {
      setDeleting(false);
      setDeleteTarget(null);
    }
  }

  return (
    <div className="space-y-3">
      {/* add-work card */}
      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <button
          type="button"
          onClick={() => setFormOpen((v) => !v)}
          aria-expanded={formOpen}
          className="flex h-14 w-full items-center gap-3 px-4 text-left transition-colors active:bg-muted"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2E7DFF]/15">
            <Plus className="h-5 w-5 text-[#7EB3FF]" aria-hidden />
          </span>
          <span className="flex-1 text-[14px] font-semibold">Add studio work</span>
          <ChevronDown
            className={`h-5 w-5 text-muted-foreground transition-transform ${formOpen ? "rotate-180" : ""}`}
            aria-hidden
          />
        </button>

        {formOpen && (
          <form onSubmit={submit} className="space-y-3 border-t border-border p-4" noValidate>
            <div>
              <Label htmlFor="work-title" className="text-[13px]">
                Title <span className="text-[#FF6B6B]">*</span>
              </Label>
              <Input
                id="work-title"
                value={form.title}
                onChange={(e) => set("title", e.target.value)}
                placeholder="Full-body PPF on Fortuner"
                className="mt-1.5 h-11 rounded-xl border-border bg-background text-[14px]"
                aria-invalid={!!fieldErrors.title}
              />
              {fieldErrors.title && (
                <p role="alert" className="mt-1 text-[12px] font-medium text-[#FF6B6B]">
                  {fieldErrors.title}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="work-car" className="text-[13px]">
                  Car model
                </Label>
                <Input
                  id="work-car"
                  value={form.carModel}
                  onChange={(e) => set("carModel", e.target.value)}
                  placeholder="Toyota Fortuner"
                  className="mt-1.5 h-11 rounded-xl border-border bg-background text-[14px]"
                />
              </div>
              <div>
                <Label htmlFor="work-service" className="text-[13px]">
                  Service
                </Label>
                <Select value={form.service} onValueChange={(v) => set("service", v)}>
                  <SelectTrigger
                    id="work-service"
                    className="mt-1.5 h-11 rounded-xl border-border bg-background text-[14px]"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl border-border bg-popover">
                    {WORK_SERVICES.map((s) => (
                      <SelectItem key={s} value={s} className="text-[13px]">
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="work-note" className="text-[13px]">
                Note
              </Label>
              <Textarea
                id="work-note"
                value={form.note}
                onChange={(e) => set("note", e.target.value)}
                placeholder="Short description of the job…"
                rows={2}
                className="mt-1.5 rounded-xl border-border bg-background text-[14px]"
              />
            </div>

            <div>
              <Label htmlFor="work-image" className="text-[13px]">
                Image URL <span className="text-muted-foreground">(optional)</span>
              </Label>
              <Input
                id="work-image"
                value={form.imageUrl}
                onChange={(e) => set("imageUrl", e.target.value)}
                placeholder="https://…/job-photo.jpg"
                inputMode="url"
                className="mt-1.5 h-11 rounded-xl border-border bg-background text-[14px]"
              />
            </div>

            <div>
              <Label htmlFor="work-insta" className="text-[13px]">
                Instagram URL <span className="text-muted-foreground">(optional)</span>
              </Label>
              <Input
                id="work-insta"
                value={form.instagramUrl}
                onChange={(e) => set("instagramUrl", e.target.value)}
                placeholder="https://instagram.com/p/…"
                inputMode="url"
                className="mt-1.5 h-11 rounded-xl border-border bg-background text-[14px]"
              />
            </div>

            <Button
              type="submit"
              disabled={saving}
              className="h-11 w-full rounded-xl text-[14px] font-semibold"
            >
              {saving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Saving…
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" aria-hidden /> Publish to Our Work
                </>
              )}
            </Button>
          </form>
        )}
      </div>

      {/* list */}
      {loading ? (
        <div className="space-y-2" aria-label="Loading work items">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-16 w-full rounded-2xl" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border bg-card/50 px-6 py-12 text-center">
          <ImageIcon className="h-10 w-10 text-zinc-600" aria-hidden />
          <p className="text-[14px] font-semibold">No work published yet</p>
          <p className="text-[13px] leading-relaxed text-muted-foreground">
            Add jobs above — they appear instantly on the public Our Work page.
          </p>
        </div>
      ) : (
        <ul className="space-y-2" aria-label="Published work items">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3.5"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span
                    className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${SERVICE_BADGE[item.service] ?? SERVICE_BADGE.Other}`}
                  >
                    {item.service}
                  </span>
                  <span className="text-[11px] text-muted-foreground">{timeAgo(item.createdAt)}</span>
                  {item.featured && (
                    <span className="rounded-full border border-amber-500/40 bg-amber-500/10 px-2 py-0.5 text-[10px] font-bold text-amber-400">
                      Featured
                    </span>
                  )}
                </div>
                <p className="mt-1 truncate text-[14px] font-semibold">{item.title}</p>
                <p className="truncate text-[12px] text-muted-foreground">
                  {item.carModel || "—"}
                  {item.note ? ` · ${item.note}` : ""}
                </p>
              </div>
              {item.instagramUrl && (
                <a
                  href={item.instagramUrl}
                  target="_blank"
                  rel="noopener"
                  aria-label={`Open Instagram post for ${item.title}`}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[#E1306C] transition-colors active:bg-muted"
                >
                  <Instagram className="h-5 w-5" />
                </a>
              )}
              {item.imageUrl && (
                <a
                  href={item.imageUrl}
                  target="_blank"
                  rel="noopener"
                  aria-label={`Open image for ${item.title}`}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:text-foreground active:bg-muted"
                >
                  <ExternalLink className="h-5 w-5" />
                </a>
              )}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setDeleteTarget(item)}
                aria-label={`Delete ${item.title}`}
                className="h-11 w-11 shrink-0 rounded-xl text-muted-foreground hover:bg-[#FF3131]/10 hover:text-[#FF6B6B]"
              >
                <Trash2 className="h-5 w-5" />
              </Button>
            </li>
          ))}
        </ul>
      )}

      <AlertDialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <AlertDialogContent className="max-w-sm rounded-2xl border-border bg-popover">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-[15px]">Delete this work item?</AlertDialogTitle>
            <AlertDialogDescription className="text-[13px] leading-relaxed">
              &ldquo;{deleteTarget?.title}&rdquo; will be removed from the public Our Work page. This
              can&apos;t be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-row gap-2">
            <AlertDialogCancel className="mt-0 h-11 flex-1 rounded-xl border-border text-[13px]">
              Keep it
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              disabled={deleting}
              className="h-11 flex-1 rounded-xl bg-[#FF3131] text-[13px] font-semibold hover:bg-[#FF4444]"
            >
              {deleting ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
