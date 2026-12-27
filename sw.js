const NAMA = 'mwstructure-13', ISI = ['./', 'statika/index.html', 'mekanika-bahan/index.html', 'tulangan/index.html', 'desain-baja/index.html', 'gempa/index.html', 'cerucuk/index.html', 'kuda-kuda/index.html', 'proyek/index.html', 'manifest.webmanifest', 'ikon/ikon.svg', 'ikon/ikon-192.png', 'ikon/ikon-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(NAMA).then(c => c.addAll(ISI.map(u => new Request(u, { cache: 'reload' }))))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => /^(statika|mwstructure)-/.test(n) && n !== NAMA).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), huruf = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (e.request.method !== 'GET' || (u.origin !== location.origin && !huruf)) return;
  const simpan = r => { if (r.ok || r.type === 'opaque') { const s = r.clone(); e.waitUntil(caches.open(NAMA).then(c => c.put(e.request, s))); } return r; };
  if (huruf) e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(simpan)));
  else e.respondWith(fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }).then(simpan).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('./') : Response.error()))));
});
