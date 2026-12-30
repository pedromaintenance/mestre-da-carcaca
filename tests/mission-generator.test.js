import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,migrate,validate,act,chance,partyLimit,missionStatus} from '../src/engine.js';
import {creatures,regions} from '../src/data.js';
import {localities} from '../src/exploration-data.js';
import {TIERS,boardMissions,missionById,missionSources,missionTeamLimit,specialAvailable,referencePower} from '../src/mission-generator.js?v=0.6.1';
import {servantStats,oddsCurve} from '../src/balance.js';
import {weakestParty} from '../src/party.js';
import {rewardSummary} from '../src/rewards.js';
const t=Date.UTC(2026,11,30),zero=()=>0;
const near=(actual,expected)=>assert.ok(Math.abs(actual-expected)<1e-8,actual+' ≠ '+expected);
const add=(s,species,n=5,xp=0)=>{for(let i=0;i<n;i++)s.units.push({id:'u'+s.units.length,species,xp});return migrate(s);};
const pick=(s,tier)=>boardMissions(s).find(m=>m.tier===tier);
const strength=(u,m)=>{const st=servantStats(u);return st[m.attr]*.75+st[m.secondary]*.25;};
const weakest=m=>[...creatures].sort((a,b)=>(a.stats[m.attr]*.75+a.stats[m.secondary]*.25)-(b.stats[m.attr]*.75+b.stats[m.secondary]*.25))[0];
test('20 distinct persistent generated offers, four of each tier; initial sources only crypt',()=>{
 const s=fresh(t),b=boardMissions(s);assert.equal(b.length,20);assert.equal(new Set(b.map(x=>x.id)).size,20);assert.equal(new Set(b.map(x=>x.name)).size,20);
 for(const tier of TIERS)assert.equal(b.filter(x=>x.tier===tier.id).length,4);
 assert.ok(b.every(x=>x.sourceKind==='crypt'&&!x.special));assert.equal(missionSources(s).length,1);
 assert.deepEqual(migrate(JSON.parse(JSON.stringify(s))).missionBoard,s.missionBoard);assert.ok(validate(s));
});
test('fixed tiers use a weak fresh team: exactly 70% and 50%; all base teams at least floor',()=>{
 for(const tier of [1,2]){
  const s=fresh(t),m=pick(s,tier),c=weakest(m);
  add(s,c.id);near(chance(s,m,s.units.map(u=>u.id)),TIERS[tier-1].target);
  const d=m.difficulty;add(s,'golem',5,50000);assert.equal(pick(s,tier).difficulty,d);
  assert.ok(chance(s,m,s.units.slice(-5).map(u=>u.id))>TIERS[tier-1].target);
 }
});
test('mean tiers calibrate reference to 70%/50%, strongest tier to 60%; wounds weaken actual team',()=>{
 const s=add(fresh(t),'rato',5,1800);
 for(const tier of [3,4,5])near(chance(s,pick(s,tier),s.units.map(u=>u.id)),TIERS[tier-1].target);
 add(s,'golem',5,8000);add(s,'corvo',4,0);
 for(const tier of [3,4]){const m=pick(s,tier);near(oddsCurve(referencePower(s,m),m.difficulty),TIERS[tier-1].target);}
 const m=pick(s,5),ids=[...s.units].sort((a,b)=>strength(b,m)-strength(a,m)).slice(0,5).map(u=>u.id);near(chance(s,m,ids),.60);
 s.units.find(u=>u.id===ids[0]).wounds=8;assert.ok(chance(s,m,ids)<.60);
});
test('dispatch accepts five before cripta upgrades, freezes difficulty, rotates only after claim even on failure',()=>{
 let s=add(fresh(t),'rato',6,0),m=pick(s,4),ids=weakestParty(s,missionTeamLimit(s,m,partyLimit(s))),offers=s.missionBoard.offers.map(x=>x.id);
 assert.equal(ids.length,5);assert.throws(()=>act(s,{type:'mission',id:m.id,ids:s.units.map(x=>x.id)},t,zero));
 s=act(s,{type:'mission',id:m.id,ids},t,()=>.9999);const order=s.missions.at(-1);assert.equal(order.result,'fracasso');
 assert.equal(order.offer.locked,true);assert.equal(missionStatus(s,m),'active');assert.deepEqual(s.missionBoard.offers.map(o=>o.id),offers);
 assert.throws(()=>act(s,{type:'mission',id:m.id,ids:['u5']},t,zero));assert.throws(()=>act(s,{type:'claim',id:order.id},order.end-1));
 add(s,'golem',10,900000);assert.equal(missionById(s,m.id).difficulty,order.offer.difficulty);
 s=migrate(JSON.parse(JSON.stringify(s)));assert.ok(validate(s));s=act(s,{type:'claim',id:order.id},order.end);
 assert.equal(s.missionBoard.offers.length,20);assert.equal(s.missionBoard.offers.filter(o=>offers.includes(o.id)).length,19);
 assert.equal(s.missionBoard.offers.filter(o=>o.tier===4).length,4);assert.equal(missionStatus(s,missionById(s,m.id)),'done');
 assert.throws(()=>act(s,{type:'claim',id:order.id},order.end));assert.ok(validate(s));
});
test('old active expedition survives first board migration and does not rotate generated offers',()=>{
 let s=fresh(t);s=act(s,{type:'mission',id:'ronda',ids:['hero']},t,zero);delete s.missionBoard;
 assert.ok(validate(s));s=migrate(s);const b=structuredClone(s.missionBoard),m=s.missions[0];s=act(s,{type:'claim',id:m.id},m.end,zero);assert.deepEqual(s.missionBoard,b);assert.ok(validate(s));
});
test('unlock by actual site exploration, resolved event, conquest and ownership; special prizes shown and granted once',()=>{
 let s=fresh(t);const site=localities.find(x=>x.region===s.region),id=site.events[0],reg=regions.find(x=>x.id===s.region);
 s.exploration.visits[site.id]=1;assert.ok(missionSources(s).some(x=>x.type==='explore'&&x.id===site.id));assert.ok(!missionSources(s).some(x=>x.type==='event'));
 s.exploration.results[id]={choice:'1',outcome:'success',at:t,trust:1};
 assert.ok(missionSources(s).some(x=>x.type==='event'&&x.id===id));
 s.wins[reg.id]=reg.threshold;s.progress.bosses[reg.id]=true;
 assert.ok(missionSources(s).some(x=>x.type==='domain'&&x.id===reg.id));
 // Generate new board for a migrated veteran (only once).
 delete s.missionBoard;s=migrate(s);const specials=boardMissions(s).filter(x=>x.special);
 assert.ok(specials.length>=1);assert.ok(specials.every(x=>x.sourceKind!=='crypt'&&x.tier>=4&&(x.diamonds||x.gearReward)));
 s=add(s,'golem',5,100000);let m=specials[0];s=act(s,{type:'mission',id:m.id,ids:s.units.map(x=>x.id)},t,zero);let order=s.missions.at(-1),before=s;
 const partial=structuredClone(s);partial.missions.at(-1).result='parcial';
 const afterPartial=act(partial,{type:'claim',id:order.id},order.end,zero);
 assert.equal(afterPartial.diamonds,partial.diamonds);assert.deepEqual(afterPartial.inventory,partial.inventory);
 s=act(s,{type:'claim',id:order.id},order.end,zero);
 if(m.diamonds){assert.equal(s.diamonds-before.diamonds,1);assert.ok(rewardSummary(before,s,{type:'claim',id:order.id}).items.some(x=>x.key==='diamonds'));}
 else{assert.equal(s.inventory[m.gearReward]-before.inventory[m.gearReward],1);assert.ok(rewardSummary(before,s,{type:'claim',id:order.id}).items.some(x=>x.key==='gear:'+m.gearReward));}
 assert.throws(()=>act(s,{type:'claim',id:order.id},order.end));assert.ok(validate(s));
});
test('legacy contracts only exposed through discovered world content',()=>{
 const s=fresh(t);assert.ok(!specialAvailable(s,{region:s.region,chain:true}));const site=localities.find(x=>x.region===s.region);s.exploration.results[site.events[0]]={choice:'1',outcome:'success',at:t,trust:1};
 assert.ok(specialAvailable(s,{region:s.region,chain:true}));assert.ok(!specialAvailable(s,{region:s.region,chain:true,prerequisite:'missing'}));
});
