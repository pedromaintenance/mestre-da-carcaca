import {ATTR,creatures} from '../src/data.js?v=0.8.4';
import {ritualQuote,applyRitual} from '../src/rituals.js?v=0.8.4';
import {vitals,setVitals,servantStats} from '../src/balance.js?v=0.8.4';
import {servantLevel} from '../src/collection.js?v=0.8.4';
export {ATTR,creatures};
const check=(n,min,max)=>{if(!Number.isInteger(n)||n<min||n>max)throw Error('Valor fora dos limites');return n;};
export function alchemy({species=creatures[0].id,level=1,donor=1,rounds=1,attr='FOR',boils=1,health=50}={}){
 if(!creatures.some(c=>c.id===species)||!ATTR.includes(attr))throw Error('Espécie ou atributo inválido');
 check(level,1,100);check(donor,1,100);check(rounds,1,10);check(boils,1,50);check(health,0,100);
 const unit=(id,l)=>({id,species,xp:180*(l-1)**2,equipment:{},wounds:0,spent:0,alchemy:{}});
 const state=()=>({avatar:{xpPerLevel:100,xp:{INT:1000000}},hero:{equipment:{},wounds:0,spent:0},units:[unit('a',level),unit('b',donor)],upgrades:{},bones:1000000000,inventory:{},combatParty:[],progress:{},corpses:[{id:'c',species}]});
 const run=(s,a)=>applyRitual(s,a,()=>false);
 const s=state(),fusion=run(s,{ritual:'fusion',target:'a',donor:'b'}),fused=servantStats(s.units[0]);
 const chain=state();let steps=[],total=0,l=level;
 for(let i=0;i<rounds;i++){chain.units=[unit('a',l),unit('b',l)];const q=run(chain,{ritual:'fusion',target:'a',donor:'b'});total=2*total+q.bones;l=q.level;steps.push({round:i+1,level:l,creatures:2**(i+1),bones:total,xp:q.xp});}
 const b=state();let cost=0,essence=0,boilSteps=[];for(let i=0;i<boils;i++){const q=run(b,{ritual:'boil',target:'a',attr});cost+=q.bones;essence+=q.essence;boilSteps.push({step:i+1,bones:q.bones,essence:q.essence,total:cost});}
 const r=state(),v=vitals(r,'a');setVitals(r,'a',Math.floor(v.hpMax*health/100),0);
 const restore=ritualQuote(r,{ritual:'restore',target:'a'}),distill=ritualQuote(r,{ritual:'distill',target:'a'}),sacrifice=ritualQuote(r,{ritual:'sacrifice',target:'c'});
 return {fusion,fused,steps,boil:{cost,essence,steps:boilSteps,stat:servantStats(b.units[0])[attr]},restore,distill,sacrifice,missing:v.hpMax-Math.floor(v.hpMax*health/100),level:servantLevel(s.units[0])};
}
