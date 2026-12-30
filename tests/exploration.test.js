import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,migrate,validate,act,stats,unitStats,combatReadyParty,busy} from '../src/engine.js';
import {regions,creatures,ATTR} from '../src/data.js';
import {localities,microEvents,regionSites,localityById,eventById,eventRewardLabels} from '../src/exploration-data.js';
import {currentSite,siteProgress,pendingEvents,eventOdds,eventPayout,drawExploration} from '../src/exploration.js';
import {rewardSummary} from '../src/rewards.js';
import {winField} from './field-helper.js';
import {dayKey} from '../src/minigames.js';
const t=1798500000000,zero=()=>0,high=()=>.99999;
const copy=s=>JSON.parse(JSON.stringify(s));
const visit=(s,id)=>act(s,{type:'visitSite',id},t);
const explore=(s,rng=zero)=>act(s,{type:'explore',id:currentSite(s).id},t,rng);
const leave=s=>act(s,{type:'exploreLeave',id:s.exploration.active.id},t);
let finalBefore,finalAction;
const choose=(s,id='1',rng=zero)=>{
 s=act(s,{type:'exploreChoice',id,encounter:s.exploration.active.id},t,rng);
 if(rng===high){finalBefore=s;finalAction={type:'gameAbandon'};return act(s,finalAction,t);}
 const r=winField(s,act,t,rng);finalBefore=r.before;finalAction=r.action;return r.s;
};
test('50 localities and NPCs, exactly 100 authored events, two choices each, all 20 regions and 154 species covered',()=>{
 assert.equal(localities.length,50);assert.equal(microEvents.length,100);assert.equal(new Set(localities.map(s=>s.id)).size,50);assert.equal(new Set(localities.map(s=>s.npc.name)).size,50);assert.equal(new Set(microEvents.map(e=>e.title)).size,100);
 for(const r of regions){const sites=regionSites(r.id);assert.ok(sites.length===2||sites.length===3);assert.deepEqual([...new Set(sites.flatMap(s=>s.pool))].sort(),[...r.enemies].sort());assert.ok(sites.some(s=>s.pool.includes(r.boss)));}
 for(const s of localities){assert.ok(s.name&&s.kind&&s.source&&s.npc.role&&s.npc.anatomy);assert.equal(s.events.length,2);assert.ok(s.pool.every(id=>creatures.some(c=>c.id===id)));assert.ok(s.events.every(id=>eventById(id).site===s.id));}
 for(const e of microEvents){assert.ok(e.title&&e.scene.length>35);assert.equal(e.options.length,2);assert.notEqual(e.options[0].label,e.options[1].label);for(const a of e.options){assert.ok(a.label&&a.success&&eventRewardLabels[a.reward]);assert.equal(a.attrs.length,2);assert.ok(a.attrs.every(k=>ATTR.includes(k)));}}
});
test('legacy save migrates without losing progress, selected locality is per macro-region, valid across serialization',()=>{
 let s=fixture(t);delete s.exploration;assert.ok(validate(s));s=migrate(s);assert.equal(currentSite(s).id,'vandar-bairros');s=visit(s,'vandar-criptas');assert.equal(currentSite(s).id,'vandar-criptas');assert.ok(validate(copy(s)));
 assert.throws(()=>visit(s,'rio-fios'));assert.throws(()=>act(s,{type:'travel',id:'rio'},t));
 s.playerId='sandbox';s=act(s,{type:'travel',id:'rio'},t);s=visit(s,'rio-greda');s=act(s,{type:'travel',id:'vandar'},t);assert.equal(currentSite(s).id,'vandar-criptas');s=act(s,{type:'travel',id:'rio'},t);assert.equal(currentSite(s).id,'rio-greda');
});
test('pending scene and visits survive save, stale/double action and arbitrary choices rejected; rewards reflect actual decision',()=>{
 let s=explore(fixture(t));assert.equal(s.exploration.active.kind,'event');assert.equal(siteProgress(s,currentSite(s).id).visits,1);
 assert.throws(()=>explore(s));assert.throws(()=>visit(s,'vandar-criptas'));assert.throws(()=>act(s,{type:'startBattle',id:'rato'},t));assert.throws(()=>choose(s,'not-real'));
 const e=eventById(s.exploration.active.eventId),old=copy(s);
 s=migrate(copy(s));assert.equal(s.exploration.active.id,old.exploration.active.id);s=choose(s,'2');
 const delta=eventPayout(e,e.options[1],true);assert.equal(s.xp-old.xp,delta.xp);assert.equal(s.gold-old.gold,delta.gold);assert.equal(s.bones-old.bones,delta.bones);assert.equal(s.exploration.results[e.id].trust,delta.trust);
 assert.equal(siteProgress(s,e.site).done,1);assert.equal(s.exploration.active,null);assert.ok(validate(copy(s)));
 assert.throws(()=>act(s,{type:'exploreChoice',id:'2',encounter:old.exploration.active.id},t,zero));
 const modal=rewardSummary(finalBefore,s,finalAction);assert.equal(modal.title,'Evento resolvido!');assert.ok(modal.items.some(x=>x.key==='trust'&&x.amount===delta.trust));assert.ok(modal.note===e.options[1].success);
});
test('partial decision gives bounded XP, no gold/bones/trust, records scene exactly once',()=>{
 let s=explore(fixture(t)),e=eventById(s.exploration.active.eventId),before=copy(s);s=choose(s,'1',high);assert.equal(s.exploration.results[e.id].outcome,'partial');assert.equal(s.gold,before.gold);assert.equal(s.bones,before.bones);assert.equal(s.xp-before.xp,eventPayout(e,e.options[0],false).xp);assert.equal(siteProgress(s,e.site).trust,0);assert.equal(rewardSummary(finalBefore,s,finalAction).tone,'partial');
 s=explore(s);assert.notEqual(s.exploration.active.eventId,e.id);s=choose(s);assert.equal(pendingEvents(s,currentSite(s)).length,0);

 const originals=copy(s.exploration.results);s=explore(s,zero);assert.equal(s.exploration.active.revisit,true);const beforeRepeat=copy(s),ev=eventById(s.exploration.active.eventId);s=choose(s,'1');const pay=eventPayout(ev,ev.options[0],true,true);
 assert.deepEqual(s.exploration.results,originals);assert.equal(s.xp-beforeRepeat.xp,pay.xp);assert.equal(s.exploration.repeatDays[s.region],dayKey(t));assert.equal(rewardSummary(finalBefore,s,finalAction).title,'Reencontro resolvido!');
 for(let i=0;i<20;i++){s=explore(s,zero);assert.equal(s.exploration.active.kind,'monster');s=leave(s);}assert.equal(Object.keys(s.exploration.results).length,2);s=act(s,{type:'explore',id:currentSite(s).id},t+86400000,zero);assert.equal(s.exploration.active.revisit,true);
});
test('monster encounters use local fauna, reveal species, guarantee event after two draws, do not choose an unrelated monster',()=>{
 let s=fixture(t);s.units=[{id:'u',species:'rato',xp:0}];s=act(s,{type:'setCombatParty',ids:['u']},t);
 for(let i=0;i<2;i++){s=explore(s,high);const a=s.exploration.active;assert.equal(a.kind,'monster');assert.ok(currentSite(s).pool.includes(a.species));assert.equal(s.progress.seenSpecies[a.species],true);
  assert.throws(()=>act(s,{type:'startBattle',id:'ogro',encounter:a.id},t));assert.throws(()=>act(s,{type:'startBattle',id:a.species,encounter:'bad'},t));
  s=act(s,{type:'startBattle',id:a.species,encounter:a.id},t);assert.equal(s.battle.locationId,a.site);assert.deepEqual(s.battle.unitIds,['u']);assert.equal(s.exploration.active,null);s=act(s,{type:'retreat'},t);assert.deepEqual(s.combatParty,['u']);
 }
 s=explore(s,high);assert.equal(s.exploration.active.kind,'event');assert.equal(s.exploration.streaks[currentSite(s).id],0);
});
test('event odds are attribute-sensitive with bounded support from ready servants only; hero busy prevents resolution',()=>{
 let s=fixture(t);s.units=[{id:'u',species:'esqueleto',xp:100}];s=act(s,{type:'setCombatParty',ids:['u']},t);s=explore(s);
 const e=eventById(s.exploration.active.eventId),o=e.options[0],hero=stats(s),free=combatReadyParty(s).map(id=>unitStats(s.units.find(u=>u.id===id)));
 assert.ok(eventOdds(s,e,o,hero,free).chance>eventOdds(s,e,o,hero,[]).chance);
 const improved={...hero,[o.attrs[0]]:hero[o.attrs[0]]+10};assert.ok(eventOdds(s,e,o,improved,[]).chance>eventOdds(s,e,o,hero,[]).chance);
 assert.ok(eventOdds(s,e,o,hero,Array(12).fill(improved)).help<=5);
 s=act(s,{type:'mission',id:'ronda',ids:['u']},t,zero);assert.ok(busy(s,'u'));assert.deepEqual(combatReadyParty(s),[]);
 s=act(s,{type:'mission',id:'ronda',ids:['hero']},t,zero);assert.throws(()=>choose(s));assert.ok(s.exploration.active);s=leave(s);assert.throws(()=>explore(s));
});
test('defer and travel never pay rewards; encountering a scene again never duplicates prior results',()=>{
 let s=explore(fixture(t));const before=copy(s),e=s.exploration.active.eventId;s=leave(s);assert.equal(s.gold,before.gold);assert.equal(s.xp,before.xp);assert.equal(s.exploration.results[e],undefined);
 s=explore(s);assert.equal(s.exploration.active.eventId,e);s.playerId='sandbox';s=act(s,{type:'travel',id:'rio'},t);assert.equal(s.exploration.active,null);s=act(s,{type:'travel',id:'vandar'},t);s=explore(s);assert.equal(s.exploration.active.eventId,e);s=choose(s);s=explore(s);assert.notEqual(s.exploration.active.eventId,e);
});
test('every species can be drawn, all 100 events can resolve and save size is bounded',()=>{
 let s=fixture(t);s.playerId='sandbox';
 for(const r of regions){s=act(s,{type:'travel',id:r.id},t);for(const site of regionSites(r.id)){s=visit(s,site.id);s=choose(explore(s));s=choose(explore(s));s.exploration.repeatDays[r.id]=dayKey(t);const seen=new Set();for(let i=0;i<1000;i++){const draw=drawExploration(s,site,t,()=>i/1000,()=>String(i));assert.equal(draw.kind,'monster');seen.add(draw.species);}assert.deepEqual([...seen].sort(),[...site.pool].sort());}}
 assert.equal(Object.keys(s.exploration.results).length,100);assert.ok(validate(copy(s)));assert.ok(JSON.stringify(s).length<390000);
});
test('corrupt exploration state is rejected, then migration removes unknown IDs without erasing valid progress',()=>{
 let s=choose(explore(fixture(t)));const old=copy(s);s.exploration.results.invalid={choice:'1',outcome:'success',trust:2,at:t};s.exploration.locations.vandar='rio-fios';assert.equal(validate(s),false);s=migrate(s);assert.ok(validate(s));assert.deepEqual(s.exploration.results,old.exploration.results);assert.equal(currentSite(s).id,'vandar-bairros');
});

function fixture(t){const s=fresh(t);s.region='vandar';s.legacyAccess=['vandar'];return s;}
