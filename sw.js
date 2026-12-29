/* Burkindi 2.0 — version d'essai en ligne (/burkindi-essai/) : fonctionnement hors ligne. Point 469 (essai 4).
   Propre à ce dossier : il ne touche pas au site de la 1.13 (/burkindi-web/), qui a son propre service worker.
   Réseau d'abord pour la page (la nouvelle version arrive dès qu'internet est là), sinon la copie gardée. */
const VERSION="2.0.0-essai12";
const CACHE="burkindi2-essai-"+VERSION;
const FICHIERS=["./","index.html","manifest.webmanifest","icone-192.png","icone-512.png","icone-masquable-512.png","icone-apple-180.png"];
self.addEventListener("install",e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FICHIERS.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())); });
self.addEventListener("activate",e=>{ e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.indexOf("burkindi2-essai-")===0&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener("fetch",e=>{ const r=e.request; if(r.method!=="GET"||new URL(r.url).origin!==location.origin) return;
  e.respondWith(fetch(r).then(x=>{ if(x&&x.ok){ const y=x.clone(); caches.open(CACHE).then(c=>c.put(r,y)); } return x; }).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match("index.html")))); });
self.addEventListener("message",e=>{ if(e.data==="VERSION"&&e.source) e.source.postMessage({version:VERSION}); });
