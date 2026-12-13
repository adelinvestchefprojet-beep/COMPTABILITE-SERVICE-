/* Service worker – Gestionnaire Cité Port 2. Changer VERSION à chaque mise à jour de index.html. */
const VERSION='cp2-v3',CACHE=VERSION;
const LOCAL=['./','index.html','recu.js','manifest.webmanifest','icon-192.png','icon-512.png','logo.png'];
const CDN=['https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js','https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js','https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all([...LOCAL,...CDN].map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.hostname.endsWith('supabase.co'))return; /* données et connexion : jamais en cache */
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(CACHE).then(h=>h.put('index.html',c));return x}).catch(()=>caches.match('index.html').then(x=>x||caches.match('./'))));return}
 e.respondWith(caches.match(r).then(m=>{const net=fetch(r).then(x=>{if(x&&(x.ok||x.type==='opaque'))caches.open(CACHE).then(h=>h.put(r,x.clone()));return x}).catch(()=>m);return m||net}))});

