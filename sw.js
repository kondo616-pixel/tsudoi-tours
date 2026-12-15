const CACHE_NAME = 'tsudoi-tours-v32';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.webmanifest',
  './icon.svg',
  './annual_schedule_2027-1 (1).png',
  './1000026736.png',
  './dog_momo.jpg',
  './dog_tsudoi.jpg',
  './dog_ten.jpg',
  './dog_taro.jpg',
  './dog_jonjon.jpg',
  './pear_2027-09-05.png',
  './九十九里成田編_行程表.webp',
  './gunma_2027-09-26.png',
  './miura_2027-05-16.png',
  './strawberry_2027-02-07.png',
  './nokogiri_2027-03-14.png',
  './nasu_2027-04-18.png',
  './nasu_2027-04-19.png',
  './sawara_2027-06-06.png'
];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(ASSETS.map(async path => {
      try {
        const response = await fetch(path, { cache: 'reload' });
        if (response.ok) await cache.put(path, response);
      } catch (_) {}
    }));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('tsudoi-tours-') && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  const isAppCode = /\/(app\.js|index\.html|style\.css|sw\.js)$/.test(url.pathname);
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    if (isAppCode) {
      try {
        const fresh = await fetch(event.request, { cache: 'no-store' });
        if (fresh.ok) await cache.put(event.request, fresh.clone());
        return fresh;
      } catch (_) {
        return (await cache.match(event.request)) || Response.error();
      }
    }
    const cached = await cache.match(event.request);
    if (cached) return cached;
    try {
      const fresh = await fetch(event.request);
      if (fresh.ok) await cache.put(event.request, fresh.clone());
      return fresh;
    } catch (_) {
      return Response.error();
    }
  })());
});
