import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

/**
 * PWA manifest for the CarMaxx Admin app surface (/admin).
 * Used by Chrome "Install as app" and later APK/iOS wraps.
 */
export function GET() {
  const manifest = {
    name: "CarMaxx Admin",
    short_name: "CMX Admin",
    description: "CarMaxx Car Detailing Studio — owner admin panel. Bookings, WhatsApp send, booking alarms.",
    start_url: "/admin",
    scope: "/admin",
    display: "standalone",
    orientation: "portrait",
    background_color: "#05060A",
    theme_color: "#05060A",
    icons: [
      {
        src: "/brand/logo-square-white.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/brand/logo-square-white.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };

  return NextResponse.json(manifest, {
    status: 200,
    headers: {
      "Content-Type": "application/manifest+json",
      "Cache-Control": "no-store",
    },
  });
}
