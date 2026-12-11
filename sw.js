/* Arise: Władca Cieni – service worker (działanie offline).
 * Przy publikacji (workflow → tools/build-sw.mjs) VERSION dostaje skrót wszystkich plików,
 * a ASSETS ich pełną listę. Nowa wersja czeka, aż gracz stuknie „Odśwież” –
 * bez niespodziewanych przeładowań w trakcie walki.
 * Three.js (cdnjs) też trafia do pamięci, żeby gra działała bez internetu. */
const VERSION = 'dev';
// Produkcja (…/asl/) i wersja testowa (…/asl/test/) mają osobne pamięci podręczne.
const SCOPE = new URL(self.registration.scope).pathname;
const TEST = SCOPE.endsWith('/test/');
const PREFIX = TEST ? 'asl-test' : 'asl';
const CACHE = `${PREFIX}-${VERSION}`;
const mine = (k) => (TEST ? k.startsWith('asl-test-') : k.startsWith('asl-') && !k.startsWith('asl-test-'));
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png',
];
const CDN = ['https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'];

self.addEventListener('install', (event) => {
  // `cache: 'reload'` omija pamięć HTTP, żeby nowa wersja nie zapisała starych plików
  event.waitUntil(caches.open(CACHE).then(async (c) => {
    await c.addAll(ASSETS.map((u) => new Request(u, { cache: 'reload' })));
    await Promise.all(CDN.map((u) => c.add(new Request(u, { mode: 'cors' })).catch(() => undefined)));
  }));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => mine(k) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const cdn = CDN.includes(url.href);
  if (url.origin !== self.location.origin && !cdn) return;
  // wersją testową zajmuje się jej własny service worker
  if (!TEST && url.origin === self.location.origin && url.pathname.startsWith(SCOPE + 'test/')) return;
  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const hit = await cache.match(req, { ignoreSearch: !cdn });
      if (hit) return hit;
      if (req.mode === 'navigate') {
        const shell = await cache.match('./');
        if (shell) return shell;
      }
      const res = await fetch(req);
      if (cdn && res.ok) cache.put(req, res.clone());
      return res;
    }),
  );
});
