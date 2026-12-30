import {professionMultiplier} from './professions.js?v=0.6.1';
// Equilíbrio e economia persistente. As seis características vêm do Avatar Upgrade, sem XP local artificial.
import {ATTR,creatures,regions} from './data.js?v=0.6.1';
export const cap=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
const nat=(n,def=0)=>Number.isFinite(n)&&n>=0?Math.floor(n):def;
export const resourceDefs=[
 {id:'wood',icon:'🪵',name:'Madeira'},{id:'stone',icon:'🪨',name:'Pedra'},
 {id:'iron',icon:'⛓',name:'Ferro'},{id:'herbs',icon:'🌿',name:'Ervas'},{id:'crystal',icon:'🔷',name:'Cristal'}
];
export const gearSlots={weapon:'Arma',armor:'Armadura',charm:'Talismã'};
const gearRows=[
 ['knife','Faca de ferro','⚔','weapon',0,55,{},{FOR:2,DES:1}],
 ['staff','Cajado de freixo','🪄','weapon',0,55,{},{INT:2,SAB:1}],
 ['wraps','Vestes remendadas','🛡','armor',0,45,{},{CON:2}],
 ['amulet','Amuleto de osso','☾','charm',0,50,{}, {CAR:2,SAB:1}],
 ['boneblade','Lâmina vertebral','⚔','weapon',1,180,{iron:4,stone:3},{FOR:5,DES:2}],
 ['ward','Manto da cripta','🛡','armor',1,170,{wood:3,herbs:5},{CON:5,SAB:1}],
 ['rune','Sigilo de tutano','✦','charm',1,190,{crystal:1,stone:4},{INT:3,CAR:3}],
 ['bow','Arco de Ironwood','🏹','weapon',2,390,{wood:10,iron:4},{DES:8,FOR:3}],
 ['plate','Cota de latão','🛡','armor',3,650,{iron:16,stone:7},{CON:11}],
 ['grimoire','Grimório das marés','📘','charm',3,700,{crystal:5,herbs:8},{INT:7,SAB:5}],
 ['spear','Lança de Gualápolis','⚔','weapon',4,1200,{iron:25,crystal:8},{FOR:15,DES:6}],
 ['moon','Diadema lunar','☾','charm',5,2200,{crystal:18,iron:10},{CAR:18,SAB:10}],
 ['frost','Armadura de Thargrid','🛡','armor',6,3600,{iron:45,crystal:15},{CON:29}],
 ['trident','Tridente rubro','🔱','weapon',7,5400,{iron:60,crystal:30},{FOR:32,INT:14}],
 ['twilight','Foco crepuscular','✦','charm',8,8000,{crystal:60,herbs:30},{INT:34,CAR:24}]
];
export const gear=gearRows.map(([id,name,icon,slot,tier,gold,materials,bonus])=>({id,name,icon,slot,tier,gold,materials,bonus}));
export const itemById=id=>gear.find(x=>x.id===id);
const species=u=>creatures.find(c=>c.id===u?.species);
export const actorFor=(s,id)=>id==='hero'?s.hero:s.units.find(u=>u.id===id);
export const avatarStats=s=>Object.fromEntries(ATTR.map(k=>[k,1+Math.floor(Math.max(0,s.avatar?.xp?.[k]||0)/Math.max(1,s.avatar?.xpPerLevel||100))]));
const bonusOf=a=>Object.fromEntries(ATTR.map(k=>[k,Object.values(a?.equipment||{}).reduce((n,id)=>n+(itemById(id)?.bonus[k]||0),0)]));
const add=(a,b)=>Object.fromEntries(ATTR.map(k=>[k,a[k]+b[k]]));
export const heroStats=s=>add(avatarStats(s),bonusOf(s.hero));
export const servantStats=u=>{
 const c=species(u),b=bonusOf(u),growth=Math.floor(Math.sqrt((u?.xp||0)/180));
 return Object.fromEntries(ATTR.map(k=>[k,(c?.stats[k]||1)+growth+b[k]+(u?.alchemy?.[k]||0)]));
};
export const actorStats=(s,id)=>id==='hero'?heroStats(s):servantStats(actorFor(s,id));
export function vitals(s,id){
 const a=actorFor(s,id),p=actorStats(s,id),c=species(a);
 const hpMax=id==='hero'?30+p.CON*3:Math.max(14,Math.round(12+p.CON*3+(c?.hp||0)*.20));
 const essenceMax=id==='hero'?3+Math.floor(p.INT/4)+(s.upgrades?.biblioteca||0):2+Math.floor(p.INT/5);
 const hp=cap(hpMax-nat(a?.wounds),0,hpMax),essence=cap(essenceMax-nat(a?.spent),0,essenceMax);
 return {hp,hpMax,essence,essenceMax};
}
export function setVitals(s,id,hp,essence){const a=actorFor(s,id),v=vitals(s,id);if(!a)return;a.wounds=v.hpMax-cap(Math.floor(hp),0,v.hpMax);a.spent=v.essenceMax-cap(Math.floor(essence),0,v.essenceMax);}
export function wear(s,id,damage=0,essence=0){const v=vitals(s,id);setVitals(s,id,v.hp-damage,v.essence-essence);}
export const healthy=(s,id)=>!!actorFor(s,id)&&vitals(s,id).hp>0;
export const healCost=(s,id,what='both')=>{const v=vitals(s,id);return (what!=='essence'?Math.ceil((v.hpMax-v.hp)*.45):0)+(what!=='hp'?(v.essenceMax-v.essence)*4:0);};
export function healActor(s,id,what='both'){if(!['hp','essence','both'].includes(what)||!actorFor(s,id))throw Error('Tratamento inválido.');const v=vitals(s,id),cost=healCost(s,id,what);if(!cost)throw Error('Já está recuperado.');if(s.gold<cost)throw Error('Ouro insuficiente.');s.gold-=cost;const a=actorFor(s,id);if(what!=='essence')a.wounds=0;if(what!=='hp')a.spent=0;return cost;}
// A legião não tem limite de comando. O vínculo do combatente com o necromante,
// porém, determina a eficiência de monstros capturados. A curva é contínua, não uma trava.
export function bond(s,u){
 const p=heroStats(s),c=species(u),need=3+(c?.threat||1)*1.8*1.26**(c?.rank||0),skill=(p.CAR*.65+p.SAB*.35);
 return cap(.12+.88*(skill/(skill+need))+.03*(s.upgrades?.altar||0),.12,1);
}
export function servantHit(s,u){
 const c=species(u),p=servantStats(u),v=vitals(s,u.id);
 if(v.hp<=0)return 0;
 return Math.max(1,Math.round((2+p.FOR*.6+p.DES*.25+(c?.attack||0)*.20+(s.upgrades?.forja||0))*bond(s,u)*(.50+.5*v.hp/v.hpMax)));
}
export function oddsCurve(power,target){const ratio=Math.max(0,power)/Math.max(1,target);return cap(ratio**2/(ratio**2+1),.005,.98);}
export function actorPower(s,id,a,b){const p=actorStats(s,id),v=vitals(s,id);return (p[a]*.75+p[b]*.25)*(.4+.6*v.hp/v.hpMax);}
export function combatOrderPower(s,ids,a,b,{authority=false,profession=null}={}){
 const contributions=ids.filter(id=>id!=='hero').map(id=>actorPower(s,id,a,b)*(authority?bond(s,actorFor(s,id)):1)*professionMultiplier(actorFor(s,id),profession)).sort((a,b)=>b-a);
 const hero=ids.includes('hero')?actorPower(s,'hero',a,b):0;
 return hero+contributions.reduce((n,x,i)=>n+x/(1+i*.65),0);
}
export function migrateBalance(s){
 s.hero??={};s.resources??={};s.inventory??={};
 for(const r of resourceDefs)s.resources[r.id]=nat(s.resources[r.id]);
 for(const item of gear)s.inventory[item.id]=nat(s.inventory[item.id]);
 for(const a of [s.hero,...s.units]){
  a.wounds=nat(a.wounds);a.spent=nat(a.spent);a.equipment??={};
  a.equipment=Object.fromEntries(Object.entries(a.equipment).filter(([slot,id])=>itemById(id)?.slot===slot));
 }
 // Preserve old unlocked paths and conquests only on migration of existing snapshots.
 if(s.balanceVersion!==3){
  s.legacyConquests=regions.filter(r=>(s.wins?.[r.id]||0)>=r.threshold).map(r=>r.id);
  s.legacyAccess=regions.filter(r=>!r.legacyRequires||(s.wins?.[r.legacyRequires]||0)>=regions.find(x=>x.id===r.legacyRequires).threshold||r.id===s.region).map(r=>r.id);
  // Translate HP/mana from a battle already underway, rather than healing it.
  if(s.battle){const b=s.battle,v=vitals(s,'hero');setVitals(s,'hero',Math.round(v.hpMax*(b.hp/Math.max(1,b.heroMax))),Math.min(v.essenceMax,b.mana??0));b.hp=vitals(s,'hero').hp;b.heroMax=v.hpMax;b.mana=vitals(s,'hero').essence;b.manaMax=v.essenceMax;b.heroStats=heroStats(s);}
  s.balanceVersion=3;
 }
 s.legacyConquests??=[];s.legacyAccess??=[];
 return s;
}
export function validBalance(s){
 if(s.balanceVersion===undefined)return true;
 if(s.balanceVersion!==3)return false;
 return !!(s.hero&&s.resources&&s.inventory&&Array.isArray(s.legacyAccess)&&Array.isArray(s.legacyConquests)&&resourceDefs.every(r=>Number.isSafeInteger(s.resources[r.id])&&s.resources[r.id]>=0)&&gear.every(i=>Number.isSafeInteger(s.inventory[i.id])&&s.inventory[i.id]>=0)&&[s.hero,...s.units].every(a=>Number.isSafeInteger(a.wounds??0)&&(a.wounds??0)>=0&&Number.isSafeInteger(a.spent??0)&&(a.spent??0)>=0&&Object.entries(a.equipment||{}).every(([slot,id])=>itemById(id)?.slot===slot)));
}
export function isConquered(s,id){const r=regions.find(x=>x.id===id);return !!r&&((s.legacyConquests||[]).includes(id)||((s.wins?.[id]||0)>=r.threshold&&!!s.progress?.bosses?.[id]));}
export function buyGear(s,id){const i=itemById(id);if(!i)throw Error('Item inválido.');if(s.gold<i.gold||Object.entries(i.materials).some(([k,n])=>(s.resources[k]||0)<n))throw Error('Recursos insuficientes.');s.gold-=i.gold;for(const [k,n] of Object.entries(i.materials))s.resources[k]-=n;s.inventory[id]=(s.inventory[id]||0)+1;}
export function equipGear(s,id,item){const a=actorFor(s,id),i=itemById(item);if(!a||!i||!s.inventory[item])throw Error('Item indisponível.');a.equipment??={};const old=a.equipment[i.slot];if(old)s.inventory[old]++;a.equipment[i.slot]=item;s.inventory[item]--;}
export function unequipGear(s,id,slot){const a=actorFor(s,id),item=a?.equipment?.[slot];if(!item)throw Error('Vaga vazia.');s.inventory[item]++;delete a.equipment[slot];}
