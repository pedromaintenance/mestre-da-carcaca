// Quotes and selection helpers shared by the UI and the transactional engine.
import {actorFor,actorPower,vitals,healthy,healCost,resourceDefs} from './balance.js?v=0.8.1';
import {assignment,guardLimit,productionRate,defenseStrength,raidStrength,siteResource,stockLimit,workerAttributes} from './territory.js?v=0.8.1';
import {professionMultiplier} from './professions.js?v=0.8.1';
export const readyMissions=(s,now)=>s.missions.filter(m=>!m.claimed&&m.end<=now).sort((a,b)=>a.end-b.end||a.id.localeCompare(b.id));
export const canTreat=(s,id,busy)=>!!actorFor(s,id)&&(!busy(id)||['worker','guard'].includes(assignment(s,id)?.role));
export function healingPlan(s,what,busy,affordable=false){
 if(!['hp','essence','both'].includes(what))throw Error('Tratamento inválido.');
 const rows=['hero',...s.units.map(u=>u.id)].filter(id=>canTreat(s,id,busy)).map(id=>{
  const v=vitals(s,id);return {id,...v,cost:healCost(s,id,what)};
 }).filter(x=>x.cost>0).sort((a,b)=>(a.id==='hero'?-1:b.id==='hero'?1:0)|| (what==='essence'?a.essence/a.essenceMax-b.essence/b.essenceMax:a.hp/a.hpMax-b.hp/b.hpMax)||a.cost-b.cost||a.id.localeCompare(b.id));
 let cost=0;const chosen=[];
 for(const row of rows){if(affordable&&cost+row.cost>s.gold)continue;cost+=row.cost;chosen.push(row);}
 return {rows:chosen,eligible:rows.length,cost,hp:what==='essence'?0:chosen.reduce((n,x)=>n+x.hpMax-x.hp,0),essence:what==='hp'?0:chosen.reduce((n,x)=>n+x.essenceMax-x.essence,0)};
}
export function staffingPlan(s,site,role,busy){
 const d=s.settlements[site];if(!d?.owned||!['guard','worker'].includes(role))return {max:0,rows:[]};
 const attrs=role==='guard'?['CON','FOR']:workerAttributes(site),job=role==='guard'?'guard':'producer';
 const rows=s.units.filter(u=>!busy(u.id)&&healthy(s,u.id)).map(u=>({id:u.id,score:(role==='guard'?actorPower(s,u.id,...attrs)*.9:Math.max(1,Math.floor(Math.sqrt(actorPower(s,u.id,...attrs)))))*professionMultiplier(u,job),reserved:s.combatParty.includes(u.id)}))
 .sort((a,b)=>Number(a.reserved)-Number(b.reserved)||b.score-a.score||a.id.localeCompare(b.id));
 return {max:role==='guard'?Math.max(0,Math.min(rows.length,guardLimit(d)-d.guards.length)):rows.length,rows};
}
export const collectibleSites=s=>Object.entries(s.settlements).filter(([,d])=>d.owned&&Object.values(d.stock).some(n=>n>0)).map(([id])=>id);
export function territoryOverview(s){
 const stock=Object.fromEntries(['gold',...resourceDefs.map(r=>r.id)].map(k=>[k,0])),rates=Object.fromEntries(resourceDefs.map(r=>[r.id,0]));
 let sites=0,risk=0,workers=0,guards=0,full=0,goldRate=0;
 for(const [id,d] of Object.entries(s.settlements)){if(!d.owned)continue;sites++;workers+=d.workers.length;guards+=d.guards.length;if(defenseStrength(s,d)<raidStrength(id))risk++;
  for(const k of Object.keys(stock))stock[k]+=d.stock[k]||0;
  const mat=siteResource(id),limit=Math.round(stockLimit(s,d)),r=productionRate(s,id,d);
  if(d.stock[mat]<limit)rates[mat]+=r;if(d.stock.gold<Math.round(stockLimit(s,d)*5))goldRate+=2*r;
  if(d.stock[mat]>=limit&&d.stock.gold>=Math.round(stockLimit(s,d)*5))full++;
 }
 return {sites,risk,workers,guards,full,stock,rates,goldRate};
}
export const gearBatchLimit=(s,item)=>Math.max(0,Math.min(1000,Math.floor(s.gold/item.gold),...Object.entries(item.materials).map(([k,n])=>Math.floor(s.resources[k]/n))));
