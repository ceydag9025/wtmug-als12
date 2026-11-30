/* NFC Yoklama — Service Worker */
const CACHE = 'nfc-yoklama-v1';
const VARLIKLAR = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(VARLIKLAR))
      .then(() => self.skipWaiting())
      .catch(err => console.warn('Precache hatası:', err))
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(anahtarlar => Promise.all(
        anahtarlar.filter(k => k !== CACHE).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if(req.method !== 'GET') return;

  const url = new URL(req.url);
  // Sadece kendi origin'imizi cache'leyelim; CDN (tesseract) için network-first
  if(url.origin !== self.location.origin){
    e.respondWith(
      fetch(req).catch(() => caches.match(req))
    );
    return;
  }

  // Navigasyon istekleri: network falling back to cache
  if(req.mode === 'navigate'){
    e.respondWith(
      fetch(req)
        .then(res => {
          const kopya = res.clone();
          caches.open(CACHE).then(c => c.put(req, kopya)).catch(()=>{});
          return res;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Diğer same-origin istekleri: cache-first
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if(res && res.status === 200){
        const kopya = res.clone();
        caches.open(CACHE).then(c => c.put(req, kopya)).catch(()=>{});
      }
      return res;
    }).catch(() => hit))
  );
});