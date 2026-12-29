import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const source=fs.readFileSync(new URL('../sw.js',import.meta.url),'utf8');
test('PWA precache obtains fresh versioned responses, retains canonical URLs and supports sandbox offline',async()=>{
 const scope='https://example.test/mestre-da-carcaca/',cached=new Map(),requested=[],listeners={};let activated=false;
 const norm=k=>new URL(typeof k==='string'?k:k.url,scope).href;
 const cache={put:async(k,v)=>cached.set(norm(k),v),match:async k=>cached.get(norm(k))};
 const context=vm.createContext({URL,Response,Promise,Error,fetch:async(url,opts)=>{requested.push({url,opts});const path=new URL(url).pathname.replace('/mestre-da-carcaca/','');const local=new URL('../'+(path.endsWith('/')||!path?path+'index.html':path),import.meta.url);return new Response(fs.readFileSync(local),{status:200});},caches:{open:async()=>cache,keys:async()=>[],delete:async()=>{}},self:{registration:{scope},location:{origin:'https://example.test'},listeners,addEventListener:(k,v)=>{listeners[k]=v;},skipWaiting:async()=>{activated=true;},clients:{claim:async()=>{}}}});
 vm.runInContext(source,context);let pending;listeners.install({waitUntil:p=>{pending=p;}});await pending;assert.ok(activated);assert.equal(requested.length,46);assert.ok(requested.every(x=>x.opts.cache==='reload'&&x.url.includes('__mc_build=')));assert.ok(cached.has(scope+'src/app.js?v=0.2.10'));assert.ok(cached.has(scope+'src/exploration.js?v=0.2.10'));assert.ok(cached.has(scope+'src/exploration-data.js?v=0.2.10'));assert.ok(cached.has(scope+'src/layout.js?v=0.2.10'));assert.ok(cached.has(scope+'src/cloud-save.js?v=0.2.10'));assert.ok(cached.has(scope+'src/training.js?v=0.2.10'));assert.ok(cached.has(scope+'src/minigames.js?v=0.2.10'));assert.ok(cached.has(scope+'src/rewards.js?v=0.2.10'));assert.ok(cached.has(scope+'src/party.js?v=0.2.10'));assert.ok(cached.has(scope+'src/contracts.js?v=0.2.10'));assert.ok(cached.has(scope+'src/domains.js?v=0.2.10'));assert.ok(cached.has(scope+'src/collection.js?v=0.2.10'));assert.ok(![...cached.keys()].some(x=>x.includes('backend')));let result;listeners.fetch({request:{method:'GET',url:scope+'?teste=1',mode:'navigate'},respondWith:r=>{result=r;}});const html=await (await result).text();assert.match(html,/v0.2.10/);assert.match(html,/src\/app.js\?v=0.2.10/);
});
