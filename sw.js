/* خطة المذاكرة - service worker */
const VERSION = 'sp-v90';
/* صفحة تنبيه بسيطة لو الملخص مفتحش أوفلاين قبل كده */
const NOT_CACHED_HTML = '<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8">'
 + '<meta name="viewport" content="width=device-width, initial-scale=1">'
 + '<title>الملخص محتاج نت مرة واحدة</title>'
 + '<style>body{background:#050b08;color:#e9f5ef;font-family:system-ui,-apple-system,Segoe UI,sans-serif;'
 + 'margin:0;padding:28px 20px;text-align:center;line-height:1.9}'
 + '.b{max-width:420px;margin:60px auto;background:#0b1512;border:1px solid rgba(255,255,255,.1);'
 + 'border-radius:22px;padding:26px 20px}h1{font-size:20px;color:#3ee79e;margin:0 0 12px}'
 + 'p{color:#8ea89a;font-size:15px;margin:8px 0}a{display:inline-block;margin-top:18px;background:#18c37d;'
 + 'color:#04120c;text-decoration:none;font-weight:700;padding:12px 22px;border-radius:999px}</style></head><body>'
 + '<div class="b"><h1>الملخص ده محتاج نت مرة واحدة</h1>'
 + '<p>الملخص بيتحفظ على الجهاز أول مرة تفتحه. افتحه مرة واحدة والنت شغال، وبعد كده هيفتح معاك من غير نت.</p>'
 + '<p>ولو النت موجود دلوقتي، جرّب تفتحه تاني.</p>'
 + '<a href="./">رجوع للخطة</a></div></body></html>';

