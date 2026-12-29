import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,act,migrate,validate,stats,unitStats,regionOpen,conquered,busy,combatReadyParty,capacity,missionSlots,chance} from '../src/engine.js';
import {regions,creatures,missions,ATTR} from '../src/data.js';
import {avatarStats,vitals,healCost,bond,servantHit,gear} from '../src/balance.js';
import {localities,microEvents} from '../src/exploration-data.js';
import {eventOdds} from '../src/exploration.js';
import {settlement,guardLimit,assignment,raidStrength,productionRate,stockLimit} from '../src/territory.js';
import {rewardSummary} from '../src/rewards.js';
const t=Date.UTC(2026,11,29),zero=()=>0,H=3600000;
const start=(s,id,ids=[])=>act(s,{type:'startBattle',id,ids},s.lastNow,zero);
const strike=(s,move,unitId)=>act(s,{type:'strike',move,unitId},s.lastNow,zero);
const z=(i,species='humano-salteador')=>({id:'u'+i,species,xp:0});
const site=localities.find(x=>x.region==='grama').id;
test('real Avatar attributes start at one; local XP cannot inflate them; imported progression has no cap',()=>{
 let s=fresh(t);assert.deepEqual(Object.values(stats(s)),[1,1,1,1,1,1]);s.xp=1e8;assert.equal(stats(s).FOR,1);s.avatar.xpPerLevel=150;s.avatar.xp.FOR=149;assert.equal(stats(s).FOR,1);s.avatar.xp.FOR=150;assert.equal(stats(s).FOR,2);s.avatar.xp.FOR=1500000;assert.equal(stats(s).FOR,10001);assert.equal(s.region,'grama');
});
test('guardian strength grows strictly between campaign tiers; fresh routes require actual guardian and wins',()=>{
 const boss=r=>creatures.find(c=>c.id===r.boss);
 for(let tier=1;tier<=9;tier++){const old=regions.filter(r=>r.rank===tier-1).map(boss),next=regions.filter(r=>r.rank===tier).map(boss);assert.ok(Math.min(...next.map(c=>c.hp))>Math.max(...old.map(c=>c.hp)));assert.ok(Math.min(...next.map(c=>c.attack))>=Math.max(...old.map(c=>c.attack)));}
 const s=fresh(t),r=regions[0];s.wins[r.id]=r.threshold;assert.equal(conquered(s,r.id),false);assert.equal(regionOpen(s,'vandar'),false);s.progress.bosses[r.id]=true;assert.ok(regionOpen(s,'vandar'));assert.equal(regionOpen(s,'thargrid'),false);
});
test('low charisma blocks even an overwhelmingly powerful entourage on social scenes',()=>{
 const s=fresh(t),e=microEvents.find(e=>e.region==='grama'&&e.options.some(o=>o.attrs.includes('CAR'))),o=e.options.find(o=>o.attrs.includes('CAR'));
 const elite=Object.fromEntries(ATTR.map(k=>[k,1000])),weak=eventOdds(s,e,o,stats(s),[elite,elite]).chance;
 assert.ok(weak<.08);s.avatar.xp.CAR=4900;assert.ok(eventOdds(s,e,o,stats(s),[elite,elite]).chance>weak*5);
});
test('weak necromancer cannot use a legendary captured brute at full effectiveness; no doubled bonus damage',()=>{
 let s=fresh(t);s.units=[z(0,'draco'),z(1,'golem'),z(2,'espectro')];const u=s.units[0];const weak=bond(s,u);s.avatar.xp.CAR=15000;s.avatar.xp.SAB=15000;assert.ok(bond(s,u)>weak*2);
 s=fresh(t);s.units=[z(0),z(1)];s=start(s,'guardiao-celeiro',s.units.map(u=>u.id));const b=s.battle;b.enemyHp=1000;b.enemyMax=1000;
 const attack=strike(s,'attack'),command=strike(s,'command'),alone=start(fresh(t),'guardiao-celeiro');
 alone.battle.enemyHp=1000;alone.battle.enemyMax=1000;
 assert.equal(1000-attack.battle.enemyHp,1000-strike(alone,'attack').battle.enemyHp);
 assert.ok(1000-command.battle.enemyHp<=1+s.units.reduce((n,u)=>n+servantHit(s,u),0));
});
test('spells and servant powers spend their own essence, wounds survive retreat, healing charges gold',()=>{
 let s=fresh(t);s.units=[z(0,'aranha')];s=start(s,'guardiao-celeiro',['u0']);s=strike(s,'spell');assert.equal(vitals(s,'hero').essence,2);const mana=vitals(s,'hero').essence;s=strike(s,'servo','u0');assert.equal(vitals(s,'u0').essence,vitals(s,'u0').essenceMax-1);assert.equal(vitals(s,'hero').essence,mana);s=strike(s,'guard');assert.equal(vitals(s,'hero').essence,mana);
 const pv=vitals(s,'hero').hp;s=act(s,{type:'retreat'},t);assert.equal(vitals(s,'hero').hp,pv);assert.ok(pv<vitals(s,'hero').hpMax);assert.ok(vitals(s,'u0').hp<vitals(s,'u0').hpMax);
 const cost=healCost(s,'hero','both'),gold=s.gold;s=act(s,{type:'heal',id:'hero',what:'both'},t);assert.equal(s.gold,gold-cost);assert.equal(vitals(s,'hero').hp,vitals(s,'hero').hpMax);assert.equal(vitals(s,'hero').essence,vitals(s,'hero').essenceMax);assert.throws(()=>act(s,{type:'heal',id:'hero',what:'both'},t));
});
test('100 servants can be sent on simultaneous independent errands, without command or global slot restrictions',()=>{
 let s=fresh(t);s.units=Array.from({length:100},(_,i)=>z(i));assert.equal(capacity(s),Infinity);assert.equal(missionSlots(s),Infinity);
 for(const u of s.units)s=act(s,{type:'mission',id:'carregar',ids:[u.id]},t,zero);
 assert.equal(s.missions.length,100);assert.ok(s.units.every(u=>busy(s,u.id)));assert.ok(validate(s));assert.ok(JSON.stringify(s).length<390000);
 const mid=s.missions[0].id;s=act(s,{type:'claim',id:mid},s.missions[0].end,zero);assert.equal(busy(s,'u0'),false);assert.equal(busy(s,'u1'),true);
});
test('all 50 settlement vaults can be assaulted; conquest, loot, workers and garrison are saved; one raid after absence',()=>{
 let s=fresh(t);s.gold=1000;s.resources.wood=30;s.resources.stone=30;s.units=Array.from({length:5},(_,i)=>z(i));s.playerId='sandbox';
 assert.equal(localities.length,50);for(const l of localities)assert.ok(settlement(s,l.id).stock.gold>0);
 const initial=settlement(s,site).stock.gold;s=act(s,{type:'settlementAttack',id:site,ids:['u0']},t,zero);assert.ok(busy(s,'u0'));const end=s.settlements[site].assault.end;
 assert.throws(()=>act(s,{type:'settlementClaim',id:site},end-1));const before=s;s=act(s,{type:'settlementClaim',id:site},end,zero);assert.ok(s.settlements[site].owned);assert.equal(s.gold-before.gold,Math.floor(initial*.5));assert.equal(rewardSummary(before,s,{type:'settlementClaim',id:site}).title,'Assentamento conquistado!');assert.equal(guardLimit(s.settlements[site]),2);
 for(const id of ['u1','u2'])s=act(s,{type:'settlementAssign',id:site,actor:id,role:'guard'},end);
 assert.throws(()=>act(s,{type:'settlementAssign',id:site,actor:'u3',role:'guard'},end));
 s=act(s,{type:'settlementUpgrade',id:site},end);assert.equal(guardLimit(s.settlements[site]),4);
 s=act(s,{type:'settlementAssign',id:site,actor:'u3',role:'worker'},end);assert.ok(productionRate(s,site,s.settlements[site])>0);assert.equal(assignment(s,'u3').role,'worker');
 assert.throws(()=>act(s,{type:'mission',id:'carregar',ids:['u3']},end));
 const g=s.settlements[site].stock.gold;s=act(s,{type:'worldTick'},end+24*H);const d=s.settlements[site];assert.ok(d.stock.gold>=g);assert.equal(d.lastRaid.won,true);assert.equal(d.nextRaid,end+36*H);assert.ok(d.stock.gold<=stockLimit(s,d)*5);assert.ok(vitals(s,'u1').hp<vitals(s,'u1').hpMax);
 const same=act(s,{type:'worldTick'},end+24*H);assert.deepEqual(same.settlements[site],d);assert.ok(validate(migrate(JSON.parse(JSON.stringify(same)))));
 s=act(same,{type:'settlementCollect',id:site},end+24*H);assert.equal(s.settlements[site].stock.gold,0);
});
test('unguarded territory loses part of its own stock, not the central wallet; no duplicate raid on reload',()=>{
 let s=fresh(t);s.units=[z(0)];s=act(s,{type:'settlementAttack',id:site,ids:['u0']},t,zero);s=act(s,{type:'settlementClaim',id:site},s.settlements[site].assault.end,zero);const d=s.settlements[site],g=s.gold,n=d.stock.gold;
 s=act(s,{type:'worldTick'},d.nextRaid,zero);assert.equal(s.settlements[site].lastRaid.won,false);assert.equal(s.settlements[site].stock.gold,n-Math.floor(n*.45));assert.equal(s.gold,g);
});
test('equipment is a real unique item, can transfer between hero and any servant, never creates copies',()=>{
 let s=fresh(t);s.gold=1000;s.units=[z(0)];s=act(s,{type:'buyGear',id:'knife'},t);assert.equal(s.inventory.knife,1);s=act(s,{type:'equipGear',id:'knife',actor:'hero'},t);assert.equal(stats(s).FOR,3);assert.equal(avatarStats(s).FOR,1);assert.equal(s.inventory.knife,0);assert.throws(()=>act(s,{type:'equipGear',id:'knife',actor:'u0'},t));
 s=act(s,{type:'unequipGear',id:'weapon',actor:'hero'},t);const f=unitStats(s.units[0]).FOR;s=act(s,{type:'equipGear',id:'knife',actor:'u0'},t);assert.equal(unitStats(s.units[0]).FOR,f+2);assert.equal(s.inventory.knife,0);assert.equal(stats(s).FOR,1);assert.ok(validate(s));assert.throws(()=>act(s,{type:'buyGear',id:'twilight'},t));
});
test('old campaign progress and creature IDs survive rebalance, and old saves retain access',()=>{
 let s=fresh(t);delete s.balanceVersion;s.region='thargrid';s.wins.vandar=99;s.gold=777;s.units=[z(0,'draco')];s=migrate(s);assert.equal(s.gold,777);assert.equal(s.units[0].species,'draco');assert.ok(conquered(s,'vandar'));assert.ok(regionOpen(s,'thargrid'));assert.ok(validate(s));
});
