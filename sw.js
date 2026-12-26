// Permite abrir el editor sin internet. Si cambias index.html, sube el numero de VERSION.
const VERSION = 'editor-amv-2';
const ARCHIVOS = ['./', './index.html', './manifest.json', './icono.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(n => Promise.all(n.filter(x => x.startsWith('editor-amv-') && x !== VERSION).map(x => caches.delete(x))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const pedido = e.request, url = new URL(pedido.url);
  if (pedido.method !== 'GET') return;
  const propio = url.origin === location.origin;
  const letras = /^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!propio && !letras) return;
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    if (letras) { const guardado = await cache.match(pedido); if (guardado) return guardado; }
    try {
      const nuevo = await fetch(pedido);                       // primero internet, para tener la ultima version
      if (nuevo.ok || nuevo.type === 'opaque') cache.put(pedido, nuevo.clone());
      return nuevo;
    } catch (error) {                                          // sin internet, lo guardado
      const guardado = await cache.match(pedido, { ignoreSearch: propio })
        || (pedido.mode === 'navigate' && await cache.match('./index.html'));
      if (guardado) return guardado;
      throw error;
    }
  })());
});
