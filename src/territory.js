import {professionMultiplier,awardProfession} from './professions.js?v=0.8.4';
import {bumpChronicle} from './chronicle.js?v=0.8.4';
// Assentamentos, produção, assaltos e incursões defensivas. Simulação discreta e idempotente.
import {localities,localityById} from './exploration-data.js?v=0.8.4';
import {regions} from './data.js?v=0.8.4';
import {resourceDefs,actorFor,actorPower,combatOrderPower,oddsCurve,healthy,wear,cap} from './balance.js?v=0.8.4';
const H=3600000,raidInterval=12*H;
const keys=['gold',...resourceDefs.map(r=>r.id)];
const nat=n=>Number.isSafeInteger(n)&&n>=0;
const blank=()=>Object.fromEntries(keys.map(k=>[k,0]));
const rank=id=>regions.find(r=>r.id===localityById(id)?.region)?.rank||0;
const resourceByRegion={grama:'herbs',vandar:'stone',ossos:'stone',eldroth:'wood',ironwood:'wood',caatinga:'herbs',rio:'herbs',oficinas:'iron',costa:'herbs',foz:'crystal',drakport:'iron',ilhas:'wood',shadar:'stone',lua:'crystal',garganta:'iron',aguas:'crystal',thargrid:'iron',mar:'crystal',cauda:'crystal',abismo:'crystal'};
export const siteResource=id=>resourceByRegion[localityById(id)?.region]||'wood';
export const guardLimit=d=>2+2*d.defense;
export const stockLimit=(s,d)=>150*(d.defense+1)*(1+(s.upgrades?.torre||0)*.25)*(1+(d.warehouse||0)*.5);
export const warehouseCost=d=>({gold:80*((d.warehouse||0)+1)**2,wood:6*((d.warehouse||0)+1),stone:6*((d.warehouse||0)+1)});
export function economicRecord(s,id,k,n){
 if(!s.logistics?.ledger||!Number.isSafeInteger(n)||n<=0)return;
 const row=s.logistics.ledger[id]??={earned:0,spent:0,produced:0,lost:0,delivered:0};
 row[k]=Math.min(Number.MAX_SAFE_INTEGER,(row[k]||0)+n);
}
export function settlement(s,id){
 if(s.settlements?.[id])return s.settlements[id];
 const t=rank(id),scale=1.30**t,stock=blank(),mat=siteResource(id);
 stock.gold=Math.round(45*scale);stock[mat]=Math.round(6*scale);stock.wood+=Math.round(2*scale);stock.stone+=Math.round(2*scale);
 return {owned:false,defense:0,stock,guards:[],workers:[],assault:null,cooldown:0,nextRaid:0,lastProduction:s.lastNow,productionCarry:0,lastRaid:null};
}
export function migrateTerritory(s){
 s.settlements??={};
 return s;
}
export const assignment=(s,id)=>{
 for(const [site,d] of Object.entries(s.settlements||{})){
  if(d.guards.includes(id))return {site,role:'guard'};
  if(d.workers.includes(id))return {site,role:'worker'};
  if(d.assault?.ids.includes(id))return {site,role:'assault'};
 }
 return null;
};
const communityDefense=(s,d)=>{const id=Object.keys(s.settlements||{}).find(id=>s.settlements[id]===d),t=s.society?.stories?.[id];return d.owned&&t?.phase==='resolved'&&t.branch==='guard'?4:0;};
export const defenseStrength=(s,d)=>Math.round(communityDefense(s,d)+d.defense*4+(s.upgrades?.torre||0)*2+(s.society?.sites[Object.keys(s.settlements||{}).find(id=>s.settlements[id]===d)]?.builds.watch?4:0)+d.guards.filter(id=>healthy(s,id)).reduce((n,id)=>n+actorPower(s,id,'CON','FOR')*.9*professionMultiplier(actorFor(s,id),'guard'),0));
export const raidStrength=id=>Math.round(6*1.5**rank(id));
export function assaultChance(s,id,ids){return oddsCurve(combatOrderPower(s,ids,'FOR','DES',{authority:true,profession:'raider'}),Math.round(5*1.5**rank(id)));}
export const defenseCost=d=>({gold:60*(d.defense+1)**2,wood:4*(d.defense+1),stone:4*(d.defense+1)});
export const workerAttributes=id=>{const mat=siteResource(id);return mat==='herbs'?['SAB','DES']:mat==='crystal'?['INT','SAB']:['FOR','CON'];};
const workerBase=(s,site,actor)=>Math.max(1,Math.floor(Math.sqrt(actorPower(s,actor,...workerAttributes(site)))));
const measureProduction=(workers)=>Math.round(workers.reduce((n,{u,base})=>n+base*professionMultiplier(u,'producer'),0)*100);
export const productionRate=(s,id,d)=>measureProduction(d.workers.filter(x=>healthy(s,x)).map(x=>({u:actorFor(s,x),base:workerBase(s,id,x)})))/100+(s.society?.sites[id]?.builds.labor?2:0);
export const territoryDue=(s,at)=>Object.values(s.settlements||{}).some(d=>d.owned&&(at>=d.nextRaid||at-d.lastProduction>=H));
export function updateTerritory(s,now,log){
 for(const [id,d] of Object.entries(s.settlements)){
  if(!d.owned)continue;
  // Limit accrual to 72h and the capacity of each vault. Resolution only once per missed raid window.
  const hours=Math.min(72,Math.max(0,Math.floor((now-d.lastProduction)/H)));
  if(hours){
   const limit=stockLimit(s,d),mat=siteResource(id),workers=d.workers.filter(x=>healthy(s,x)).map(x=>({u:actorFor(s,x),base:workerBase(s,id,x)})),guards=d.guards.filter(x=>healthy(s,x)).map(x=>actorFor(s,x));
   const maxMat=Math.round(limit),maxGold=Math.round(limit*5);d.productionCarry??=0;
   for(let hour=0;hour<hours;hour++){
    for(const u of guards)awardProfession(u,'guard',2);
    const residents=s.society?.sites[id]?.builds.labor?200:0;if(!workers.length&&!residents||d.stock[mat]>=maxMat&&d.stock.gold>=maxGold)continue;
    const cents=d.productionCarry+measureProduction(workers)+residents,n=Math.floor(cents/100);d.productionCarry=cents%100;
    const materials=Math.max(0,Math.min(n,maxMat-d.stock[mat])),gold=Math.max(0,Math.min(n*2,maxGold-d.stock.gold));
    d.stock[mat]+=materials;d.stock.gold+=gold;economicRecord(s,id,'earned',gold);economicRecord(s,id,'produced',materials);
    if(materials||gold)for(const {u} of workers)awardProfession(u,'producer',3);
   }
   d.lastProduction=now-(now-d.lastProduction)%H;
  }
  if(now>=d.nextRaid){
   const strength=raidStrength(id),defense=defenseStrength(s,d),won=defense>=strength,lost=blank();
   const lostRefined={};if(!won){for(const k of keys){lost[k]=Math.floor(d.stock[k]*.45);d.stock[k]-=lost[k];}
   const refined=s.logistics?.refined[id]||{};for(const [k,n] of Object.entries(refined)){lostRefined[k]=Math.floor(n*.45);refined[k]-=lostRefined[k];}}
   if(!won)economicRecord(s,id,'lost',Object.values(lost).slice(1).reduce((a,b)=>a+b,0)+Object.values(lostRefined).reduce((a,b)=>a+b,0));
   for(const x of d.guards.filter(x=>healthy(s,x))){awardProfession(actorFor(s,x),'guard',(won?12:4)+rank(id));wear(s,x,Math.max(1,Math.ceil(strength/Math.max(1,d.guards.length)*(won?.20:.55))),0);}
   if(won)bumpChronicle(s,'raidsWon');d.lastRaid={at:now,won,defense,strength,lost,lostRefined};d.nextRaid=now+raidInterval;
   log('Incursão em '+localityById(id).name+': '+(won?'repelida.':'cofre saqueado em 45%.'));
  }
 }
}
export function applyTerritory(s,a,now,{busy,regionOpen,partyLimit,markUsed,rng,log}){
 const site=localityById(a.id);if(!site||!regionOpen(s,site.region))throw Error('Assentamento fora da rota acessível.');
 const d=s.settlements[a.id]??(s.settlements[a.id]=settlement(s,a.id));
 const free=id=>!!actorFor(s,id)&&healthy(s,id)&&!busy(id);
 const own=()=>{if(!d.owned)throw Error('Conquiste o assentamento primeiro.');};
 switch(a.type){
 case 'settlementAttack':{
  if(d.owned||d.assault||now<d.cooldown)throw Error('Assalto indisponível.');
  const ids=a.ids;if(!Array.isArray(ids)||!ids.length||ids.length>partyLimit||new Set(ids).size!==ids.length||!ids.every(free))throw Error('Selecione uma equipe livre e saudável.');
  if(ids.includes('hero')&&s.region!==site.region)throw Error('Viaje até a região para participar pessoalmente.');
  const chance=assaultChance(s,a.id,ids);markUsed(ids);d.assault={ids:[...ids],end:now+(300+rank(a.id)*360)*1000,chance,success:rng()<chance};
  log('Assalto iniciado: '+site.name);break;}
 case 'settlementClaim':{
  const x=d.assault;if(!x||now<x.end)throw Error('Assalto ainda em curso.');
  for(const id of x.ids){wear(s,id,Math.ceil((3+rank(a.id)*2)*(x.success?.65:1.5)),0);const u=actorFor(s,id);if(id!=='hero'){u.xp+=x.success?12+rank(a.id)*5:4;awardProfession(u,'raider',x.success?8+rank(a.id)*2:3+rank(a.id));}}
  if(x.success){
   d.owned=true;d.nextRaid=now+raidInterval;d.lastProduction=now;
   for(const k of keys){const amount=Math.floor(d.stock[k]*.5);d.stock[k]-=amount;if(k==='gold')s.gold+=amount;else s.resources[k]+=amount;}
  }else d.cooldown=now+30*60000;
  d.lastAssault={at:now,won:x.success};d.assault=null;log(site.name+': '+(x.success?'assentamento conquistado.':'assalto repelido.'));break;}
 case 'settlementAssignBatch':{
  own();const ids=a.ids,role=a.role;
  if(!['guard','worker'].includes(role)||!Array.isArray(ids)||!ids.length||new Set(ids).size!==ids.length||ids.some(id=>id==='hero'||!free(id)))throw Error('Selecione servos livres e saudáveis.');
  if(role==='guard'&&d.guards.length+ids.length>guardLimit(d))throw Error('Fortificações sem vagas.');
  if(role==='guard')d.guards.push(...ids);else{d.workers.push(...ids);d.lastProduction=now;}
  markUsed(ids);log(ids.length+' servos lotados em '+site.name+'.');break;}
 case 'settlementReleaseBatch':{
  own();const role=a.role;if(!['guard','worker'].includes(role))throw Error('Tarefa inválida.');
  const key=role==='guard'?'guards':'workers';if(!d[key].length)throw Error('Nenhum servo lotado.');
  d[key]=[];if(role==='worker')d.lastProduction=now;break;}
 case 'settlementAssign':{
  own();if(a.actor==='hero'||!free(a.actor))throw Error('Escolha um servo livre e saudável.');
  if(a.role==='guard'){if(d.guards.length>=guardLimit(d))throw Error('Fortificações sem vagas.');d.guards.push(a.actor);}
  else if(a.role==='worker'){d.workers.push(a.actor);d.lastProduction=now;}
  else throw Error('Tarefa inválida.');
  markUsed([a.actor]);break;}
 case 'settlementRelease':{
  own();if(!d.guards.includes(a.actor)&&!d.workers.includes(a.actor))throw Error('Servo não está lotado aqui.');
  d.guards=d.guards.filter(x=>x!==a.actor);d.workers=d.workers.filter(x=>x!==a.actor);d.lastProduction=now;break;}
 case 'settlementWarehouse':{
  own();if((d.warehouse||0)>=10)throw Error('Armazém no nível máximo.');const c=warehouseCost(d);
  if(s.gold<c.gold||s.resources.wood<c.wood||s.resources.stone<c.stone)throw Error('Recursos insuficientes.');
  s.gold-=c.gold;s.resources.wood-=c.wood;s.resources.stone-=c.stone;d.warehouse=(d.warehouse||0)+1;economicRecord(s,a.id,'spent',c.gold);break;}
 case 'settlementUpgrade':{
  own();if(d.defense>=10)throw Error('Defesas no nível máximo.');
  const c=defenseCost(d);if(s.gold<c.gold||s.resources.wood<c.wood||s.resources.stone<c.stone)throw Error('Recursos insuficientes.');
  s.gold-=c.gold;s.resources.wood-=c.wood;s.resources.stone-=c.stone;d.defense++;economicRecord(s,a.id,'spent',c.gold);break;}
 case 'settlementCollect':{
  own();if(!keys.some(k=>d.stock[k]>0))throw Error('Cofre vazio.');bumpChronicle(s,'vaultCollections');bumpChronicle(s,'vaultGold',d.stock.gold);bumpChronicle(s,'vaultMaterials',keys.filter(k=>k!=='gold').reduce((n,k)=>n+d.stock[k],0));
  for(const k of keys){if(k==='gold')s.gold+=d.stock[k];else s.resources[k]+=d.stock[k];d.stock[k]=0;}log('Cofre recolhido: '+site.name);break;}
 default:throw Error('Ação territorial inválida.');
 }
}
export function validTerritory(s){
 if(s.settlements===undefined)return true;
 if(!s.settlements||typeof s.settlements!=='object'||Array.isArray(s.settlements))return false;
 const assigned=new Set();
 for(const [id,d] of Object.entries(s.settlements)){
  if(!localityById(id)||!d||typeof d.owned!=='boolean'||!nat(d.defense)||d.defense>10||d.warehouse!==undefined&&(!nat(d.warehouse)||d.warehouse>10)||!d.stock||!keys.every(k=>nat(d.stock[k]))||!Array.isArray(d.guards)||!Array.isArray(d.workers)||d.guards.length>guardLimit(d)||!nat(d.nextRaid)||!nat(d.lastProduction)||!nat(d.cooldown)||d.productionCarry!==undefined&&(!nat(d.productionCarry)||d.productionCarry>99))return false;
  if(d.assault&&(!Array.isArray(d.assault.ids)||!nat(d.assault.end)||typeof d.assault.success!=='boolean'))return false;
  for(const x of [...d.guards,...d.workers,...(d.assault?.ids||[])]){if(assigned.has(x)||x!=='hero'&&!s.units.some(u=>u.id===x))return false;assigned.add(x);}
 }
 return true;
}
