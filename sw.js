// Offline cache for the Camp Kit Planner. Bump VERSION when app files change.
const VERSION = "camp-kit-v45";
const SHELL = ["./", "./index.html", "./people.js", "./map.js", "./trips-data.js", "./trips.js", "./seed.js", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png",
  "./assets/stations-gb.json", "./assets/empty-map.webp", "./assets/empty-place.webp", "./assets/empty-offline.webp", "./assets/empty-backup.webp",
  "./assets/ic/cat-clothing.webp", "./assets/ic/cat-hygiene.webp", "./assets/ic/cat-kitchen.webp", "./assets/ic/cat-lighting.webp", "./assets/ic/cat-other.webp", "./assets/ic/cat-packs.webp", "./assets/ic/cat-recon.webp", "./assets/ic/cat-shelter.webp", "./assets/ic/cat-sleep.webp", "./assets/ic/felt-1.webp", "./assets/ic/felt-2.webp", "./assets/ic/felt0.webp", "./assets/ic/felt1.webp", "./assets/ic/felt2.webp", "./assets/ic/go-bike.webp", "./assets/ic/go-boat.webp", "./assets/ic/go-bus.webp", "./assets/ic/go-car.webp", "./assets/ic/go-train.webp", "./assets/ic/go-walk.webp", "./assets/ic/tag-flat.webp", "./assets/ic/tag-hidden.webp", "./assets/ic/tag-livestock.webp", "./assets/ic/tag-permission.webp", "./assets/ic/tag-signal.webp", "./assets/ic/tag-walkers.webp", "./assets/ic/tag-water.webp", "./assets/ic/tag-wind.webp", "./assets/ic/v-caution.webp", "./assets/ic/v-go.webp", "./assets/ic/v-nogo.webp"];
// banners and icons are cached the first time they're shown (network-first handler below)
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
