const NAMA_CACHE = 'kantin-kvks-v2';
const FAIL_CACHE = [
  './', './index.html', './css/style.css', './js/app.js',
  './img/logo.jpg', './img/icon-192.png', './img/icon-512.png', './manifest.json'
];
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(NAMA_CACHE).then((cache) => cache.addAll(FAIL_CACHE)));
  self.skipWaiting();
});
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(
    keys.filter((key) => key !== NAMA_CACHE).map((key) => caches.delete(key))
  )));
  self.clients.claim();
});
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(caches.match(event.request).then((cached) => {
    if (cached) return cached;
    return fetch(event.request).then((response) => {
      if (response && response.ok && new URL(event.request.url).origin === self.location.origin) {
        const copy = response.clone();
        caches.open(NAMA_CACHE).then((cache) => cache.put(event.request, copy));
      }
      return response;
    }).catch(() => caches.match('./index.html'));
  }));
});
