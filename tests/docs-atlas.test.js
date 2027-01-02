import test from 'node:test';
import assert from 'node:assert/strict';
import {atlas,filterAtlas,resources} from '../docs/atlas-data.js';
import {regions} from '../src/data.js?v=0.8.4';
import {localities} from '../src/exploration-data.js?v=0.8.4';
import {worldPopulation} from '../src/society.js?v=0.8.4';
test('atlas covers source regions and sites without duplicated IDs',()=>{const rows=atlas(),sites=rows.flatMap(r=>r.sites);assert.equal(rows.length,regions.length);assert.equal(sites.length,localities.length);assert.equal(new Set(sites.map(s=>s.id)).size,sites.length);assert.equal(rows.reduce((n,r)=>n+r.population,0),worldPopulation());for(const r of rows){assert.ok(r.guardian.name);for(const s of r.sites){assert.ok(resources[s.resource]);assert.equal(s.fauna.length,s.pool.length);}}});
test('atlas filters accents, resources and population order without mutating input',()=>{const rows=atlas(),before=rows.map(r=>r.id);assert.ok(filterAtlas(rows,{query:'grama'}).some(r=>r.id==='grama'));assert.ok(filterAtlas(rows,{resource:'herbs'}).every(r=>r.sites.some(s=>s.resource==='herbs')));const sorted=filterAtlas(rows,{sort:'population'});assert.ok(sorted.every((r,i)=>!i||sorted[i-1].population>=r.population));assert.deepEqual(rows.map(r=>r.id),before);assert.equal(filterAtlas(rows,{query:'__not_found__'}).length,0);});
