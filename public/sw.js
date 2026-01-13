const CACHE_NAME = 'mypg-v2-stable';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

// Installation: Cache assets one by one to prevent total failure if one is missing
self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      for (const url of ASSETS_TO_CACHE) {
        try {
          await cache.add(url);
        } catch (err) {
          // Silent warning, doesn't stop SW from working
          console.warn(`[SW] Skip caching failed resource: ${url}`);
        }
      }
    })
  );
});

// Activation: Clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    })
  );
  return self.clients.claim();
});

// Fetch: Safe network-first or cache-fallback logic
self.addEventListener('fetch', (event) => {
  // Only handle GET requests and local/safe resources
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }

      return fetch(event.request)
        .then((networkResponse) => {
          // Don't cache if not a successful response
          if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== 'basic') {
            return networkResponse;
          }

          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          }).catch(() => {/* Silent fail on put */});

          return networkResponse;
        })
        .catch(() => {
          // Fallback if network fails and not in cache
          if (event.request.mode === 'navigate') {
            return caches.match('./index.html');
          }
          return new Response('Offline content unavailable.', {
            status: 503,
            statusText: 'Service Unavailable'
          });
        });
    })
  );
});