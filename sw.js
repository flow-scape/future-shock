// Always try the network first, so updates show up; fall back to the saved copy offline.
const C='future-shock-v1',CORE=['./','index.html','style.css','store.js','library.js','reader.js','articles.json','manifest.webmanifest'];
const keepArticles=async c=>{const r=await fetch('articles.json',{cache:'no-cache'});const l=await r.json();await Promise.all(l.flatMap(a=>a.files).map(f=>c.add(f).catch(()=>{})))};
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(async c=>{await c.addAll(CORE);await keepArticles(c).catch(()=>{})}))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==C&&k.startsWith('future-shock'))await caches.delete(k);await clients.claim()})()));
self.addEventListener('message',e=>{if(e.data==='refresh')e.waitUntil(caches.open(C).then(keepArticles).catch(()=>{}))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(C);try{const n=await fetch(r.url,{cache:'no-cache'});if(n.ok)c.put(r.url.split(/[?#]/)[0],n.clone());return n}catch(x){return await c.match(r.url.split(/[?#]/)[0])||Response.error()}})())});
