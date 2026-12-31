const CACHE_NAME = 'jack4u-games-v4';
const ASSETS = [
  './',
  './index.html',
  './rpg.html',
  './party.html',
  './manifest.json',
  './manifest-rpg.json',
  './manifest-party.json',
  './icon-512.png',
  './icon-rpg-512.png',
  './icon-party.svg',
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((res) => {
      return res || fetch(e.request).catch(() => caches.match('./index.html'));
    })
  );
});
