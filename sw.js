// Vorkochen Web-App: App-Dateien offline verfügbar (Version 3.17 (38))
const C='schreikoch-3.17-38-mxkcpspl';
const FILES=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","icon-maskable.png","apple-touch-icon.png","fonts/bricolage-700.woff2","fonts/bricolage-800.woff2","fonts/figtree-400.woff2","fonts/figtree-500.woff2","fonts/figtree-600.woff2","fonts/figtree-700.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin) return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
