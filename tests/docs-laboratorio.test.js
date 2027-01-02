import test from 'node:test';
import assert from 'node:assert/strict';
import {combatScenario,bondCurve,creatures} from '../docs/laboratorio-data.js';
test('isolated combat scenario follows progression and injury',()=>{const a=combatScenario(),b=combatScenario({level:2}),c=combatScenario({health:0});assert.equal(a.level,1);assert.equal(b.xp,180);assert.equal(b.servant.FOR,a.servant.FOR+1);assert.equal(c.hit,0);assert.equal(c.servantVitals.hp,0);assert.ok(c.heal>0);assert.equal(a.heroVitals.hp,33);});
test('authority, gear and party limits',()=>{const a=combatScenario(),b=combatScenario({attrs:{CAR:100},altar:5,heroGear:{weapon:'knife'},count:5,crypt:4});assert.ok(b.bond>=a.bond);assert.equal(b.hero.FOR,3);assert.equal(b.active,5);assert.equal(combatScenario({count:5}).active,3);assert.ok(bondCurve({species:creatures[0].id}).every((x,i,a)=>!i||x.bond>=a[i-1].bond));assert.throws(()=>combatScenario({level:0}));});
