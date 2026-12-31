import {migrateSociety,validSociety,updateSociety,applySociety,resolveCivicRequest} from './society.js?v=0.8.4';
import {migrateLogistics,validLogistics,convoyAssignment,applyLogistics,updateAutomation} from './logistics.js?v=0.8.4';
import {migrateIndustry,validIndustry,industryAssignment,updateIndustry,applyIndustry} from './industry.js?v=0.8.4';
import {readyMissions,canTreat,collectibleSites,gearBatchLimit} from './management.js?v=0.8.4';
import {migrateProfessions,validProfessions,missionProfession,creditMissionCareers} from './professions.js?v=0.8.4';
import {migrateMissionBoard,validMissionBoard,validOffer,missionById,missionTeamLimit,calibratedMission,rotateMission,permanentAvailable,completePermanentMission,civicMissionAvailable} from './mission-generator.js?v=0.8.4';
import {migrateChronicle,validChronicle,recordChronicle,chronicleMetrics,bumpChronicle,countMission} from './chronicle.js?v=0.8.4';
import {localityById,eventById} from './exploration-data.js?v=0.8.4';
import {currentSite,migrateExploration,validExploration,drawExploration,eventOdds,eventPayout,eventChallenge} from './exploration.js?v=0.8.4';
import {ATTR,creatures,regions,missions,CONFIG,profiles,quests,upgrades,servantPowers} from './data.js?v=0.8.4';
import {applyRitual,migrateRituals,validRituals} from './rituals.js?v=0.8.4';
import {games,newGame,playGame,dayKey} from './minigames.js?v=0.8.4';
import {domainPaths,domainState,domainCost,tributeYield,domainChanceBonus,domainDeveloped,DOMAIN_MAX} from './domains.js?v=0.8.4';
import {migrateCollection,collectionStats} from './collection.js?v=0.8.4';
import {programs,trainingSlots,trainingFor,trainingXP,validTraining} from './training.js?v=0.8.4';
import {avatarStats,heroStats,servantStats,actorFor,vitals,setVitals,wear,healthy,healCost,healActor,bond,servantHit,oddsCurve,actorPower,combatOrderPower,migrateBalance,validBalance,isConquered,buyGear,equipGear,unequipGear,itemById} from './balance.js?v=0.8.4';
import {assignment,migrateTerritory,validTerritory,updateTerritory,applyTerritory} from './territory.js?v=0.8.4';
export const uid=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const find=(arr,id)=>arr.find(x=>x.id===id);
const die=(min,max,rng)=>Math.floor(rng()*(max-min+1))+min;
const num=(n,def=0)=>Number.isFinite(n)&&n>=0?n:def;
export function fresh(now=Date.now()){return migrate({schema:1,playerId:'pedro',name:'Mr. Love',gold:80,diamonds:1,xp:0,avatar:{xp:Object.fromEntries(ATTR.map(k=>[k,0])),xpPerLevel:100,updatedAt:null},units:[],corpses:[],missions:[],battle:null,region:'grama',balanceVersion:3,wins:{vandar:0,eldroth:0,rio:0},log:[],lastNow:now,seq:0});}
// Mantém schema 1 e os IDs antigos; o backend existente aceita campos adicionais.
export function migrate(s){
 s.wins??={};for(const r of regions)s.wins[r.id]=num(s.wins[r.id]);
 s.bones=num(s.bones);s.upgrades??={};for(const u of upgrades)s.upgrades[u.id]=clamp(Math.floor(num(s.upgrades[u.id])),0,u.max);
 s.progress??={};const p=s.progress;p.raised=num(p.raised,s.units.length);p.missions=num(p.missions,s.missions.filter(x=>x.claimed).length);p.games=num(p.games);
 p.defeated??={};p.bosses??={};p.gameTypes??={};p.questClaims??={};p.contracts??={};
 // Recupera uso recente conhecido de saves anteriores; novos usos são registrados ao enviar o servo.
 for(const u of s.units){if(!Number.isFinite(u.lastUsedAt)){const times=s.missions.filter(m=>m.unitIds.includes(u.id)).map(m=>m.start||0);if(s.battle?.unitIds?.includes(u.id))times.push(s.battle.started||s.lastNow);if(s.arcade?.active?.actor===u.id)times.push(s.arcade.active.started||0);u.lastUsedAt=Math.max(0,...times);}}
 // Uma formação salva não é uma reserva de unidade. Missão/treino jamais a apagam.
 const preset=Array.isArray(s.combatParty)?s.combatParty:s.battle?.unitIds||[];
 s.combatParty=[...new Set(preset)].filter(id=>id!=='hero'&&s.units.some(u=>u.id===id)).slice(0,partyLimit(s));
 s.training??=[];p.trained=num(p.trained);s.domains??={};p.domainOrders=num(p.domainOrders);p.domainDays??={};migrateCollection(s);
 s.tribute??={};s.arcade??={active:null,day:'',counts:{},total:0};s.arcade.counts??={};s.arcade.total=num(s.arcade.total);
 migrateExploration(s);migrateBalance(s);migrateTerritory(s);migrateRituals(s);migrateIndustry(s);migrateLogistics(s);migrateSociety(s);
 if(s.arcade.active?.status==='playing'&&!fieldSessionValid(s,s.arcade.active))s.arcade.active={...s.arcade.active,status:'lost',message:'Desafio antigo encerrado; os minigames agora estão nos eventos.'};
 if(s.battle){const b=s.battle;b.manaMax??=3;b.poison??=0;b.curse??=0;b.ward??=0;b.history??=[];b.unitAttack??=0;b.unitIds??=[];b.last??='O combate começa.';b.enemyGuard??=false;b.enemyPoison??=0;b.unitCooldowns??={};}
 migrateProfessions(s,missions);migrateChronicle(s);migrateMissionBoard(s);return s;
}
export function validate(s){return !!(s&&s.schema===1&&typeof s.playerId==='string'&&ATTR.every(k=>Number.isFinite(s.avatar?.xp?.[k])&&s.avatar.xp[k]>=0)&&Number.isFinite(s.avatar.xpPerLevel)&&s.avatar.xpPerLevel>0&&['gold','diamonds','xp','lastNow','seq'].every(k=>Number.isFinite(s[k])&&s[k]>=0)&&['units','corpses','missions','log'].every(k=>Array.isArray(s[k]))&&regions.some(r=>r.id===s.region)&&s.wins&&['vandar','eldroth','rio'].every(k=>Number.isFinite(s.wins[k])&&s.wins[k]>=0)&&s.units.every(u=>u&&typeof u.id==='string'&&find(creatures,u.species)&&Number.isFinite(u.xp)&&u.xp>=0)&&s.corpses.every(c=>c&&typeof c.id==='string'&&find(creatures,c.species))&&s.missions.every(m=>m&&(find(missions,m.template)||m.offer?.locked===true&&m.offer.id===m.template&&validOffer(m.offer))&&Array.isArray(m.unitIds)&&Number.isFinite(m.end))&&validMissionBoard(s)&&validTraining(s)&&validExploration(s)&&validBalance(s)&&validTerritory(s)&&validRituals(s)&&validChronicle(s)&&validProfessions(s)&&validIndustry(s)&&validLogistics(s)&&validSociety(s)&&(!s.arcade?.active?.field||s.arcade.active.status!=='playing'||fieldSessionValid(s,s.arcade.active))&&(!s.battle||find(creatures,s.battle.species)&&find(regions,s.battle.region)&&Array.isArray(s.battle.unitIds)));}
export const level=s=>1+Math.floor(Math.sqrt(s.xp/40));
export const stats=heroStats;
export const unitStats=servantStats;
// Kept only for integrations that previously displayed command. No command gate.
export const capacity=()=>Infinity;
export const partyLimit=s=>CONFIG.partyLimit+Math.floor((s.upgrades?.cripta||0)/2);
export const missionSlots=()=>Infinity;
export const busy=(s,id)=>!!convoyAssignment(s,id)||!!industryAssignment(s,id)||!!assignment(s,id)||!!trainingFor(s,id)||s.missions.some(m=>!m.claimed&&m.unitIds.includes(id))||!!s.battle?.unitIds.includes(id)||(id==='hero'&&!!s.battle)||!!(s.arcade?.active?.status==='playing'&&s.arcade.active.actor===id);
export function combatReadyParty(s){return [...new Set(s.combatParty||[])].filter(id=>id!=='hero'&&healthy(s,id)&&!busy(s,id)).slice(0,partyLimit(s));}
export const available=s=>s.units.filter(u=>!busy(s,u.id)&&healthy(s,u.id));
export const nowFor=(s,now=Date.now())=>Math.max(s.lastNow,now);
function log(s,msg,now){s.log.unshift({id:uid(),at:now,msg});s.log=s.log.slice(0,100);}
export function chance(s,m,ids){
 const profession=missionProfession(m);
 if(m.generated)return oddsCurve(combatOrderPower(s,ids,m.attr,m.secondary,{profession}),calibratedMission(s,m).difficulty);
 const demanding=!!m.quarry||['Incursão','Contrato','Domínio'].includes(m.kind);
 const power=combatOrderPower(s,ids,m.attr,m.secondary,{authority:demanding,profession}),base=oddsCurve(power,m.difficulty);
 const bonus=domainChanceBonus(s,m.region);
 return clamp(base+bonus,.005,.95);
}
export const regionOpen=(s,id)=>{const r=find(regions,id);if(!r)return false;return s.playerId==='sandbox'||(s.legacyAccess||[]).includes(id)||r.requirements.every(req=>isConquered(s,req));};
export function missionStatus(s,m,at=nowFor(s)){if(!m)return 'locked';if(m.generated){if(s.missions.some(x=>!x.claimed&&x.template===m.id))return 'active';return m.civic?(civicMissionAvailable(s,m,at)?'open':'done'):m.permanent?(permanentAvailable(s,m)?'open':'locked'):s.missionBoard?.offers.some(o=>o.id===m.id)?'open':'done';}if(m.region&&!regionOpen(s,m.region))return 'region';if(m.quarry&&find(regions,m.region)?.boss===m.quarry&&!s.progress.bosses?.[m.region])return 'guardian';if(m.domain){if(!conquered(s,m.region))return 'conquest';if(s.missions.some(x=>!x.claimed&&x.template===m.id))return 'active';if(s.progress?.domainDays?.[m.id]===dayKey(at))return 'daily';}if(m.chain){if(s.progress?.contracts?.[m.id])return 'done';if(s.missions.some(x=>!x.claimed&&x.template===m.id))return 'active';if(m.prerequisite&&!s.progress?.contracts?.[m.prerequisite])return 'locked';}return 'open';}
export const conquered=isConquered;
export function questValue(s,q,metrics=null){return (metrics||chronicleMetrics(s))[q.metric]||0;}

