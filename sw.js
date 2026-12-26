// Bewaart de app op je toestel, zodat hij ook zonder internet opent
const C='dagroutine-2',F=['./','inter.woff2','manifest.webmanifest','icoon-180.png','icoon-192.png','icoon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('dagroutine-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const t=new URL(e.request.url).searchParams.has('t');
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok&&!t){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))))});
