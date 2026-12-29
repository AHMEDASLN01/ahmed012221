/* هلال الدين — Service Worker: offline support.
   Strategy:
   - Navigations: network-first (always fresh when online), offline fallback to cached index.
   - Same-origin static assets + Google Fonts: cache-first (runtime caching,
     because Vite asset filenames are hashed and unknown at authoring time).
   - APIs (prayer timings, hadith CDN, Quran API): network-first, cache fallback.
   - Audio streams and range requests are never cached. */
const VERSION = 'v5';
const SHELL_CACHE = 'hilal-shell-' + VERSION;
const ASSET_CACHE = 'hilal-assets-' + VERSION;
const API_CACHE = 'hilal-api-' + VERSION;
const KNOWN_CACHES = [SHELL_CACHE, ASSET_CACHE, API_CACHE];
const PRECACHE = ['/', '/index.html', '/manifest.webmanifest', '/assets/icon.png', '/assets/quran/quran-uthmani.txt'];

const API_HOSTS = [
  'api.aladhan.com',
  'cdn.jsdelivr.net',
  'api.alquran.cloud',
  'api.quran.com',
  'api.mp3quran.net',
  'www.mp3quran.net',
  'cdn.mp3quran.net',
  'restcountries.com',
  'nominatim.openstreetmap.org',
  'photon.komoot.io',
  'overpass-api.de',
  'aa.usno.navy.mil'
];
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];
const AUDIO_RE = /\.(mp3|wav|ogg|m4a|aac|flac)(\?|$)/i;

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(SHELL_CACHE)
      .then(cache => Promise.allSettled(PRECACHE.map(url => cache.add(url))))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => !KNOWN_CACHES.includes(k)).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
      .catch(() => {})
  );
});

function isCacheable(response) {
  return response && (response.status === 200 || response.type === 'opaque');
}

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request, { ignoreSearch: false });
  if (cached) return cached;
  const response = await fetch(request);
  if (isCacheable(response)) {
    try { await cache.put(request, response.clone()); } catch (e) { /* quota etc. */ }
  }
  return response;
}

async function networkFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  try {
    const response = await fetch(request);
    if (isCacheable(response)) {
      try { await cache.put(request, response.clone()); } catch (e) { /* quota etc. */ }
    }
    return response;
  } catch (error) {
    const cached = await cache.match(request);
    if (cached) return cached;
    throw error;
  }
}

async function navigationHandler(request) {
  const cache = await caches.open(SHELL_CACHE);
  const cached = await cache.match('/index.html');
  const network = fetch(request)
    .then(async response => {
      if (isCacheable(response)) {
        try { await cache.put('/index.html', response.clone()); } catch (e) {}
      }
      return response;
    })
    .catch(() => null);
  // Network-first, but never hang on a slow connection when a cached shell exists.
  const timeout = new Promise(resolve => setTimeout(() => resolve(null), 3500));
  const response = cached ? await Promise.race([network, timeout]) : await network;
  if (response) return response;
  if (cached) return cached;
  const late = await network;
  if (late) return late;
  return new Response('<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><title>هلال الدين</title><body style="font-family:sans-serif;text-align:center;padding:3rem"><h1>هلال الدين</h1><p>أنت غير متصل بالإنترنت حالياً. افتح التطبيق مرة واحدة وأنت متصل ليُحفظ للعمل دون اتصال.</p></body></html>',
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;
  let url;
  try { url = new URL(request.url); } catch (e) { return; }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
  if (request.headers.has('range')) return; // audio streaming etc.
  if (AUDIO_RE.test(url.pathname)) return; // never cache audio

  if (request.mode === 'navigate') {
    event.respondWith(navigationHandler(request).catch(() => fetch(request)));
    return;
  }
  if (API_HOSTS.includes(url.hostname)) {
    event.respondWith(networkFirst(request, API_CACHE).catch(() => fetch(request)));
    return;
  }
  if (FONT_HOSTS.includes(url.hostname)) {
    event.respondWith(cacheFirst(request, ASSET_CACHE).catch(() => fetch(request)));
    return;
  }
  if (url.origin === self.location.origin) {
    // Hashed JS/CSS, images, quran text, manifest: cache-first.
    event.respondWith(cacheFirst(request, ASSET_CACHE).catch(() => fetch(request)));
    return;
  }
  // Other cross-origin (images etc.): network-first with cache fallback.
  event.respondWith(networkFirst(request, ASSET_CACHE).catch(() => fetch(request)));
});