export const upgradeCost=(s,u)=>({gold:u.gold*((s.upgrades?.[u.id]||0)+1),bone:u.bone*((s.upgrades?.[u.id]||0)+1)});
export function intent(b){const c=find(creatures,b.species);if(!c)return {kind:'normal',name:'Ataque direto'};if(b.turn%3===1)return {kind:c.profile,name:c.signature||profiles[c.profile].intent};return {kind:'normal',name:b.turn%3===2?'Pressão contínua':'Ataque direto'};}
export function gameRewardAvailable(s,kind,now){const a=s.arcade||{};if(a.day!==dayKey(now))return true;return (a.counts?.[kind]||0)<2&&(a.total||0)<12;}
function addCorpse(s,c,id,now){if(s.corpses.length>=CONFIG.maxCorpses)return false;s.corpses.push({id,species:c.id,at:now});return true;}
function recordVictory(s,c,region,now){
 const owned=conquered(s,region);s.progress.seenSpecies[c.id]=true;s.progress.defeated[c.id]=(s.progress.defeated[c.id]||0)+1;s.wins[region]++;
 const r=find(regions,region);if(c.id===r.boss&&!s.progress.bosses[region]){s.progress.bosses[region]=true;s.bones+=5+Math.ceil(c.threat/2);s.diamonds++;log(s,'Guardião de '+r.name+' vencido! +1 diamante e matéria óssea.',now);}
 if(!owned&&conquered(s,region))log(s,'Domínio conquistado: '+r.name,now);
}
function fieldSessionValid(s,g){
 const f=g?.field,e=s.exploration?.active,event=eventById(e?.eventId);
 return !!(f&&g.actor==='hero'&&e?.kind==='event'&&f.encounter===e.id&&event?.options.some(o=>o.id===f.choice)&&games.some(x=>x.id===g.kind)&&Number.isInteger(f.stage)&&Number.isInteger(f.stages)&&f.stage>=1&&f.stage<=f.stages&&f.stages<=3&&Number.isInteger(f.bonus)&&f.bonus>=0&&f.bonus<=3&&!s.battle);
}
function fieldRound(kind,field,now,rng){
 const g=newGame(kind,'hero',8+7*field.bonus,rng);
 if(kind==='runes')g.sequence=g.sequence.slice(0,5);
 if(kind==='dig')g.max=Math.max(12,g.max); // safe cells can always be investigated
 if(kind==='maze')g.max=9+field.bonus*2;
 // Alternar pulsos de tensão evita uma sequência aleatória sem janela de recuperação.
 if(kind==='fish'){g.max=14+field.bonus;g.pattern=[];while(g.pattern.length<g.max){const wave=[-1,0,1];for(let i=2;i>0;i--){const j=Math.floor(rng()*(i+1));[wave[i],wave[j]]=[wave[j],wave[i]];}g.pattern.push(...wave);}}
 if(kind==='duel')g.required=field.bonus===0?5:field.bonus>=2?3:4;
 if(kind==='pairs')g.max=11+field.bonus*2;
 if(kind==='seals')g.max=5+field.bonus*2;
 if(kind==='mosaic')g.max=18+field.bonus*3;
 if(kind==='guards'){
  const solution=rng()<.5?[1,7,8,14]:[2,4,11,13],open=[...Array(16).keys()].filter(i=>!solution.includes(i));
  g.blocked=[];for(let i=0;i<3-field.bonus/2;i++)g.blocked.push(...open.splice(Math.floor(rng()*open.length),1));
  g.max=8+field.bonus*2;
 }
 return {...g,field,id:uid(),started:now};
}
function finishField(s,g,success,now,log){
 if(!fieldSessionValid(s,g))throw Error('Cena inválida ou encerrada.');
 const x=s.exploration.active,event=eventById(x.eventId),option=event.options.find(o=>o.id===g.field.choice),revisit=x.revisit===true;
 if(revisit&&s.exploration.repeatDays[event.region]===dayKey(now))throw Error('Reencontro já registrado.');
 const payout=eventPayout(event,option,success,revisit);s.gold+=payout.gold;s.bones+=payout.bones;s.xp+=payout.xp;
 const result={choice:option.id,outcome:success?'success':'partial',trust:payout.trust,at:Math.floor(now)};
 if(revisit){s.exploration.repeatDays[event.region]=dayKey(now);s.exploration.lastRevisit={...result,eventId:event.id,encounter:x.id};}
 else s.exploration.results[event.id]=result;
 if(success){s.progress.games++;s.progress.gameTypes[g.kind]=true;bumpChronicle(s,'fieldWins');}
 g.reward=payout;s.arcade.active=g;s.exploration.active=null;
 log(s,event.title+' — '+(success?option.success:'A tentativa não se completou, mas deixou experiência.'),now);
}
export function act(previous,a,at=Date.now(),rng=Math.random){
 const s=migrate(structuredClone(previous)),now=nowFor(s,at);s.lastNow=now;updateTerritory(s,now,msg=>log(s,msg,now));const fail=m=>{throw Error(m);};
 const markUsed=ids=>{ids.forEach((id,i)=>{const u=s.units.find(x=>x.id===id);if(u){u.lastUsedAt=now;u.lastUsedSeq=s.seq+1;u.lastUsedOrder=i;}});};
 const chosen=(ids,max=partyLimit(s))=>{if(!Array.isArray(ids)||new Set(ids).size!==ids.length||ids.length>max)fail('Esquadrão inválido.');const us=ids.filter(id=>id!=='hero').map(id=>s.units.find(u=>u.id===id));if(us.some(u=>!u||busy(s,u.id)||!healthy(s,u.id)))fail('Criatura ocupada, incapacitada ou inexistente.');if(ids.includes('hero')&&!healthy(s,'hero'))fail('Necromante incapacitado.');return us;};
 if(!['industryClaim','industryCollectAll'].includes(a.type))updateIndustry(s,now,msg=>log(s,msg,now));
 const logisticsCtx={busy:id=>busy(s,id),regionOpen,markUsed,rng,log:msg=>log(s,msg,now)};
 if(a.type.startsWith('society')){applySociety(s,a,logisticsCtx);recordChronicle(s);s.seq++;return s;}
 if(a.type.startsWith('logistics')){applyLogistics(s,a,now,logisticsCtx);recordChronicle(s);s.seq++;return s;}
 if(a.type.startsWith('industry')){if(a.autonomous)throw Error('Ordem reservada aos moradores.');
  applyIndustry(s,a,now,logisticsCtx);if(a.type==='industryStart'&&a.repeat)applyLogistics(s,{...a,type:'logisticsRule',local:!!a.local},now,logisticsCtx);
  recordChronicle(s);s.seq++;return s;
 }
 if(a.type==='settlementCollectAll'){
  const ids=collectibleSites(s);if(!ids.length)fail('Não há cofres para recolher.');
  for(const id of ids)applyTerritory(s,{type:'settlementCollect',id},now,{busy:id=>busy(s,id),regionOpen,partyLimit:partyLimit(s),markUsed,rng,log:msg=>log(s,msg,now)});
  recordChronicle(s);s.seq++;return s;
 }
 if(a.type.startsWith('settlement')){applyTerritory(s,a,now,{busy:id=>busy(s,id),regionOpen:(state,id)=>regionOpen(state,id),partyLimit:partyLimit(s),markUsed,rng,log:msg=>log(s,msg,now)});recordChronicle(s);s.seq++;return s;}
 switch(a.type){
 case 'worldTick':updateAutomation(s,now,logisticsCtx);updateSociety(s,now,logisticsCtx);break;
 case 'ritual':{const q=applyRitual(s,a,id=>busy(s,id));for(const [site,r] of Object.entries(s.logistics.rules))if(!s.units.some(u=>u.id===r.actor))delete s.logistics.rules[site];for(const [site,orders] of Object.entries(s.logistics.queue)){s.logistics.queue[site]=orders.filter(r=>s.units.some(u=>u.id===r.actor));if(!s.logistics.queue[site].length)delete s.logistics.queue[site];}for(const [id,r] of Object.entries(s.logistics.routes))if(r.ids.some(id=>!s.units.some(u=>u.id===id)))delete s.logistics.routes[id];bumpChronicle(s,'ritual:'+a.ritual);if(a.ritual==='sacrifice')bumpChronicle(s,'sacrificeBones',q.gainBones);log(s,'Ritual concluído · '+q.note,now);break;}
 case 'healBatch':{
  const ids=a.ids,what=a.what;
  if(!['hp','essence','both'].includes(what)||!Array.isArray(ids)||!ids.length||new Set(ids).size!==ids.length||ids.some(id=>!canTreat(s,id,x=>busy(s,x))||!healCost(s,id,what)))fail('A lista de tratamentos mudou. Revise a enfermaria.');
  const cost=ids.reduce((n,id)=>n+healCost(s,id,what),0);
  if(cost!==a.cost||cost>s.gold)fail('O custo mudou ou o ouro é insuficiente. Revise a enfermaria.');
  for(const id of ids)healActor(s,id,what);
  log(s,'Enfermaria · '+ids.length+' tratados · '+cost+' ouro.',now);break;}
 case 'heal':{if(busy(s,a.id)&&!['guard','worker'].includes(assignment(s,a.id)?.role))fail('Participante ocupado.');const cost=healActor(s,a.id,a.what);log(s,'Recuperação concluída · '+cost+' ouro.',now);break;}
 case 'emergency':{const v=vitals(s,'hero');if(v.hp>0||busy(s,'hero')||s.gold>=Math.ceil(v.hpMax*.45)||now<(s.emergencyAt||0)+8*3600000&&s.emergencyAt)fail('Auxílio emergencial indisponível.');setVitals(s,'hero',Math.ceil(v.hpMax*.25),v.essence);s.emergencyAt=now;log(s,'Auxílio emergencial da cripta: recuperação mínima.',now);break;}
 case 'buyGearBatch':{
  const i=itemById(a.id),n=a.count;if(!i||!regions.some(r=>r.rank>=i.tier&&regionOpen(s,r.id))||!Number.isSafeInteger(n)||n<1||n>gearBatchLimit(s,i))fail('Lote indisponível ou recursos insuficientes.');
  for(let j=0;j<n;j++)buyGear(s,a.id);log(s,'Arsenal · '+n+' × '+i.name,now);break;}
 case 'buyGear':{const i=itemById(a.id);if(!i||!regions.some(r=>r.rank>=i.tier&&regionOpen(s,r.id)))fail('Projeto de equipamento ainda bloqueado.');buyGear(s,a.id);break;}
 case 'equipGear':if(busy(s,a.actor)&&!['guard','worker'].includes(assignment(s,a.actor)?.role))fail('Participante ocupado.');equipGear(s,a.actor,a.id);break;
 case 'unequipGear':if(busy(s,a.actor)&&!['guard','worker'].includes(assignment(s,a.actor)?.role))fail('Participante ocupado.');unequipGear(s,a.actor,a.id);break;
 case 'travel':if(busy(s,'hero'))fail('O necromante está ocupado.');if(!regionOpen(s,a.id))fail('Região bloqueada.');if(s.region!==a.id)s.exploration.active=null;s.region=a.id;break;
 case 'visitSite':{
  const site=localityById(a.id);if(!site||site.region!==s.region||!regionOpen(s,site.region))fail('Local fora da região.');
  if(busy(s,'hero'))fail('O necromante está ocupado.');
  if(s.exploration.active&&s.exploration.active.site!==site.id)fail('Conclua ou deixe o encontro atual.');
  s.exploration.locations[s.region]=site.id;break;}
 case 'explore':{
  if(busy(s,'hero')||!healthy(s,'hero'))fail('Necromante ocupado ou incapacitado.');if(s.exploration.active)fail('Já existe um encontro aguardando decisão.');
  const site=currentSite(s);if(!site||site.id!==a.id||!regionOpen(s,site.region))fail('Local inválido.');
  s.exploration.locations[s.region]=site.id;s.exploration.visits[site.id]=(s.exploration.visits[site.id]||0)+1;
  const e=drawExploration(s,site,now,rng,uid);s.exploration.active=e;
  if(e.kind==='monster')s.progress.seenSpecies[e.species]=true;break;}
 case 'exploreLeave':{
  const e=s.exploration.active;if(!e||a.id!==e.id)fail('Encontro já encerrado.');if(s.arcade.active?.status==='playing'&&s.arcade.active.field)fail('Conclua ou abandone o desafio.');
  s.exploration.active=null;break;}
 case 'exploreChoice':{
  if(busy(s,'hero')||!healthy(s,'hero'))fail('Necromante ocupado ou incapacitado.');
  const x=s.exploration.active;if(!x||x.kind!=='event'||x.id!==a.encounter)fail('Cena já encerrada.');
  const event=eventById(x.eventId),option=event?.options.find(o=>o.id===a.id);
  const revisit=x.revisit===true;
  if(!option||(!revisit&&s.exploration.results[event.id])||(revisit&&s.exploration.repeatDays[event.region]===dayKey(now)))fail('Decisão inválida ou já registrada hoje.');
  const party=combatReadyParty(s).map(id=>s.units.find(u=>u.id===id));
  const c=eventChallenge(s,event,option,stats(s),party.map(unitStats));
  s.arcade.active=fieldRound(c.kind,{encounter:x.id,choice:option.id,stage:1,stages:c.stages,bonus:c.bonus,power:c.power,difficulty:c.difficulty,attribute:c.attribute},now,rng);break;}

 case 'setCombatParty':{
 const ids=a.ids;
 if(!Array.isArray(ids)||ids.length>partyLimit(s)||new Set(ids).size!==ids.length||ids.some(id=>id==='hero'||!s.units.some(u=>u.id===id)))fail('Formação de combate inválida.');
 s.combatParty=[...ids];break;}
 case 'startBattle':{
 const encounter=s.exploration.active;
 if(encounter&&(encounter.kind!=='monster'||encounter.id!==a.encounter||encounter.species!==a.id))fail('Resolva o encontro atual primeiro.');
 if(a.encounter&&!encounter)fail('Encontro já encerrado.');
 if(busy(s,'hero')||!healthy(s,'hero'))fail('Necromante ocupado ou incapacitado.');const ids=a.ids??combatReadyParty(s);if(ids.includes('hero'))fail('Herói já participa.');const us=chosen(ids);const r=find(regions,s.region);const c=find(creatures,a.id);if(!c||!r.enemies.includes(c.id))fail('Criatura fora desta região.');const p=stats(s),v=vitals(s,'hero');
 markUsed(ids);s.progress.seenSpecies[c.id]=true;s.exploration.active=null;s.battle={id:uid(),started:now,species:c.id,region:s.region,locationId:encounter?.site||null,hp:v.hp,heroMax:v.hpMax,enemyHp:c.hp,enemyMax:c.hp,unitIds:us.map(u=>u.id),turn:0,mana:v.essence,manaMax:v.essenceMax,heroStats:p,unitCooldowns:{},enemyPoison:0,unitAttack:us.reduce((n,u)=>n+servantHit(s,u),0),poison:0,curse:0,ward:0,enemyGuard:false,history:[],last:'O combate começa.'};break;}
 case 'strike':{
 const b=s.battle;if(!b)fail('Sem combate.');const c=find(creatures,b.species),p=b.heroStats,enemy=intent(b);let damage=0,kind='physical',mitigation=1,notes=[],heal=0;
 const alive=b.unitIds.map(id=>s.units.find(u=>u.id===id)).filter(u=>u&&healthy(s,u.id));
 const spend=n=>{if(b.mana<n)fail('Essência insuficiente.');b.mana-=n;};
 if(a.move==='spell'){spend(1);kind='arcane';damage=7+Math.floor(p.INT*1.25)+die(0,3,rng);}
 else if(a.move==='guard'){damage=1+Math.floor(p.DES*.18);mitigation=.30;b.poison=Math.max(0,b.poison-1);notes.push('Defesa preparada. Não restaura essência.');}
 else if(a.move==='attack')damage=3+Math.floor(p.FOR*1.25+p.DES*.35)+die(0,3,rng);
 else if(a.move==='curse'){spend(2);kind='arcane';damage=3+Math.floor(p.SAB*.7);b.curse=3;notes.push('Inimigo enfraquecido.');}
 else if(a.move==='drain'){spend(2);kind='arcane';damage=5+Math.floor(p.INT*.9);heal=Math.floor(4+p.SAB*.7);}
 else if(a.move==='servo'){
  const u=alive.find(u=>u.id===a.unitId);if(!u)fail('Servo incapacitado ou fora do esquadrão.');if(b.unitCooldowns[u.id]>0)fail('Poder em recarga.');
  const sc=find(creatures,u.species),power=servantPowers[sc.profile],v=unitStats(u)[power.attr],vital=vitals(s,u.id);
  if(vital.essence<power.cost)fail('Essência do servo insuficiente.');wear(s,u.id,0,power.cost);b.unitCooldowns[u.id]=3;damage=Math.max(1,Math.round((4+v*.9+sc.attack*.3)*bond(s,u)));notes.push(sc.name+' · '+power.name+'.');
  if(sc.profile==='bruto')damage+=Math.ceil(damage*.35);
  if(sc.profile==='agil')mitigation=.55;
  if(sc.profile==='tanque'){mitigation=.20;damage=Math.ceil(damage*.65);}
  if(sc.profile==='arcano'){kind='arcane';b.curse=Math.max(b.curse,2);}
  if(sc.profile==='veneno'){b.enemyPoison=3;b.enemyPoisonDamage=Math.max(1,Math.floor(damage*.3));}
  if(sc.profile==='dreno'){kind='arcane';heal=Math.ceil(damage*.45);}
 }
 else if(a.move==='command'){
  if(!alive.length)fail('Nenhum servo saudável no esquadrão.');
  damage=1+Math.floor(p.CAR*.25)+alive.reduce((n,u)=>n+servantHit(s,u),0);mitigation=.85;notes.push('Servos atacaram uma vez.');
 }else fail('Ação desconhecida.');
 const prof=profiles[c.profile];if(prof.resist===kind)damage=Math.ceil(damage*.75);if(prof.weak===kind)damage=Math.round(damage*1.2);
 if(b.enemyGuard&&kind==='physical'){damage=Math.max(1,Math.round(damage*.60));notes.push('Carapaça absorveu parte do golpe.');}b.enemyGuard=false;
 if(b.enemyPoison>0){damage+=b.enemyPoisonDamage||1;b.enemyPoison--;notes.push('Peçonha no inimigo.');}
 for(const id of Object.keys(b.unitCooldowns))b.unitCooldowns[id]=Math.max(0,b.unitCooldowns[id]-1);
 b.enemyHp=Math.max(0,b.enemyHp-Math.max(1,damage));b.turn++;if(heal)b.hp=Math.min(b.heroMax,b.hp+heal);
 setVitals(s,'hero',b.hp,b.mana);
 if(b.enemyHp===0){s.gold+=c.gold;s.xp+=Math.round(c.gold*.35);s.bones+=Math.max(1,Math.ceil(c.threat/2));for(const u of alive){u.xp+=Math.round(c.gold*.25);}const corpse=addCorpse(s,c,b.id,now);log(s,'Vitória sobre '+c.name+'! +'+c.gold+' ouro.'+(corpse?'':' Ossuário cheio.'),now);recordVictory(s,c,b.region,now);s.battle=null;break;}
 let raw=c.attack+die(0,3,rng)-Math.floor(p.CON*.12);
 if(enemy.kind==='bruto'){raw*=1.65;notes.push('Investida pesada.');}
 if(enemy.kind==='agil'){raw*=1.25;notes.push('Ataque duplo.');}
 if(enemy.kind==='tanque'){raw*=.65;b.enemyGuard=true;notes.push('Carapaça erguida.');}
 if(enemy.kind==='arcano'){raw*=1.20;if(a.move!=='guard'){b.mana=Math.max(0,b.mana-1);notes.push('Essência drenada.');}}
 if(enemy.kind==='veneno'&&a.move!=='guard'){b.poison=3;notes.push('Envenenado.');}
 if(enemy.kind==='dreno'&&a.move!=='guard'){const h=Math.max(2,Math.ceil(c.attack*.5));b.enemyHp=Math.min(b.enemyMax,b.enemyHp+h);notes.push('Inimigo recuperou '+h+' PV.');}
 if(b.curse>0){raw*=.65;b.curse--;}
 const full=Math.max(1,Math.round(raw*mitigation));let hits=full;
 // Unidades de linha de frente sofrem dano persistente, alternando o alvo.
 if(alive.length&&a.move!=='guard'){
  const target=alive[(b.turn-1)%alive.length],sv=unitStats(target),share=Math.max(1,Math.ceil(full*(a.move==='command'?.65:.35))),w=Math.max(1,share-Math.floor(sv.CON*.10));
  wear(s,target.id,w,0);hits=Math.max(1,full-share);notes.push(find(creatures,target.species).name+' sofreu '+w+' PV.');
 }
 if(b.poison>0){hits+=Math.max(1,Math.ceil(c.attack*.15));b.poison--;notes.push('Veneno ativo.');}
 b.hp=Math.max(0,b.hp-hits);setVitals(s,'hero',b.hp,b.mana);
 b.unitAttack=alive.reduce((n,u)=>n+servantHit(s,u),0);
 b.last='Causou '+damage+' de dano. Sofreu '+hits+'. '+notes.join(' ');b.history.unshift('T'+b.turn+' · '+b.last);b.history=b.history.slice(0,6);
 if(b.hp===0){log(s,'Derrota contra '+c.name+'. Necromante incapacitado; recupere-se na cripta.',now);s.battle=null;}break;}
 case 'retreat':if(!s.battle)fail('Sem batalha.');setVitals(s,'hero',s.battle.hp,s.battle.mana);s.battle=null;log(s,'Retirada para a cripta. Ferimentos e essência mantidos.',now);break;
 case 'buyDiamond':if(s.gold<CONFIG.diamondPrice)fail('Ouro insuficiente.');s.gold-=CONFIG.diamondPrice;s.diamonds++;log(s,'Diamante adquirido.',now);break;
 case 'raise':{const corpse=s.corpses.find(c=>c.id===a.id);if(!corpse||s.diamonds<1)fail('Precisa de um cadáver e um diamante.');if(s.units.length>=CONFIG.maxUnits)fail('Limite técnico do save atingido.');s.diamonds--;s.corpses=s.corpses.filter(c=>c.id!==a.id);s.units.push({id:uid(),species:corpse.species,xp:0,raisedAt:now});s.progress.raised++;s.progress.seenSpecies[corpse.species]=true;s.progress.raisedSpecies[corpse.species]=(s.progress.raisedSpecies[corpse.species]||0)+1;log(s,find(creatures,corpse.species).name+' reanimado.',now);break;}
 case 'favorite':{const u=s.units.find(x=>x.id===a.id);if(!u)fail('Servo inexistente.');u.favorite=!u.favorite;break;}
 case 'developDomain':{const r=find(regions,a.id);if(!r||!conquered(s,r.id))fail('Conquiste a região primeiro.');const d=domainState(s,r.id),path=d.path||a.path;if(!domainPaths.some(p=>p.id===path)||d.path&&a.path!==d.path)fail('Especialização inválida ou já definida.');const cost=domainCost(s,r.id);if(d.level>=DOMAIN_MAX||!cost)fail('Desenvolvimento máximo.');if(s.gold<cost.gold||s.bones<cost.bones)fail('Recursos insuficientes.');s.gold-=cost.gold;s.bones-=cost.bones;s.domains[r.id]={path,level:d.level+1};log(s,'Domínio aprimorado: '+r.name+' · '+domainPaths.find(p=>p.id===path).name+' nível '+(d.level+1),now);break;}
 case 'mission':{const m=missionById(s,a.id),ids=a.ids||[];if(!m||!ids.length)fail('Escolha participantes.');if(missionStatus(s,m,now)!=='open')fail('Missão indisponível: verifique região, etapa anterior ou contrato ativo/concluído.');if(ids.includes('hero')&&busy(s,'hero'))fail('O necromante está ocupado.');chosen(ids,missionTeamLimit(s,m,partyLimit(s)));markUsed(ids);if(m.domain)s.progress.domainDays[m.id]=dayKey(now);const p=chance(s,m,ids);const roll=rng();const result=roll<p*.20?'excepcional':roll<p?'sucesso':roll<p+Math.min(.35,p*.8)?'parcial':'fracasso';s.missions.push({id:uid(),template:m.id,unitIds:[...ids],start:now,end:now+m.duration*1000,chance:p,result,profession:missionProfession(m),claimed:false,...(m.generated?{offer:{...m,locked:true}}:{})});log(s,'Expedição iniciada: '+m.name,now);break;}
 case 'claim':
 case 'claimBatch':{
 const list=a.type==='claimBatch'?readyMissions(s,now):s.missions.filter(m=>m.id===a.id&&!m.claimed&&m.end<=now);
 if(!list.length)fail('Nenhuma missão concluída disponível.');
 for(const x of list){const m=x.offer||find(missions,x.template);const factor={excepcional:1.35,sucesso:1,parcial:.35,fracasso:0}[x.result];
 const risky=!!m.quarry||['Incursão','Contrato','Domínio'].includes(m.kind);
 const strain=risky?Math.max(2,Math.round(m.difficulty*.16*(factor>=1?.6:1.4))):factor>=1?0:1;
 for(const id of x.unitIds)if(strain)wear(s,id,strain,risky&&m.attr==='INT'?1:0);
 if(m.material&&factor>=1)s.resources[m.material]=(s.resources[m.material]||0)+Math.max(1,Math.round(factor*2));
 const gold=Math.round(m.gold*factor);s.gold+=gold;s.xp+=Math.round(m.xp*Math.max(.2,factor));s.bones+=Math.floor((m.xp/15)*factor);for(const id of x.unitIds.filter(id=>id!=='hero')){const u=s.units.find(u=>u.id===id);if(u)u.xp+=Math.round(m.xp*Math.max(.2,factor));}creditMissionCareers(s,x,m);x.claimed=true;s.progress.missions++;countMission(s,m,x.result);let note='';if(m.chain&&factor>=1){s.progress.contracts[m.id]=true;note=' Etapa do contrato concluída.';}if((m.domain||m.generated&&m.kind==='Domínio')&&factor>=1)s.progress.domainOrders++;if(m.generated&&factor>=1){s.diamonds+=m.diamonds;if(m.gearReward)s.inventory[m.gearReward]=(s.inventory[m.gearReward]||0)+1;}if(m.quarry&&factor>=1){const c=find(creatures,m.quarry);if(addCorpse(s,c,x.id,now))note=' Cadáver recuperado.';s.progress.seenSpecies[c.id]=true;s.progress.defeated[c.id]=(s.progress.defeated[c.id]||0)+1;}if(m.civic)note+=resolveCivicRequest(s,m,x.result,now);else if(m.generated&&!m.permanent)rotateMission(s,m.id);if(m.permanent&&factor>=1&&completePermanentMission(s,m))note+=' Local mapeado; novas missões desbloqueadas.';log(s,m.name+': '+x.result+' (+ '+gold+' ouro).'+note,now);}
 s.missions=s.missions.filter(m=>!m.claimed).concat(s.missions.filter(m=>m.claimed).slice(-30));break;}
 case 'quest':
 case 'questBatch':{
  // Eligibility is frozen before any rewards, so batch rewards cannot unlock additional claims.
  const metrics=chronicleMetrics(s),requested=a.type==='quest'?[a.id]:a.ids;
  if(!Array.isArray(requested)||!requested.length||requested.length>quests.length||new Set(requested).size!==requested.length)fail('Seleção de objetivos inválida.');
  const index=new Map(quests.map(q=>[q.id,q])),eligible=requested.map(id=>index.get(id));
  if(eligible.some(q=>!q||s.progress.questClaims[q.id]||questValue(s,q,metrics)<q.target))fail('Objetivo ainda indisponível.');
  for(const q of eligible){s.progress.questClaims[q.id]=true;s.gold+=q.gold;s.diamonds+=q.diamonds;s.xp+=q.xp;s.bones+=q.bones||0;}
  log(s,eligible.length===1?'Objetivo concluído: '+eligible[0].name:eligible.length+' objetivos da crônica concluídos.',now);break;}

 case 'tribute':{const r=find(regions,a.id);if(!r||!conquered(s,r.id))fail('Conquiste a região primeiro.');const day=dayKey(now);if(s.tribute[r.id]===day)fail('Tributo de hoje já recebido.');const yieldNow=tributeYield(s,r.id);s.tribute[r.id]=day;s.gold+=yieldNow.gold;s.bones+=yieldNow.bones;log(s,'Recursos de '+r.name+': +'+yieldNow.gold+' ouro.',now);break;}
 case 'trainStart':{
 const p=find(programs,a.program),u=s.units.find(u=>u.id===a.id);
 if(!p||!u||busy(s,u.id)||!healthy(s,u.id))fail('Escolha um servo livre para o treino.');
 if(s.training.length>=trainingSlots(s))fail('Todas as vagas de treinamento estão ocupadas.');
 if(s.gold<p.gold||s.bones<p.bones)fail('Recursos insuficientes.');
 s.gold-=p.gold;s.bones-=p.bones;markUsed([u.id]);s.training.push({id:uid(),unitId:u.id,program:p.id,start:now,end:now+p.duration*1000,xp:trainingXP(p,unitStats(u))});
 log(s,find(creatures,u.species).name+' iniciou '+p.name+'.',now);break;}
 case 'trainClaim':{
 const t=s.training.find(x=>x.id===a.id);if(!t||now<t.end)fail('Treino ainda indisponível.');
 const u=s.units.find(u=>u.id===t.unitId);if(!u)fail('Servo inexistente.');
 u.xp+=t.xp;s.training=s.training.filter(x=>x.id!==t.id);s.progress.trained++;
 log(s,find(creatures,u.species).name+' concluiu o treinamento: +'+t.xp+' XP.',now);break;}
 case 'upgrade':{const u=find(upgrades,a.id);if(!u||s.upgrades[u.id]>=u.max)fail('Construção no limite.');const cost=upgradeCost(s,u);if(s.gold<cost.gold||s.bones<cost.bone)fail('Recursos insuficientes.');s.gold-=cost.gold;s.bones-=cost.bone;s.upgrades[u.id]++;log(s,u.name+' · nível '+s.upgrades[u.id],now);break;}
 case 'gameStart':{if(busy(s,a.actor||'hero'))fail('Participante ocupado.');fail('Os minigames agora fazem parte dos eventos de exploração.');break;}
 case 'gamePlay':{const active=s.arcade.active;if(!active||active.id!==a.id||active.status!=='playing'||!fieldSessionValid(s,active))fail('Desafio inexistente ou encerrado.');const g=playGame(active,a.input||{});
 if(g.status==='won'&&g.field.stage<g.field.stages){s.arcade.active=fieldRound(g.kind,{...g.field,stage:g.field.stage+1},now,rng);s.arcade.active.message='Etapa vencida. Continue o desafio.';}
 else if(g.status==='won'||g.status==='lost')finishField(s,g,g.status==='won',now,log);
 else s.arcade.active=g;break;}
 case 'gameAbandon':{const g=s.arcade.active;if(!g||g.status!=='playing'||!fieldSessionValid(s,g))fail('Sem desafio ativo.');g.status='lost';g.message='Desafio abandonado.';finishField(s,g,false,now,log);break;}
 default:fail('Ação inválida.');
 }
 migrateBalance(s);recordChronicle(s);s.seq++;return s;
}
