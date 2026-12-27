// AquaMarina — service worker: red primero y, sin internet, la última versión guardada.
const CACHE = 'aquamarina-pruebas-v3'; // se reemplaza al compilar (uno por versión)
const BASE = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(BASE).catch(() => {}))); self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith(self.location.origin)) return;
  e.respondWith(fetch(r).then((resp) => { if (resp && resp.status === 200) { const copia = resp.clone(); caches.open(CACHE).then((c) => c.put(r, copia)); } return resp; })
    .catch(() => caches.match(r).then((c) => c || (r.mode === 'navigate' ? caches.match('./index.html') : new Response('Sin conexión', { status: 503 })))));
});
