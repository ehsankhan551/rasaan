const V='cb-v11';
const SHELL=['/','/index.html','/app.html','/i18n.js','/i18n-ar.js','/manifest.webmanifest','/icons/icon-192.png','/icons/icon-512.png','/img/cover.webp',
 ...['b1','b2','b3','b4','b5','b6','f1','f2','f3','f4','f5'].map(k=>`/img/${k}.webp`)];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))};return res}).catch(()=>caches.match(r).then(m=>m||caches.match('/app.html'))));return}
 if(u.origin===location.origin&&!u.pathname.startsWith('/video/')){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})))}});
