"use client";

import { BellRing, Inbox, RefreshCw, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { STATUS_LABEL, type AdminBooking, type BookingStatus } from "../lib";
import { BookingCard } from "./booking-card";

export type StatusFilter = "ALL" | BookingStatus;

const FILTERS: StatusFilter[] = ["ALL", "PENDING", "CONFIRMED", "IN_PROGRESS", "COMPLETED", "CANCELLED"];

const FILTER_LABEL: Record<StatusFilter, string> = {
  ALL: "All",
  ...STATUS_LABEL,
};

/**
 * Bookings tab — search, status filter chips, notification opt-in banner,
 * skeleton loading and the bookings list (newest first).
 */
export function BookingsTab({
  bookings,
  loading,
  refreshing,
  lastUpdated,
  error,
  filter,
  onFilter,
  search,
  onSearch,
  onRefresh,
  busyStatus,
  onStatusChange,
  notifPermission,
  onEnableNotifications,
}: {
  bookings: AdminBooking[];
  loading: boolean;
  refreshing: boolean;
  lastUpdated: Date | null;
  error: string | null;
  filter: StatusFilter;
  onFilter: (f: StatusFilter) => void;
  search: string;
  onSearch: (q: string) => void;
  onRefresh: () => void;
  busyStatus: BookingStatus | null;
  onStatusChange: (id: string, status: BookingStatus) => void;
  notifPermission: NotificationPermission | "unsupported";
  onEnableNotifications: () => void;
}) {
  return (
    <div className="space-y-3">
      {/* search + refresh */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <Input
            type="search"
            inputMode="search"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Name, phone, ref or car…"
            aria-label="Search bookings"
            className="h-11 rounded-xl border-border bg-card pl-9 text-[14px]"
          />
        </div>
        <Button
          variant="secondary"
          size="icon"
          onClick={onRefresh}
          disabled={refreshing}
          aria-label="Refresh bookings"
          className="h-11 w-11 shrink-0 rounded-xl border border-border"
        >
          <RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} aria-hidden />
        </Button>
      </div>

      {/* notification opt-in banner */}
      {notifPermission === "default" && (
        <button
          type="button"
          onClick={onEnableNotifications}
          className="flex w-full items-center gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-left transition-colors active:bg-amber-500/15"
          aria-label="Enable booking alerts — show system notifications for new bookings"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-500/15">
            <BellRing className="h-5 w-5 text-amber-400" aria-hidden />
          </span>
          <span className="flex-1">
            <span className="block text-[13px] font-semibold text-foreground">Enable booking alerts</span>
            <span className="block text-[12px] leading-snug text-muted-foreground">
              Get a system notification the moment a booking arrives.
            </span>
          </span>
        </button>
      )}

      {/* status filter chips */}
      <div
        className="-mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="tablist"
        aria-label="Filter bookings by status"
      >
        {FILTERS.map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onFilter(f)}
              className={`h-9 shrink-0 rounded-full border px-3.5 text-[13px] font-semibold transition-colors ${
                active
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-card text-muted-foreground hover:text-foreground active:bg-muted"
              }`}
            >
              {FILTER_LABEL[f]}
            </button>
          );
        })}
      </div>

      {/* list */}
      {error && (
        <p role="alert" className="rounded-xl border border-[#FF3131]/30 bg-[#FF3131]/10 p-3 text-[13px] text-[#FF8A8A]">
          {error}
        </p>
      )}

      {loading ? (
        <div className="space-y-3" aria-label="Loading bookings">
          {[0, 1, 2].map((i) => (
            <div key={i} className="space-y-3 rounded-2xl border border-border bg-card p-4">
              <div className="flex gap-2">
                <Skeleton className="h-6 w-16 rounded-full" />
                <Skeleton className="h-6 w-24" />
              </div>
              <Skeleton className="h-5 w-2/3" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-11 w-full rounded-xl" />
              <div className="flex gap-2">
                <Skeleton className="h-11 flex-1 rounded-xl" />
                <Skeleton className="h-11 w-20 rounded-xl" />
              </div>
            </div>
          ))}
        </div>
      ) : bookings.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border bg-card/50 px-6 py-12 text-center">
          <Inbox className="h-10 w-10 text-zinc-600" aria-hidden />
          <p className="text-[14px] font-semibold text-foreground">No bookings here</p>
          <p className="text-[13px] leading-relaxed text-muted-foreground">
            {search
              ? `Nothing matches "${search}". Try a different name, phone or ref.`
              : "New website bookings will appear here instantly with an alarm."}
          </p>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between px-1">
            <span className="text-[11px] uppercase tracking-wider text-muted-foreground">
              {bookings.length} shown
            </span>
            {lastUpdated && (
              <span className="text-[11px] text-muted-foreground">
                Updated {lastUpdated.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
              </span>
            )}
          </div>
          <div className="space-y-3">
            {bookings.map((b) => (
              <BookingCard
                key={b.id}
                booking={b}
                busyStatus={busyStatus}
                onStatusChange={onStatusChange}
              />
            ))}
          </div>
          <p className="pb-2 text-center text-[11px] text-muted-foreground">
            Live — polls for new bookings every 8 seconds
          </p>
        </>
      )}
    </div>
  );
}
