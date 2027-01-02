import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import Ajv2020 from 'ajv/dist/2020.js';
import {fresh,act,validate,migrate} from '../src/engine.js';
const read=n=>JSON.parse(readFileSync(new URL('../docs/'+n+'.schema.json',import.meta.url),'utf8'));
const ajv=new Ajv2020({allErrors:true,strict:true,allowUnionTypes:true});
const save=ajv.compile(read('save-v1')),avatar=ajv.compile(read('avatar-v1')),binding=ajv.compile(read('map-binding-v1'));
const check=(fn,v)=>assert.ok(fn(v),JSON.stringify(fn.errors));
const g=fresh(0);
for(const s of [g,act(g,{type:'worldTick'},3600000,()=>.5)]){const round=JSON.parse(JSON.stringify(s));check(save,round);check(avatar,round.avatar);assert.ok(validate(round));}
const legacy=structuredClone(g);delete legacy.society;delete legacy.industry;delete legacy.logistics;const migrated=migrate(legacy);check(save,migrated);assert.ok(validate(migrated));
const invalid=structuredClone(g);invalid.gold=-1;assert.equal(save(invalid),false);assert.equal(validate(invalid),false);
const unknown=structuredClone(g);unknown.region='invalid-region';check(save,unknown);assert.equal(validate(unknown),false);
assert.equal(avatar({...g.avatar,xpPerLevel:0}),false);
const m={schema:'carcaca.map-binding.v1',mapId:'demo',revision:'1',siteId:'synthetic',spawnEventId:'spawn',anchors:{'synthetic:anchor:market':'market'},residents:{'synthetic:resident:0':{charset:'demo',slot:7}}};
check(binding,m);assert.equal(binding({...m,residents:{a:{charset:'demo',slot:8}}}),false);assert.equal(binding({...m,reward:100}),false);
console.log('Three JSON Schemas compiled; positive, negative and synthetic migration cases passed.');
