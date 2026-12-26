/* خطة المذاكرة - service worker */
const VERSION = 'sp-v20';
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];
const SHELL = [
  './',
  './index.html',
  './hero.jpg',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png',
  './manifest.webmanifest'
];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await Promise.all(SHELL.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // خطوط جوجل: تتخزن أول ما تتحمّل عشان تبان بنفس الشكل من غير نت
  if (url.origin !== self.location.origin) {
    if (FONT_HOSTS.indexOf(url.hostname) === -1) return;
    e.respondWith((async () => {
      const c = await caches.open(VERSION);
      const hit = await c.match(req);
      const net = fetch(req).then(async r => {
        if (r && (r.ok || r.type === 'opaque')) { const cc = await caches.open(VERSION); await cc.put(req, r.clone()); }
        return r;
      }).catch(() => null);
      return hit || (await net) || Response.error();
    })());
    return;
  }

  // الصفحة نفسها: نحاول النت الأول عشان أي تحديث يبان، ولو مفيش نت نرجع للنسخة المحفوظة
  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      try {
        const fresh = await fetch(req, { cache: 'no-store', redirect: 'follow' });
        if (fresh && fresh.ok) {
          const c = await caches.open(VERSION);
          await c.put('./index.html', fresh.clone());
        }
        return fresh;
      } catch (err) {
        const c = await caches.open(VERSION);
        return (await c.match('./index.html')) || (await c.match('./')) || Response.error();
      }
    })());
    return;
  }

  // باقي الملفات: من الكاش فورًا مع تحديث في الخلفية
  e.respondWith((async () => {
    const c = await caches.open(VERSION);
    const hit = await c.match(req);
    const net = fetch(req).then(async r => {
      if (r && r.ok) { const cc = await caches.open(VERSION); await cc.put(req, r.clone()); }
      return r;
    }).catch(() => null);
    return hit || (await net) || Response.error();
  })());
});

// تحديث فوري من غير أي برومبت
self.addEventListener('message', e => {
  if (e.data && e.data.type === 'SKIP_WAITING') { self.skipWaiting(); }
});

// لما تدوسي على التنبيه يفتح الصفحة
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of wins) {
      if (c.url.indexOf(self.registration.scope) === 0) { await c.focus(); return; }
    }
    await self.clients.openWindow('./');
  })());
});
