/* Service worker: dùng được offline. Đổi CACHE khi cần buộc làm mới toàn bộ. */
const CACHE = 'onthi-20261212a';
const CORE = [
 "./",
 "index.html",
 "styles.css",
 "courses.js",
 "app.js",
 "manifest.webmanifest",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "icons/apple-touch-icon.png",
 "courses/cloud/data.js",
 "courses/cloud/dups.js",
 "courses/cloud/review.js",
 "courses/cloud/review2.js",
 "courses/cloud/tips.js",
 "courses/web/data.js",
 "courses/web/dups.js",
 "courses/web/review.js",
 "courses/web/review2.js",
 "courses/web/tips.js",
 "courses/cloud/assets/img/q31.png",
 "courses/cloud/assets/img/q47.png",
 "courses/cloud/assets/img/q5.png",
 "courses/cloud/assets/img/q57.png"
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
/* Ưu tiên mạng (luôn có bản mới nhất), mất mạng thì dùng bản đã lưu. */
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(
    fetch(r).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); }
      return res;
    }).catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || (r.mode === 'navigate' ? caches.match('index.html', { ignoreSearch: true }) : Response.error())))
  );
});
