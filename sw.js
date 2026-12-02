// Haber Editörü servis çalışanı: önce ağ, ağ yoksa son kayıtlı kopya.
// Yalnızca bu sitenin dosyalarını saklar; yapay zekâ API isteklerine dokunmaz.
const ONBELLEK = "haber-editoru-v1";
const DOSYALAR = ["./", "./index.html", "./persona.md", "./modeller.json", "./manifest.webmanifest", "./ikon-192.png", "./ikon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(ONBELLEK).then(c => c.addAll(DOSYALAR)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== ONBELLEK).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(r).then(yanit => {
      if (yanit.ok) { const k = yanit.clone(); caches.open(ONBELLEK).then(c => c.put(r, k)); }
      return yanit;
    }).catch(() => caches.match(r, { ignoreSearch: true }))
  );
});
