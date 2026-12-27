const NAMA = 'mwstructure-b67665cb000d', ISI = ['./', 'manifest.webmanifest', 'ikon/ikon.svg', 'ikon/ikon-192.png', 'ikon/ikon-512.png'];
// alamat disimpan tanpa index.html, dan jawaban hasil pengalihan disalin, karena browser menolak jawaban teralih untuk membuka halaman
const kunci = u => { const x = new URL(u); return /^fonts\./.test(x.hostname) ? u : x.origin + x.pathname.replace(/index\.html$/, ''); }, bersih = r => r.redirected ? new Response(r.body, { status: r.status, statusText: r.statusText, headers: r.headers }) : r;
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(NAMA).then(c => c.addAll(ISI.map(u => new Request(u, { cache: 'reload' }))))); });
self.addEventListener('activate', e => e.waitUntil((async () => {
  const baru = await caches.open(NAMA);
  for (const n of (await caches.keys()).filter(n => /^(statika|mwstructure)-/.test(n) && n !== NAMA)) {
    const lama = await caches.open(n); for (const k of await lama.keys()) { const r = await lama.match(k), t = kunci(k.url); if (r && !await baru.match(t)) await baru.put(t, bersih(r)); }
    await caches.delete(n);
  }
  await self.clients.claim();
})()));
// halaman yang dibuka sebelum service worker aktif belum ikut tersimpan, jadi halamannya sendiri yang meminta
self.addEventListener('message', e => { const u = e.data && e.data.simpan; if (typeof u === 'string' && u.startsWith(self.registration.scope)) e.waitUntil(caches.open(NAMA).then(async c => { if (!await c.match(kunci(u))) { const r = await fetch(u); if (r.ok) await c.put(kunci(u), bersih(r)); } }).catch(() => {})); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), huruf = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (e.request.method !== 'GET' || u.pathname.endsWith('.pdf') || (u.origin !== location.origin && !huruf)) return;
  const simpan = r => { if (r.ok || r.type === 'opaque') { const s = bersih(r.clone()), k = huruf ? e.request : kunci(e.request.url); e.waitUntil(caches.open(NAMA).then(c => c.put(k, s))); } return r; };
  if (huruf) e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(simpan)));
  else e.respondWith(fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }).then(r => { simpan(r); return r.redirected && e.request.mode === 'navigate' ? Response.redirect(r.url) : r; }).catch(() => caches.match(kunci(e.request.url)).then(r => r || (e.request.mode === 'navigate' ? caches.match('./') : Response.error()))));
});
