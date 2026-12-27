// Permite abrir el editor sin internet. Si cambias index.html, sube el numero de VERSION.
const VERSION = 'editor-amv-3';
const ARCHIVOS = ['./', './index.html', './manifest.json', './icono.png'];
// El traductor pesa 17 MB y casi nunca cambia: se guarda aparte, la primera vez que se usa
const TRADUCTOR = 'editor-amv-traductor-1';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(n => Promise.all(n.filter(x => x.startsWith('editor-amv-') && x !== VERSION && x !== TRADUCTOR).map(x => caches.delete(x))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const pedido = e.request, url = new URL(pedido.url);
  if (pedido.method !== 'GET') return;
  const propio = url.origin === location.origin;
  const letras = /^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!propio && !letras) return;
  if (propio && url.pathname.endsWith('.apk')) return;       // la app se baja directo, sin guardarla
  if (propio && url.pathname.endsWith('/traductor.bin')) {
    e.respondWith((async () => {
      const cache = await caches.open(TRADUCTOR), guardado = await cache.match(url.pathname);
      if (guardado) return guardado;
      const nuevo = await fetch(pedido);
      if (nuevo.status === 200) e.waitUntil(cache.put(url.pathname, nuevo.clone()).catch(() => {}));
      return nuevo;
    })());
    return;
  }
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
