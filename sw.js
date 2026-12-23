/* Keeps the app's own files on the device so it opens without internet.
   Raise VERSION with every change to any file: that is what delivers the update. */
const VERSION = 'sana-1', FONTS = 'sana-fonts';
const FILES = ['./', 'index.html', 'app.css', 'install.css', 'i18n.js', 'example.js', 'app.js', 'install.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('sana-') && x !== VERSION && x !== FONTS).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET') return;
  if (u.origin === location.origin) e.respondWith(caches.open(VERSION).then(c => c.match(r.mode === 'navigate' ? './' : r, { ignoreSearch: true })).then(x => x || fetch(r)));
  else if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) e.respondWith(caches.open(FONTS).then(async c => { const x = await c.match(r); if (x) return x; const n = await fetch(r); if (n.ok || n.type === 'opaque') c.put(r, n.clone()); return n; }));
});
