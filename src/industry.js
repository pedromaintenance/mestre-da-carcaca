// Oficinas territoriais. Insumos pagos no despacho; saída discreta e idempotente.
import {gear,actorFor,actorPower,healthy,resourceDefs} from './balance.js?v=0.8.3';
import {siteResource,workerAttributes,economicRecord,stockLimit} from './territory.js?v=0.8.3';
import {localityById} from './exploration-data.js?v=0.8.3';
import {regions} from './data.js?v=0.8.3';
import {professionMultiplier,awardProfession} from './professions.js?v=0.8.3';
const nat=n=>Number.isSafeInteger(n)&&n>=0;
const obj=o=>o&&typeof o==='object'&&!Array.isArray(o);
export const industries=[
 {id:'wood',name:'Carpintaria',icon:'🪵',refined:'Madeira tratada',refinedIcon:'▤'},
 {id:'stone',name:'Lapidação',icon:'🪨',refined:'Pedra talhada',refinedIcon:'◈'},
 {id:'iron',name:'Fundição',icon:'⚒',refined:'Lingote de ferro',refinedIcon:'⛓'},
 {id:'herbs',name:'Tecelagem e alquimia',icon:'🌿',refined:'Fibra alquímica',refinedIcon:'▧'},
 {id:'crystal',name:'Oficina rúnica',icon:'🔷',refined:'Cristal lapidado',refinedIcon:'✧'}
];
export const industryById=id=>industries.find(x=>x.id===id);
const familyByGear={knife:'iron',staff:'wood',wraps:'herbs',amulet:'stone',boneblade:'iron',ward:'herbs',rune:'stone',bow:'wood',plate:'iron',grimoire:'crystal',spear:'iron',moon:'crystal',frost:'iron',trident:'iron',twilight:'crystal'};
export const recipes=[
 ...industries.map(f=>({id:'refine:'+f.id,family:f.id,name:f.refined,icon:f.refinedIcon,kind:'refined',output:f.id,tier:0,minutes:12,gold:3,raw:{[f.id]:3},refined:{}})),
 ...gear.map(i=>{const family=familyByGear[i.id],materials=Object.fromEntries(Object.entries(i.materials).map(([k,n])=>[k,Math.ceil(n/3)]));materials[family]=Math.max(1+(i.tier>0?1:0),materials[family]||0);
 return {id:'craft:'+i.id,family,name:i.name,icon:i.icon,kind:'gear',output:i.id,tier:i.tier,minutes:30+15*i.tier,gold:Math.ceil(i.gold*.60),raw:{},refined:materials};})
];
export const recipeById=id=>recipes.find(r=>r.id===id);
export const workshopCost={gold:90,wood:4,stone:4};
export const maxLot=100;
export function migrateIndustry(s){
 s.industry??={refined:{},workshops:{},orders:{},produced:0,crafted:0};
 for(const f of industries)s.industry.refined[f.id]??=0;
 return s;
}
export const industryAssignment=(s,id)=>Object.values(s.industry?.orders||{}).find(o=>o.actor===id)||null;
export const craftXP=(u,family)=>u?.craftXP?.[family]||0;
export const craftRank=(u,family)=>Math.floor(Math.sqrt(craftXP(u,family)/50));
export const craftBonus=(u,family)=>.20*craftRank(u,family)/(craftRank(u,family)+4);
export function mergeCraftXP(target,donor){
 for(const f of industries){const xp=craftXP(donor,f.id);if(xp){target.craftXP??={};target.craftXP[f.id]=Math.min(Number.MAX_SAFE_INTEGER,craftXP(target,f.id)+xp);}}
}
const safeFamily=f=>!!industryById(f);
const safeActor=(s,id)=>typeof id==='string'&&id!=='hero'&&s.units.some(u=>u.id===id);
export function validIndustry(s){
 if(s.industry===undefined)return s.units.every(u=>u.craftXP===undefined);
 const d=s.industry;
 if(!obj(d)||!obj(d.refined)||!obj(d.workshops)||!obj(d.orders)||!nat(d.produced)||!nat(d.crafted)||!industries.every(f=>nat(d.refined[f.id]))||!Object.keys(d.refined).every(safeFamily))return false;
 if(!Object.entries(d.workshops).every(([id,w])=>localityById(id)&&s.settlements?.[id]?.owned&&w===true))return false;
 const busy=new Set();
 for(const [id,o] of Object.entries(d.orders)){
  const r=recipeById(o?.recipe);
  if(!d.workshops[id]||!r||r.family!==siteResource(id)||!(safeActor(s,o.actor)||o.autonomous===true&&o.actor==='resident-work:'+id&&o.local===true&&o.auto===true&&r.kind==='refined')||busy.has(o.actor)||!nat(o.start)||!nat(o.unitMs)||o.unitMs<60000||o.unitMs>r.minutes*60000||!nat(o.count)||o.count<1||o.count>maxLot||!nat(o.claimed)||o.claimed>=o.count||typeof o.auto!=='boolean'||o.local!==undefined&&typeof o.local!=='boolean'||!Number.isSafeInteger(o.start+o.unitMs*o.count))return false;
  if(s.missions.some(m=>!m.claimed&&m.unitIds.includes(o.actor))||s.training?.some(x=>x.unitId===o.actor)||s.battle?.unitIds?.includes(o.actor)||s.arcade?.active?.status==='playing'&&s.arcade.active.actor===o.actor||Object.values(s.settlements||{}).some(d=>[...d.workers,...d.guards,...(d.assault?.ids||[])].includes(o.actor)))return false;
  busy.add(o.actor);
 }
 return s.units.every(u=>u.craftXP===undefined||obj(u.craftXP)&&Object.entries(u.craftXP).every(([k,v])=>safeFamily(k)&&nat(v)));
}
export function recipeAvailable(s,site,r,regionOpen){
 return !!r&&!!s.industry?.workshops[site]&&r.family===siteResource(site)&&regions.some(x=>x.rank>=r.tier&&regionOpen(s,x.id));
}
export const recipeBudget=(s,r,site=null)=>{
 const raw=site?s.settlements[site]?.stock||{}:s.resources,refined=site?s.logistics?.refined[site]||{}:s.industry.refined;
 const incoming=site&&r.kind==='refined'?Object.values(s.logistics?.convoys||{}).filter(c=>c.to===site&&c.key==='r:'+r.output&&!c.contract).reduce((n,c)=>n+c.count,0):0;
 const room=site&&r.kind==='refined'?Math.max(0,Math.round(stockLimit(s,s.settlements[site]))-(refined[r.output]||0)-incoming):maxLot;
 return Math.max(0,Math.min(maxLot,room,Math.floor(s.gold/r.gold),...Object.entries(r.raw).map(([k,n])=>Math.floor((raw[k]||0)/n)),...Object.entries(r.refined).map(([k,n])=>Math.floor((refined[k]||0)/n))));
};
export function recipeTime(s,site,r,id){
 const u=actorFor(s,id),power=actorPower(s,id,...workerAttributes(site)),skill=1+.55*power/(power+18),speed=skill*professionMultiplier(u,'producer')*(1+craftBonus(u,r.family));
 return Math.max(60000,Math.ceil(r.minutes*60000/speed/1000)*1000);
}
export function artisanCandidates(s,site,r,busy){
 return s.units.filter(u=>!busy(u.id)&&healthy(s,u.id)).map(u=>({id:u.id,ms:recipeTime(s,site,r,u.id),rank:craftRank(u,r.family),reserved:s.combatParty.includes(u.id)})).sort((a,b)=>Number(a.reserved)-Number(b.reserved)||a.ms-b.ms||a.id.localeCompare(b.id));
}
export const orderReady=(o,now)=>Math.max(0,Math.min(o.count,Math.floor((now-o.start)/o.unitMs))-o.claimed);
export const orderEnd=o=>o.start+o.unitMs*o.count;
export const industryReady=(s,now)=>Object.values(s.industry?.orders||{}).reduce((n,o)=>n+orderReady(o,now),0);
export const industryDue=(s,now)=>Object.values(s.industry?.orders||{}).some(o=>o.auto&&orderReady(o,now)>0);
function collect(s,site,now,log){
 const o=s.industry.orders[site];if(!o)return 0;
 const n=orderReady(o,now);if(!n)return 0;
 const r=recipeById(o.recipe),u=actorFor(s,o.actor),xp=Math.max(1,Math.round(r.minutes*.20))*n;
 if(r.kind==='gear'){s.inventory[r.output]+=n;s.industry.crafted+=n;}else{const target=o.local?(s.logistics.refined[site]??={}):s.industry.refined;target[r.output]=(target[r.output]||0)+n;s.industry.produced+=n;}
 if(u){awardProfession(u,'producer',xp);u.craftXP??={};u.craftXP[r.family]=Math.min(Number.MAX_SAFE_INTEGER,craftXP(u,r.family)+xp);}
 o.claimed+=n;if(o.claimed===o.count)delete s.industry.orders[site];
 log('Oficina de '+localityById(site).name+' · '+n+' × '+r.name);return n;
}
export function updateIndustry(s,now,log){for(const [site,o] of Object.entries(s.industry.orders))if(o.auto)collect(s,site,now,log);}
export function applyIndustry(s,a,now,{busy,regionOpen,markUsed,log}){
 const d=s.industry,site=a.id;
 switch(a.type){
 case 'industryBuild':{
  const loc=localityById(site);if(!loc||!s.settlements[site]?.owned||!regionOpen(s,loc.region)||d.workshops[site])throw Error('Oficina indisponível.');
  if(s.gold<workshopCost.gold||s.resources.wood<workshopCost.wood||s.resources.stone<workshopCost.stone)throw Error('Recursos insuficientes.');
  s.gold-=workshopCost.gold;s.resources.wood-=workshopCost.wood;s.resources.stone-=workshopCost.stone;d.workshops[site]=true;economicRecord(s,site,'spent',workshopCost.gold);log('Oficina construída em '+loc.name);break;}
 case 'industryStart':{
  const r=recipeById(a.recipe),n=a.count;
  if(!recipeAvailable(s,site,r,regionOpen)||d.orders[site]||!(a.autonomous===true&&a.actor==='resident-work:'+site&&a.local===true&&a.auto===true&&r?.kind==='refined'||safeActor(s,a.actor)&&!busy(a.actor)&&healthy(s,a.actor))||!nat(n)||n<1||n>recipeBudget(s,r,a.local?site:null)||a.local!==undefined&&typeof a.local!=='boolean'||typeof a.auto!=='boolean')throw Error('Ordem indisponível: revise a oficina, servo ou insumos.');
  const unitMs=a.autonomous?r.minutes*60000:recipeTime(s,site,r,a.actor);
  const raw=a.local?s.settlements[site].stock:s.resources,refined=a.local?(s.logistics.refined[site]??={}):d.refined;
  s.gold-=r.gold*n;economicRecord(s,site,'spent',r.gold*n);for(const [k,v] of Object.entries(r.raw))raw[k]-=n*v;for(const [k,v] of Object.entries(r.refined))refined[k]-=n*v;
  d.orders[site]={recipe:r.id,actor:a.actor,count:n,claimed:0,start:Math.floor(now),unitMs,auto:a.auto,local:!!a.local,...(a.autonomous?{autonomous:true}:{})};markUsed([a.actor]);log('Ordem de oficina: '+n+' × '+r.name);break;}
 case 'industryClaim':if(!collect(s,site,now,log))throw Error('Nenhum produto pronto.');break;
 case 'industryCollectAll':{
  let n=0;for(const id of Object.keys(d.orders))n+=collect(s,id,now,log);if(!n)throw Error('Nenhum produto pronto.');break;}
 default:throw Error('Ação de oficina inválida.');
 }
}
