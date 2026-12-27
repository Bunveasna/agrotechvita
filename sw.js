const CACHE_NAME = "agrotechvita-pwa-v15";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./videos.html",
  "./styles.css",
  "./script.js",
  "./data/site-data.json",
  "./manifest.webmanifest",
  "./assets/logo-agrotechvita.png",
  "./assets/hero-farm.jpg",
  "./assets/telegram-qr.png",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/icon-maskable-512.png",
  "./assets/icons/apple-touch-icon.png",
  "./assets/products/bull-star-25ec.png",
  "./assets/products/vayego-200sc.png",
  "./assets/products/prevathon-5sc.png",
  "./assets/products/oshin-20wp.png",
  "./assets/products/mona-25sl.jpg",
  "./assets/products/monok-5ec.png",
  "./assets/products/power-50wp.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  if (request.headers.has("range")) return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith(".mp4") || url.pathname.endsWith(".webm")) return;

  const isDocumentOrCode =
    request.mode === "navigate" ||
    url.pathname.endsWith(".html") ||
    url.pathname.endsWith(".css") ||
    url.pathname.endsWith(".js") ||
    url.pathname.endsWith(".json") ||
    url.pathname.endsWith(".webmanifest") ||
    url.pathname === "/";

  if (isDocumentOrCode) {
    // Network-first so content/product updates appear right away when online,
    // while falling back cleanly to cached app shell when offline.
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match("./index.html")))
    );
    return;
  }

  // Cache-first for static product photos and icons for instant mobile loading
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response && response.status === 200) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});
