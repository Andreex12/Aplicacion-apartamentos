// Primero la red (para recibir cambios); sin conexión, la copia guardada
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    const copia = r.clone();
    caches.open("piso").then(c => c.put(e.request, copia));
    return r;
  }).catch(() => caches.match(e.request)));
});
