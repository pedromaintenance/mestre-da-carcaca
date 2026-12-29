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
