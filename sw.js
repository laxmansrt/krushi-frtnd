/* ═══════════════════════════════════════════════
   KRISHIRENT AI — SERVICE WORKER
   Caches app shell for offline access.
   New standalone file — placed in project root.
   ═══════════════════════════════════════════════ */

const CACHE_NAME = 'krishirent-cache-v1';

/* Files to cache on install */
const APP_SHELL = [
  '/',
  '/index.html',
  '/style.css',
  '/app.js',
  '/offline-mode.js',
];

/* ─── INSTALL: cache app shell ─── */
self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      console.log('[SW] Caching app shell');
      return cache.addAll(APP_SHELL);
    })
  );
  self.skipWaiting();
});

/* ─── ACTIVATE: clean old caches ─── */
self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (allCaches) {
      return Promise.all(
        allCaches
          .filter(function (name) { return name !== CACHE_NAME; })
          .map(function (name)   { return caches.delete(name); })
      );
    })
  );
  self.clients.claim();
});

/* ─── FETCH: serve from cache when offline ─── */
self.addEventListener('fetch', function (event) {

  /* Skip non-GET requests */
  if (event.request.method !== 'GET') return;

  /* Skip Firebase + external API calls — these go network-only */
  const url = event.request.url;
  if (
    url.includes('firebase') ||
    url.includes('firestore') ||
    url.includes('googleapis.com/v1') ||
    url.includes('msg91') ||
    url.includes('generativelanguage')
  ) {
    /* Network only — no caching for live API calls */
    event.respondWith(
      fetch(event.request).catch(function () {
        /* If network fails return empty JSON so app doesn't crash */
        return new Response('{}', {
          headers: { 'Content-Type': 'application/json' }
        });
      })
    );
    return;
  }

  /* For everything else: cache first, then network */
  event.respondWith(
    caches.match(event.request).then(function (cached) {
      if (cached) {
        /* Serve from cache */
        return cached;
      }
      /* Not in cache — fetch from network and cache it */
      return fetch(event.request).then(function (response) {
        if (!response || response.status !== 200) return response;
        const toCache = response.clone();
        caches.open(CACHE_NAME).then(function (cache) {
          cache.put(event.request, toCache);
        });
        return response;
      });
    })
  );
});
