import type { Metadata } from "next";
import AdminApp from "./admin-app";

export const metadata: Metadata = {
  title: "CarMaxx Admin — Bookings & Alarms",
  description:
    "Owner-only CarMaxx admin app: live bookings, one-tap WhatsApp send, booking alarms, Our Work publishing.",
  robots: { index: false, follow: false, nocache: true },
};

/**
 * /admin — standalone owner app surface (no site Header/Footer/MobileBar).
 * The whole experience is rendered client-side by <AdminApp /> behind the auth gate.
 */
export default function AdminPage() {
  return <AdminApp />;
}
