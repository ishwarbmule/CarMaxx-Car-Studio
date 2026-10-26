/* CarMaxx Admin — minimal service worker.
 * No fetch caching (dev-friendly; the app needs live data).
 * Handles: install / activate / notificationclick (focus or open /admin).
 */

const ADMIN_URL = "/admin";

self.addEventListener("install", (event) => {
  // Activate immediately — nothing to precache.
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

async function focusOrOpenAdmin() {
  const clientList = await self.clients.matchAll({
    type: "window",
    includeUncontrolled: true,
  });
  for (const client of clientList) {
    if ("focus" in client) {
      await client.focus();
      return client;
    }
  }
  if (self.clients.openWindow) {
    return self.clients.openWindow(ADMIN_URL);
  }
  return null;
}

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(focusOrOpenAdmin());
});

self.addEventListener("notificationclose", (event) => {
  // No-op — dismissed alarms remain in the app's alarm sheet queue.
});
