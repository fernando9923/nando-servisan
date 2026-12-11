const C='nt-v3',F=['./','index.html','sales.js','admin.js','vendor.js','manifest.webmanifest','icon-192.png','icon-512.png'],QR='cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
/* file aplikasi + library QR di-cache; panggilan ke Apps Script tidak pernah disentuh */
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(u.origin!==location.origin&&r.url.indexOf(QR)<0)return;
 e.respondWith(caches.match(r).then(h=>{const n=fetch(r).then(x=>{if(x.ok||x.type==='opaque')caches.open(C).then(c=>c.put(r,x.clone()));return x}).catch(()=>h);return h||n}))});
