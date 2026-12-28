const PREFIX="pppchin15-";
const CACHE="pppchin15-v6.21";
const ASSETS=["./","./index.html","./manifest.webmanifest?v=3","./icon-192-v3.svg","./icon-512-v3.svg","./apple-touch-icon-v3.svg","./img/fruit-tray.jpg","./img/chicken-guide.jpg","./img/fire-tile.jpg","./img/cards-date.jpg","./img/tea-ring.jpg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)));self.skipWaiting();});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r;}).catch(()=>caches.match(e.request)));
});
