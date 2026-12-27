/* Trino · funciona sin conexión: primero la red y, si falla, la copia guardada */
const COPIA = 'trino-3';
const ARCHIVOS = ['./', 'trino.css', 'logica.js', 'lecciones.js', 'dibujos.js', 'sonido.js', 'canciones.js', 'repertorio.js', 'portadas.js', 'app.js', 'clase.js', 'manifest.webmanifest', 'icono-192.png', 'icono-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(COPIA).then(c => c.addAll(ARCHIVOS))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('trino-') && k !== COPIA).map(k => caches.delete(k))))));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(COPIA).then(k => k.put(e.request, c)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
