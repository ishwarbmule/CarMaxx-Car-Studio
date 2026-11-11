"use client";

import { useCallback, useEffect, useState } from "react";
import {
  BadgeCheck,
  CheckCircle2,
  ChevronRight,
  CopyPlus,
  ExternalLink,
  Eye,
  Globe2,
  Info,
  Loader2,
  MousePointerClick,
  Sparkles,
  Trash2,
  Wand2,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  api,
  LIVE_KEY,
  postJson,
  timeAgo,
  type LiveChangeRow,
} from "../lib";

/* --------------------------------- helpers --------------------------------- */

function clip(s: string | null | undefined, n = 90): string {
  if (!s) return "";
  const t = s.replace(/\s+/g, " ").trim();
  return t.length > n ? t.slice(0, n - 1) + "…" : t;
}

const TYPE_META: Record<
  string,
  { label: string; badge: string }
> = {
  "text-notfound": {
    label: "Text not found in code",
    badge: "border-amber-500/40 bg-amber-500/10 text-amber-400",
  },
  "text-ambiguous": {
    label: "Ambiguous text",
    badge: "border-amber-500/40 bg-amber-500/10 text-amber-400",
  },
  duplicate: {
    label: "Duplicate card",
    badge: "border-sky-500/40 bg-sky-500/10 text-sky-400",
  },
  delete: {
    label: "Delete card",
    badge: "border-rose-500/40 bg-rose-500/10 text-rose-400",
  },
  attr: {
    label: "Button state",
    badge: "border-violet-500/40 bg-violet-500/10 text-violet-400",
  },
};

function pendingMeta(c: LiveChangeRow): { label: string; badge: string } {
  if (c.type === "text") {
    return c.reason === "ambiguous"
      ? TYPE_META["text-ambiguous"]
      : TYPE_META["text-notfound"];
  }
  return TYPE_META[c.type] ?? TYPE_META["text-notfound"];
}

/* ------------------------------ item subviews ------------------------------ */

function PendingItem({
  item,
  busy,
  onResolve,
  onAuto,
}: {
  item: LiveChangeRow;
  busy: boolean;
  onResolve: (id: string) => void;
  onAuto: (id: string) => void;
}) {
  const meta = pendingMeta(item);
  const canAuto = item.type === "duplicate" || item.type === "delete";

  return (
    <li className="rounded-xl border border-border bg-background/60 p-3">
      <div className="flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold ${meta.badge}`}
        >
          {meta.label}
        </span>
        <span className="text-[11px] text-muted-foreground">
          {item.page || "/"} · {timeAgo(item.createdAt)}
        </span>
      </div>

      {item.type === "text" ? (
        <div className="mt-2 space-y-1 text-sm">
          <p className="break-words text-foreground/90">
            <span className="text-muted-foreground line-through">{clip(item.oldText, 60)}</span>
            <ChevronRight className="mx-1 inline h-3.5 w-3.5 text-muted-foreground" aria-hidden />
            <span className="font-medium">{clip(item.newText, 60)}</span>
          </p>
          {item.hint && (
            <p className="break-words rounded-md bg-sky-500/10 px-2 py-1 text-[12px] text-sky-300">
              {item.hint}
            </p>
          )}
          {item.candidates.length > 0 && (
            <div className="flex flex-wrap gap-1 pt-0.5">
              {item.candidates.slice(0, 4).map((c) => (
                <code
                  key={c}
                  className="rounded bg-muted px-1.5 py-0.5 text-[10.5px] text-muted-foreground"
                >
                  {c}
                </code>
              ))}
            </div>
          )}
        </div>
      ) : item.type === "attr" ? (
        <div className="mt-2 space-y-1 text-sm">
          <p className="break-words text-foreground/90">
            Set <code className="rounded bg-muted px-1 text-[11px]">{item.attrName}</code>
            {" = "}
            <code className="rounded bg-muted px-1 text-[11px]">{String(item.attrValue)}</code> on{" "}
            <code className="rounded bg-muted px-1 text-[11px]">&lt;{item.tag}&gt;</code>{" "}
            &ldquo;{clip(item.text, 50)}&rdquo;
          </p>
          <p className="text-[12px] text-muted-foreground">
            Button-state changes need a small code edit — resolve this once it&apos;s handled.
          </p>
        </div>
      ) : (
        <div className="mt-2 space-y-1 text-sm">
          <p className="break-words text-foreground/90">
            <code className="rounded bg-muted px-1 text-[11px]">&lt;{item.tag}&gt;</code>{" "}
            &ldquo;{clip(item.text, 70)}&rdquo;
          </p>
          {item.parentText.length > 0 && (
            <p className="break-words text-[12px] text-muted-foreground">
              Siblings: {item.parentText.slice(0, 4).map((t) => clip(t, 24)).join(" · ")}
            </p>
          )}
        </div>
      )}

      <div className="mt-3 flex items-center gap-2">
        {canAuto && (
          <Button
            size="sm"
            disabled={busy}
            onClick={() => onAuto(item.id)}
            className="h-8 gap-1.5 bg-[#FF3131] px-3 text-xs font-semibold text-white hover:bg-[#e02525]"
          >
            {busy ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden />
            ) : (
              <Wand2 className="h-3.5 w-3.5" aria-hidden />
            )}
            Auto-apply
          </Button>
        )}
        <Button
          size="sm"
          variant="outline"
          disabled={busy}
          onClick={() => onResolve(item.id)}
          className="h-8 gap-1.5 px-3 text-xs"
        >
          <BadgeCheck className="h-3.5 w-3.5" aria-hidden />
          Resolve
        </Button>
        {item.reason && item.type !== "text" && (
          <span className="ml-auto truncate text-[11px] text-rose-400/90" title={item.reason}>
            {clip(item.reason, 44)}
          </span>
        )}
      </div>
    </li>
  );
}

