// newest version when online, last good copy when not
const C='reef-2',F=['./','index.html','manifest.webmanifest','nunito.woff2','pixelify.woff2','blackice-180.png','blackice-192.png','blackice-32.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('version.json'))return;
 // a track's name changes when the track does, so the saved copy is always right
 if(/\/music-[\w-]+\.mp3$/.test(u.pathname))return e.respondWith(caches.match(u.pathname).then(r=>r||fetch(u.pathname).then(r=>{if(r.status===200){const k=r.clone(),b=u.pathname.replace(/-\w+\.mp3$/,'-');caches.open(C).then(async c=>{for(const q of await c.keys())if(new URL(q.url).pathname.startsWith(b))await c.delete(q);await c.put(u.pathname,k)})}return r})));
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))))});
