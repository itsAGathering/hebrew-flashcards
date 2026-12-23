// Offline support. Pages, code and words: newest from the network, saved copy if offline or slow.
// Recordings, fonts and icons never change, so the saved copy is used first.
const CACHE = "app-v1", MEDIA = "media-v1";
const SHELL = ["./","style.css","boot.js","app.js","manifest.webmanifest","icons/icon-180.png","icons/icon-192.png",
  "words/bereishit.json","words/gemara.json","words/hebrew.json","words/tefilah.json","words/yeshivish.json",
  "fonts/frank-ruhl-libre-hebrew-400.woff2","fonts/frank-ruhl-libre-hebrew-500.woff2","fonts/frank-ruhl-libre-hebrew-700.woff2","fonts/frank-ruhl-libre-latin-500.woff2",
  "fonts/source-sans-3-latin-400.woff2","fonts/source-sans-3-latin-600.woff2","fonts/source-sans-3-latin-700.woff2"];
const isMedia = u => /\/(audio|fonts|icons)\//.test(u.pathname);
self.addEventListener("install", e => e.waitUntil((async()=>{
  const c = await caches.open(CACHE), m = await caches.open(MEDIA);
  await Promise.all(SHELL.map(async p => { const u = new URL(p, self.registration.scope); await (isMedia(u)?m:c).add(new Request(u, {cache:"no-cache"})); }));
  await self.skipWaiting();
})()));
self.addEventListener("activate", e => e.waitUntil((async()=>{
  for(const k of await caches.keys()) if(![CACHE,MEDIA].includes(k)) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if(e.request.method!=="GET" || u.origin!==location.origin || !u.href.startsWith(self.registration.scope)) return;
  const key = e.request.mode==="navigate" ? self.registration.scope : u.origin+u.pathname;
  if(isMedia(u)){
    e.respondWith((async()=>{
      const c = await caches.open(MEDIA), hit = await c.match(key); if(hit) return hit;
      const r = await fetch(key); if(r.ok) await c.put(key, r.clone()); return r;
    })()); return;
  }
  const net = (async()=>{ const c = await caches.open(CACHE), r = await fetch(key, {cache:"no-cache"}); if(r.ok) await c.put(key, r.clone()); return r; })();
  e.waitUntil(net.catch(()=>{}));
  e.respondWith((async()=>{
    const hit = await (await caches.open(CACHE)).match(key);
    if(!hit) return net;
    const slow = new Promise(ok => setTimeout(()=>ok(hit), 3000));
    return Promise.race([net.then(r => r.ok ? r : hit, () => hit), slow]);
  })());
});
