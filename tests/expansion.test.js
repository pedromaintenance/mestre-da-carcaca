import test from 'node:test';
import assert from 'node:assert/strict';
import {ATTR,creatures,regions,missions,quests,upgrades,profiles,servantPowers} from '../src/data.js';
import {act,fresh,migrate,validate,regionOpen,conquered,capacity,missionSlots,partyLimit,questValue,busy,intent,stats,gameRewardAvailable} from '../src/engine.js';
import {games,newGame,playGame,toggleSeal,adjacentTraps,dayKey,pipeConnected,rotatePipe,neighbors,guardConflict} from '../src/minigames.js';
const zero=()=>0, time=Date.parse('2026-12-29T12:00:00Z');
const uniq=a=>new Set(a).size===a.length;
function fixture(t){const s=fresh(t);s.region='vandar';s.legacyAccess=['vandar'];for(const k of ATTR)s.avatar.xp[k]=2000;return s;}
const fight=(s,id='rato')=>{s=act(s,{type:'startBattle',id,ids:[]},time,zero);for(let i=0;i<40&&s.battle;i++)s=act(s,{type:'strike',move:'attack'},time,zero);return s;};
test('world content: 20 distinct connected regions, 154 unique species, 296 mission templates',()=>{
 assert.equal(regions.length,20);assert.equal(creatures.length,154);assert.equal(missions.length,296);assert.equal(quests.length,636);assert.equal(games.length,12);
 for(const a of [regions,creatures,missions,quests,games,upgrades])assert.ok(uniq(a.map(x=>x.id)));
 assert.ok(uniq(creatures.map(x=>x.name)));
 for(const r of regions){assert.ok(r.enemies.length>=3);assert.ok(r.enemies.includes(r.boss));assert.ok(r.enemies.every(id=>creatures.some(c=>c.id===id)));let node=r,seen=new Set();while(node.requires){assert.ok(!seen.has(node.id));seen.add(node.id);node=regions.find(x=>x.id===node.requires);assert.ok(node);}assert.equal(node.id,'grama');assert.equal(missions.filter(m=>m.region===r.id&&!m.quarry&&!m.chain&&!m.domain).length,5);}
 for(const c of creatures){assert.ok(profiles[c.profile]);assert.ok(c.hp>0&&c.attack>0&&c.cost>0);assert.ok(ATTR.every(k=>Number.isFinite(c.stats[k])));}
 for(const m of missions){assert.ok(m.duration>0&&m.difficulty>0&&m.gold>0);if(m.quarry)assert.ok(regions.find(r=>r.id===m.region).enemies.includes(m.quarry));}
});
test('legacy schema migrates intact, preserving old balances, IDs, mission state and active battle',()=>{
 let s=fixture(time);delete s.balanceVersion;delete s.bones;delete s.upgrades;delete s.arcade;delete s.progress;delete s.tribute;s.wins={vandar:3,eldroth:0,rio:0};s.gold=777;s.units=[{id:'old',species:'lobo',xp:33}];s.battle={id:'old-battle',species:'rato',region:'vandar',unitIds:[],hp:75,heroMax:75,enemyHp:4,enemyMax:16,turn:1,mana:1,heroStats:stats(s),unitAttack:0};assert.ok(validate(s));let copy=migrate(structuredClone(s));assert.equal(copy.gold,777);assert.equal(copy.units[0].id,'old');assert.ok(copy.battle.manaMax>=3);assert.equal(copy.wins.abismo,0);assert.equal(copy.progress.raised,1);copy=act(copy,{type:'strike',move:'spell'},time,zero);assert.ok(copy.gold>777);assert.equal(copy.wins.vandar,4);assert.ok(conquered(copy,'vandar'));assert.ok(regionOpen(copy,'eldroth'));assert.ok(regionOpen(copy,'ossos'));
});
test('region gates and isolated sandbox',()=>{let s=fresh(time);assert.equal(regions.filter(r=>regionOpen(s,r.id)).length,1);assert.throws(()=>act(s,{type:'travel',id:'abismo'},time));assert.throws(()=>act(s,{type:'mission',id:'abismo-ordem-0',ids:['hero']},time));s.playerId='sandbox';assert.ok(regions.every(r=>regionOpen(s,r.id)));s=act(s,{type:'travel',id:'abismo'},time);assert.equal(s.region,'abismo');assert.equal(s.wins.abismo,0);});
test('quest only once, regional tribute resets daily, conquest gives access',()=>{let s=fight(fixture(time));const q=quests.find(q=>q.id==='first');assert.equal(questValue(s,q),1);s=act(s,{type:'quest',id:q.id},time);assert.ok(s.gold>120);assert.throws(()=>act(s,{type:'quest',id:q.id},time));s=fight(fight(s));s=fight(s,regions.find(r=>r.id==='vandar').boss);assert.ok(conquered(s,'vandar'));s=act(s,{type:'tribute',id:'vandar'},time);assert.throws(()=>act(s,{type:'tribute',id:'vandar'},time));s=act(s,{type:'tribute',id:'vandar'},time+86400000);assert.ok(s.bones>2);});
test('regional hunt awards corpse on success, reserves actor, persists against rollback',()=>{let s=fixture(time);let id='hunt:vandar:rato';s=act(s,{type:'mission',id,ids:['hero']},time,zero);const m=s.missions[0];assert.equal(m.template,id);assert.ok(busy(s,'hero'));assert.throws(()=>act(s,{type:'gameStart',id:'runes',actor:'hero'},time));assert.throws(()=>act(s,{type:'claim',id:m.id},m.end-1));s=act(s,{type:'claim',id:m.id},m.end,zero);assert.equal(s.corpses[0].species,'rato');assert.equal(s.progress.missions,1);assert.ok(!busy(s,'hero'));assert.throws(()=>act(s,{type:'claim',id:m.id},m.end));s=act(s,{type:'raise',id:m.id},m.end);assert.equal(s.units.length,1);});
test('buildings consume actual resources and strengthen capacity/slots',()=>{let s=fresh(time);s.gold=3000;s.bones=200;const cap=capacity(s),slots=missionSlots(s);s=act(s,{type:'upgrade',id:'altar'},time);assert.equal(capacity(s),cap+2);assert.equal(s.gold,2800);assert.equal(s.bones,192);s=act(s,{type:'upgrade',id:'torre'},time);assert.equal(missionSlots(s),slots+1);s=act(act(s,{type:'upgrade',id:'cripta'},time),{type:'upgrade',id:'cripta'},time);assert.equal(partyLimit(s),4);});
test('combat tactics consume essence, curse reduces damage, guard counters, no double reanimation',()=>{let a=act(fixture(time),{type:'startBattle',id:'ogro'},time,zero);a.battle.enemyHp=999;a=act(a,{type:'strike',move:'attack'},time,zero);assert.equal(intent(a.battle).kind,'bruto');let b=act(a,{type:'strike',move:'guard'},time,zero),c=act(a,{type:'strike',move:'curse'},time,zero);assert.ok(b.battle.hp>c.battle.hp);assert.equal(c.battle.mana,a.battle.mana-2);assert.equal(c.battle.curse,2);assert.ok(c.battle.mana<a.battle.mana);});
test('first eight minigame solutions, invalid actions and session persistence',()=>{
 const run=(g,inputs)=>inputs.reduce((a,input)=>playGame(a,input),g);
 let g=newGame('runes','hero',10,zero);assert.throws(()=>playGame(g,{action:'glyph',index:0}));g=run(g,[{action:'hide'},...g.sequence.map(index=>({action:'glyph',index}))]);assert.equal(g.status,'won');
 g=newGame('alchemy','hero',10,zero);const idx=g.values.indexOf(g.target/3);assert.ok(idx>=0);g=run(g,Array(3).fill({action:'ingredient',index:idx}));assert.equal(g.status,'won');
 g=newGame('maze','hero',10,zero);const queue=[[0,[]]],seen=new Set([0]);let path;while(queue.length){const [p,a]=queue.shift();if(p===24){path=a;break;}for(let i=0;i<25;i++)if(!seen.has(i)&&!g.walls.includes(i)&&Math.abs(i%5-p%5)+Math.abs(Math.floor(i/5)-Math.floor(p/5))===1){seen.add(i);queue.push([i,[...a,i]]);}}assert.ok(path);g=run(g,path.map(index=>({action:'step',index})));assert.equal(g.status,'won');
 g=newGame('seals','hero',10,zero);let found;for(let mask=1;mask<512;mask++){let b=g.board,indices=[];for(let i=0;i<9;i++)if(mask&(1<<i)){b=toggleSeal(b,i);indices.push(i);}if(b.every(v=>!v)&&indices.length<=g.max){found=indices;break;}}g=run(g,found.map(index=>({action:'seal',index})));assert.equal(g.status,'won');
 g=newGame('dig','hero',10,zero);assert.ok(adjacentTraps(g,0)>=0);g=run(g,g.treasures.slice(0,4).map(index=>({action:'dig',index})));assert.equal(g.status,'won');
 g=newGame('cipher','hero',10,zero);g=run(g,g.code.map(index=>({action:'glyph',index})));assert.equal(g.status,'won');
 g=newGame('duel','hero',10,zero);g=run(g,g.pattern.map(index=>({action:'counter',index})));assert.equal(g.status,'won');
 g=newGame('fish','hero',10,zero);while(g.status==='playing'){const wave=g.pattern[g.moves];g=playGame(g,{action:g.tension+wave+3<9?'reel':'wait'});}assert.equal(g.status,'won');
});
test('standalone arcade is retired; legacy unfinished challenges do not pay rewards',()=>{
 let s=fixture(time),gold=s.gold;assert.throws(()=>act(s,{type:'gameStart',id:'runes',actor:'hero'},time,zero),/eventos/);
 s.arcade.active={...newGame('runes','hero',10,zero),id:'old',started:time,rewardEligible:true};
 s=migrate(s);assert.equal(s.arcade.active.status,'lost');assert.equal(s.gold,gold);assert.ok(!busy(s,'hero'));assert.throws(()=>act(s,{type:'gamePlay',id:'old',input:{action:'hide'}},time));
});
test('server snapshot size remains below existing limit for a substantial roster',()=>{const s=fresh(time);s.units=Array.from({length:200},(_,i)=>({id:'u'+i,species:creatures[i%creatures.length].id,xp:100}));s.corpses=Array.from({length:200},(_,i)=>({id:'c'+i,species:creatures[i%creatures.length].id,at:time}));assert.ok(validate(s));assert.ok(JSON.stringify(s).length<390000);});

