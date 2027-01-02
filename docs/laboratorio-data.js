import {ATTR,creatures,CONFIG} from '../src/data.js?v=0.8.4';
import {gear,gearSlots,heroStats,servantStats,vitals,bond,servantHit,setVitals,healCost} from '../src/balance.js?v=0.8.4';
import {servantLevel} from '../src/collection.js?v=0.8.4';
export {ATTR,creatures,gear,gearSlots};
const integer=(n,min,max)=>{if(!Number.isInteger(n)||n<min||n>max)throw Error('Parâmetro fora dos limites');return n;};
function equipment(input={}){return Object.fromEntries(Object.entries(input).filter(([slot,id])=>gear.some(g=>g.id===id&&g.slot===slot)));}
export function combatScenario({attrs={},species=creatures[0].id,level=1,health=100,altar=0,library=0,forge=0,crypt=0,count=1,heroGear={},servantGear={}}={}){
 if(!creatures.some(c=>c.id===species))throw Error('Espécie inválida');
 integer(level,1,100);integer(health,0,100);integer(altar,0,5);integer(library,0,3);integer(forge,0,4);integer(crypt,0,4);integer(count,1,5);
 const limit=CONFIG.partyLimit+Math.floor(crypt/2);
 const s={avatar:{xpPerLevel:100,xp:Object.fromEntries(ATTR.map(k=>[k,(integer(attrs[k]??1,1,1000)-1)*100]))},hero:{equipment:equipment(heroGear),wounds:0,spent:0},units:[{id:'lab-servant',species,xp:180*(level-1)**2,equipment:equipment(servantGear),wounds:0,spent:0}],upgrades:{altar,biblioteca:library,forja:forge,cripta:crypt}};
 const u=s.units[0],v=vitals(s,u.id);setVitals(s,u.id,Math.floor(v.hpMax*health/100),v.essenceMax);
 const p=heroStats(s),hit=servantHit(s,u),active=Math.min(count,limit);
 return {hero:p,servant:servantStats(u),heroVitals:vitals(s,'hero'),servantVitals:vitals(s,u.id),level:servantLevel(u),xp:u.xp,nextXP:180*level**2,bond:bond(s,u),hit,heal:healCost(s,u.id),limit,active,command:1+Math.floor(.25*p.CAR)+active*hit};
}
export function bondCurve(input){return [1,5,10,20,50,100,200,500,1000].map(car=>({car,bond:combatScenario({...input,attrs:{...input.attrs,CAR:car}}).bond}));}
