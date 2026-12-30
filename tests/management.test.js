import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,act,busy,validate} from '../src/engine.js';
import {healingPlan,staffingPlan,territoryOverview,gearBatchLimit} from '../src/management.js';
import {vitals,itemById} from '../src/balance.js';
import {localities} from '../src/exploration-data.js';
import {settlement,guardLimit} from '../src/territory.js';
import {rewardSummary} from '../src/rewards.js';
import {boardMissions} from '../src/mission-generator.js';
const t=Date.UTC(2026,11,30),zero=()=>0,unit=id=>({id,species:'humano-salteador',xp:0}),sites=localities.filter(x=>x.region==='grama');
const owned=(s,id)=>{const d=settlement(s,id);d.owned=true;d.nextRaid=t+12*3600000;s.settlements[id]=d;return d;};
test('batch claim handles more than 30 orders, rotates only completed rotatives, releases all participants and never duplicates',()=>{
 let s=fresh(t);s.units=Array.from({length:36},(_,i)=>unit('u'+i));const offers=boardMissions(s);
 for(let i=0;i<34;i++)s=act(s,{type:'mission',id:'carregar',ids:['u'+i]},t,zero);
 s=act(s,{type:'mission',id:offers[0].id,ids:['u34']},t,zero);
 s=act(s,{type:'mission',id:offers[19].id,ids:['u35']},t,zero);
 const end=Math.max(...s.missions.slice(0,35).map(x=>x.end));s.missions.at(-1).end=end+1000;
 const before=s,after=act(s,{type:'claimBatch'},end);
 assert.equal(after.progress.missions,35);assert.equal(after.missions.filter(x=>x.claimed).length,30);assert.equal(after.missions.filter(x=>!x.claimed).length,1);
 assert.ok(!busy(after,'u0')&&busy(after,'u35'));assert.equal(boardMissions(after).length,20);assert.ok(!boardMissions(after).some(m=>m.id===offers[0].id));assert.ok(boardMissions(after).some(m=>m.id===offers[19].id));
 assert.throws(()=>act(after,{type:'claimBatch'},end));assert.ok(validate(after));const summary=rewardSummary(before,after,{type:'claimBatch'});assert.match(summary.title,/35/);assert.ok(summary.items.some(x=>x.key==='gold'));
});
test('collective heal exact costs, budget, hero and assigned servants included; expeditions excluded and stale quotes rejected',()=>{
 let s=fresh(t);s.gold=300;s.units=[unit('a'),unit('b'),unit('c')];let d=owned(s,sites[0].id);d.workers=['a'];s.hero.wounds=12;s.hero.spent=2;s.units.forEach(u=>{u.wounds=7;u.spent=1;});
 s=act(s,{type:'mission',id:'carregar',ids:['b']},t,zero);
 let p=healingPlan(s,'both',id=>busy(s,id));assert.deepEqual(new Set(p.rows.map(x=>x.id)),new Set(['hero','a','c']));
 const action={type:'healBatch',what:'both',ids:p.rows.map(x=>x.id),cost:p.cost};assert.throws(()=>act(s,{...action,cost:p.cost-1},t));assert.throws(()=>act(s,{...action,ids:['a','a']},t));const healed=act(s,action,t);assert.equal(s.gold-healed.gold,p.cost);assert.equal(vitals(healed,'a').hp,vitals(healed,'a').hpMax);assert.equal(vitals(healed,'b').hp,vitals(s,'b').hp);assert.ok(rewardSummary(s,healed,action).items.some(x=>x.key==='healed'));
 s.gold=7;p=healingPlan(s,'hp',id=>busy(s,id),true);assert.ok(p.cost<=7);assert.equal(p.rows[0].id,'hero');assert.ok(p.rows.length<3);
});
test('collective assignments respect existing reservations, capacity, and do not double assign; collect all vaults exactly once',()=>{
 let s=fresh(t);s.units=['a','b','c','d'].map(unit);const id=sites[0].id,other=sites[1].id;owned(s,id);owned(s,other);s.combatParty=['a'];s.units[1].professions={guard:5000};
 const p=staffingPlan(s,id,'guard',x=>busy(s,x));assert.equal(p.rows[0].id,'b');assert.equal(p.rows.at(-1).id,'a');assert.equal(p.max,guardLimit(s.settlements[id]));
 assert.throws(()=>act(s,{type:'settlementAssignBatch',id,role:'guard',ids:['a','b','c']},t));
 s=act(s,{type:'settlementAssignBatch',id,role:'guard',ids:['b','c']},t);assert.throws(()=>act(s,{type:'settlementAssignBatch',id:other,role:'worker',ids:['b','d']},t));
 s=act(s,{type:'settlementAssignBatch',id:other,role:'worker',ids:['a','d']},t);assert.equal(territoryOverview(s).workers,2);
 const v=territoryOverview(s),before=s;s=act(s,{type:'settlementCollectAll'},t);assert.equal(s.gold-before.gold,v.stock.gold);assert.equal(territoryOverview(s).stock.gold,0);assert.match(rewardSummary(before,s,{type:'settlementCollectAll'}).subtitle,/2/);assert.throws(()=>act(s,{type:'settlementCollectAll'},t));
 s=act(s,{type:'settlementReleaseBatch',id,role:'guard'},t);assert.ok(!busy(s,'b'));assert.equal(s.settlements[other].workers.length,2);assert.ok(validate(s));
});
test('equipment batch uses exact materials and price and respects unlock requirements',()=>{
 const s=fresh(t);s.gold=175;const i=itemById('knife');assert.equal(gearBatchLimit(s,i),3);
 assert.throws(()=>act(s,{type:'buyGearBatch',id:i.id,count:4},t));const after=act(s,{type:'buyGearBatch',id:i.id,count:3},t);assert.equal(after.gold,10);assert.equal(after.inventory.knife,3);assert.ok(validate(after));
});
