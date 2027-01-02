import test from 'node:test';
import assert from 'node:assert/strict';
import {ATTR,bestiary,filterBestiary} from '../docs/bestiario-data.js';
import {creatures,regions} from '../src/data.js?v=0.8.4';
import {localities} from '../src/exploration-data.js?v=0.8.4';
test('bestiary preserves all creatures, attributes and encounter references',()=>{const rows=bestiary();assert.equal(rows.length,creatures.length);assert.equal(new Set(rows.map(c=>c.id)).size,rows.length);assert.equal(rows.filter(c=>c.boss).length,regions.length);for(const c of rows){assert.ok(c.profileInfo.name&&c.servantPower.name);assert.equal(c.attributeTotal,ATTR.reduce((n,k)=>n+c.stats[k],0));assert.deepEqual(c.sites.map(s=>s.id),localities.filter(s=>s.pool.includes(c.id)).map(s=>s.id));}});
test('bestiary filters and sorts without mutating catalog',()=>{const rows=bestiary(),before=rows.map(c=>c.id);assert.ok(filterBestiary(rows,{query:'lobo'}).some(c=>c.id==='lobo'));assert.ok(filterBestiary(rows,{category:'boss'}).every(c=>c.boss));assert.ok(filterBestiary(rows,{region:'grama',threat:'1'}).every(c=>c.region==='grama'&&c.threat===1));const sorted=filterBestiary(rows,{sort:'hp'});assert.ok(sorted.every((c,i)=>!i||sorted[i-1].hp>=c.hp));assert.deepEqual(rows.map(c=>c.id),before);});
