// Keeps Fuel Tracker on the phone. Made by build-web.py; the name changes whenever a file does.
// Only the files below are handled, so the other pages in this repo (poker and so on) are left alone.
const V = 'fuel-b523153756';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'favicon-32.png', 'logo.svg', 'fonts/overpass-latin-400.woff2', 'fonts/overpass-latin-500.woff2', 'fonts/overpass-latin-600.woff2', 'fonts/overpass-latin-700.woff2', 'fonts/overpass-latin-800.woff2', 'fonts/overpass-latin-ext-400.woff2', 'fonts/overpass-latin-ext-500.woff2', 'fonts/overpass-latin-ext-600.woff2', 'fonts/overpass-latin-ext-700.woff2', 'fonts/overpass-latin-ext-800.woff2', 'fonts/overpass-mono-latin-700.woff2', 'fonts/overpass-mono-latin-ext-700.woff2'];
const HERE = new URL('./', self.location).pathname;
self.addEventListener('install', (e) => e.waitUntil(caches.open(V).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('fuel-') && k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith(HERE)) return;
  const f = u.pathname.slice(HERE.length) || './';
  if (!FILES.includes(f)) return;
  if (e.request.mode === 'navigate') e.waitUntil(repair());
  e.respondWith(caches.open(V).then((c) => c.match(f === './' ? 'index.html' : f)).then((hit) => hit || fetch(e.request)));
});
// Another app on the same address can clear this copy, so anything missing is put back when the app opens.
async function repair() {
  const c = await caches.open(V);
  for (const f of FILES) if (!(await c.match(f))) await c.add(new Request(f, { cache: 'reload' })).catch(() => {});
}
