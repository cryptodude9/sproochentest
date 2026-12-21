// Offline cache: everything the app needs is stored on first visit.
const V='sproochentest-v2';
const FILES=["./", "index.html", "manifest.webmanifest", "js/app.js", "js/audio-map.js", "js/data-lessons.js", "js/data-listen.js", "js/data-speak.js", "js/scenes.js", "snd/p0.mp3", "snd/p1.mp3", "snd/p2.mp3", "snd/p3.mp3", "snd/p4.mp3", "snd/p5.mp3", "snd/p6.mp3", "snd/p7.mp3", "fonts/baloo-2-latin-600-normal.woff2", "fonts/baloo-2-latin-800-normal.woff2", "fonts/nunito-latin-400-normal.woff2", "fonts/nunito-latin-600-normal.woff2", "fonts/nunito-latin-800-normal.woff2", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(e.request,c))}return res}).catch(()=>caches.match('index.html'))))});
