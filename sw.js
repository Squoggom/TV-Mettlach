// Lädt sofort aus dem Speicher und holt neue Fassungen im Hintergrund (sichtbar beim nächsten Öffnen)
const C='laeufer-1',F=['./','index.html','engine.js','jersey.woff2','a4.woff2','a7.woff2','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('laeufer-')&&n!=C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||!r.url.startsWith(registration.scope))return;
  const neu=caches.open(C).then(c=>fetch(r.url,{cache:'no-cache'}).then(a=>{if(a.ok)return c.put(r,a.clone()).then(()=>a);return a}));
  e.waitUntil(neu.catch(()=>{}));
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(a=>a||neu))});
