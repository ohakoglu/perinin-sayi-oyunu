const CACHE_NAME = "perinin-sayi-oyunu-v4";
const BADGES = Array.from({ length: 50 }, (_, index) => `./assets/badges/badge-${String(index + 1).padStart(2, "0")}.svg`);
const FILES = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.json",
  "./assets/badges/gift.svg",
  "./assets/badges/grand-gift.svg",
  ...BADGES
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(FILES)));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
    ))
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request)));
});
