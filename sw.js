// Saves every file on first visit, then always answers from that copy. A new version waits until the game is closed.
const NAME='sky-efd93e6928',FILES=["./","index.html","manifest.webmanifest","fonts/fredoka-latin-variable.woff2","fonts/luckiest-guy-latin.woff2","sprites/ninja-platypus-atlas.png","icons/icon-192.png","icons/icon-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('sky-')&&n!==NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.open(NAME).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)));});
