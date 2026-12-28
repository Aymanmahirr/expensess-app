// made by scripts/make-iphone-app.mjs
// skipWaiting: the app loads completely at start, so a new version can take over at once and is used from the next opening
// ignoreVary: some hosts label files in a way that would stop the phone finding its own copy without internet
const NAME = 'money-record-2444660e0b68';
const FILES = ["./","icon-180.png","icon-512.png","index-Csfn8rNr.css","index-DPnLIr_m.js","manifest.webmanifest"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('money-record-') && k !== NAME) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(NAME);
    return (await c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true, ignoreVary: true })) ?? fetch(e.request);
  })());
});
