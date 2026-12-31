import {missionProfession,professionMultiplier,professionLevel,professionPercent} from './professions.js?v=0.8.0';
import {workerAttributes} from './territory.js?v=0.8.0';
import {healthy} from './balance.js?v=0.8.0';
import {ATTR,creatures} from './data.js?v=0.8.0';
import {stats,unitStats,busy,capacity,partyLimit,chance} from './engine.js?v=0.8.0';
const species=id=>creatures.find(c=>c.id===id);
export const costOf=(s,id)=>id==='hero'?0:(species(s.units.find(u=>u.id===id)?.species)?.cost||0);
export const partyCost=(s,ids)=>ids.reduce((sum,id)=>sum+costOf(s,id),0);
export function eligibleParty(s,ids,allowHero=true,max=partyLimit(s)){
 return [...new Set(ids)].filter(id=>id==='hero'?allowHero&&!busy(s,'hero')&&healthy(s,'hero'):s.units.some(u=>u.id===id)&&!busy(s,id)&&healthy(s,id)).slice(0,max);
}
// Poder permanente do servo (atributos após XP/equipamentos), não ferimentos momentâneos.
export const servantPower=u=>{const st=unitStats(u);return ATTR.reduce((n,k)=>n+st[k],0);};
export function weakestParty(s,max=partyLimit(s)){
 return s.units.filter(u=>!busy(s,u.id)&&healthy(s,u.id))
  .map(u=>({id:u.id,power:servantPower(u),xp:u.xp||0}))
  .sort((a,b)=>a.power-b.power||a.xp-b.xp||a.id.localeCompare(b.id))
  .slice(0,max).map(u=>u.id);
}
export function rankCandidates(s,{mission=null,game=null,training=null,selected=[],replace=null,mode='mission',siteId=null}={}){
 const slots=selected.filter(id=>id!==replace),heroAllowed=!['battle','training','guard','worker'].includes(mode);
 const attrs=mission?[mission.attr,mission.secondary]:game?[game.attr]:training?[training.attr,training.secondary]:mode==='guard'?['CON','FOR']:mode==='worker'?workerAttributes(siteId):mode==='assault'?['FOR','DES']:['FOR','CON'];
 const profession=mission?missionProfession(mission):({guard:'guard',worker:'producer',assault:'raider'})[mode]||null;
 const score=st=>attrs.length===1?st[attrs[0]]:.7*st[attrs[0]]+.3*st[attrs[1]];
 const make=(id,u)=>{const c=u&&species(u.species),st=u?unitStats(u):stats(s);return {
 id,name:u?(u.nickname||c.name):'Necromante',species:c?.id||'hero',role:u?c.profile:'hero',stats:st,score:score(st)*(u?professionMultiplier(u,profession):1),attrs,profession:u?profession:null,careerLevel:u?professionLevel(u,profession):0,careerBonus:u?professionPercent(u,profession):0,cost:u?c.cost:0,
 recent:u?.lastUsedAt||0,sequence:u?.lastUsedSeq||0,order:u?.lastUsedOrder||0,
 chance:mission?Math.round(chance(s,mission,[...slots,id])*100):null,
 xp:u?u.xp:s.xp,occupied:!!u&&(busy(s,u.id)||!healthy(s,u.id))};
 };
 const byRecency=(a,b)=>b.recent-a.recent||b.sequence-a.sequence||b.order-a.order;
 const byFit=(a,b)=>(mission?b.chance-a.chance:0)||b.score-a.score||a.cost-b.cost||byRecency(a,b)||a.name.localeCompare(b.name,'pt-BR')||a.id.localeCompare(b.id);
 const units=s.units.filter(u=>!slots.includes(u.id)&&(mode==='battle'||!busy(s,u.id)&&healthy(s,u.id))).map(u=>make(u.id,u));
 const byAvailability=(a,b)=>mode==='battle'?Number(a.occupied)-Number(b.occupied):0;
 const best=[...units].sort((a,b)=>byAvailability(a,b)||byFit(a,b))[0],remaining=units.filter(u=>u.id!==best?.id).sort((a,b)=>byAvailability(a,b)||byRecency(a,b)||byFit(a,b));
 const list=[];
 if(heroAllowed&&!slots.includes('hero')&&!busy(s,'hero')&&healthy(s,'hero'))list.push({...make('hero',null),badge:'Você'});
 if(best)list.push({...best,badge:best.occupied?'Ocupado':'Recomendado'});
 remaining.forEach((u,i)=>list.push({...u,badge:i===0&&u.recent?'Último uso':''}));
 return list;
}
