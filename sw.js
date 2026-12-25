const CACHE_NAME = "boki2-master-pwa-v6";
const PRECACHE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/styles.css",
  "./icons/icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./js/glossary.js",
  "./js/lessons-s1-s2.js",
  "./js/lessons-s3-s5.js",
  "./js/lessons-expand-s1-s2.js",
  "./js/lessons-expand-s3-s5.js",
  "./js/questions-s1-s2.js",
  "./js/questions-s3-s5.js",
  "./js/questions-extra-s1-s2.js",
  "./js/questions-extra-s3.js",
  "./js/questions-extra-s4-s5.js",
  "./js/questions-extra-new5.js",
  "./js/mock-exam.js",
  "./js/handwriting.js",
  "./js/app.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Network-first strategy: always get latest when online, fall back to cache offline
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request, { cache: "no-cache" })
      .then((response) => {
        if (response && response.ok) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request).then((cached) => cached || caches.match("./index.html")))
  );
});
