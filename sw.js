const C='nt-v7',F=['./','index.html','common.js','user.js','admin.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
/* file aplikasi + library CDN (Bootstrap, ikon, QR) di-cache supaya jalan offline; panggilan ke Apps Script tidak pernah disentuh */
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(u.origin!==location.origin&&u.hostname!=='cdn.jsdelivr.net')return;
 e.respondWith(caches.match(r).then(h=>{const n=fetch(r).then(x=>{if(x.ok||x.type==='opaque')caches.open(C).then(c=>c.put(r,x.clone()));return x}).catch(()=>h);return h||n}))});