function RecentItem({ item }: { item: LiveChangeRow }) {
  const applied = item.status === "applied";
  const loc =
    item.file && item.line
      ? `${item.file}:${item.line}`
      : item.file
        ? item.file
        : null;

  return (
    <li className="flex items-start gap-2.5 border-b border-border/60 py-2.5 last:border-0">
      {item.type === "duplicate" ? (
        <CopyPlus className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden />
      ) : item.type === "delete" ? (
        <Trash2 className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" aria-hidden />
      ) : (
        <CheckCircle2
          className={`mt-0.5 h-4 w-4 shrink-0 ${applied ? "text-emerald-400" : "text-muted-foreground"}`}
          aria-hidden
        />
      )}
      <div className="min-w-0 flex-1">
        <p className="break-words text-[13px] leading-snug text-foreground/90">
          {item.type === "text"
            ? item.status === "applied"
              ? <>
                  <span className="text-muted-foreground line-through">{clip(item.oldText, 44)}</span>
                  <ChevronRight className="mx-1 inline h-3 w-3 text-muted-foreground" aria-hidden />
                  <span className="font-medium">{clip(item.newText, 44)}</span>
                </>
              : <>
                  Text change {item.status}
                  {item.reason ? ` — ${item.reason}` : ""}
                </>
            : item.type === "duplicate"
              ? <>Duplicated &ldquo;{clip(item.text, 50)}&rdquo;</>
              : item.type === "delete"
                ? <>Deleted &ldquo;{clip(item.text, 50)}&rdquo;</>
                : <>Button state &ldquo;{clip(item.text, 40)}&rdquo; — {item.status}</>}
        </p>
        <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[11px] text-muted-foreground">
          {loc && <code className="rounded bg-muted px-1 py-0.5">{loc}</code>}
          <span>{item.page || "/"}</span>
          <span>· {timeAgo(item.createdAt)}</span>
        </p>
      </div>
    </li>
  );
}

/* --------------------------------- main tab -------------------------------- */

/**
 * Website Management — arms the visual live editor on the public site and
 * manages the resulting change queue (auto-apply structural edits, resolve
 * leftovers, review the edit history).
 */
