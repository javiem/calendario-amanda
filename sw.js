const CACHE_NAME = 'elfo-amanda-2026-v1';
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./assets/day_01.jpg",
  "./assets/day_02.jpg",
  "./assets/day_03.jpg",
  "./assets/day_04.jpg",
  "./assets/day_05.jpg",
  "./assets/day_06.jpg",
  "./assets/day_07.jpg",
  "./assets/day_08.jpg",
  "./assets/day_09.jpg",
  "./assets/day_10.jpg",
  "./assets/day_11.jpg",
  "./assets/day_12.jpg",
  "./assets/day_13.jpg",
  "./assets/day_14.jpg",
  "./assets/day_15.jpg",
  "./assets/day_16.jpg",
  "./assets/day_17.jpg",
  "./assets/day_18.jpg",
  "./assets/day_19.jpg",
  "./assets/day_20.jpg",
  "./assets/day_21.jpg",
  "./assets/day_22.jpg",
  "./assets/day_23.jpg",
  "./assets/day_24.jpg",
  "./assets/elf_portrait.jpg",
  "./assets/hero_banner.jpg"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((resp) => {
        if (resp && resp.status === 200 && resp.type === 'basic') {
          const copy = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return resp;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
