// Service worker: salva l'app sul telefono così funziona anche offline.
// Quando modifichi un file dell'app, aumenta VERSION (e la scritta "Versione N" in index.html).
const VERSION = 'v6';
const CACHE = 'scanner-fogli-' + VERSION;
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'jspdf.umd.min.js',
  'icons/apple-touch-icon.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png'
];

self.addEventListener('install', e => {
  // cache: 'reload' scarica dalla rete, non dalla cache HTTP del browser (che può essere vecchia).
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('scanner-fogli-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  // La pagina: prima dalla rete (così gli aggiornamenti arrivano subito), offline dalla copia salvata.
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req, { cache: 'no-store' }).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put('index.html', copy)); }
        return res;
      }).catch(() => caches.match('index.html').then(hit => hit || caches.match('./')))
    );
    return;
  }
  // Il resto (libreria PDF, icone): dalla copia salvata, altrimenti dalla rete.
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }))
  );
});
