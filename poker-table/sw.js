// This app moved to ../poker-app/. Clear the old offline copy and step aside.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith("poker-points") || k.startsWith("poker-table")).map(k => caches.delete(k)));
    await self.registration.unregister();
    const wins = await self.clients.matchAll({type: "window"});
    wins.forEach(w => w.navigate(w.url));
  })());
});
