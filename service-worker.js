const CACHE_NAME = "christmas-lyrics-v1";
const STATIC_FILES = [
  "./index.html",
  "./AlienForChristmas.html",
  "./AllIWantForChristmas.html",
  "./FairytaleOfNewYork.html",
  "./FelizNavidad.html",
  "./HardCandyChristmas.html",
  "./LastChristmas.html",
  "./LetItSnow.html",
  "./MarysBoyChild.html",
  "./River.html",
  "./StepIntoChristmas.html",
  "./WinterWonderland.html",
  "./style.css",
  "./offline.js",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_FILES)),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(
        cacheNames
          .filter(
            (cacheName) =>
              cacheName.startsWith("christmas-lyrics-") &&
              cacheName !== CACHE_NAME,
          )
          .map((cacheName) => caches.delete(cacheName)),
      ),
    ),
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") {
    return;
  }

  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) {
    return;
  }

  event.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      cache.match(event.request).then((cachedResponse) => {
        if (cachedResponse) {
          return cachedResponse;
        }

        return fetch(event.request);
      }),
    ),
  );
});