export function WebsiteTab() {
  const [editing, setEditing] = useState(false);
  const [pending, setPending] = useState<LiveChangeRow[]>([]);
  const [recent, setRecent] = useState<LiveChangeRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);

  useEffect(() => {
    setEditing(window.localStorage.getItem(LIVE_KEY) === "1");
    const onStorage = (e: StorageEvent) => {
      if (e.key === LIVE_KEY) setEditing(e.newValue === "1");
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const load = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const data = await api<{ ok: boolean; pending: LiveChangeRow[]; recent: LiveChangeRow[] }>(
        "/api/live/changes"
      );
      setPending(data.pending ?? []);
      setRecent(data.recent ?? []);
    } catch {
      /* keep stale list — the 5s poll retries */
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
    const id = setInterval(() => {
      if (document.visibilityState === "visible") void load(true);
    }, 5000);
    const onVisible = () => {
      if (document.visibilityState === "visible") void load(true);
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [load]);

  function arm() {
    window.localStorage.setItem(LIVE_KEY, "1");
    setEditing(true);
  }

  function handleStart(e: React.MouseEvent) {
    arm();
    // let the anchor navigate to the site in a new tab — the overlay loads there
    void e;
  }

  function handleEditHere() {
    arm();
    toast.success("Editor armed — opening the site…");
    window.location.href = "/";
  }

  function handleStop() {
    window.localStorage.removeItem(LIVE_KEY);
    setEditing(false);
    toast.message("Visual editor disarmed");
  }

  async function act(id: string, action: "resolve" | "auto") {
    setBusyId(id);
    try {
      const r = await postJson<{ ok: boolean; error?: string; file?: string }>(
        `/api/live/changes/${id}`,
        { action }
      );
      if (r.ok) {
        toast.success(
          action === "auto"
            ? `Applied — written to ${r.file ?? "the site code"}`
            : "Marked as resolved"
        );
        await load(true);
      } else {
        toast.error(r.error || "Could not apply automatically");
        if (action === "auto") await load(true); // refresh the failure reason
      }
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-4 pb-2">
      {/* ------------------------------ visual editor ------------------------------ */}
      <section className="rounded-2xl border border-border bg-background/60 p-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-sm font-semibold">
            <Globe2 className="h-4 w-4 text-emerald-400" aria-hidden />
            Visual Editor
          </h2>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-semibold ${
              editing
                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-400"
                : "border-zinc-500/40 bg-zinc-500/10 text-zinc-400"
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${editing ? "bg-emerald-400" : "bg-zinc-500"}`} />
            {editing ? "Editing armed" : "Idle"}
          </span>
        </div>

        <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
          Edit the live website visually — double-click any text to rewrite it, tap a card to
          duplicate or delete it. Text changes are written straight into the website&apos;s code;
          card changes land in the queue below.
        </p>

        <div className="mt-3 flex flex-col gap-2">
          {editing ? (
            <>
              <a
                href="/"
                target="_blank"
                rel="noopener"
                onClick={arm}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#FF3131] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#e02525]"
              >
                <ExternalLink className="h-4 w-4" aria-hidden />
                Open Site with Editor
              </a>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  onClick={handleEditHere}
                  className="h-9 gap-1.5 text-xs"
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden />
                  Edit in this tab
                </Button>
                <Button
                  variant="outline"
                  onClick={handleStop}
                  className="h-9 gap-1.5 text-xs hover:border-rose-500/50 hover:text-rose-400"
                >
                  Stop editing
                </Button>
              </div>
            </>
          ) : (
            <a
              href="/"
              target="_blank"
              rel="noopener"
              onClick={handleStart}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#FF3131] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#e02525]"
            >
              <MousePointerClick className="h-4 w-4" aria-hidden />
              Start Visual Editing
            </a>
          )}
        </div>

        <ul className="mt-3 space-y-1.5 text-[12px] text-muted-foreground">
          <li className="flex gap-2">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground/70" aria-hidden />
            Double-click text on the site to edit it; press Enter to keep the change.
          </li>
          <li className="flex gap-2">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground/70" aria-hidden />
            Tap a card once, then use Duplicate or Delete from its toolbar.
          </li>
          <li className="flex gap-2">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground/70" aria-hidden />
            <span>
              Hit <SaveHint /> to write everything to the website&apos;s code.
            </span>
          </li>
        </ul>
      </section>

      {/* ----------------------------- pending changes ----------------------------- */}
      <section className="rounded-2xl border border-border bg-background/60 p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold">Pending Changes</h2>
          <span
            className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold ${
              pending.length
                ? "border-amber-500/40 bg-amber-500/10 text-amber-400"
                : "border-zinc-500/40 bg-zinc-500/10 text-zinc-400"
            }`}
          >
            {pending.length}
          </span>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" aria-label="Loading changes" />
          </div>
        ) : pending.length === 0 ? (
          <p className="py-6 text-center text-[13px] text-muted-foreground">
            Nothing pending. Duplicated or deleted cards from the visual editor show up here for
            one-tap applying.
          </p>
        ) : (
          <ul className="mt-3 space-y-2.5 max-h-96 overflow-y-auto pr-0.5 [scrollbar-width:thin]">
            {pending.map((c) => (
              <PendingItem
                key={c.id}
                item={c}
                busy={busyId === c.id}
                onResolve={(id) => void act(id, "resolve")}
                onAuto={(id) => void act(id, "auto")}
              />
            ))}
          </ul>
        )}
      </section>

      {/* ------------------------------ recent edits ------------------------------ */}
      <section className="rounded-2xl border border-border bg-background/60 p-4">
        <h2 className="flex items-center gap-2 text-sm font-semibold">
          <Sparkles className="h-4 w-4 text-amber-400" aria-hidden />
          Recent Edits
        </h2>
        {recent.length === 0 ? (
          <p className="py-6 text-center text-[13px] text-muted-foreground">
            No edits yet — text you change on the site and save will be logged here.
          </p>
        ) : (
          <ul className="mt-1 max-h-[28rem] overflow-y-auto pr-0.5 [scrollbar-width:thin]">
            {recent.map((c) => (
              <RecentItem key={c.id} item={c} />
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function SaveHint() {
  return (
    <span className="inline-flex whitespace-nowrap items-center rounded border border-border bg-muted px-1 py-px font-mono text-[10.5px] font-semibold align-middle">
      Ctrl/Cmd + S
    </span>
  );
}
