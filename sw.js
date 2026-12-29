const CACHE='mestre-carcaca-v0.2.1';
const FILES=['./','./index.html','./style.css','./manifest.webmanifest','./icon-192.png','./icon-512.png','./src/app.js','./src/data.js','./src/minigames.js','./src/engine.js','./src/storage.js','./src/sync.js','./oficina/','./oficina/index.html','./oficina/style.css','./oficina/app.js','./oficina/catalog.js','./oficina/combat.js','./oficina/visual.js','./oficina/vendor/pixel-sprite-generator.js','./oficina/vendor/LICENSE.txt','./oficina/anatomia.js','./oficina/library.js','./oficina/expanded-catalog.js','./oficina/bestiario/ciclo131.js','./oficina/bestiario/ciclo132.js','./oficina/bestiario/ciclo133.js','./oficina/bestiario/ciclo134.js','./oficina/bestiario/ciclo135.js','./oficina/bestiario/ciclo136.js','./oficina/bestiario/ciclo137.js','./oficina/bestiario/ciclo138.js','./oficina/bestiario/ciclo139.js','./oficina/bestiario/ciclo140.js','./oficina/bestiario/ciclo141.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('mestre-carcaca-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin||!e.request.url.startsWith(self.registration.scope))return;
 const root=new URL(self.registration.scope);
 // Keep the document and its modules in the same cache generation, including ?teste=1.
 e.respondWith(caches.open(CACHE).then(async c=>{
  if(e.request.mode==='navigate'&&(u.pathname===root.pathname||u.pathname===root.pathname+'index.html'))return (await c.match('./index.html'))||fetch(e.request);
  const hit=await c.match(e.request);if(hit)return hit;
  try{return await fetch(e.request);}catch{if(e.request.mode==='navigate'&&u.pathname.startsWith(root.pathname+'oficina'))return (await c.match('./oficina/index.html'))||Response.error();return e.request.mode==='navigate'?(await c.match('./index.html'))||Response.error():Response.error();}
 }));
});
