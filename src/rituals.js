import {mergeCraftXP} from './industry.js?v=0.8.0';
import {mergeProfessions} from './professions.js?v=0.8.0';
// Alquimia permanente. A previsão e a execução compartilham exatamente os mesmos custos.
import {ATTR,creatures} from './data.js?v=0.8.0';
import {actorFor,vitals,setVitals,wear} from './balance.js?v=0.8.0';
import {servantLevel,servantProgress} from './collection.js?v=0.8.0';
export const rituals=[
 {id:'fusion',icon:'☍',name:'Fusão',desc:'Dois servos da mesma espécie tornam-se um. Seus níveis são somados.',target:'unit'},
 {id:'sacrifice',icon:'⚰',name:'Sacrifício',desc:'Desfaça um cadáver em matéria óssea, consumindo essência.',target:'corpse'},
 {id:'boil',icon:'⚗',name:'Ebulição',desc:'Aprimore permanentemente um atributo do servo. O preço cresce por atributo.',target:'unit'},
 {id:'restore',icon:'♥',name:'Reconstituição',desc:'Repare ferimentos de um servo, inclusive incapacitado, com ossos e essência.',target:'unit'},
 {id:'distill',icon:'✦',name:'Destilação',desc:'Converta ossos em essência para o necromante ou um servo.',target:'actor'}
];
const species=id=>creatures.find(c=>c.id===id);
const safe=n=>Number.isSafeInteger(n)&&n>=0;
export function migrateRituals(s){for(const u of s.units){u.alchemy=Object.fromEntries(ATTR.filter(k=>safe(u.alchemy?.[k])&&u.alchemy[k]>0).map(k=>[k,u.alchemy[k]]));}return s;}
export function validRituals(s){return s.units.every(u=>u.alchemy===undefined||u.alchemy&&typeof u.alchemy==='object'&&!Array.isArray(u.alchemy)&&Object.entries(u.alchemy).every(([k,n])=>ATTR.includes(k)&&safe(n)));}
export function ritualQuote(s,a,busy=()=>false){
 const r=rituals.find(x=>x.id===a.ritual),u=actorFor(s,a.target),hero=vitals(s,'hero');
 const no=reason=>({ok:false,reason,bones:0,essence:0,gainBones:0,note:''});
 if(!r)return no('Ritual inválido.');
 if(busy('hero')||hero.hp<=0)return no('Necromante ocupado ou incapacitado.');
 let q={ok:true,bones:0,essence:0,gainBones:0,note:''};
 if(r.id==='sacrifice'){
  const corpse=s.corpses.find(x=>x.id===a.target),c=species(corpse?.species);
  if(!c)return no('Escolha um cadáver.');
  q.essence=Math.ceil(c.threat);q.gainBones=Math.max(1,Math.ceil(ATTR.reduce((n,k)=>n+c.stats[k],0)/10));
  q.note='+'+q.gainBones+' matéria óssea · cadáver consumido.';
 }else{
  if(!u||a.target==='hero'&&r.id!=='distill')return no('Escolha um servo.');
  if(busy(a.target))return no('Participante ocupado.');
  const v=vitals(s,a.target);
  if(r.id==='fusion'){
   const donor=s.units.find(x=>x.id===a.donor);
   if(!donor||donor===u||donor.species!==u.species)return no('Escolha outro servo da mesma espécie.');
   if(busy(donor.id))return no('Servo doador ocupado.');
   if(!v.hp||!vitals(s,donor.id).hp)return no('Recupere os dois servos antes da fusão.');
   const l=servantLevel(u),d=servantLevel(donor);q.level=l+d;q.bones=Math.ceil(q.level/2);
   q.xp=(q.level-1)**2*180+Math.min((2*q.level-1)*180-1,servantProgress(u).earned+servantProgress(donor).earned);
   if(!safe(q.xp))return no('Nível excede a capacidade técnica do save.');
   q.note='Nv. '+l+' + '+d+' → Nv. '+q.level+' · doador consumido; itens devolvidos; maior bônus por atributo preservado; XP profissional somado.';
  }else if(r.id==='boil'){
   if(!ATTR.includes(a.attr))return no('Escolha um atributo.');
   if(!v.hp)return no('Recupere o servo antes da ebulição.');
   const n=u.alchemy?.[a.attr]||0,base=species(u.species).stats[a.attr],lv=servantLevel(u);
   q.bones=Math.ceil(4+base/5+lv/2+3*(n+1)**1.5);q.essence=1+Math.floor(n/4);
   q.note=a.attr+' +1 permanente · ebulições neste atributo: '+(n+1)+'.';
  }else if(r.id==='restore'){
   const missing=v.hpMax-v.hp;if(!missing)return no('Servo já está saudável.');
   q.bones=Math.ceil(missing/6);q.essence=1+Math.floor((missing-1)/30);q.hp=missing;q.note='+'+missing+' PV · recuperação completa.';
  }else if(r.id==='distill'){
   const missing=v.essenceMax-v.essence;if(!missing)return no('Essência já está cheia.');
   // Apenas uma unidade por ritual, para não exigir gastar todo o estoque.
   q.bones=4;q.restoreEssence=1;q.note='+1 essência · '+missing+' em falta antes do ritual.';
  }
 }
 if(!safe(q.bones)||!safe(q.essence)||!safe(q.gainBones))return no('Limite técnico de recursos.');
 if(s.bones<q.bones)return {...q,ok:false,reason:'Matéria óssea insuficiente.'};
 if(hero.essence<q.essence)return {...q,ok:false,reason:'Essência do necromante insuficiente.'};
 return q;
}
export function applyRitual(s,a,busy){
 const q=ritualQuote(s,a,busy);if(!q.ok)throw Error(q.reason);
 const u=actorFor(s,a.target);s.bones+=q.gainBones-q.bones;wear(s,'hero',0,q.essence);
 if(a.ritual==='sacrifice')s.corpses=s.corpses.filter(c=>c.id!==a.target);
 if(a.ritual==='fusion'){
  const donor=actorFor(s,a.donor),v=vitals(s,u.id),d=vitals(s,donor.id);
  const hpFraction=Math.min(v.hp/v.hpMax,d.hp/d.hpMax),essFraction=Math.min(v.essence/v.essenceMax,d.essence/d.essenceMax);
  for(const item of Object.values(donor.equipment||{}))s.inventory[item]=(s.inventory[item]||0)+1;
  u.xp=q.xp;u.alchemy=Object.fromEntries(ATTR.map(k=>[k,Math.max(u.alchemy?.[k]||0,donor.alchemy?.[k]||0)]).filter(([,n])=>n>0));
  mergeProfessions(u,donor);mergeCraftXP(u,donor);s.units=s.units.filter(x=>x.id!==a.donor);s.combatParty=s.combatParty.filter(id=>id!==a.donor);
  const next=vitals(s,u.id);setVitals(s,u.id,Math.max(1,Math.floor(next.hpMax*hpFraction)),Math.floor(next.essenceMax*essFraction));
 }
 if(a.ritual==='boil'){const before=vitals(s,u.id);u.alchemy??={};u.alchemy[a.attr]=(u.alchemy[a.attr]||0)+1;setVitals(s,u.id,before.hp,before.essence);}
 if(a.ritual==='restore'){const v=vitals(s,u.id);setVitals(s,u.id,v.hpMax,v.essence);}
 if(a.ritual==='distill'){const v=vitals(s,a.target);setVitals(s,a.target,v.hp,v.essence+1);}
 s.progress.rituals=(s.progress.rituals||0)+1;return q;
}
