// Innoland pitch offline cache (Bilbo 2026-11-25). Pages: network first, cache fallback. Assets: cache first. Videos: network only.
const C = 'paia-indiv-v1';
const PRE = ['./', 'index.html', 'theater.html', 'elements.html', 'vendor/d3.v7.min.js', 'vendor/three.min.js', 'v/argus.jpg','v/atlas.jpg','v/bilbo.jpg','v/brie.jpg','v/bubble.jpg','v/cipher.jpg','v/dex.jpg','v/elrond.jpg','v/gimli.jpg','v/igris.jpg','v/jeff.jpg','v/kai.jpg','v/leon.jpg','v/maihlo.jpg','v/maiko.jpg','v/mila.jpg','v/mimir.jpg','v/navigator.jpg','v/r2d2.jpg','v/remy.jpg','v/sendo.jpg','v/sophia.jpg','v/sunday.jpg','v/tala.jpg','v/totoro.jpg','v/winter.jpg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(PRE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.pathname.endsWith('.mp4')) return;
  if (u.pathname.endsWith('.html') || u.pathname.endsWith('/')) {
    e.respondWith(fetch(e.request).then(r => { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); return r; }).catch(() => caches.match(e.request, {ignoreSearch: true})));
  } else {
    e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(m => m || fetch(e.request)));
  }
});