const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];
const CORE = [
  './',
  './index.html',
  './hero.jpg',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png',
  './manifest.webmanifest',
  './videos.json'
];
const REVIEW_PAGES = [
  './reviews/arabic-exam.html',
  './reviews/arabic.html',
  './reviews/english.html',
  './reviews/german.html',
  './reviews/history.html',
  './reviews/maths.html',
  './reviews/nahw.html',
  './reviews/philosophy.html',
  './reviews/programming.html',
  './reviews/religion.html',
  './reviews/science.html',
  './reviews/story.html'
];
const SUMMARIES = [
  './summaries/ar-1.pdf',
  './summaries/ar-10.pdf',
  './summaries/ar-11.pdf',
  './summaries/ar-12.pdf',
  './summaries/ar-13.pdf',
  './summaries/ar-14.pdf',
  './summaries/ar-15.pdf',
  './summaries/ar-16.pdf',
  './summaries/ar-17.pdf',
  './summaries/ar-18.pdf',
  './summaries/ar-19.pdf',
  './summaries/ar-2.pdf',
  './summaries/ar-20.pdf',
  './summaries/ar-21.pdf',
  './summaries/ar-22.pdf',
  './summaries/ar-23.pdf',
  './summaries/ar-24.pdf',
  './summaries/ar-25.pdf',
  './summaries/ar-26.pdf',
  './summaries/ar-27.pdf',
  './summaries/ar-28.pdf',
  './summaries/ar-29.pdf',
  './summaries/ar-3.pdf',
  './summaries/ar-30.pdf',
  './summaries/ar-31.pdf',
  './summaries/ar-32.pdf',
  './summaries/ar-33.pdf',
  './summaries/ar-34.pdf',
  './summaries/ar-35.pdf',
  './summaries/ar-36.pdf',
  './summaries/ar-4.pdf',
  './summaries/ar-5.pdf',
  './summaries/ar-6.pdf',
  './summaries/ar-7.pdf',
  './summaries/ar-8.pdf',
  './summaries/ar-9.pdf',
  './summaries/de-1.pdf',
  './summaries/de-10.pdf',
  './summaries/de-11.pdf',
  './summaries/de-12.pdf',
  './summaries/de-13.pdf',
  './summaries/de-14.pdf',
  './summaries/de-15.pdf',
  './summaries/de-16.pdf',
  './summaries/de-17.pdf',
  './summaries/de-18.pdf',
  './summaries/de-19.pdf',
  './summaries/de-2.pdf',
  './summaries/de-20.pdf',
  './summaries/de-21.pdf',
  './summaries/de-22.pdf',
  './summaries/de-23.pdf',
  './summaries/de-24.pdf',
  './summaries/de-3.pdf',
  './summaries/de-4.pdf',
  './summaries/de-5.pdf',
  './summaries/de-6.pdf',
  './summaries/de-7.pdf',
  './summaries/de-8.pdf',
  './summaries/de-9.pdf',
  './summaries/en-1.pdf',
  './summaries/en-10.pdf',
  './summaries/en-11.pdf',
  './summaries/en-12.pdf',
  './summaries/en-13.pdf',
  './summaries/en-14.pdf',
  './summaries/en-15.pdf',
  './summaries/en-16.pdf',
  './summaries/en-17.pdf',
  './summaries/en-18.pdf',
  './summaries/en-19.pdf',
  './summaries/en-2.pdf',
  './summaries/en-20.pdf',
  './summaries/en-21.pdf',
  './summaries/en-22.pdf',
  './summaries/en-23.pdf',
  './summaries/en-24.pdf',
  './summaries/en-25.pdf',
  './summaries/en-26.pdf',
  './summaries/en-27.pdf',
  './summaries/en-28.pdf',
  './summaries/en-29.pdf',
  './summaries/en-3.pdf',
  './summaries/en-30.pdf',
  './summaries/en-4.pdf',
  './summaries/en-5.pdf',
  './summaries/en-6.pdf',
  './summaries/en-7.pdf',
  './summaries/en-8.pdf',
  './summaries/en-9.pdf',
  './summaries/hist-1.pdf',
  './summaries/hist-10.pdf',
  './summaries/hist-11.pdf',
  './summaries/hist-12.pdf',
  './summaries/hist-13.pdf',
  './summaries/hist-14.pdf',
  './summaries/hist-15.pdf',
  './summaries/hist-2.pdf',
  './summaries/hist-3.pdf',
  './summaries/hist-4.pdf',
  './summaries/hist-5.pdf',
  './summaries/hist-6.pdf',
  './summaries/hist-7.pdf',
  './summaries/hist-8.pdf',
  './summaries/hist-9.pdf',
  './summaries/math-1.pdf',
  './summaries/math-10.pdf',
  './summaries/math-11.pdf',
  './summaries/math-12.pdf',
  './summaries/math-13.pdf',
  './summaries/math-14.pdf',
  './summaries/math-15.pdf',
  './summaries/math-16.pdf',
  './summaries/math-17.pdf',
  './summaries/math-2.pdf',
  './summaries/math-3.pdf',
  './summaries/math-4.pdf',
  './summaries/math-5.pdf',
  './summaries/math-6.pdf',
  './summaries/math-7.pdf',
  './summaries/math-8.pdf',
  './summaries/math-9.pdf',
  './summaries/phil-1.pdf',
  './summaries/phil-10.pdf',
  './summaries/phil-11.pdf',
  './summaries/phil-12.pdf',
  './summaries/phil-13.pdf',
  './summaries/phil-2.pdf',
  './summaries/phil-3.pdf',
  './summaries/phil-4.pdf',
  './summaries/phil-5.pdf',
  './summaries/phil-6.pdf',
  './summaries/phil-7.pdf',
  './summaries/phil-8.pdf',
  './summaries/phil-9.pdf',
  './summaries/prog-1.pdf',
  './summaries/prog-10.pdf',
  './summaries/prog-11.pdf',
  './summaries/prog-12.pdf',
  './summaries/prog-13.pdf',
  './summaries/prog-14.pdf',
  './summaries/prog-15.pdf',
  './summaries/prog-16.pdf',
  './summaries/prog-17.pdf',
  './summaries/prog-18.pdf',
  './summaries/prog-19.pdf',
  './summaries/prog-2.pdf',
  './summaries/prog-20.pdf',
  './summaries/prog-21.pdf',
  './summaries/prog-22.pdf',
  './summaries/prog-23.pdf',
  './summaries/prog-24.pdf',
  './summaries/prog-25.pdf',
  './summaries/prog-26.pdf',
  './summaries/prog-27.pdf',
  './summaries/prog-28.pdf',
  './summaries/prog-29.pdf',
  './summaries/prog-3.pdf',
  './summaries/prog-30.pdf',
  './summaries/prog-31.pdf',
  './summaries/prog-32.pdf',
  './summaries/prog-33.pdf',
  './summaries/prog-34.pdf',
  './summaries/prog-35.pdf',
  './summaries/prog-36.pdf',
  './summaries/prog-37.pdf',
  './summaries/prog-38.pdf',
  './summaries/prog-39.pdf',
  './summaries/prog-4.pdf',
  './summaries/prog-40.pdf',
  './summaries/prog-41.pdf',
  './summaries/prog-42.pdf',
  './summaries/prog-43.pdf',
  './summaries/prog-44.pdf',
  './summaries/prog-45.pdf',
  './summaries/prog-46.pdf',
  './summaries/prog-47.pdf',
  './summaries/prog-48.pdf',
  './summaries/prog-49.pdf',
  './summaries/prog-5.pdf',
  './summaries/prog-50.pdf',
  './summaries/prog-51.pdf',
  './summaries/prog-52.pdf',
  './summaries/prog-53.pdf',
  './summaries/prog-54.pdf',
  './summaries/prog-55.pdf',
  './summaries/prog-56.pdf',
  './summaries/prog-57.pdf',
  './summaries/prog-58.pdf',
  './summaries/prog-59.pdf',
  './summaries/prog-6.pdf',
  './summaries/prog-60.pdf',
  './summaries/prog-61.pdf',
  './summaries/prog-62.pdf',
  './summaries/prog-7.pdf',
  './summaries/prog-8.pdf',
  './summaries/prog-9.pdf',
  './summaries/sci-1.pdf',
  './summaries/sci-10.pdf',
  './summaries/sci-11.pdf',
  './summaries/sci-12.pdf',
  './summaries/sci-13.pdf',
  './summaries/sci-14.pdf',
  './summaries/sci-2.pdf',
  './summaries/sci-3.pdf',
  './summaries/sci-4.pdf',
  './summaries/sci-5.pdf',
  './summaries/sci-6.pdf',
  './summaries/sci-7.pdf',
  './summaries/sci-8.pdf',
  './summaries/sci-9.pdf'
];

