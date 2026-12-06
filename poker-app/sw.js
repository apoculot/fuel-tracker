// Poker Tracker: keeps the app working offline. Pages load fresh when online, from the saved copy when not.
const CACHE = "poker-app-v3";
const FILES = ["./", "./index.html", "./phone.html", "./table.html", "./live.html", "./manifest.webmanifest",
               "./icon-180.png", "./icon-192.png", "./icon-512.png", "./favicon-32.png", "./icon.svg", "./qrcode.js", "./firebase-lite.js"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith("poker-app-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;   // leave Firebase and other sites alone
  if (url.pathname.endsWith("version.json")) return;                    // always ask the server which version is current
  const isPage = req.mode === "navigate" || url.pathname.endsWith(".html") || url.pathname.endsWith("/");
  if (isPage) {
    e.respondWith(fetch(req, {cache: "no-cache"}).then(res => {   // always check the server, never the browser's 10-minute copy
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(url.pathname, copy)); }
      return res;
    }).catch(() => caches.match(url.pathname).then(hit => hit || caches.match("./index.html"))));
    return;
  }
  e.respondWith(caches.match(req, {ignoreSearch: true}).then(hit => hit || fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});
