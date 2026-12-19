// BrightPath (အလင်းလမ်း) Service Worker — 100% Offline-First Cache-First Strategy
const CACHE_VERSION = 'brightpath-v7';
const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json',
  './css/styles.css',
  './js/app.js',
  './js/storage.js',
  './js/i18n.js',
  './js/audio.js',
  './js/aiMentor.js',
  './js/syncManager.js',
  './js/reader.js',
  './js/missions/engines.js',
  './js/missions/missionCatalog.js',
  './js/missions/solarEngineer.js',
  './js/missions/villageDoctor.js',
  './js/missions/spaceExplorer.js',
  './catalog/catalog.json',
  './assets/audio/manifest.json',
  './assets/icons/icon.svg',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key !== CACHE_VERSION && key !== 'brightpath-content-v1')
          .map((oldKey) => caches.delete(oldKey))
      ))
      .then(() => self.clients.claim())
      .then(async () => {
        const clients = await self.clients.matchAll({ type: 'window' });
        for (const client of clients) {
          client.postMessage({ type: 'OFFLINE_READY', cache: CACHE_VERSION });
        }
      })
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  const isCatalogOrFresh = url.pathname.endsWith('/catalog.json') || request.cache === 'no-cache';

  // Network-First for catalog.json and explicit cache-bypass updates; fallback to Cache API offline
  if (isCatalogOrFresh) {
    event.respondWith(
      fetch(request)
        .then((networkRes) => {
          if (networkRes && networkRes.status === 200) {
            const copy = networkRes.clone();
            caches.open('brightpath-content-v1').then((cache) => cache.put(request, copy));
          }
          return networkRes;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  // Serve explicitly downloaded cross-origin content (e.g. Cloudflare R2 / content-server packs) from content cache offline
  if (url.origin !== self.location.origin) {
    event.respondWith(
      caches.open('brightpath-content-v1')
        .then((cache) => cache.match(request))
        .then((cached) => cached || fetch(request))
    );
    return;
  }

  // Navigation requests fall back to cached index.html when offline
  if (request.mode === 'navigate') {
    event.respondWith(
      caches.match('./index.html').then((cached) => {
        if (cached) return cached;
        return fetch(request).catch(() => caches.match('./index.html'));
      })
    );
    return;
  }

  // Cache-First strategy for all local assets (checks both app shell cache and synced content cache)
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const copy = networkResponse.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
          }
          return networkResponse;
        })
        .catch(() => new Response('', { status: 404, statusText: 'Offline Not Found' }));
    })
  );
});
