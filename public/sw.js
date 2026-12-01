const SHELL_CACHE = "rmha-shell-v2";
const RUNTIME_CACHE = "rmha-runtime-v1";
const OFFLINE_BOOKS_CACHE = "rmha-offline-books-v1";
const SHELL_URLS = ["/", "/poshuk", "/obrane", "/offline", "/manifest.webmanifest"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) => cache.addAll(SHELL_URLS)).catch(() => undefined)
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  const keep = new Set([SHELL_CACHE, RUNTIME_CACHE, OFFLINE_BOOKS_CACHE]);
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => !keep.has(k)).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Дозволяємо офлайн-кешування для завантажених книг з R2
  if (url.origin !== self.location.origin) {
    if (url.hostname.endsWith(".r2.dev")) {
      event.respondWith(
        caches.open(OFFLINE_BOOKS_CACHE).then(async (cache) => {
          const cached = await cache.match(req);
          if (cached) return cached;
          return fetch(req);
        })
      );
    }
    return;
  }

  if (
    url.pathname.startsWith("/admin") ||
    url.pathname.startsWith("/api/") ||
    url.pathname.startsWith("/account")
  ) {
    return;
  }

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok && res.type === "basic") {
          const clone = res.clone();
          caches.open(RUNTIME_CACHE).then((cache) => cache.put(req, clone)).catch(() => undefined);
        }
        return res;
      })
      .catch(async () => {
        const cached = await caches.match(req);
        if (cached) return cached;
        if (req.mode === "navigate") {
          const offlineFallback = await caches.match("/offline");
          if (offlineFallback) return offlineFallback;
        }
        return new Response("Offline", { status: 503 });
      })
  );
});