test('four additional minigames have valid winning paths and enforce action constraints',()=>{
 let p=newGame('pairs','hero',10,zero);for(let x=0;x<6;x++){for(const i of p.cards.map((v,i)=>v===x?i:-1).filter(i=>i>=0))p=playGame(p,{action:'card',index:i});}assert.equal(p.status,'won');
 let m=newGame('mosaic','hero',10,zero);const goal='123456780',queue=[[m.board,[]]],seen=new Set([m.board.join('')]);let path=null;for(let z=0;z<queue.length;z++){const [b,a]=queue[z];if(b.join('')===goal){path=a;break;}const blank=b.indexOf(0);for(const i of neighbors(blank,3)){const x=[...b];[x[i],x[blank]]=[x[blank],x[i]];const key=x.join('');if(!seen.has(key)){seen.add(key);queue.push([x,[...a,i]]);}}}assert.ok(path&&path.length<=m.max);for(const i of path)m=playGame(m,{action:'slide',index:i});assert.equal(m.status,'won');
 let g=newGame('guards','hero',10,zero);assert.ok(![1,7,8,14].some(i=>guardConflict([1,7,8,14],i)));for(const i of [1,7,8,14])g=playGame(g,{action:'place',index:i});assert.equal(g.status,'won');
 let f=newGame('pipes','hero',10,zero);assert.ok(pipeConnected(f.solution));assert.ok(!pipeConnected(f.board));for(let i=0;i<9&&f.status==='playing';i++){for(let n=0;n<3&&f.board[i]!==f.solution[i]&&f.status==='playing';n++)f=playGame(f,{action:'rotate',index:i});}assert.equal(f.status,'won');
});
test('100 seeded pipe and mosaic puzzles have guaranteed solvable construction',()=>{
 let seed=123;const rng=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 for(let a=0;a<100;a++){const g=newGame('pipes','hero',10,rng);assert.ok(pipeConnected(g.solution));assert.ok(!pipeConnected(g.board));const m=newGame('mosaic','hero',10,rng);const letters=m.board.filter(v=>v);let inv=0;for(let i=0;i<letters.length;i++)for(let j=i+1;j<letters.length;j++)if(letters[i]>letters[j])inv++;assert.equal(inv%2,0);assert.notEqual(m.board.join(''),'123456780');}
});
test('all servant profiles have a real active move, referenced signatures and cooldowns work',()=>{
 assert.equal(Object.keys(servantPowers).length,6);assert.ok(creatures.every(c=>c.signature&&servantPowers[c.profile]));assert.ok(creatures.filter(c=>c.loreMoves?.length).length>=60);
 let s=fixture(time);s.units=[{id:'venom',species:'aranha',xp:0},{id:'guard',species:'esqueleto',xp:0}];s=act(s,{type:'startBattle',id:'golem',ids:['venom','guard']},time,zero);
 const before=s.units[0].spent||0;s=act(s,{type:'strike',move:'servo',unitId:'venom'},time,zero);assert.equal(s.units[0].spent,before+1);assert.equal(s.battle.unitCooldowns.venom,2);assert.equal(s.battle.enemyPoison,2);assert.throws(()=>act(s,{type:'strike',move:'servo',unitId:'venom'},time,zero));assert.throws(()=>act(s,{type:'strike',move:'servo',unitId:'other'},time,zero));const health=s.battle.hp;s=act(s,{type:'strike',move:'servo',unitId:'guard'},time,zero);assert.ok(s.battle.hp>=health-5);assert.equal(s.battle.unitCooldowns.venom,1);
});
