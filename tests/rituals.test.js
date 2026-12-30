import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,act,migrate,validate,busy,unitStats} from '../src/engine.js';
import {ritualQuote} from '../src/rituals.js';
import {servantLevel} from '../src/collection.js';
import {vitals,setVitals} from '../src/balance.js';
import {creatures,ATTR} from '../src/data.js';
import {currentSite,eventChallenge} from '../src/exploration.js';
import {microEvents} from '../src/exploration-data.js';
import {winField,solveMoves} from './field-helper.js';
import {rewardSummary} from '../src/rewards.js';
const t=1798500000000,zero=()=>0;
function fixture(){const s=fresh(t);s.bones=1000;s.gold=1000;s.avatar.xp.INT=4000;
 s.units=[{id:'a',species:'rato',xp:180,alchemy:{FOR:2},equipment:{weapon:'knife'}},{id:'b',species:'rato',xp:720,alchemy:{FOR:1,DES:2},equipment:{charm:'amulet'}},{id:'c',species:'lobo',xp:0}];s.corpses=[{id:'corpse',species:'rato',at:t}];return migrate(s);}
const ritual=(s,ritual,target,extra={})=>act(s,{type:'ritual',ritual,target,...extra},t,zero);
test('fusion sums levels exactly, rounds mean bones upward, preserves enhancement per attribute and returns equipment',()=>{
 let s=fixture();s.combatParty=['b','c'];setVitals(s,'b',3,1);const quote=ritualQuote(s,{ritual:'fusion',target:'a',donor:'b'});
 assert.equal(quote.level,5);assert.equal(quote.bones,3);const old=structuredClone(s);s=ritual(s,'fusion','a',{donor:'b'});
 assert.equal(servantLevel(s.units[0]),5);assert.equal(s.bones,old.bones-3);assert.deepEqual(s.units[0].alchemy,{FOR:2,DES:2});assert.equal(s.inventory.amulet,1);assert.equal(s.units[0].equipment.weapon,'knife');assert.ok(!s.units.find(u=>u.id==='b'));assert.deepEqual(s.combatParty,['c']);assert.ok(vitals(s,'a').hp<vitals(s,'a').hpMax);assert.ok(validate(JSON.parse(JSON.stringify(s))));
 assert.throws(()=>ritual(s,'fusion','a',{donor:'b'}));assert.throws(()=>ritual(old,'fusion','a',{donor:'c'}));assert.throws(()=>ritual(old,'fusion','a',{donor:'a'}));
});
test('cannot sacrifice or fuse occupied actors; insufficient resources leave original intact',()=>{
 let s=fixture();s=act(s,{type:'mission',id:'ronda',ids:['b']},t,zero);assert.throws(()=>ritual(s,'fusion','a',{donor:'b'}),/ocupado/);
 s.bones=0;assert.throws(()=>ritual(s,'boil','a',{attr:'FOR'}),/insuficiente/);assert.equal(s.units[0].alchemy.FOR,2);assert.equal(s.bones,0);
 s=fixture();setVitals(s,'hero',vitals(s,'hero').hp,0);assert.throws(()=>ritual(s,'sacrifice','corpse'),/Essência/);assert.equal(s.corpses.length,1);
});
test('sacrifice yields bone matter based on stats and spends exactly threat in hero essence, once',()=>{
 let s=fixture(),c=creatures.find(x=>x.id==='rato'),q=ritualQuote(s,{ritual:'sacrifice',target:'corpse'}),v=vitals(s,'hero');
 assert.equal(q.essence,Math.ceil(c.threat));assert.equal(q.gainBones,Math.ceil(ATTR.reduce((n,k)=>n+c.stats[k],0)/10));let next=ritual(s,'sacrifice','corpse');assert.equal(next.bones-s.bones,q.gainBones);assert.equal(v.essence-vitals(next,'hero').essence,q.essence);assert.equal(next.corpses.length,0);assert.throws(()=>ritual(next,'sacrifice','corpse'));
});
test('boil raises a single chosen attribute and escalating cost persists, without restoring HP or essence',()=>{
 let s=fixture();setVitals(s,'a',5,1);const stats=unitStats(s.units[0]),q=ritualQuote(s,{ritual:'boil',target:'a',attr:'CON'});const next=ritual(s,'boil','a',{attr:'CON'});
 assert.equal(unitStats(next.units[0]).CON,stats.CON+1);for(const k of ATTR.filter(k=>k!=='CON'))assert.equal(unitStats(next.units[0])[k],stats[k]);assert.equal(next.bones,s.bones-q.bones);assert.equal(vitals(next,'a').hp,5);assert.equal(vitals(next,'a').essence,1);assert.ok(ritualQuote(next,{ritual:'boil',target:'a',attr:'CON'}).bones>q.bones);assert.ok(validate(migrate(JSON.parse(JSON.stringify(next)))));
});
test('reconstitution repairs only HP; distillation restores only one essence per four bones',()=>{
 let s=fixture();setVitals(s,'a',0,0);let q=ritualQuote(s,{ritual:'restore',target:'a'}),before=s;s=ritual(s,'restore','a');assert.equal(s.bones,before.bones-q.bones);assert.equal(vitals(s,'a').hp,vitals(s,'a').hpMax);assert.equal(vitals(s,'a').essence,0);s=ritual(s,'distill','a');assert.equal(vitals(s,'a').essence,1);assert.equal(s.bones,before.bones-q.bones-4);
 let v=vitals(s,'hero');s=ritual(s,'distill','hero');assert.equal(vitals(s,'hero').essence,v.essence+1);assert.throws(()=>ritual(s,'restore','a'),/saudável/);
});
test('all twelve challenges are mapped; stronger relevant stats reduce steps or improve margin, deterministic gameplay decides success',()=>{
 const s=fresh(t),low=Object.fromEntries(ATTR.map(k=>[k,1])),high=Object.fromEntries(ATTR.map(k=>[k,10000]));
 const kinds=new Set();for(const e of microEvents)for(const o of e.options){const a=eventChallenge(s,e,o,low),b=eventChallenge(s,e,o,high);kinds.add(a.kind);assert.ok(a.stages>=b.stages);assert.ok(a.bonus<=b.bonus);}
 assert.equal(kinds.size,12);
});
test('field gameplay persists per move, prevents leaving/duplicate payouts, and failure has no loot',()=>{
 let s=fresh(t);s=act(s,{type:'explore',id:currentSite(s).id},t,zero);const before=s;
 s=act(s,{type:'exploreChoice',id:'1',encounter:s.exploration.active.id},t,zero);assert.equal(s.gold,before.gold);assert.ok(busy(s,'hero'));assert.throws(()=>act(s,{type:'exploreLeave',id:s.exploration.active.id},t));assert.throws(()=>act(s,{type:'exploreChoice',id:'2',encounter:s.exploration.active.id},t));
 const g=s.arcade.active,move=solveMoves(g)[0];s=act(s,{type:'gamePlay',id:g.id,input:move},t,zero);const previous=structuredClone(s);s=migrate(JSON.parse(JSON.stringify(s)));assert.deepEqual(s.arcade.active,previous.arcade.active);assert.ok(validate(s));
 const res=winField(s,act,t,zero);assert.equal(res.s.arcade.active.status,'won');assert.ok(!busy(res.s,'hero'));assert.equal(res.s.exploration.active,null);assert.equal(res.s.progress.games,1);assert.ok(rewardSummary(res.before,res.s,res.action));assert.throws(()=>act(res.s,res.action,t));
 let f=before;f=act(f,{type:'exploreChoice',id:'1',encounter:f.exploration.active.id},t,zero);let failed=act(f,{type:'gameAbandon'},t,zero);assert.equal(failed.gold,f.gold);assert.equal(failed.bones,f.bones);assert.equal(failed.progress.games,f.progress.games);assert.equal(rewardSummary(f,failed,{type:'gameAbandon'}).title,'Desafio fracassado');
});
