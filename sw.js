const CACHE = 'catatku-v2';
const OCR = 'catatku-ocr-v1';
const ASSETS = ['./', './index.html', './manifest.json', './icons/icon.svg', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== OCR).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
const cacheFirst = (req, name) => caches.match(req).then(r => r || fetch(req).then(res => {
  if (res.ok) { const c = res.clone(); caches.open(name).then(x => x.put(req, c)); }
  return res;
}));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.origin === location.origin) {
    if (e.request.mode === 'navigate') {
      e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match('./index.html')));
    } else e.respondWith(cacheFirst(e.request, CACHE));
  } else if (u.hostname === 'cdn.jsdelivr.net') {
    // pustaka OCR + data bahasa: simpan agar scan bisa offline
    e.respondWith(cacheFirst(e.request, OCR));
  } else if (u.hostname.startsWith('fonts.g')) {
    e.respondWith(cacheFirst(e.request, CACHE));
  }
});
