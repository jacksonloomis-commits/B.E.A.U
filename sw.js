const CACHE_NAME = 'beau-app-shell-v28';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

async function fetchAndCache(request) {
  const response = await fetch(request);
  if (response.ok) {
    const cache = await caches.open(CACHE_NAME);
    await cache.put(request, response.clone());
  }
  return response;
}

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys
        .filter(key => key.startsWith('beau-app-shell-') && key !== CACHE_NAME)
        .map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetchAndCache(request)
        .catch(async () => (await caches.match(request)) ||
          (await caches.match(new URL('./index.html', self.registration.scope)))
      )
    );
    return;
  }

  const url = new URL(request.url);
  if (request.destination !== 'image' && !url.pathname.endsWith('/manifest.webmanifest')) return;
  event.respondWith(
    fetchAndCache(request)
      .catch(() => caches.match(request, { ignoreSearch: true }))
  );
});
