/**
 * Spline Asset Service Worker
 * ─────────────────────────────
 * Intercepts fetch requests to Spline CDN domains and caches them
 * in the browser Cache API. First visit downloads from network;
 * every subsequent visit serves instantly from cache.
 *
 * Cache strategy: Cache-First with network fallback.
 * Versioned cache name — bump CACHE_VERSION to bust stale assets.
 */

const CACHE_VERSION = 1;
const CACHE_NAME = `spline-assets-v${CACHE_VERSION}`;

/** Domains whose responses we cache */
const CACHEABLE_HOSTS = [
  "prod.spline.design",
  "unpkg.com",           // Spline runtime chunks
];

/** File extensions worth caching (scene blobs, WASM, JS chunks) */
const CACHEABLE_EXTENSIONS = [
  ".splinecode",
  ".wasm",
  ".js",
  ".json",
];

/* ── Lifecycle ─────────────────────────────────────────────── */

self.addEventListener("install", (e) => {
  // Activate immediately — don't wait for old SW to retire
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  // Claim all open tabs so caching starts right away
  e.waitUntil(
    Promise.all([
      self.clients.claim(),
      // Purge old cache versions
      caches.keys().then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith("spline-assets-") && k !== CACHE_NAME)
            .map((k) => caches.delete(k))
        )
      ),
    ])
  );
});

/* ── Fetch handler (Cache-First) ───────────────────────────── */

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);

  // Only intercept requests to Spline-related domains
  const isCacheableHost = CACHEABLE_HOSTS.some((h) => url.hostname.includes(h));
  if (!isCacheableHost) return; // Let the browser handle everything else

  // Only cache GET requests
  if (e.request.method !== "GET") return;

  e.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      cache.match(e.request).then((cachedResponse) => {
        if (cachedResponse) {
          // ✅ Cache hit — serve instantly
          return cachedResponse;
        }

        // ❌ Cache miss — fetch from network, then cache
        return fetch(e.request).then((networkResponse) => {
          // Only cache successful responses
          if (networkResponse.ok) {
            // Clone before consuming — responses are one-use streams
            cache.put(e.request, networkResponse.clone());
          }
          return networkResponse;
        });
      })
    )
  );
});
