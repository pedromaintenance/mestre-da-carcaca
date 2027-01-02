import test from 'node:test';
import assert from 'node:assert/strict';
import {almanac,filterAlmanac,coverage} from '../docs/almanaque-data.js';
import {missions,quests} from '../src/data.js?v=0.8.4';
import {microEvents} from '../src/exploration-data.js?v=0.8.4';
import {games} from '../src/minigames.js?v=0.8.4';
test('almanac covers source catalogs and approaches',()=>{const a=almanac();for(const [rows,source] of [[a.events,microEvents],[a.missions,missions],[a.games,games],[a.quests,quests]]){assert.deepEqual(rows.map(r=>r.id),source.map(r=>r.id));assert.equal(new Set(rows.map(r=>r.id)).size,rows.length);}assert.equal(a.events.reduce((n,e)=>n+e.options.length,0),microEvents.reduce((n,e)=>n+e.options.length,0));assert.ok(a.events.every(e=>e.siteName&&e.options.every(o=>o.rewardName)));});
test('almanac filters and coverage preserve source counts',()=>{const a=almanac();assert.ok(filterAlmanac(a.events,{region:'grama'}).length);assert.ok(filterAlmanac(a.events,{attr:'INT'}).every(e=>e.attrs.includes('INT')));assert.equal(filterAlmanac(a.quests,{query:'__not_found__'}).length,0);for(const rows of Object.values(a)){const c=coverage(rows);assert.equal(c.global+c.regions.reduce((n,r)=>n+r.count,0),rows.length);}});