/* كل الملفات اللي المفروض تبقى على الجهاز: الخطة + صفحات المراجعات + كل الملخصات */
const PRECACHE = CORE.concat(REVIEW_PAGES, SUMMARIES);

/* تحميل متوازي محدود — مش ٢١٠ طلب مرة واحدة، ومش واحد ورا التاني */
async function precacheAll(){
  const c = await caches.open(VERSION);
  // اللي متكاش خلاص في نسخة قديمة بننقله بدل ما ننزّله تاني (توفير نت)
  const oldCaches = [];
  for(const n of (await caches.keys())){
    if(n !== VERSION) oldCaches.push(await caches.open(n));
  }
  const queue = PRECACHE.slice();
  const worker = async () => {
    while(queue.length){
      const u = queue.shift();
      try{
        if(await c.match(u)) continue;
        let reused = null;
        for(const o of oldCaches){
          try{ reused = await o.match(u); }catch(err){ reused = null; }
          if(reused) break;
        }
        if(reused){ await c.put(u, reused); continue; }
        const r = await fetch(new Request(u, { cache: 'reload' }));
        if(r && r.ok) await c.put(u, r.clone());
      }catch(err){ /* ملف واحد فشل ميعطّلش الباقي */ }
    }
  };
  const n = 6;
  await Promise.all(Array.from({length: n}, worker));
}

/* ---------- دعم Range للملفات المتكاشة ----------
   متصفح كروم بيطلب الـPDF بأجزاء (Range). لو رجّعنا له الملف كله بـ200 بيعرض «Failed to load PDF document».
   فبنقطّع الملف المتكاش وبنرجّع 206 بالجزء المطلوب، أوفلاين وأونلاين. */
function parseRange(h, size){
  const m = /bytes=(\d*)-(\d*)/.exec(h || '');
  if(!m) return null;
  let s = m[1] === '' ? size - Number(m[2]) : Number(m[1]);
  let e = (m[1] === '' || m[2] === '') ? size - 1 : Number(m[2]);
  if(isNaN(s) || isNaN(e) || s < 0 || s > e) return null;
  if(e >= size) e = size - 1;
  return {s: s, e: e};
}
async function serveCached(hit, req){
  if(!hit) return null;
  const range = req.headers.get('range');
  if(!range) return hit;
  try{
    const buf = await hit.clone().arrayBuffer();
    const rg = parseRange(range, buf.byteLength);
    if(!rg) return hit;
    const chunk = buf.slice(rg.s, rg.e + 1);
    const headers = new Headers(hit.headers);
    headers.set('Content-Range', 'bytes ' + rg.s + '-' + rg.e + '/' + buf.byteLength);
    headers.set('Content-Length', String(chunk.byteLength));
    headers.set('Accept-Ranges', 'bytes');
    return new Response(chunk, {status: 206, statusText: 'Partial Content', headers: headers});
  }catch(err){ return hit; }
}

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    await precacheAll().catch(() => {});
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
      const keys = (await caches.keys()).filter(k => k !== VERSION);
      // بننقل أي ملف كان متكاش في النسخة القديمة (زي ملخص فتحه قبل كده) قبل ما نمسحها
      try{
        const c2 = await caches.open(VERSION);
        for(const k of keys){
          const old = await caches.open(k);
          const reqs = await old.keys();
          for(const r of reqs){
            try{
              if(await c2.match(r)) continue;
              const res = await old.match(r);
              if(res) await c2.put(r, res);
            }catch(err){}
          }
        }
      }catch(err){}
      await Promise.all(keys.map(k => caches.delete(k)));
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
        // ملف ملخص أو أي صفحة تانية: الكاش الأول (عشان يفتح أوفلاين بعد أول فتح)، وبعدين النت وبيتخزن
        const hit = await c.match(url.href, {ignoreSearch: true});
        if (hit) return (await serveCached(hit, req)) || hit;
        try {
          const fresh = await fetch(url.href, {cache: 'no-store'});
          if (fresh && fresh.ok) {
            try { await c.put(url.href, fresh.clone()); } catch (e) {}
          }
          return fresh;
        } catch (err) {
          // مش متكاش وأوفلاين: صفحة تنبيه واضحة بدل صفحة فاضية
          return new Response(NOT_CACHED_HTML, {status: 200, headers: {'Content-Type': 'text/html; charset=utf-8'}});
        }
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
    const hit = await c.match(req, {ignoreSearch: true});
    if (hit) return (await serveCached(hit, req)) || hit;
    const net = fetch(req).then(async r => {
      if (r && r.ok) { const cc = await caches.open(VERSION); await cc.put(req, r.clone()); }
      return r;
    }).catch(() => null);
    return (await net) || Response.error();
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
