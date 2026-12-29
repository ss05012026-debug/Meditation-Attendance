const CACHE_NAME = "meditation-pwa-v40";
const APP_SHELL = [
  "./",
  "./index.html",
  "./config.js",
  "./manifest.json",
  "./assets/lotus_icon.svg",
  "./assets/banner_1.svg",
  "./assets/banner_2.svg",
  "./assets/banner_3.svg",
  "./assets/banner_4.svg",
  "./assets/due_sitting_art.svg",
  "./assets/center_meditation_art.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = req.url.toLowerCase();

  // STRICT RULE (Point 28 & 37): Never cache audio files, heavy PDFs, or Apps Script API calls
  if (
    url.includes("script.google.com") ||
    url.includes("script.googleusercontent.com") ||
    url.includes("/audio/") ||
    url.endsWith(".mp3") ||
    url.endsWith(".wav") ||
    url.endsWith(".m4a") ||
    url.endsWith(".ogg") ||
    url.endsWith(".pdf")
  ) {
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req)
        .then((res) => {
          if (res && res.status === 200 && res.type === "basic") {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match("./index.html"));
    })
  );
});
