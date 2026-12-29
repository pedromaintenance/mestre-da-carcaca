import test from 'node:test';
import assert from 'node:assert/strict';
import {act,fresh,migrate,validate,chance,questValue,missionStatus,conquered} from '../src/engine.js';
import {regions,creatures,domainMissions,quests} from '../src/data.js';
import {domainPaths,domainState,domainCost,tributeYield,domainChanceBonus,domainDeveloped,DOMAIN_MAX} from '../src/domains.js';
import {speciesState,collectionStats,servantProgress} from '../src/collection.js';
import {rewardSummary} from '../src/rewards.js';
const t=Date.UTC(2026,11,29,12),zero=()=>0;
const win=(s)=>{s=act(s,{type:'startBattle',id:'rato',ids:[]},t,zero);while(s.battle)s=act(s,{type:'strike',move:'spell'},t,zero);return s;};
const owned=()=>{const s=fixture(t);s.wins.vandar=3;s.progress.bosses.vandar=true;s.gold=5000;s.bones=200;return s;};
test('bestiary discovery survives retreat, battle victory, resurrection and JSON reload',()=>{
 let s=fixture(t);assert.equal(collectionStats(s).discovered,0);
 s=act(s,{type:'startBattle',id:'rato',ids:[]},t,zero);assert.equal(speciesState(s,'rato'),'seen');
 s=act(s,{type:'retreat'},t);assert.equal(speciesState(s,'rato'),'seen');
 s=win(s);assert.equal(speciesState(s,'rato'),'defeated');const before=s;
 const action={type:'raise',id:s.corpses[0].id};s=act(s,action,t);assert.equal(speciesState(s,'rato'),'raised');assert.equal(s.progress.raisedSpecies.rato,1);
 assert.ok(rewardSummary(before,s,action).milestones.some(m=>m.includes('Nova espécie reanimada')));
 s=migrate(JSON.parse(JSON.stringify(s)));assert.equal(s.progress.raisedSpecies.rato,1);assert.equal(collectionStats(s).raised,1);
 s=win(s);s.diamonds=1;s=act(s,{type:'raise',id:s.corpses[0].id},s.lastNow);assert.equal(s.progress.raisedSpecies.rato,2);assert.equal(collectionStats(s).raised,1);
});
test('legacy saves recover collection evidence and individual favorites remain persisted',()=>{
 const s=fixture(t);delete s.progress.seenSpecies;delete s.progress.raisedSpecies;delete s.domains;s.units=[{id:'u1',species:'lobo',xp:85},{id:'u2',species:'lobo',xp:0}];s.corpses=[{id:'c',species:'ogro'}];s.progress.defeated.esqueleto=2;
 let a=migrate(s);assert.equal(speciesState(a,'lobo'),'raised');assert.equal(speciesState(a,'ogro'),'defeated');assert.equal(speciesState(a,'esqueleto'),'defeated');assert.equal(a.progress.raisedSpecies.lobo,2);assert.equal(collectionStats(a).discovered,3);
 a=act(a,{type:'favorite',id:'u1'},t);assert.equal(a.units[0].favorite,true);assert.equal(a.units[1].favorite,false);
 assert.equal(migrate(JSON.parse(JSON.stringify(a))).units[0].favorite,true);
 assert.throws(()=>act(a,{type:'favorite',id:'missing'},t));assert.ok(validate(a));assert.deepEqual(servantProgress(a.units[0]),{level:1,earned:85,needed:180,next:180});
});
test('hunts only reveal actual successful discoveries and do not count extra unique species',()=>{
 let a=fixture(t);const m='hunt:vandar:rato';a=act(a,{type:'mission',id:m,ids:['hero']},t,zero);assert.equal(speciesState(a,'rato'),'unknown');let x=a.missions[0];x.result='fracasso';a=act(a,{type:'claim',id:x.id},x.end);assert.equal(speciesState(a,'rato'),'unknown');
 a=act(a,{type:'mission',id:m,ids:['hero']},a.lastNow,zero);x=a.missions.at(-1);a=act(a,{type:'claim',id:x.id},x.end);assert.equal(speciesState(a,'rato'),'defeated');assert.equal(collectionStats(a).discovered,1);
});
test('territorial specialization demands conquest, actual resources, fixed path and bounded levels',()=>{
 let s=fixture(t);assert.throws(()=>act(s,{type:'developDomain',id:'vandar',path:'watch'},t));
 s=owned();assert.throws(()=>act(s,{type:'developDomain',id:'vandar',path:'bad'},t));const before=s,cost=domainCost(s,'vandar');
 s=act(s,{type:'developDomain',id:'vandar',path:'coffer'},t);
 assert.deepEqual(domainState(s,'vandar'),{path:'coffer',level:1});assert.equal(s.gold,before.gold-cost.gold);assert.equal(s.bones,before.bones-cost.bones);
 assert.equal(domainDeveloped(s),1);assert.equal(rewardSummary(before,s,{type:'developDomain',id:'vandar'}).title,'Domínio estabelecido!');
 assert.throws(()=>act(s,{type:'developDomain',id:'vandar',path:'watch'},t));assert.throws(()=>act({...s,gold:0},{type:'developDomain',id:'vandar',path:'coffer'},t));
 for(let i=1;i<DOMAIN_MAX;i++)s=act(s,{type:'developDomain',id:'vandar',path:'coffer'},t);
 assert.equal(domainState(s,'vandar').level,3);assert.equal(domainCost(s,'vandar'),null);assert.throws(()=>act(s,{type:'developDomain',id:'vandar',path:'coffer'},t));
 assert.deepEqual(domainState(migrate(JSON.parse(JSON.stringify(s))),'vandar'),{path:'coffer',level:3});assert.equal(questValue(s,quests.find(q=>q.id==='develop1')),1);
});
test('tribal infrastructure gives only the advertised tribute increment and daily collection is once',()=>{
 const base=owned();assert.deepEqual(tributeYield(base,'vandar'),{gold:45,bones:3});
 for(const path of ['coffer','ossuary','watch']){let s=act(base,{type:'developDomain',id:'vandar',path},t);const y=tributeYield(s,'vandar'),g=s.gold,b=s.bones,before=s;
  assert.deepEqual(y,path==='coffer'?{gold:54,bones:3}:path==='ossuary'?{gold:45,bones:5}:{gold:45,bones:3});
  s=act(s,{type:'tribute',id:'vandar'},t);assert.equal(s.gold-g,y.gold);assert.equal(s.bones-b,y.bones);assert.throws(()=>act(s,{type:'tribute',id:'vandar'},t));
  assert.equal(rewardSummary(before,s,{type:'tribute',id:'vandar'}).items.find(i=>i.key==='gold').amount,y.gold);
  assert.doesNotThrow(()=>act(s,{type:'tribute',id:'vandar'},t+86400000));
 }
});
test('watch specialization adds regional probability points, not global or uncapped strength',()=>{
 const s=owned(),m=domainMissions.find(m=>m.region==='vandar'),other=domainMissions.find(m=>m.region==='rio');
 const before=chance(s,m,['hero']),a=act(s,{type:'developDomain',id:'vandar',path:'watch'},t);
 assert.ok(Math.abs(chance(a,m,['hero'])-before-.04)<1e-9);assert.equal(chance(a,other,['hero']),chance(s,other,['hero']));
 assert.equal(domainChanceBonus(a,'rio'),0);a.avatar.xp.FOR=1e8;a.avatar.xp.SAB=1e8;a.avatar.xp.DES=1e8;assert.equal(chance(a,m,['hero']),.95);
});
test('every region has a daily upkeep order, conquest gate, one dispatch per day and no duplicate active order',()=>{
 assert.equal(domainMissions.length,regions.length);const m=domainMissions.find(m=>m.region==='vandar');assert.equal(missionStatus(fixture(t),m,t),'conquest');
 let s=owned();assert.equal(missionStatus(s,m,t),'open');s=act(s,{type:'mission',id:m.id,ids:['hero']},t,zero);const order=s.missions[0];assert.equal(missionStatus(s,m,t),'active');
 assert.throws(()=>act(s,{type:'mission',id:m.id,ids:['hero']},t));assert.throws(()=>act(s,{type:'claim',id:order.id},order.end-1));
 const before=s;s=act(s,{type:'claim',id:order.id},order.end);assert.equal(s.progress.domainOrders,1);assert.equal(missionStatus(s,m,order.end),'daily');assert.ok(rewardSummary(before,s,{type:'claim',id:order.id}).milestones.includes('Ordem de domínio concluída'));
 assert.throws(()=>act(s,{type:'mission',id:m.id,ids:['hero']},order.end));assert.equal(missionStatus(s,m,t+86400000),'open');
 s=act(s,{type:'mission',id:m.id,ids:['hero']},t+86400000,zero);const order2=s.missions.at(-1);order2.result='fracasso';s=act(s,{type:'claim',id:order2.id},order2.end);assert.equal(s.progress.domainOrders,1);
});
test('collection categories, paths and unlock rules remain complete, all supported by UI',async()=>{
 assert.equal(domainPaths.length,3);assert.equal(domainMissions.every(m=>m.domain&&m.duration>=1800),true);
 const s=fixture(t);assert.equal(collectionStats(s).unknown,creatures.length);assert.equal(conquered(s,'vandar'),false);
 const fs=await import('node:fs');const ui=fs.readFileSync(new URL('../src/app.js',import.meta.url),'utf8');
 for(const action of ['domainDetail','domainPath','developDomain','speciesDetail','unitDetail','armyFilter'])assert.ok(ui.includes(action));
});

function fixture(t){const s=fresh(t);s.region='vandar';s.legacyAccess=['vandar'];for(const k of Object.keys(s.avatar.xp))s.avatar.xp[k]=1600;return s;}
