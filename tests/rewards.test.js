import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,act,level} from '../src/engine.js';
import {rewardSummary} from '../src/rewards.js';
import {regions,missions,quests,CONFIG} from '../src/data.js';
const t=Date.UTC(2026,11,29),zero=()=>0;
const apply=(s,a,at=t,rng=zero)=>{const next=act(s,a,at,rng);return [next,rewardSummary(s,next,a)];};
const amount=(r,key)=>r.items.find(x=>x.key===key)?.amount||0;

test('victory shows actual loot, guardian bonus, corpse, servant XP, level and region unlock without mutating states',()=>{
 let s=fresh(t),r=regions.find(x=>x.id==='grama');
 s.wins[r.id]=r.threshold-1;s.xp=39;s.units=[{id:'u',species:'rato',xp:0}];
 s=act(s,{type:'startBattle',id:r.boss,ids:['u']},t,zero);
 s.battle.enemyHp=1;let saved=JSON.stringify(s);
 const [next,summary]=apply(s,{type:'strike',move:'attack'});
 const savedNext=JSON.stringify(next);
 assert.equal(summary.title,'Guardião derrotado!');
 assert.equal(amount(summary,'gold'),next.gold-s.gold);
 assert.equal(amount(summary,'diamonds'),1);
 assert.equal(amount(summary,'xp'),next.xp-s.xp);
 assert.equal(amount(summary,'bones'),next.bones-s.bones);
 assert.equal(amount(summary,'servantXP'),next.units[0].xp);
 assert.equal(amount(summary,'corpses'),1);
 assert.ok(summary.milestones.includes('Nível '+level(next)+' alcançado!'));
 assert.ok(summary.milestones.includes('Região conquistada: '+r.name));
 assert.ok(summary.milestones.some(m=>m.startsWith('Nova região:')));
 assert.equal(JSON.stringify(s),saved);
 assert.deepEqual(rewardSummary(s,next,{type:'strike',move:'attack'}),summary);
 assert.equal(JSON.stringify(next),savedNext);
});

test('no victory popup for ordinary strike, retreat or loss',()=>{
 let s=act(fixture(t),{type:'startBattle',id:'rato'},t,zero);
 s.battle.enemyHp=99999;
 const [after,res]=apply(s,{type:'strike',move:'attack'});
 assert.equal(res,null);
 assert.equal(apply(after,{type:'retreat'})[1],null);
 s.battle.hp=1;
 const [lost,summary]=apply(s,{type:'strike',move:'attack'});
 assert.equal(lost.battle,null);assert.equal(summary,null);
});

test('full ossuary never displays a nonexistent corpse',()=>{
 let s=act(fixture(t),{type:'startBattle',id:'rato'},t,zero);
 s.battle.enemyHp=1;s.corpses=Array.from({length:CONFIG.maxCorpses},(_,i)=>({id:'c'+i,species:'rato',at:t}));
 const [,res]=apply(s,{type:'strike',move:'attack'});
 assert.equal(amount(res,'corpses'),0);assert.match(res.note,/ossuário está cheio/);
});

test('all mission result categories show the actual collected resources, including failure XP',()=>{
 for(const result of ['excepcional','sucesso','parcial','fracasso']){
  let s=fixture(t);s.units=[{id:'u',species:'rato',xp:0}];
  s=act(s,{type:'mission',id:'ronda',ids:['hero','u']},t,zero);const m=s.missions[0];m.result=result;
  const [next,res]=apply(s,{type:'claim',id:m.id},m.end);
  assert.equal(res.tone,result==='fracasso'?'neutral':result==='parcial'?'partial':'victory');
  assert.equal(amount(res,'xp'),next.xp-s.xp);assert.equal(amount(res,'gold'),next.gold-s.gold);
  assert.equal(amount(res,'bones'),next.bones-s.bones);
  assert.equal(amount(res,'servantXP'),next.units[0].xp);
  assert.ok(amount(res,'xp')>0);
  if(result==='fracasso')assert.equal(amount(res,'gold'),0);
  assert.equal(rewardSummary(next,next,{type:'claim',id:m.id}),null);
  assert.throws(()=>act(next,{type:'claim',id:m.id},m.end,zero));
 }
});

test('ritual victory rewards and practice result match engine, intermediate moves are silent',()=>{
 for(const capped of [false,true]){
  let s=fixture(t);
  if(capped){s=act(s,{type:'gameStart',id:'guards',actor:'hero'},t,zero);s.arcade.active.rewardEligible=false;}
  else s=act(s,{type:'gameStart',id:'guards',actor:'hero'},t,zero);
  const id=s.arcade.active.id;
  for(const i of [1,7,8]){const [next,res]=apply(s,{type:'gamePlay',id,input:{action:'place',index:i}});assert.equal(res,null);s=next;}
  const [next,res]=apply(s,{type:'gamePlay',id,input:{action:'place',index:14}});
  assert.equal(res.title,'Ritual concluído!');
  assert.equal(amount(res,'gold'),next.gold-s.gold);
  assert.equal(amount(res,'xp'),next.xp-s.xp);
  if(capped){assert.equal(res.items.length,0);assert.match(res.note,/treino/);}
 }
});

test('quest, tribute and reanimation have their own result summaries',()=>{
 let s=fixture(t);const q=quests.find(x=>x.metric==='wins');s.wins.vandar=q.target;
 let [next,res]=apply(s,{type:'quest',id:q.id});
 assert.equal(amount(res,'gold'),q.gold);assert.equal(amount(res,'diamonds'),q.diamonds);
 assert.match(res.title,/Objetivo/);
 next.wins.vandar=regions.find(r=>r.id==='vandar').threshold;next.progress.bosses.vandar=true;
 [next,res]=apply(next,{type:'tribute',id:'vandar'});assert.match(res.title,/Tributo/);assert.ok(amount(res,'bones')>0);
 next.corpses=[{id:'c',species:'rato',at:t}];
 [next,res]=apply(next,{type:'raise',id:'c'});assert.equal(amount(res,'servants'),1);assert.equal(amount(res,'diamonds'),0);assert.match(res.note,/1 diamante/);
});

function fixture(t){const s=fresh(t);s.region='vandar';s.legacyAccess=['vandar'];for(const k of Object.keys(s.avatar.xp))s.avatar.xp[k]=1600;return s;}
