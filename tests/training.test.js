import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,act,busy,available,migrate,validate,unitStats,questValue} from '../src/engine.js';
import {programs,trainingSlots,trainingXP} from '../src/training.js';
import {quests} from '../src/data.js';
import {rankCandidates} from '../src/party.js';
import {rewardSummary} from '../src/rewards.js';
const time=1798530000000;
function roster(){const s=fresh(time);s.units=[{id:'rat',species:'rato',xp:0},{id:'wolf',species:'lobo',xp:0}];s.gold=1000;s.bones=20;return s;}
test('training is time based, paid once, locks the servo and awards actual XP once',()=>{
 let s=roster();const p=programs[0],xp=trainingXP(p,unitStats(s.units[0]));
 s=act(s,{type:'trainStart',id:'rat',program:p.id},time);
 const t=s.training[0];assert.equal(s.gold,1000-p.gold);assert.equal(s.bones,20-p.bones);assert.equal(t.end,time+p.duration*1000);assert.equal(t.xp,xp);
 assert.ok(busy(s,'rat'));assert.deepEqual(available(s).map(x=>x.id),['wolf']);assert.equal(s.units[0].xp,0);
 assert.throws(()=>act(s,{type:'trainClaim',id:t.id},t.end-1),/indisponível/);
 assert.throws(()=>act(s,{type:'mission',id:'ronda',ids:['rat']},time));
 assert.throws(()=>act(s,{type:'startBattle',id:'rato',ids:['rat']},time),/ocupada/);
 assert.throws(()=>act(s,{type:'gameStart',id:'runes',actor:'rat'},time),/ocupado/);
 assert.throws(()=>act(s,{type:'trainStart',id:'wolf',program:p.id},time),/vagas/);
 const before=s;s=act(migrate(JSON.parse(JSON.stringify(s))),{type:'trainClaim',id:t.id},t.end);
 assert.equal(s.units[0].xp,xp);assert.equal(s.xp,0);assert.equal(s.gold,before.gold);assert.equal(s.diamonds,before.diamonds);assert.equal(s.progress.trained,1);assert.equal(questValue(s,quests.find(x=>x.id==='train1')),1);
 assert.ok(!busy(s,'rat'));assert.ok(validate(s));assert.equal(rewardSummary(before,s,{type:'trainClaim',id:t.id}).items.find(x=>x.key==='servantXP').amount,xp);
 assert.throws(()=>act(s,{type:'trainClaim',id:t.id},t.end),/indisponível/);
});
test('training slots scale with crypt upgrades; invalid candidates and insufficient resources rejected',()=>{
 let s=roster();assert.equal(trainingSlots(s),1);s.upgrades.cripta=2;assert.equal(trainingSlots(s),2);s.upgrades.cripta=4;assert.equal(trainingSlots(s),3);
 const p=programs[2];assert.throws(()=>act(s,{type:'trainStart',id:'hero',program:p.id},time));assert.throws(()=>act(s,{type:'trainStart',id:'rat',program:'bad'},time));
 s=act(s,{type:'trainStart',id:'rat',program:p.id},time);assert.throws(()=>act(s,{type:'trainStart',id:'rat',program:p.id},time));s.gold=0;
 assert.throws(()=>act(s,{type:'trainStart',id:'wolf',program:p.id},time),/Recursos/);
 const candidates=rankCandidates(s,{mode:'training',training:p});assert.deepEqual(candidates.map(u=>u.id),['wolf']);
});
test('old schema remains valid; tampered training and XP beyond capped bonus rejected',()=>{
 let s=roster();delete s.training;delete s.progress.trained;assert.ok(validate(s));s=migrate(s);assert.deepEqual(s.training,[]);assert.equal(s.progress.trained,0);
 const p=programs[1];assert.equal(trainingXP(p,{DES:1000,SAB:1000}),75);
 s=act(s,{type:'trainStart',id:'rat',program:p.id},time);assert.ok(validate(s));s.training[0].xp=99999;assert.equal(validate(s),false);
});
