import test from 'node:test';
import assert from 'node:assert/strict';
import {act,fresh,migrate,validate,chance,missionStatus,partyLimit} from '../src/engine.js';
import {regions} from '../src/data.js';
import {localities} from '../src/exploration-data.js';
import {permanentMissions,boardMissions,missionById,scoutMissionId,siteDiscovered,missionSources,missionTeamLimit} from '../src/mission-generator.js?v=0.8.2';
import {rewardSummary} from '../src/rewards.js';
const t=Date.UTC(2026,11,30),zero=()=>0;
const home=localities.filter(x=>x.region==='grama'),site=home[0],other=localities.find(x=>x.region!=='grama');
const claim=(s,order)=>act(s,{type:'claim',id:order.id},order.end,zero);
const servants=(s,n)=>{s.units=Array.from({length:n},(_,i)=>({id:'unit'+i,species:'golem',xp:1800}));return migrate(s);};
test('new games have permanent recon for accessible sites, never undiscovered region contracts',()=>{
 const s=fresh(t),p=permanentMissions(s);
 assert.equal(p.length,home.length);assert.ok(p.every(m=>m.permanent&&m.sourceKind==='scout'&&m.region==='grama'));
 assert.equal(missionById(s,scoutMissionId(other.id)),null);assert.throws(()=>act(s,{type:'mission',id:scoutMissionId(other.id),ids:['hero']},t,zero));
 assert.equal(s.missionBoard.offers.length,20);assert.ok(validate(s));
});
test('successful remote reconnaissance maps site, unlocks field activities and stays repeatable without rotating board',()=>{
 let s=servants(fresh(t),5),m=missionById(s,scoutMissionId(site.id)),board=structuredClone(s.missionBoard);
 assert.equal(missionTeamLimit(s,m,partyLimit(s)),5);assert.ok(!siteDiscovered(s,site.id));
 s=act(s,{type:'mission',id:m.id,ids:s.units.map(x=>x.id)},t,zero);
 const first=s.missions.at(-1);assert.equal(missionStatus(s,m),'active');assert.throws(()=>act(s,{type:'mission',id:m.id,ids:['hero']},t,zero));
 s=migrate(JSON.parse(JSON.stringify(s)));assert.ok(validate(s));const before=s;s=claim(s,first);
 assert.equal(s.progress.scoutedSites[site.id],true);assert.ok(siteDiscovered(s,site.id));assert.equal(s.exploration.visits[site.id],undefined);assert.deepEqual(s.exploration.results,{});assert.ok(missionSources(s).some(x=>x.id===site.id&&x.type==='explore'));
 const field=permanentMissions(s).filter(x=>x.site===site.id&&x.sourceKind==='explore');assert.equal(field.length,5);
 assert.deepEqual(s.missionBoard,board);assert.equal(missionStatus(s,missionById(s,m.id)),'open');assert.ok(rewardSummary(before,s,{type:'claim',id:first.id}).milestones.some(x=>x.includes('5 novas missões')));
 assert.throws(()=>claim(s,first));s=act(s,{type:'mission',id:m.id,ids:['hero']},s.lastNow,zero);const second=s.missions.at(-1);assert.notEqual(second.id,first.id);s=claim(s,second);assert.deepEqual(s.missionBoard,board);assert.equal(permanentMissions(s).filter(x=>x.site===site.id&&x.sourceKind==='explore').length,5);assert.ok(validate(s));
});
test('failed or partial reconnaissance does not map locality, mission reopens',()=>{
 for(const result of ['parcial','fracasso']){
  let s=fresh(t),m=missionById(s,scoutMissionId(site.id));s=act(s,{type:'mission',id:m.id,ids:['hero']},t,zero);const o=s.missions.at(-1);o.result=result;s=claim(s,o);
  assert.ok(!siteDiscovered(s,site.id));assert.equal(missionStatus(s,missionById(s,m.id)),'open');assert.ok(!permanentMissions(s).some(m=>m.sourceKind==='explore'));
 }
});
test('exploration, successful events, settlement conquest and domain unlock independent permanent missions immediately',()=>{
 let s=fresh(t),id=site.events[0],region=regions.find(r=>r.id===site.region);
 s.exploration.visits[site.id]=1;assert.equal(permanentMissions(s).filter(x=>x.sourceKind==='explore').length,5);
 s.exploration.results[id]={choice:'1',outcome:'partial',at:t,trust:0};assert.ok(!permanentMissions(s).some(x=>x.sourceKind==='event'));
 s.exploration.results[id]={choice:'1',outcome:'success',at:t,trust:1};assert.equal(permanentMissions(s).filter(x=>x.sourceKind==='event'&&x.sourceId===id).length,1);
 s=act(s,{type:'settlementAttack',id:site.id,ids:['hero']},t,zero);const assault=s.settlements[site.id].assault;s=act(s,{type:'settlementClaim',id:site.id},assault.end,zero);
 assert.equal(permanentMissions(s).filter(x=>x.sourceKind==='settlement'&&x.site===site.id).length,5);
 s.wins[region.id]=region.threshold;s.progress.bosses[region.id]=true;assert.equal(permanentMissions(s).filter(x=>x.sourceKind==='domain'&&x.region===region.id).length,4);
 const ps=permanentMissions(s);assert.equal(new Set(ps.map(x=>x.id)).size,ps.length);assert.ok(ps.every(m=>m.diamonds===0&&!m.gearReward));assert.equal(boardMissions(s).length,20);assert.ok(validate(s));
});
test('rotating slots and permanent expeditions coexist beyond 20 concurrent, snapshots validate and retain outcomes',()=>{
 let s=servants(fresh(t),125);s.playerId='sandbox';
 const permanent=permanentMissions(s).slice(0,5),rotating=boardMissions(s);
 for(const [i,m] of [...rotating,...permanent].entries())s=act(s,{type:'mission',id:m.id,ids:s.units.slice(i*5,i*5+5).map(u=>u.id)},t,zero);
 assert.equal(s.missions.filter(x=>!x.claimed).length,25);assert.equal(s.missionBoard.offers.length,20);assert.ok(validate(s));
 s=migrate(JSON.parse(JSON.stringify(s)));assert.ok(validate(s));const board=structuredClone(s.missionBoard),order=s.missions.find(x=>x.offer?.permanent);s=claim(s,order);assert.deepEqual(s.missionBoard,board);
 assert.equal(missionStatus(s,missionById(s,order.template)),'open');assert.ok(validate(s));
});
test('old v0.5.0 saves keep rotation unchanged; prior explored locations immediately get permanent missions',()=>{
 let s=fresh(t);delete s.progress.scoutedSites;s.exploration.visits[site.id]=2;const board=structuredClone(s.missionBoard);assert.ok(validate(s));s=migrate(s);assert.deepEqual(s.missionBoard,board);assert.equal(permanentMissions(s).filter(x=>x.sourceKind==='explore').length,5);assert.ok(validate(s));
});
test('higher-tier permanent contracts use growing horde but freeze at departure',()=>{
 let s=servants(fresh(t),5);s.playerId='sandbox';const m=permanentMissions(s).find(x=>x.tier===3);assert.ok(m);
 assert.ok(Math.abs(chance(s,m,s.units.map(u=>u.id))-.70)<1e-8);
 s=act(s,{type:'mission',id:m.id,ids:s.units.map(u=>u.id)},t,zero);const order=s.missions.at(-1),frozen=order.offer.difficulty;
 s.units.forEach(u=>u.xp+=18000);assert.equal(missionById(s,m.id).difficulty,frozen);s=claim(s,order);
 assert.ok(missionById(s,m.id).difficulty>frozen);assert.ok(validate(s));
});
