const CACHE = 'weather-shell-v2';
const BASE = '/W-History/';
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll([BASE,`${BASE}index.html`]))));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || event.request.url.includes('open-meteo.com')) return;
  event.respondWith(fetch(event.request).then(response => { const copy=response.clone(); caches.open(CACHE).then(cache=>cache.put(event.request,copy)); return response; }).catch(()=>caches.match(event.request).then(response=>response??caches.match(`${BASE}index.html`))));
});
