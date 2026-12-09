// Photomaton du CESAP : garde l'appli sur l'appareil pour qu'elle marche sans internet
const CACHE = "photomaton-1796842438";
const FICHIERS = ["./", "./index.html", "./manifest.webmanifest", "./icone-192.png", "./icone-512.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS))); self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("photomaton-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const enCache = await c.match(req, { ignoreSearch: true });
    const reseau = fetch(req).then((r) => { if (r.ok) c.put(req, r.clone()); return r; });
    if (enCache){ reseau.catch(() => {}); return enCache; }
    return reseau;
  }));
});
