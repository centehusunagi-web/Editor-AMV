// Permite abrir el editor sin internet y le agrega las cabeceras de seguridad que GitHub Pages no deja poner.
// Reemplaza al sw.js de antes, que no dejaba buscar de que anime es una escena.
const VERSION = 'editor-amv-5';
const ARCHIVOS = ['./', './index.html', './manifest.json', './icono.png'];
// El traductor pesa 17 MB y casi nunca cambia: se guarda aparte, la primera vez que se usa
const TRADUCTOR = 'editor-amv-traductor-1';

const CABECERAS = {
  'Content-Security-Policy': "frame-ancestors 'none'; object-src 'none'; base-uri 'none'; form-action 'none'",
  'X-Frame-Options': 'DENY',                                   // nadie puede meter el editor dentro de otra pagina
  'X-Content-Type-Options': 'nosniff',                         // un archivo no puede hacerse pasar por programa
  'Referrer-Policy': 'no-referrer',                            // no cuenta de donde vienes
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), serial=(), hid=(), midi=(), display-capture=()',
  'Cross-Origin-Opener-Policy': 'same-origin',                 // otra pestana no puede tocar esta
  'Cross-Origin-Resource-Policy': 'same-origin'                // otros sitios no pueden cargar estos archivos
};
function conCabeceras(r) {
  if (!r || r.type === 'error' || r.type === 'opaque' || r.redirected || [204, 304].includes(r.status)) return r;
  const h = new Headers(r.headers);
  for (const k in CABECERAS) h.set(k, CABECERAS[k]);
  return new Response(r.body, { status: r.status, statusText: r.statusText, headers: h });
}
const propios = ARCHIVOS.map(a => new URL(a, self.location.href).pathname);

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS.map(a => new Request(a, { cache: 'reload' })))).then(() => self.skipWaiting()));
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
  // El editor solo habla con un sitio de afuera, el buscador de escenas de anime, y solo para eso.
  // Cualquier otro pedido se corta aqui tambien.
  if (url.origin !== location.origin) {
    if (url.origin !== 'https://api.trace.moe' || url.pathname !== '/search' || pedido.method !== 'POST') e.respondWith(Response.error());
    return;
  }
  if (pedido.method !== 'GET') return;
  if (url.pathname.endsWith('.apk')) return;                   // la app se baja directo, sin guardarla
  if (url.pathname.endsWith('/traductor.bin')) {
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
    try {
      const nuevo = await fetch(pedido);                       // primero internet, para tener la ultima version
      // solo se guardan los archivos del editor: una direccion inventada no llena el equipo
      if (nuevo.ok && nuevo.type === 'basic' && !nuevo.redirected && propios.includes(url.pathname)) e.waitUntil(cache.put(url.pathname, nuevo.clone()).catch(() => {}));
      return conCabeceras(nuevo);
    } catch (error) {                                          // sin internet, lo guardado
      const guardado = await cache.match(url.pathname, { ignoreSearch: true })
        || (pedido.mode === 'navigate' && await cache.match('./index.html'));
      if (guardado) return conCabeceras(guardado);
      throw error;
    }
  })());
});
