const CACHE='anima-mundi-v13';
const FILES=["./", "index.html", "manifest.webmanifest", "icons/favicon.png", "icons/maskable-512.png", "icons/maskable-192.png", "icons/icon-192.png", "icons/apple-touch-icon.png", "icons/icon-512.png", "img/anteprima.jpg", "img/albero.jpg", "img/sfera.jpg", "img/falce.jpg", "img/monte.jpg", "img/notte.jpg", "img/bosco.jpg", "img/rami.jpg", "img/oracolo.jpg", "img/sentiero.jpg", "img/elena.jpg", "img/piena.jpg", "img/oracolo2.jpg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.pathname.endsWith('.mp3'))return;
 if(r.mode==='navigate'||u.pathname.endsWith('.html')||u.pathname.endsWith('/')){e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));return}
 e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok&&(u.origin===location.origin||u.hostname.includes('jsdelivr')||u.hostname.includes('shopify')||u.hostname.includes('piumarosa'))){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res}).catch(()=>m)))});

self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){d={body:e.data?e.data.text():''}}
 try{self.navigator.setAppBadge&&self.navigator.setAppBadge(1)}catch(x){}
 e.waitUntil(self.registration.showNotification(d.title||'Anima Mundi 🌙',{body:d.body||'',icon:'icons/icon-192.png',badge:'icons/favicon.png',data:{url:d.url||'./'},tag:d.tag||undefined}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL((e.notification.data&&e.notification.data.url)||'./',self.registration.scope).href;
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{for(const c of L){if('focus' in c&&c.url.startsWith(self.registration.scope)){c.navigate(u);return c.focus()}}return clients.openWindow(u)}))});
