// 一度 ひらけば 電波が なくても つかえるように、ひらいた ファイルを 端末に のこす。
// つながる ときは 新しい 版を とりに いき、つながらない ときは のこした 版を つかう。
const C = 'sansu4-v1';
const FILES = ['./', './index.html', './css/style.css?v=1', './js/config.js?v=1', './js/core.js?v=1', './js/svg.js?v=1',
  './js/gen1.js?v=1', './js/gen2.js?v=1', './js/plan.js?v=1', './js/app.js?v=1', './img/daruma.svg', './manifest.webmanifest'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(fetch(e.request).then(res => { if (res.ok) { const cp = res.clone(); caches.open(C).then(c => c.put(e.request, cp)); } return res; })
    .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
