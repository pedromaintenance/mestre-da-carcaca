import test from 'node:test';
import assert from 'node:assert/strict';
import {economy,filterEconomy,scaleCost} from '../docs/economia-data.js';
import {gear} from '../src/balance.js?v=0.8.4';
import {recipes} from '../src/industry.js?v=0.8.4';
import {defenseCost,warehouseCost} from '../src/territory.js?v=0.8.4';
test('economic catalog covers gear and recipes with exact costs',()=>{const rows=economy();assert.equal(new Set(rows.map(r=>r.id)).size,rows.length);assert.equal(rows.filter(r=>r.category==='Arsenal').length,gear.length);assert.equal(rows.filter(r=>r.category==='Receitas').length,recipes.length);for(const r of recipes){const x=rows.find(x=>x.id==='Receitas:'+r.id);assert.equal(x.cost.gold,r.gold);for(const [k,v] of Object.entries(r.refined))assert.equal(x.cost['r:'+k],v);}assert.deepEqual(scaleCost({gold:3,wood:3},100),{gold:300,wood:300});assert.throws(()=>scaleCost({},101));});
test('territory costs and crypt levels are derived from engine',()=>{const rows=economy(9);assert.deepEqual(rows.find(x=>x.id==='Assentamentos:defense').cost,defenseCost({defense:9}));assert.deepEqual(rows.find(x=>x.id==='Assentamentos:warehouse').cost,warehouseCost({warehouse:9}));assert.equal(rows.filter(x=>x.category==='Cripta').reduce((n,x)=>n+x.levels.length,0),19);assert.ok(filterEconomy(rows,{query:'lamina'}).some(x=>x.id==='Arsenal:boneblade'));assert.throws(()=>economy(10));});
