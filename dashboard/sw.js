/* Service worker MoneyFast POS: aplikasi bisa dibuka cepat; data selalu dari server. */
    const CACHE = 'mf-dash-1.4.0';
    const SHELL = ['./', './index.html', './manifest.webmanifest', '../icons/icon-192.png', '../icons/icon-512.png', '../icons/favicon-64.png'];
    self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
    self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
    self.addEventListener('fetch', e => {
      const u = new URL(e.request.url);
      if (e.request.method !== 'GET' || u.origin !== location.origin) return; // API tidak di-cache
      // halaman: coba jaringan dulu supaya versi terbaru langsung terpakai, cadangan dari cache
      e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(cc => cc.put(e.request, c)); return r; })
        .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
    });
    