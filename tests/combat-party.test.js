import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,migrate,validate,act,combatReadyParty,capacity,busy} from '../src/engine.js';
import {rankCandidates} from '../src/party.js';
import {syncProfile} from '../src/cloud-save.js';
const t=1798530000000,zero=()=>0;
const roster=()=>{const s=fixture(t);s.playerId='sandbox';s.gold=500;s.bones=10;s.units=[{id:'rat',species:'rato',xp:0},{id:'wolf',species:'lobo',xp:0},{id:'ghost',species:'espectro',xp:0}];return s;};
const formation=['rat','wolf'];
test('combat preset persists through serialization, victories, retreat and travel',()=>{
 let s=roster();s=act(s,{type:'setCombatParty',ids:formation},t);
 assert.deepEqual(s.combatParty,formation);assert.equal(s.seq,1);
 s=migrate(JSON.parse(JSON.stringify(s)));assert.ok(validate(s));assert.deepEqual(combatReadyParty(s),formation);
 s=act(s,{type:'startBattle',id:'rato'},t,zero);assert.deepEqual(s.battle.unitIds,formation);
 s=act(s,{type:'retreat'},t,zero);assert.deepEqual(s.combatParty,formation);
 s=act(s,{type:'travel',id:'eldroth'},t,zero);assert.deepEqual(s.combatParty,formation);
 s=act(s,{type:'travel',id:'vandar'},t,zero);s=act(s,{type:'startBattle',id:'rato'},t,zero);
 for(let i=0;s.battle&&i<10;i++)s=act(s,{type:'strike',move:'attack'},t,zero);
 assert.equal(s.battle,null);assert.deepEqual(s.combatParty,formation);
});
test('missions and training temporarily skip members, then automatically restore them',()=>{
 let s=act(roster(),{type:'setCombatParty',ids:formation},t);
 s=act(s,{type:'mission',id:'ronda',ids:['rat']},t,zero);
 assert.ok(busy(s,'rat'));assert.deepEqual(s.combatParty,formation);assert.deepEqual(combatReadyParty(s),['wolf']);
 s=act(s,{type:'startBattle',id:'rato'},t,zero);assert.deepEqual(s.battle.unitIds,['wolf']);
 s=act(s,{type:'retreat'},t,zero);s=act(s,{type:'claim',id:s.missions[0].id},s.missions[0].end,zero);
 assert.deepEqual(combatReadyParty(s),formation);
 s=act(s,{type:'trainStart',id:'wolf',program:'exercise'},s.lastNow,zero);
 assert.deepEqual(s.combatParty,formation);assert.deepEqual(combatReadyParty(s),['rat']);
 s=act(s,{type:'trainClaim',id:s.training[0].id},s.training[0].end,zero);assert.deepEqual(combatReadyParty(s),formation);
});
test('busy units can be selected for later; only explicit changes alter formation',()=>{
 let s=roster();s=act(s,{type:'mission',id:'ronda',ids:['rat']},t,zero);
 const candidates=rankCandidates(s,{mode:'battle'});assert.equal(candidates.find(u=>u.id==='rat').occupied,true);
 assert.ok(!rankCandidates(s,{mode:'mission'}).some(u=>u.id==='rat'));
 s=act(s,{type:'setCombatParty',ids:['rat','ghost']},t,zero);assert.deepEqual(s.combatParty,['rat','ghost']);
 assert.deepEqual(combatReadyParty(s),['ghost']);
 s=act(s,{type:'setCombatParty',ids:[]},t,zero);assert.deepEqual(s.combatParty,[]);
 assert.throws(()=>act(s,{type:'setCombatParty',ids:['hero']},t),/inválida/);
 assert.throws(()=>act(s,{type:'setCombatParty',ids:['rat','rat']},t),/inválida/);
});
test('old saves migrate without changing progress; a battle already underway preserves its roster',()=>{
 let s=roster();delete s.combatParty;assert.ok(validate(s));assert.deepEqual(migrate(s).combatParty,[]);
 s=act(s,{type:'startBattle',id:'rato',ids:formation},t,zero);delete s.combatParty;assert.deepEqual(migrate(s).combatParty,formation);
 const old=roster();old.combatParty=['rat','removed','rat'];assert.deepEqual(migrate(old).combatParty,['rat']);
});
test('weakening the necromancer retains all healthy members, no command gate',()=>{
 let s=roster();s.units.push({id:'draco',species:'draco',xp:0});s.xp=1600;
 s=act(s,{type:'setCombatParty',ids:['draco','ghost','rat']},t,zero);s.xp=0;
 assert.equal(capacity(s),Infinity);assert.deepEqual(s.combatParty,['draco','ghost','rat']);
 const ready=combatReadyParty(s);assert.ok(ready.length===3);
 s=act(s,{type:'startBattle',id:'rato'},t,zero);assert.deepEqual(s.battle.unitIds,ready);assert.deepEqual(s.combatParty,['draco','ghost','rat']);
});
test('formation is part of the same cloud snapshot and survives a clean device pull',async()=>{
 const s=act(roster(),{type:'setCombatParty',ids:formation},t);
 const rec={game:s,rev:1,syncedSeq:s.seq-1,lastSync:t,pending:null};
 let remote=null;
 await syncProfile(rec,{request:async p=>{remote=structuredClone(p.game);return {rev:2,serverNow:t};},persist:async()=>{},validate,makeId:()=> 'unique-request-id',now:()=>t});
 assert.deepEqual(remote.combatParty,formation);
 const other={game:roster(),rev:1,syncedSeq:0,lastSync:t,pending:null};
 await syncProfile(other,{request:async()=>({rev:2,game:remote,serverNow:t}),persist:async()=>{},validate,makeId:()=> 'another-request-id',now:()=>t});
 assert.deepEqual(other.game.combatParty,formation);
});

function fixture(t){const s=fresh(t);s.region='vandar';s.legacyAccess=['vandar'];for(const k of Object.keys(s.avatar.xp))s.avatar.xp[k]=1600;return s;}
