/* 海斗焚决离线缓存。版本名与 index.html 的 ?v=20261228-7 同步。 */
const CACHE = 'haidou-playbook-20261228-7';
const CORE = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './data.js',
  './catalog.js',
  './hero-aliases.js',
  './manifest.webmanifest'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim())
  );
});

function isImageRequest(request, url) {
  if (request.destination === 'image') return true;
  return /\.(png|jpe?g|webp|gif|svg|ico)(\?|$)/i.test(url.pathname) || url.pathname.includes('/assets/');
}

function isCoreRequest(url) {
  const path = url.pathname.replace(/\/+$/, '') || '/';
  const file = path.split('/').pop();
  if (!file || file === 'index.html') return true;
  return CORE.some(item => item.replace('./', '') === file);
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (isImageRequest(request, url)) {
    event.respondWith(
      caches.open(CACHE).then(async cache => {
        const cached = await cache.match(request, { ignoreSearch: true });
        if (cached) return cached;
        try {
          const response = await fetch(request);
          if (response && response.ok) cache.put(request, response.clone());
          return response;
        } catch (error) {
          const fallback = await cache.match(request);
          if (fallback) return fallback;
          throw error;
        }
      })
    );
    return;
  }

  if (isCoreRequest(url) || url.pathname.endsWith('.js') || url.pathname.endsWith('.css') || url.pathname.endsWith('.webmanifest') || url.pathname.endsWith('.html')) {
    event.respondWith(
      fetch(request).then(response => {
        const copy = response.clone();
        caches.open(CACHE).then(cache => cache.put(request, copy)).catch(() => {});
        return response;
      }).catch(() => caches.match(request, { ignoreSearch: true }).then(cached => cached || caches.match('./index.html')))
    );
  }
});
