const CACHE_NAME = 'mango-s4-v1';
const ASSETS = [
  './',
  './index.html',
  './data.json',
  './assets/banner.jpg',
  './assets/resort_khem.jpg',
  './assets/map_day1.jpg',
  './assets/map_day2.jpg',
  './assets/map_day3.jpg',
  './assets/map_day4.jpg',
  './assets/map_day5.jpg',
  './assets/map_day6.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        const clone = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
