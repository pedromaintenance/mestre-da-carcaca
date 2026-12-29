import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,act,migrate,missionStatus,partyLimit,capacity} from '../src/engine.js';
import {rankCandidates,partyCost,eligibleParty} from '../src/party.js';
import {missions,regions} from '../src/data.js';
import {contractChains,contractMissions} from '../src/contracts.js';
import {rewardSummary} from '../src/rewards.js';
const t=Date.UTC(2026,11,29),zero=()=>0;
const mission=missions.find(m=>m.id==='ruinas');
function roster(){
 const s=fixture(t);s.playerId='sandbox';s.xp=1600;
 s.units=[
 {id:'recent',species:'rato',xp:0,lastUsedAt:t-100,lastUsedSeq:3},
 {id:'older',species:'lobo',xp:0,lastUsedAt:t-200,lastUsedSeq:2},
 {id:'best',species:'espectro',xp:1000,lastUsedAt:t-900,lastUsedSeq:1},
 {id:'unused',species:'corvo',xp:0,lastUsedAt:0}
 ];return s;
}
test('mission picker prioritizes available hero, highest weighted attribute, then used most recently',()=>{
 const s=roster(),r=rankCandidates(s,{mission});
 assert.deepEqual(r.map(x=>x.id),['hero','best','recent','older','unused']);
 assert.equal(r[1].badge,'Recomendado');assert.equal(r[2].badge,'Último uso');assert.equal(r[4].badge,'');
 assert.ok(r[1].score>=r[2].score);assert.ok(r[1].chance>=r[2].chance);
 const combat=rankCandidates(s,{mode:'battle'});assert.ok(!combat.some(x=>x.id==='hero'));
 const ritual=rankCandidates(s,{mode:'ritual',game:{attr:'INT'}});assert.equal(ritual[0].id,'hero');assert.equal(ritual[1].id,'best');
});
test('party excludes already assigned, occupied or unaffordable units; replacement can reuse current slot',()=>{
 let s=roster();s=act(s,{type:'mission',id:'ronda',ids:['recent','hero']},t,zero);
 assert.deepEqual(eligibleParty(s,['hero','recent','best','missing']),['best']);
 const r=rankCandidates(s,{mission,selected:['older']});assert.ok(!r.some(x=>['hero','recent','older'].includes(x.id)));
 const replace=rankCandidates(s,{mission,selected:['older'],replace:'older'});assert.ok(replace.some(x=>x.id==='older'));
 s.units.push({id:'big1',species:'draco',xp:0},{id:'big2',species:'draco',xp:0});
 const limited=rankCandidates(s,{mission,selected:['big1']});assert.ok(limited.every(x=>partyCost(s,['big1',x.id])<=capacity(s)));
 assert.ok(eligibleParty(s,s.units.map(x=>x.id)).length<=partyLimit(s));
});
test('actual deployment records recency and remains in JSON; older save recovers missing timestamps',()=>{
 let s=roster();s=act(s,{type:'mission',id:'ronda',ids:['older','best']},t,zero);
 assert.equal(s.units.find(u=>u.id==='older').lastUsedAt,t);assert.equal(s.units.find(u=>u.id==='best').lastUsedOrder,1);
 const order=s.missions[0];s=act(s,{type:'claim',id:order.id},order.end,zero);
 s=act(s,{type:'gameStart',id:'guards',actor:'unused'},order.end+2000,zero);
 assert.equal(s.units.find(u=>u.id==='unused').lastUsedAt,order.end+2000);
 s=act(s,{type:'gameAbandon'},order.end+2001,zero);
 s=JSON.parse(JSON.stringify(s));
 assert.equal(rankCandidates(s,{mission})[2].id,'unused');
 const old=JSON.parse(JSON.stringify(s));delete old.units[1].lastUsedAt;assert.equal(migrate(old).units[1].lastUsedAt,t);
 s=act(s,{type:'startBattle',id:'rato',ids:['recent']},order.end+3000,zero);
 assert.equal(s.units.find(u=>u.id==='recent').lastUsedAt,order.end+3000);
});
test('12 source-backed contracts have connected, chronological stages and valid regions',()=>{
 assert.equal(contractChains.length,3);assert.equal(contractMissions.length,12);
 for(const m of contractMissions){const actual=missions.find(x=>x.id===m.id);assert.deepEqual({...actual,difficulty:m.difficulty},m);assert.ok(actual.difficulty>0);assert.ok(regions.some(r=>r.id===m.region));assert.ok(m.source.endsWith('.md'));assert.ok(m.description.length>30);if(m.prerequisite)assert.equal(contractMissions.find(x=>x.id===m.prerequisite).step,m.step-1);}
});
test('contract step requires previous success, partial retries, final rewards once and persists',()=>{
 let s=roster(),m=contractMissions[0],next=contractMissions[1];assert.equal(missionStatus(s,m),'open');assert.equal(missionStatus(s,next),'locked');
 assert.throws(()=>act(s,{type:'mission',id:next.id,ids:['hero']},t,zero));
 s=act(s,{type:'mission',id:m.id,ids:['hero']},t,zero);let order=s.missions.at(-1);assert.equal(missionStatus(s,m),'active');
 assert.throws(()=>act(s,{type:'mission',id:m.id,ids:['older']},t,zero));
 order.result='parcial';s=act(s,{type:'claim',id:order.id},order.end,zero);assert.equal(missionStatus(s,m),'open');assert.equal(missionStatus(s,next),'locked');
 s=act(s,{type:'mission',id:m.id,ids:['hero']},s.lastNow+1,zero);order=s.missions.at(-1);const before=s;const a={type:'claim',id:order.id};s=act(s,a,order.end,zero);
 assert.equal(missionStatus(s,m),'done');assert.equal(missionStatus(s,next),'open');assert.ok(rewardSummary(before,s,a).milestones.some(x=>x.includes(next.name)));
 s=migrate(JSON.parse(JSON.stringify(s)));assert.equal(missionStatus(s,m),'done');assert.throws(()=>act(s,{type:'mission',id:m.id,ids:['hero']},s.lastNow,zero));
});
test('all game UI selectors are card based and no gameplay dropdowns remain',async()=>{
 const fs=await import('node:fs');const html=fs.readFileSync(new URL('../src/app.js',import.meta.url),'utf8');
 assert.match(html,/data-action="partySlot"/);assert.match(html,/data-action="selectMission"/);assert.match(html,/data-action="chooseActor"/);
 assert.doesNotMatch(html,/<select id="(?:missionChoice|missionRegion|missionKind|gameActor)"/);
 const css=fs.readFileSync(new URL('../style.css',import.meta.url),'utf8');assert.match(css,/#app \*,#app button,#app input,#app select,dialog,dialog \*\{border-radius:2px!important\}/);
});

function fixture(t){const s=fresh(t);s.region='vandar';s.legacyAccess=['vandar'];for(const k of Object.keys(s.avatar.xp))s.avatar.xp[k]=1600;return s;}
