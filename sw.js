/* خطة المذاكرة - service worker */
const VERSION = 'sp-v67';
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
  './manifest.webmanifest',
  './videos.json',
  './summaries/ar-6.pdf',
  './summaries/ar-7.pdf',
  './summaries/ar-8.pdf',
  './summaries/de-1.pdf',
  './summaries/de-2.pdf',
  './summaries/de-3.pdf',
  './summaries/sci-6.pdf',
  './summaries/en-3.pdf',
  './reviews/german.html',
  './reviews/programming.html',
  './reviews/religion.html',
  './reviews/science.html',
  './reviews/arabic.html',
  './reviews/nahw.html',
  './reviews/english.html',
  './reviews/history.html',
  './reviews/maths.html',
  './reviews/philosophy.html',
  './reviews/story.html',
  './reviews/arabic-exam.html'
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
    // مش بنمسح النسخ القديمة غير لما نتأكد إن النسخة الجديدة فيها صفحة الخطة فعلًا (مش PDF)
    let ok = false;
    try {
      const c = await caches.open(VERSION);
      const r = await c.match('./index.html');
      ok = !!(r && (r.headers.get('content-type') || '').indexOf('text/html') !== -1);
    } catch (err) { ok = false; }
    if (ok) {
      const keys = await caches.keys();
      await Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)));
    }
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
  // مهم: أي تنقّل تاني (زي ملف ملخص PDF) مينفعش يتخزن مكان صفحة الخطة، وإلا الخطة نفسها تفتح على الـPDF
  if (req.mode === 'navigate') {
    const scopePath = new URL(self.registration.scope).pathname;
    const isApp = (url.pathname === scopePath || url.pathname === scopePath + 'index.html' || url.pathname === scopePath.replace(/\/$/, ''));
    e.respondWith((async () => {
      const c = await caches.open(VERSION);
      const cachedApp = async () => {
        // آخر أمان: لو النسخة الجديدة لسه ما نزّلتش الصفحة (نت قطع وقت التحديث) ندوّر في الكاشات القديمة كمان
        const names = [VERSION].concat((await caches.keys()).filter(k => k !== VERSION));
        for (let n = 0; n < names.length; n++) {
          const cc = await caches.open(names[n]);
          const keys = ['./index.html', scopePath, './'];
          for (let i = 0; i < keys.length; i++) {
            const r = await cc.match(keys[i]);
            if (r && (r.headers.get('content-type') || '').indexOf('text/html') !== -1) return r;
          }
        }
        return null;
      };
      if (!isApp) {
        // ملف ملخص أو أي صفحة تانية: من النت زي ما هي، ولو مفيش نت نرجّعه للخطة بدل صفحة فاضية
        try { return await fetch(req); }
        catch (err) { return (await cachedApp()) || Response.error(); }
      }
      try {
        const fresh = await fetch(req, { cache: 'no-store', redirect: 'follow' });
        const ct = (fresh && fresh.headers.get('content-type')) || '';
        if (fresh && fresh.ok && ct.indexOf('text/html') !== -1) {
          await c.put('./index.html', fresh.clone());
        }
        return fresh;
      } catch (err) {
        return (await cachedApp()) || Response.error();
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

// استقبال إشعارات الصلوات من السيرفر (Web Push)
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = {title:'تنبيه', body: (e.data && e.data.text && e.data.text()) || ''}; }
  const title = d.title || 'تنبيه';
  const body = d.body || '';
  e.waitUntil(self.registration.showNotification(title, {
    body: body,
    icon: 'icon-192.png',
    badge: 'icon-192.png',
    dir: 'rtl',
    lang: 'ar',
    tag: d.tag || 'prayer',
    renotify: true,
    vibrate: [300,150,300],
    data: {url: d.url || './?open=prayers'}
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const target = (e.notification.data && e.notification.data.url) || './?open=prayers';
  e.waitUntil((async () => {
    const wins = await self.clients.matchAll({type:'window', includeUncontrolled:true});
    for (const c of wins) {
      if (c.url.indexOf(self.registration.scope) === 0) { await c.focus(); try{ c.postMessage({type:'open-prayers'}); }catch(err){} return; }
    }
    await self.clients.openWindow(target);
  })());
});
