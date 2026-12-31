const CACHE='mestre-carcaca-v0.8.1-mundo';
const FILES=['./','./index.html','./style.css?v=0.8.1','./manifest.webmanifest','./icon-192.png','./icon-512.png','./src/app.js?v=0.8.1','./src/professions.js?v=0.8.1','./src/management.js?v=0.8.1','./src/industry.js?v=0.8.1','./src/logistics.js?v=0.8.1','./src/society.js?v=0.8.1','./src/exploration.js?v=0.8.1','./src/exploration-data.js?v=0.8.1','./src/layout.js?v=0.8.1','./src/cloud-save.js?v=0.8.1','./src/training.js?v=0.8.1','./src/rewards.js?v=0.8.1','./src/party.js?v=0.8.1','./src/domains.js?v=0.8.1','./src/collection.js?v=0.8.1','./src/contracts.js?v=0.8.1','./src/data.js?v=0.8.1','./src/minigames.js?v=0.8.1','./src/engine.js?v=0.8.1','./src/mission-generator.js?v=0.8.1','./src/rituals.js?v=0.8.1','./src/chronicle.js?v=0.8.1','./src/objective-catalog.js?v=0.8.1','./src/balance.js?v=0.8.1','./src/territory.js?v=0.8.1','./src/storage.js?v=0.8.1','./src/sync.js?v=0.8.1','./oficina/','./oficina/index.html','./oficina/jogar.html','./oficina/style.css','./oficina/app.js','./oficina/catalog.js','./oficina/combat.js','./oficina/visual.js','./oficina/vendor/pixel-sprite-generator.js','./oficina/vendor/LICENSE.txt','./oficina/anatomia.js','./oficina/library.js','./oficina/expanded-catalog.js','./oficina/bestiario/ciclo131.js','./oficina/bestiario/ciclo132.js','./oficina/bestiario/ciclo133.js','./oficina/bestiario/ciclo134.js','./oficina/bestiario/ciclo135.js','./oficina/bestiario/ciclo136.js','./oficina/bestiario/ciclo137.js','./oficina/bestiario/ciclo138.js','./oficina/bestiario/ciclo139.js','./oficina/bestiario/ciclo140.js','./oficina/bestiario/ciclo141.js'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 // Force a fresh network response for every build; retain canonical URL keys for offline requests.
 const responses=await Promise.all(FILES.map(async path=>{
  const key=new URL(path,self.registration.scope),url=new URL(key);url.searchParams.set('__mc_build',CACHE);
  const res=await fetch(url.href,{cache:'reload'});if(!res.ok)throw Error('Precache '+path+': '+res.status);return [key.href,res];
 }));
 await Promise.all(responses.map(([key,res])=>cache.put(key,res)));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('mestre-carcaca-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin||!e.request.url.startsWith(self.registration.scope))return;
 const root=new URL(self.registration.scope);
 // Keep the document and its modules in the same cache generation, including ?teste=1.
 e.respondWith(caches.open(CACHE).then(async c=>{
  if(e.request.mode==='navigate'&&(u.pathname===root.pathname||u.pathname===root.pathname+'index.html'))return (await c.match('./index.html'))||fetch(e.request);
  if(e.request.mode==='navigate'&&u.pathname===root.pathname+'oficina/jogar.html')return (await c.match('./oficina/jogar.html'))||fetch(e.request);
  const hit=await c.match(e.request);if(hit)return hit;
  try{return await fetch(e.request);}catch{if(e.request.mode==='navigate'&&u.pathname.startsWith(root.pathname+'oficina'))return (await c.match('./oficina/index.html'))||Response.error();return e.request.mode==='navigate'?(await c.match('./index.html'))||Response.error():Response.error();}
 }));
});
