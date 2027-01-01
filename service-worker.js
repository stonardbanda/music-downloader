const CACHE_NAME = "sonix-cache-v1";

const FILES_TO_CACHE = [
  "/sonix/",
  "/sonix/index.html",
  "/sonix/manifest.json",
  "/sonix/icons/icon-192.png",
  "/sonix/icons/icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(FILES_TO_CACHE);
    })
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then(cached => {
      return cached || fetch(event.request);
    })
  );
});
