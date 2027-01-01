/* Tic-Tac-Toe PWA service worker */
const CACHE_NAME = 'games-v10';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './games/tictactoe.js',
  './games/marble.js',
  './games/chess.js',
  './games/chess/rules.js',
  './games/chess/book.js',
  './games/chess/coach.js',
  './games/chess/pieces.js',
  './games/chess/openings-white.js',
  './games/chess/openings-black.js',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    // 'reload' skips the HTTP cache, so that a new version never stores old files.
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS.map((url) => new Request(url, { cache: 'reload' }))))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => (key.startsWith('tictactoe-') || key.startsWith('games-')) && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;

  // Only handle GET requests
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Only handle same-origin requests
  if (url.origin !== self.location.origin) return;

  // Cache first for everything, also for the page itself. The page and its scripts then always
  // come from the same version. A new version arrives as a whole when this file changes.
  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(request.mode === 'navigate' ? './index.html' : request);
      if (cached) return cached;
      const response = await fetch(request);
      if (response.status === 200) await cache.put(request, response.clone());
      return response;
    })
  );
});
