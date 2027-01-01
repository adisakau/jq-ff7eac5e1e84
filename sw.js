const C="jq22",F=["./","index.html","missions.js","photos.js","rides.js","rest.js","manifest.json","https://unpkg.com/leaflet@1.9.4/dist/leaflet.js","https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)));});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=="jq-media").map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// App files: network first (so updates arrive), cache as fallback. Photos/map tiles: cache first.
self.addEventListener("fetch",e=>{const u=e.request.url;
 if(e.request.method!=="GET")return;
 const media=e.request.destination==="image"||/wikimedia\.org|tile\.openstreetmap\.org/.test(u);
 if(media){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(x=>{const y=x.clone();caches.open("jq-media").then(c=>c.put(e.request,y));return x})));return;}
 e.respondWith(fetch(e.request,{cache:"no-cache"}).then(x=>{const y=x.clone();caches.open(C).then(c=>c.put(e.request,y));return x}).catch(()=>caches.match(e.request)));});
