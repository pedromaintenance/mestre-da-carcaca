import {ATTR,creatures} from '../src/data.js?v=0.8.4';
import {combatOrderPower,vitals,setVitals} from '../src/balance.js?v=0.8.4';
import {TIERS,referencePower,calibratedMission} from '../src/mission-generator.js?v=0.8.4';
import {chance} from '../src/engine.js?v=0.8.4';
import {missionProfession,missionCareerXP} from '../src/professions.js?v=0.8.4';
export {ATTR,creatures,TIERS};
export function expedition({tier=1,attr='FOR',secondary='CON',duration=60,rank=0,kind='Coleta',team=[],reserve=[]}={}){
 const t=TIERS[tier-1];if(!t||!ATTR.includes(attr)||!ATTR.includes(secondary)||!t.durations.includes(duration)||!Number.isInteger(rank)||rank<0||rank>19||team.length<1||team.length>5||reserve.length>100)throw Error('Cenário inválido');
 const gold=Math.round((5+5*Math.sqrt(duration/60))*(1+.65*(tier-1))*(1+.04*rank)),xp=Math.max(3,Math.round(gold*.28));
 const m={generated:true,tier,attr,secondary,duration,kind,gold,xp,material:kind==='Coleta'?'wood':null};
 const profession=missionProfession(m);
 const s={units:[...team,...reserve].map((x,i)=>{if(!creatures.some(c=>c.id===x.species)||!Number.isInteger(x.level)||x.level<1||x.level>100||!Number.isInteger(x.health)||x.health<1||x.health>100||!Number.isInteger(x.career)||x.career<0||x.career>100)throw Error('Servo inválido');return {id:'u'+i,species:x.species,xp:180*(x.level-1)**2,wounds:0,spent:0,equipment:{},professions:{[profession]:50*x.career**2}};}),hero:{},upgrades:{}};
 [...team,...reserve].forEach((x,i)=>{const v=vitals(s,'u'+i);setVitals(s,'u'+i,Math.max(1,Math.floor(v.hpMax*x.health/100)),v.essenceMax);});
 const reference=referencePower(s,m);m.difficulty=Math.max(1,reference*Math.sqrt((1-t.target)/t.target));const calibrated=calibratedMission(s,m);
 const ids=s.units.slice(0,team.length).map(u=>u.id),p=chance(s,calibrated,ids),partial=Math.min(1-p,.35,p*.8);
 const outcomes=[['excepcional',p*.2,1.35],['sucesso',p*.8,1],['parcial',partial,.35],['fracasso',Math.max(0,1-p-partial),0]].map(([name,prob,f])=>({name,prob,gold:Math.round(gold*f),xp:Math.round(xp*Math.max(.2,f)),bones:Math.floor(xp/15*f),material:m.material&&f>=1?Math.max(1,Math.round(f*2)):0,career:missionCareerXP(m,name),strain:['Incursão','Contrato','Domínio'].includes(kind)?Math.max(2,Math.round(calibrated.difficulty*.16*(f>=1?.6:1.4))):f>=1?0:1}));
 const expected=Object.fromEntries(['gold','xp','bones','material','career','strain'].map(k=>[k,outcomes.reduce((n,o)=>n+o.prob*o[k],0)]));
 return {reference,difficulty:calibrated.difficulty,profession,p,outcomes,expected,goldHour:expected.gold*3600/duration,power:combatOrderPower(s,ids,attr,secondary,{profession}),prefix:ids.map((_,i)=>chance(s,calibrated,ids.slice(0,i+1)))};
}
