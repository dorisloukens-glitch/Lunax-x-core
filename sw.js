/* LUNAX X-CORE : service worker (notifikasyon push + enstalasyon PWA). Pa gen cache, pou mizajou yo toujou rive. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
self.addEventListener("push", e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { title: "LUNAX", body: e.data ? e.data.text() : "" }; }
  e.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    if (wins.some(w => w.visibilityState === "visible")) return;
    await self.registration.showNotification(d.title || "LUNAX", {
      body: d.body || "", tag: d.tag || "lunax", renotify: true,
      requireInteraction: !!d.requireInteraction, vibrate: [200, 100, 200],
      icon: "icon-192.png", badge: "icon-192.png",
      data: { cid: d.cid || null, kind: d.kind || "" },
    });
  })());
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const cid = e.notification.data && e.notification.data.cid;
  e.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    if (wins.length) { const w = wins[0]; await w.focus(); w.postMessage({ lunax: "open-chat", cid }); return; }
    await self.clients.openWindow("/" + (cid ? "?chat=" + encodeURIComponent(cid) : ""));
  })());
});
