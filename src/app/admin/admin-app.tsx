"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Globe2, ImageIcon, ClipboardList, Loader2 } from "lucide-react";
import { toast, Toaster } from "sonner";
import { BrandLogo } from "@/components/carmaxx/logo";
import {
  alarmSoundEnabled,
  ApiError,
  api,
  CURSOR_KEY,
  playAlarmBeep,
  postJson,
  pushBookingNotification,
  setAlarmSoundEnabled,
  STATUS_LABEL,
  TOKEN_KEY,
  vibrateAlarm,
  type AdminBooking,
  type AdminStats,
  type BookingStatus,
} from "./lib";
import type { StatusFilter } from "./components/bookings-tab";
import { AlarmSheet } from "./components/alarm-sheet";
import { BookingsTab } from "./components/bookings-tab";
import { LoginView } from "./components/login-view";
import { StatsRow } from "./components/stats-row";
import { TopBar } from "./components/top-bar";
import { WorkTab } from "./components/work-tab";
import { WebsiteTab } from "./components/website-tab";

type AuthState = "checking" | "out" | "in";
type Tab = "bookings" | "work" | "website";

const POLL_INTERVAL_MS = 8000;

export default function AdminApp() {
  const [auth, setAuth] = useState<AuthState>("checking");
  const [tab, setTab] = useState<Tab>("bookings");
  const [bookings, setBookings] = useState<AdminBooking[]>([]);
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [listError, setListError] = useState<string | null>(null);
  const [filter, setFilter] = useState<StatusFilter>("ALL");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [pending, setPending] = useState<{ id: string; status: BookingStatus } | null>(null);
  const [alarmQueue, setAlarmQueue] = useState<AdminBooking[]>([]);
  const [soundOn, setSoundOn] = useState(true);
  const [notifPermission, setNotifPermission] = useState<NotificationPermission | "unsupported">("default");

  const authRef = useRef<AuthState>("checking");
  const cursorRef = useRef<string | null>(null);
  const pollFnRef = useRef<() => void>(() => {});

  /* ------------------------------ local logout ------------------------------ */

  const logoutLocal = useCallback(() => {
    window.localStorage.removeItem(TOKEN_KEY);
    authRef.current = "out";
    setAuth("out");
    setBookings([]);
    setStats(null);
    setAlarmQueue([]);
  }, []);

  /* ------------------------------- list fetching ------------------------------ */

  const refreshList = useCallback(
    async (silent = false) => {
      if (silent) setRefreshing(true);
      else setLoading(true);
      setListError(null);
      try {
        const params = new URLSearchParams();
        if (filter !== "ALL") params.set("status", filter);
        if (debouncedSearch) params.set("q", debouncedSearch);
        const qs = params.toString();
        const data = await api<{ ok: boolean; bookings: AdminBooking[] }>(
          `/api/admin/bookings${qs ? `?${qs}` : ""}`
        );
        setBookings(data.bookings);
        setLastUpdated(new Date());
        // First run: arm the alarm cursor WITHOUT alarming for pre-existing bookings.
        if (!cursorRef.current) {
          const saved = window.localStorage.getItem(CURSOR_KEY);
          const c = saved ?? data.bookings[0]?.createdAt ?? new Date().toISOString();
          cursorRef.current = c;
          window.localStorage.setItem(CURSOR_KEY, c);
        }
      } catch (e) {
        if (e instanceof ApiError && e.status === 401) {
          logoutLocal();
          return;
        }
        setListError(e instanceof Error ? e.message : "Could not load bookings");
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [filter, debouncedSearch, logoutLocal]
  );

  const refreshStats = useCallback(async () => {
    try {
      const data = await api<AdminStats & { ok: boolean }>("/api/admin/stats");
      setStats({ pending: data.pending, today: data.today, inProgress: data.inProgress, completed: data.completed, total: data.total });
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) logoutLocal();
    }
  }, [logoutLocal]);

  /* --------------------------- new-booking alarm poll --------------------------- */

  const pollNew = useCallback(async () => {
    if (authRef.current !== "in" || !cursorRef.current) return;
    try {
      const data = await api<{ ok: boolean; bookings: AdminBooking[] }>(
        `/api/admin/bookings?since=${encodeURIComponent(cursorRef.current)}`
      );
      if (data.bookings.length === 0) return;

      // advance + persist the cursor (alarms survive reloads)
      const newest = data.bookings[0].createdAt;
      cursorRef.current = newest;
      window.localStorage.setItem(CURSOR_KEY, newest);

      // fire all alarm channels
      setAlarmQueue((q) => [...q, ...data.bookings]);
      for (const b of data.bookings) void pushBookingNotification(b);
      if (alarmSoundEnabled()) playAlarmBeep();
      vibrateAlarm();
      const first = data.bookings[0];
      toast.info(
        `🔔 New booking ${first.ref} — ${first.name} (${first.service}, ${first.carModel})`
      );

      // resync the visible list + stats
      void refreshList(true);
      void refreshStats();
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) logoutLocal();
      /* transient network error — next 8s tick retries */
    }
  }, [refreshList, refreshStats, logoutLocal]);

  useEffect(() => {
    pollFnRef.current = () => {
      void pollNew();
    };
  });

  /* --------------------------------- effects --------------------------------- */

  // Bootstrap: PWA setup + sound pref + notification pref + session restore.
  useEffect(() => {
    // --- PWA: manifest link + iOS web-app metas + service worker registration ---
    try {
      if (!document.querySelector('link[rel="manifest"][href="/admin-manifest.webmanifest"]')) {
        const link = document.createElement("link");
        link.rel = "manifest";
        link.href = "/admin-manifest.webmanifest";
        document.head.appendChild(link);
      }
      const metas: Array<[string, string]> = [
        ["apple-mobile-web-app-capable", "yes"],
        ["apple-mobile-web-app-status-bar-style", "black-translucent"],
        ["apple-mobile-web-app-title", "CMX Admin"],
      ];
      for (const [name, content] of metas) {
        if (!document.querySelector(`meta[name="${name}"]`)) {
          const m = document.createElement("meta");
          m.name = name;
          m.content = content;
          document.head.appendChild(m);
        }
      }
      if ("serviceWorker" in navigator) {
        navigator.serviceWorker.register("/admin-sw.js", { scope: "/" }).catch(() => {
          /* SW unsupported/blocked — notifications fall back to Notification ctor */
        });
      }
    } catch {
      /* DOM manipulation guard */
    }

    cursorRef.current = window.localStorage.getItem(CURSOR_KEY);
    setSoundOn(alarmSoundEnabled());
    if ("Notification" in window) setNotifPermission(Notification.permission);
    else setNotifPermission("unsupported");

    // --- auto session restore ---
    const token = window.localStorage.getItem(TOKEN_KEY);
    if (!token) {
      authRef.current = "out";
      setAuth("out");
      setLoading(false);
      return;
    }
    api("/api/admin/session")
      .then(() => {
        authRef.current = "in";
        setAuth("in");
      })
      .catch(() => {
        window.localStorage.removeItem(TOKEN_KEY);
        authRef.current = "out";
        setAuth("out");
      })
      .finally(() => setLoading(false));
  }, []);

  // Search debounce.
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search.trim()), 350);
    return () => clearTimeout(t);
  }, [search]);

  // Load list + stats whenever auth, filter or search changes.
  useEffect(() => {
    if (auth !== "in") return;
    void refreshList();
    void refreshStats();
  }, [auth, refreshList, refreshStats]);

  // Poll for new bookings every 8s + immediately when app foregrounds.
  useEffect(() => {
    if (auth !== "in") return;
    const id = setInterval(() => pollFnRef.current(), POLL_INTERVAL_MS);
    const onVisible = () => {
      if (document.visibilityState === "visible") pollFnRef.current();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [auth]);

  /* -------------------------------- handlers -------------------------------- */

  function handleLoginSuccess(token: string) {
    window.localStorage.setItem(TOKEN_KEY, token);
    authRef.current = "in";
    setAuth("in");
    toast.success("Welcome back, boss");
  }

  async function handleLogout() {
    try {
      await postJson("/api/admin/logout", {});
    } catch {
      /* clearing local state regardless */
    }
    logoutLocal();
    toast.message("Logged out");
  }

  function toggleSound() {
    const next = !soundOn;
    setAlarmSoundEnabled(next);
    setSoundOn(next);
    if (next) {
      playAlarmBeep(); // also primes the AudioContext via this user gesture (iOS)
      toast.success("Alarm sound on");
    } else {
      toast.message("Alarm sound muted");
    }
  }

  async function enableNotifications() {
    if (!("Notification" in window)) {
      toast.error("Notifications aren't supported in this browser");
      return;
    }
    try {
      const p = await Notification.requestPermission();
      setNotifPermission(p);
      if (p === "granted") {
        toast.success("Booking alerts enabled");
        // Prime the alarm sound path too so the full alarm chain works.
        playAlarmBeep();
      } else if (p === "denied") {
        toast.error("Blocked — allow notifications for this site in browser settings");
      }
    } catch {
      toast.error("Could not request notification permission");
    }
  }

  async function handleStatusChange(id: string, status: BookingStatus) {
    setPending({ id, status });
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b))); // optimistic
    try {
      await postJson(`/api/admin/bookings/${id}`, { status }, "PATCH");
      toast.success(`Marked as ${STATUS_LABEL[status]}`);
      void refreshStats();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not update status");
      void refreshList(true); // resync optimistic state
    } finally {
      setPending(null);
    }
  }

  function dismissAlarm() {
    setAlarmQueue((q) => q.slice(1));
  }

  function viewInList(b: AdminBooking) {
    setTab("bookings");
    setFilter("ALL");
    setSearch("");
    setDebouncedSearch("");
    setListError(null);
    // ensure the booking is visible even if the debounced search/filter didn't change
    if (debouncedSearch === "" && filter === "ALL") {
      void refreshList(true);
    }
    dismissAlarm();
    void b; // booking captured for future deep-linking
  }

  function handleRefresh() {
    void refreshList(true);
    void refreshStats();
    void pollNew();
  }

  /* --------------------------------- render --------------------------------- */

  let content: React.ReactNode;

  if (auth === "checking") {
    content = (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-background">
        <BrandLogo className="h-10 w-auto" priority />
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" aria-label="Checking session" />
      </div>
    );
  } else if (auth === "out") {
    content = <LoginView onSuccess={handleLoginSuccess} />;
  } else {
    content = (
      <div className="min-h-dvh bg-background text-foreground">
        <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col">
          <TopBar soundOn={soundOn} onToggleSound={toggleSound} onLogout={handleLogout} />

          <main className="flex-1 px-4 pb-28 pt-3">
            {tab === "bookings" ? (
              <>
                <StatsRow stats={stats} />
                <div className="mt-3">
                  <BookingsTab
                    bookings={bookings}
                    loading={loading}
                    refreshing={refreshing}
                    lastUpdated={lastUpdated}
                    error={listError}
                    filter={filter}
                    onFilter={setFilter}
                    search={search}
                    onSearch={setSearch}
                    onRefresh={handleRefresh}
                    busyStatus={pending && bookings.some((b) => b.id === pending.id) ? pending.status : null}
                    onStatusChange={handleStatusChange}
                    notifPermission={notifPermission}
                    onEnableNotifications={enableNotifications}
                  />
                </div>
              </>
            ) : tab === "work" ? (
              <WorkTab />
            ) : (
              <WebsiteTab />
            )}
          </main>

          {/* bottom tab bar */}
          <nav
            aria-label="Admin sections"
            className="fixed bottom-0 left-1/2 z-40 w-full max-w-md -translate-x-1/2 border-t border-border bg-background/90 backdrop-blur-lg"
            style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
          >
            <div className="grid h-16 grid-cols-3">
              <button
                type="button"
                onClick={() => setTab("bookings")}
                aria-current={tab === "bookings" ? "page" : undefined}
                className={`flex flex-col items-center justify-center gap-1 transition-colors ${
                  tab === "bookings" ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                <ClipboardList className="h-5 w-5" aria-hidden />
                <span className="text-[11px] font-semibold">Bookings</span>
                <span
                  aria-hidden
                  className={`h-1 w-6 rounded-full ${tab === "bookings" ? "bg-[#2E7DFF]" : "bg-transparent"}`}
                />
              </button>
              <button
                type="button"
                onClick={() => setTab("work")}
                aria-current={tab === "work" ? "page" : undefined}
                className={`flex flex-col items-center justify-center gap-1 transition-colors ${
                  tab === "work" ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                <ImageIcon className="h-5 w-5" aria-hidden />
                <span className="text-[11px] font-semibold">Our Work</span>
                <span
                  aria-hidden
                  className={`h-1 w-6 rounded-full ${tab === "work" ? "bg-[#FF3131]" : "bg-transparent"}`}
                />
              </button>
              <button
                type="button"
                onClick={() => setTab("website")}
                aria-current={tab === "website" ? "page" : undefined}
                className={`flex flex-col items-center justify-center gap-1 transition-colors ${
                  tab === "website" ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                <Globe2 className="h-5 w-5" aria-hidden />
                <span className="text-[11px] font-semibold">Website</span>
                <span
                  aria-hidden
                  className={`h-1 w-6 rounded-full ${tab === "website" ? "bg-emerald-400" : "bg-transparent"}`}
                />
              </button>
            </div>
          </nav>
        </div>

        {/* full-screen new-booking alarm */}
        <AnimatePresence>
          {alarmQueue[0] && (
            <AlarmSheet
              key={alarmQueue[0].id}
              booking={alarmQueue[0]}
              queueLength={alarmQueue.length}
              onDismiss={dismissAlarm}
              onView={() => viewInList(alarmQueue[0])}
            />
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <>
      {content}
      <Toaster position="top-center" richColors closeButton />
    </>
  );
}
