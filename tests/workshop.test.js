import test from 'node:test';
import assert from 'node:assert/strict';
import {catalog} from '../oficina/catalog.js';
import {createArena,arenaTurn,intention} from '../oficina/combat.js';
import {families,makeMask,randomSeed} from '../oficina/visual.js';
test('source catalog retains missing stats and authorial status',()=>{assert.equal(catalog.length,15);assert.ok(catalog.some(x=>x.dnd&&!x.dw.pv));assert.ok(catalog.some(x=>!x.dnd&&x.dw?.pv));assert.ok(catalog.some(x=>!x.dnd&&!x.dw?.pv));assert.equal(new Set(catalog.map(x=>x.id)).size,15);});
test('seed and mask reproducible',()=>{for(const f of families)assert.equal(makeMask(f,true).length,288);const a=randomSeed('carcaca'),b=randomSeed('carcaca');assert.deepEqual(Array.from({length:20},a),Array.from({length:20},b));});
test('duel independent, guarding and mana, visible special on round 3',()=>{let s=createArena({name:'Cervo',tier:2,power:'drain',move:'Dreno'});const old=structuredClone(s);let n=arenaTurn(s,'curse',()=>.99);assert.deepEqual(s,old);assert.equal(n.hero.mana,5);n=arenaTurn(n,'guard',()=>.99);assert.equal(n.hero.mana,7);assert.equal(intention(n),'Dreno');n=arenaTurn(n,'bind',()=>.99);assert.ok(n.log.some(x=>x.includes('perdeu a ação')));});
test('vendored sprite generator emits transparent and occupied pixels',async()=>{
 const {readFileSync}=await import('node:fs'); const vm=await import('node:vm');
 const makeCanvas=()=>{const canvas={width:0,height:0};canvas.getContext=()=>({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData:(data)=>{canvas.image=data}});return canvas};
 const ctx=vm.createContext({window:{},document:{createElement:makeCanvas},Math});
 vm.runInContext(readFileSync(new URL('../oficina/vendor/pixel-sprite-generator.js',import.meta.url),'utf8'),ctx);
 const {Sprite,Mask}=ctx.window.psg;
 const mask=new Mask(makeMask('fera',true),12,24,true,false);
 const one=new Sprite(mask,{random:randomSeed('monster')}).canvas.image.data;
 const two=new Sprite(mask,{random:randomSeed('monster')}).canvas.image.data;
 assert.deepEqual(one,two);assert.ok(one.some((x,i)=>i%4===3&&x===0));assert.ok(one.some((x,i)=>i%4===3&&x===255));
});
import {expandedCatalog} from '../oficina/expanded-catalog.js';
import {anatomy,colors,parts,anatomyDefaults,generateVariants,visualConfig,renderAnatomy} from '../oficina/anatomia.js';
import {normalizeDraft,parseBundle,makeBundle,readyErrors} from '../oficina/library.js';
test('66 dual-system source proposals and unique IDs across 81 references',()=>{
 assert.equal(expandedCatalog.length,66);
 assert.ok(expandedCatalog.every(x=>x.dw&&x.dnd&&x.source&&x.status==='proposta — não canônica'));
 assert.equal(new Set([...catalog,...expandedCatalog].map(x=>x.id)).size,81);
});
test('anatomy options, seeded variations and valid custom palette',()=>{
 assert.equal(Object.keys(anatomy).length,33);assert.equal(Object.keys(colors).length,20);assert.equal(Object.keys(parts).length,6);
 const v={...anatomyDefaults('draco'),seed:'ossos',palette:'custom',custom:['#000000','#112233','#abcdef','#ffffff']};
 assert.deepEqual(visualConfig(v).custom,v.custom);
 assert.deepEqual(generateVariants(v),generateVariants(v));assert.equal(generateVariants(v).length,8);
});
test('library schema migration, export, import and readiness',()=>{
 const old=normalizeDraft({schema:1,sourceId:'old',name:'Corvo',family:'fera',horns:true,eyes:false});
 assert.equal(old.visual.anatomy,'abstrato');assert.equal(old.visual.legacyFamily,'fera');assert.equal(old.visual.crest,'horns');assert.equal(old.visual.eyes,'none');
 const a=normalizeDraft({schema:2,id:'u1',sourceId:'source',name:'Criatura',visual:anatomyDefaults('draco'),abilities:[{name:'Poder',power:12,effect:'veneno',element:'veneno'}],hp:88,sprite:'data:image/png;base64,AAAA'});assert.equal(a.abilities[0].power,12);assert.deepEqual(readyErrors(a),[]);const b=makeBundle([a]);assert.deepEqual(parseBundle(JSON.stringify(b)),[a]);assert.throws(()=>parseBundle({creatures:[a,a]}));assert.throws(()=>makeBundle([{...a,importData:'data:image/png;base64,AAAA',credits:''}]));
});
test('all authored anatomy presets draw onto a 48-pixel canvas with distinct raster geometry',()=>{
 const fingerprints=[];
 for(const key of Object.keys(anatomy).filter(x=>x!=='abstrato')){
  const pixels=new Uint32Array(48*48);let shade=0;const ctx={set fillStyle(x){shade=parseInt(x.slice(1),16)||1},fillRect(x,y,w,h){for(let yy=y;yy<y+h;yy++)for(let xx=x;xx<x+w;xx++)if(xx>=0&&xx<48&&yy>=0&&yy<48)pixels[yy*48+xx]=shade}};const canvas={getContext:()=>ctx};
  renderAnatomy(canvas,{...anatomyDefaults(key),seed:'test'});
  assert.ok(pixels.some(x=>x>0),key);fingerprints.push(Buffer.from(pixels.buffer).toString('base64'));
 }
 assert.equal(new Set(fingerprints).size,fingerprints.length);
});
test('arena uses editable game PV, defense and strength',()=>{const s=createArena({hp:88,defense:17,attributes:{FOR:24},tier:3});assert.equal(s.foe.hp,88);assert.equal(s.foe.armor,17);assert.equal(s.foe.attack,9);});
test('selected ability cost, cooldown, effect and damage are tested by the arena',()=>{
 let s=createArena({name:'Venenoso',hp:99,defense:12,power:'ability',move:'Veneno',attributes:{FOR:20},abilities:[{name:'Veneno',effect:'veneno',power:8,cost:3,cooldown:1}],resistances:['físico']});s=arenaTurn(s,'guard',()=>.99);assert.equal(intention(s),'Veneno');s=arenaTurn(s,'guard',()=>.99);assert.equal(s.foe.essence,7);assert.ok(s.log.some(x=>x.includes('Veneno')));assert.ok(s.hero.dotTurns>0);
});
