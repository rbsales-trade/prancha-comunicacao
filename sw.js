// Guarda a app no tablet para funcionar sem internet.
// Ao mudar algum ficheiro, aumente VERSAO para os tablets receberem a atualização.
const VERSAO='prancha-v1';
const FICHEIROS=['./','index.html','app.css','icons.js','app.js','guide.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/icon-180.png'];

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(VERSAO).then(c=>c.addAll(FICHEIROS)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSAO).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  // letra (Google Fonts): usa a cópia guardada e atualiza em segundo plano
  if(/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)){
    e.respondWith(caches.open(VERSAO).then(async c=>{
      const hit=await c.match(req);
      const net=fetch(req).then(r=>{c.put(req,r.clone());return r}).catch(()=>hit);
      return hit||net;
    }));
    return;
  }
  if(url.origin!==location.origin)return;
  // ficheiros da app: rede primeiro (para receber atualizações), cópia guardada sem internet
  e.respondWith(fetch(req).then(r=>{const cp=r.clone();caches.open(VERSAO).then(c=>c.put(req,cp));return r}).catch(()=>caches.match(req,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
