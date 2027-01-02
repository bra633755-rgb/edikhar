const C='edikhar-v26';
const FILES=['./','index.html','manifest.json','icon2-192.png','icon2-512.png'];
const LIBS=['https://cdn.tailwindcss.com/3.4.17','https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js','https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(async c=>{await c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})));for(const u of LIBS)await c.put(u,await fetch(u,{mode:'no-cors'}))}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 const save=r=>{const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy));return r};
 if(new URL(e.request.url).origin===location.origin)e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>r.ok?save(r):r).catch(()=>caches.match(e.request)));
 else e.respondWith(caches.match(e.request).then(h=>h||fetch(e.request).then(save)))});
