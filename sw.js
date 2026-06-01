self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(
    caches.open('habit-v1').then(c => {
      return c.addAll(['./', './manifest.json', './icon-192.png', './icon-512.png']);
    })
  );
});

self.addEventListener('activate', e => e.waitUntil(clients.claim()));

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request).catch(() => r))
  );
});
