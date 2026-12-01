// Offline cache for the Camp Kit Planner. Bump VERSION when app files change.
const VERSION = "camp-kit-v28";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png",
  "./assets/hero-dawn.webp", "./assets/hero-dusk.webp", "./assets/hero-night.webp", "./assets/empty-map.webp"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== TILES).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
const TILES = "camp-tiles", TILE_MAX = 1500;
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  // map tiles: cache-first so areas you've looked at still show offline (kept to the last ~600 tiles)
  if (/(^|\.)tile\.(openstreetmap|opentopomap)\.org$/.test(url.hostname) && e.request.method === "GET") {
    const key = url.href;
    e.respondWith(caches.open(TILES).then(c => c.match(key).then(hit => hit || fetch(key, { mode: "cors", credentials: "omit" }).catch(() => fetch(e.request)).then(res => {
      if (res.ok) { c.put(key, res.clone()); c.keys().then(k => { if (k.length > TILE_MAX) k.slice(0, k.length - TILE_MAX).forEach(r => c.delete(r)); }); }
      return res;
    }))));
    return;
  }
  if (url.origin !== location.origin || e.request.method !== "GET") return; // forecast API goes straight to network
  // network-first so updates arrive when online, cache fallback when offline
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(VERSION).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request).then(r => r || caches.match("./index.html")))
  );
});
