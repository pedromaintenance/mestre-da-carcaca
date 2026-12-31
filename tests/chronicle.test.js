import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,act,migrate,validate,questValue} from '../src/engine.js';
import {quests,regions,missions,creatures,ATTR} from '../src/data.js';
import {chronicleMetrics} from '../src/chronicle.js';
import {chronicleCategories} from '../src/objective-catalog.js';
import {settlement} from '../src/territory.js';
import {currentSite} from '../src/exploration.js';
import {winField} from './field-helper.js';
import {rewardSummary} from '../src/rewards.js';
const t=1798500000000,zero=()=>0;
const obj=(metric,target)=>quests.find(q=>q.metric===metric&&q.target===target);
const val=(s,metric)=>chronicleMetrics(s)[metric];
test('779 unique objectives, twelve categories, 20 regions, real metrics and bounded rewards',()=>{
 assert.equal(quests.length,779);assert.equal(new Set(quests.map(q=>q.id)).size,779);assert.equal(new Set(quests.map(q=>q.metric+'|'+q.target)).size,779);
 const m=chronicleMetrics(fresh(t)),categories=new Set(chronicleCategories.map(c=>c.id));
 assert.ok(quests.every(q=>categories.has(q.category)&&Object.hasOwn(m,q.metric)&&q.target>0&&Number.isInteger(q.target)));
 for(const r of regions)assert.ok(quests.filter(q=>q.region===r.id).length>=7);
 const added=quests.filter(q=>q.id.startsWith('chronicle:'));assert.equal(added.length,751);
 assert.ok(added.reduce((n,q)=>n+q.diamonds,0)<=35);assert.ok(added.every(q=>q.gold<=150&&q.bones<=10));
 assert.equal(quests.filter(q=>questValue(fresh(t),q)>=q.target).length,0);
});
test('legacy claims retained, partial history backfilled once, no unknown past activity fabricated',()=>{
 const s=fresh(t);delete s.progress.chronicle;s.progress.questClaims.first=true;s.progress.missions=250;s.progress.rituals=9;
 s.missions=[{id:'old',template:'ronda',unitIds:['hero'],start:t,end:t+60000,result:'excepcional',claimed:true}];
 s.log=[{id:'a',at:t,msg:'Ritual concluído · +4 matéria óssea · cadáver consumido.'},{id:'b',at:t,msg:'Ritual concluído · FOR +1 permanente · ebulições neste atributo: 1.'}];
 s.units=[{id:'u',species:'rato',xp:180,alchemy:{FOR:4}}];
 migrate(s);assert.equal(s.progress.questClaims.first,true);assert.equal(val(s,'missions'),250);assert.equal(val(s,'count:missionSuccess'),1);assert.equal(val(s,'count:missionExceptional'),1);assert.equal(val(s,'count:ritual:sacrifice'),1);assert.equal(val(s,'count:sacrificeBones'),4);assert.equal(val(s,'count:ritual:boil'),4);assert.equal(val(s,'count:ritual:fusion'),0);assert.equal(val(s,'rituals'),9);
 const again=migrate(JSON.parse(JSON.stringify(s)));assert.deepEqual(again.progress.chronicle,s.progress.chronicle);assert.ok(validate(again));
});
test('mission counters remain after old history is pruned; no credit until claim',()=>{
 let s=fresh(t);let now=t;
 for(let i=0;i<35;i++){s=act(s,{type:'mission',id:'ronda',ids:['hero']},now,zero);assert.equal(val(s,'count:missionSuccess'),i);const m=s.missions.at(-1);now=m.end;s=act(s,{type:'claim',id:m.id},now,zero);}
 assert.equal(s.missions.length,30);assert.equal(val(s,'count:missionSuccess'),35);assert.equal(val(s,'count:missionExceptional'),35);assert.equal(val(s,'count:missionKind:'+missions.find(m=>m.id==='ronda').kind),35);assert.equal(val(s,'missions'),35);
 assert.equal(val(migrate(JSON.parse(JSON.stringify(s))),'count:missionSuccess'),35);
});
test('high-water marks persist after fusion, unequipping, or lower avatar attributes; no gear inflation of Avatar Upgrade goals',()=>{
 let s=fresh(t);s.bones=100;s.gold=1000;s.units=[{id:'a',species:'rato',xp:180},{id:'b',species:'rato',xp:180}];s.avatar.xp.FOR=400;s.hero.equipment.weapon='knife';s=migrate(s);
 assert.equal(val(s,'avatar:FOR'),5);assert.equal(val(s,'legionSize'),2);assert.equal(val(s,'heroGear'),1);
 s=act(s,{type:'ritual',ritual:'fusion',target:'a',donor:'b'},t,zero);assert.equal(s.units.length,1);assert.equal(val(s,'legionSize'),2);assert.equal(val(s,'servantLevel'),4);assert.equal(val(s,'count:ritual:fusion'),1);
 s=act(s,{type:'unequipGear',id:'weapon',actor:'hero'},t);assert.equal(val(s,'heroGear'),1);s.avatar.xp.FOR=0;s=migrate(s);assert.equal(val(s,'avatar:FOR'),5);
});
test('event wins counted only once after final puzzle; local progress and revisits separate',()=>{
 let s=fresh(t);s=act(s,{type:'explore',id:currentSite(s).id},t,zero);assert.equal(val(s,'locations'),1);assert.equal(val(s,'visits'),1);assert.equal(val(s,'events'),0);
 s=act(s,{type:'exploreChoice',id:'1',encounter:s.exploration.active.id},t,zero);assert.equal(val(s,'count:fieldWins'),0);
 s=winField(s,act,t,zero).s;assert.equal(val(s,'count:fieldWins'),1);assert.equal(val(s,'events'),1);
 assert.equal(val(s,'regionVisit:grama'),1);assert.ok(validate(s));
});
test('territorial raid and vault counters are idempotent; worker and defense metrics use real assignments',()=>{
 let s=fresh(t);const id=currentSite(s).id,d=settlement(s,id);s.settlements[id]={...d,owned:true,defense:10,nextRaid:t+3600000,lastProduction:t};s.units=[{id:'a',species:'rato',xp:180}];s=migrate(s);
 s=act(s,{type:'settlementAssign',id,actor:'a',role:'worker'},t,zero);
 assert.equal(val(s,'workers'),1);assert.equal(val(s,'productiveSites'),1);assert.equal(val(s,'settlements'),1);assert.equal(val(s,'defenseLevels'),10);
 s=act(s,{type:'worldTick'},t+3600000);assert.equal(val(s,'count:raidsWon'),1);
 s=act(s,{type:'worldTick'},t+3600000);assert.equal(val(s,'count:raidsWon'),1);
 const gold=s.settlements[id].stock.gold;s=act(s,{type:'settlementCollect',id},t+3600000);
 assert.equal(val(s,'count:vaultCollections'),1);assert.equal(val(s,'count:vaultGold'),gold);assert.throws(()=>act(s,{type:'settlementCollect',id},t+3600000));
 s=act(s,{type:'settlementRelease',id,actor:'a'},t+3600000);assert.equal(val(s,'workers'),1);assert.equal(s.settlements[id].workers.length,0);
});
test('single and multiple claims are transactional, exact rewards and no repeated collection',()=>{
 let s=fresh(t);s.wins.grama=5;s.avatar.xp.FOR=400;s=migrate(s);
 const eligible=quests.filter(q=>questValue(s,q)>=q.target),ids=eligible.map(q=>q.id);
 assert.ok(ids.length>=3);const before=structuredClone(s);
 assert.throws(()=>act(s,{type:'questBatch',ids:[...ids,ids[0]]},t));
 assert.throws(()=>act(s,{type:'questBatch',ids:[...ids,obj('raised',1000).id]},t));
 assert.deepEqual(s,before);
 s=act(s,{type:'questBatch',ids},t);assert.equal(Object.keys(s.progress.questClaims).length,ids.length);
 for(const key of ['gold','diamonds','xp','bones'])assert.equal(s[key]-before[key],eligible.reduce((n,q)=>n+(q[key]||0),0));
 assert.throws(()=>act(s,{type:'questBatch',ids},t));
 const reward=rewardSummary(before,s,{type:'questBatch',ids});assert.match(reward.title,/objetivos concluídos/);
 assert.ok(validate(s));
});
test('all achieved objectives and progress still fit the existing snapshot storage limit',()=>{
 const s=fresh(t);for(const q of quests)s.progress.questClaims[q.id]=true;
 s.units=Array.from({length:200},(_,i)=>({id:'u'+i,species:creatures[i%creatures.length].id,xp:180}));migrate(s);
 assert.ok(validate(s));assert.ok(JSON.stringify(s).length<390000);
});
