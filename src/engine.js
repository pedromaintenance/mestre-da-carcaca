import {ATTR,creatures,regions,missions,CONFIG} from './data.js';
export const uid=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const find=(arr,id)=>arr.find(x=>x.id===id);
const die=(min,max,rng)=>Math.floor(rng()*(max-min+1))+min;
export function fresh(now=Date.now()){return {schema:1,playerId:'pedro',name:'Mr. Love',gold:80,diamonds:1,xp:0,avatar:{xp:Object.fromEntries(ATTR.map(k=>[k,0])),xpPerLevel:100,updatedAt:null},units:[],corpses:[],missions:[],battle:null,region:'vandar',wins:{vandar:0,eldroth:0,rio:0},log:[],lastNow:now,seq:0};}
export function validate(s){return !!(s&&s.schema===1&&typeof s.playerId==='string'&&ATTR.every(k=>Number.isFinite(s.avatar?.xp?.[k])&&s.avatar.xp[k]>=0)&&Number.isFinite(s.avatar.xpPerLevel)&&s.avatar.xpPerLevel>0&&['gold','diamonds','xp','lastNow','seq'].every(k=>Number.isFinite(s[k])&&s[k]>=0)&&['units','corpses','missions','log'].every(k=>Array.isArray(s[k]))&&regions.some(r=>r.id===s.region)&&regions.every(r=>Number.isFinite(s.wins?.[r.id])));}
export const level=s=>1+Math.floor(Math.sqrt(s.xp/40));
export const stats=s=>Object.fromEntries(ATTR.map(k=>[k,Math.floor(10+3*Math.sqrt(s.avatar.xp[k]/s.avatar.xpPerLevel)+Math.sqrt(s.xp/100))]));
export const unitStats=u=>{const c=find(creatures,u.species);return Object.fromEntries(ATTR.map(k=>[k,c.stats[k]+Math.floor(Math.sqrt(u.xp/20))]));};
export const capacity=s=>5+Math.floor(stats(s).CAR/5)+level(s);
export const busy=(s,id)=>s.missions.some(m=>!m.claimed&&m.unitIds.includes(id))||!!s.battle?.unitIds.includes(id);
export const available=s=>s.units.filter(u=>!busy(s,u.id));
export const nowFor=(s,now=Date.now())=>Math.max(s.lastNow,now);
function log(s,msg,now){s.log.unshift({id:uid(),at:now,msg});s.log=s.log.slice(0,80);}
export function chance(s,m,ids){const p=stats(s);const power=.35*(p[m.attr]*.7+p[m.secondary]*.3)+ids.reduce((a,id)=>{if(id==='hero')return a+.65*(p[m.attr]*.7+p[m.secondary]*.3);const u=s.units.find(x=>x.id===id);if(!u)return a;const t=unitStats(u);return a+t[m.attr]*.7+t[m.secondary]*.3;},0);return clamp(.50+.55*(power/m.difficulty-1),.15,.95);}
export const regionOpen=(s,id)=>id==='vandar'||(id==='eldroth'&&s.wins.vandar>=3)||(id==='rio'&&s.wins.eldroth>=5);
export function act(previous,a,at=Date.now(),rng=Math.random){
 const s=structuredClone(previous),now=nowFor(s,at);s.lastNow=now;const fail=m=>{throw Error(m);};
 const chosen=ids=>{if(!Array.isArray(ids)||new Set(ids).size!==ids.length||ids.length>CONFIG.partyLimit)fail('Esquadrão inválido.');const us=ids.filter(id=>id!=='hero').map(id=>s.units.find(u=>u.id===id));if(us.some(u=>!u||busy(s,u.id)))fail('Criatura ocupada ou inexistente.');if(us.reduce((n,u)=>n+find(creatures,u.species).cost,0)>capacity(s))fail('Capacidade de comando excedida.');return us;};
 switch(a.type){
 case 'travel':if(s.battle||busy(s,'hero'))fail('O necromante está ocupado.');if(!regionOpen(s,a.id))fail('Região bloqueada.');s.region=a.id;break;
 case 'startBattle':{
 if(s.battle||busy(s,'hero'))fail('O necromante está ocupado.');const ids=a.ids||[];if(ids.includes('hero'))fail('Herói já participa.');const us=chosen(ids);const r=find(regions,s.region);const c=find(creatures,a.id);if(!c||!r.enemies.includes(c.id))fail('Criatura fora desta região.');const p=stats(s);s.battle={id:uid(),species:c.id,region:s.region,hp:45+p.CON*3,heroMax:45+p.CON*3,enemyHp:c.hp,enemyMax:c.hp,unitIds:us.map(u=>u.id),turn:0,mana:3,guard:false,heroStats:p,unitAttack:us.reduce((v,u)=>v+Math.floor(find(creatures,u.species).attack*.45+Math.sqrt(u.xp/30)),0),last:'O combate começa.'};break;}
 case 'strike':{
 const b=s.battle;if(!b)fail('Sem combate.');const c=find(creatures,b.species);const p=b.heroStats;let damage=0;
 if(a.move==='spell'){if(!b.mana)fail('Sem mana.');b.mana--;damage=12+Math.floor(p.INT*.8)+die(0,5,rng);}
 else if(a.move==='guard'){damage=3+Math.floor(p.DES*.25);b.mana=Math.min(3,b.mana+1);}
 else if(a.move==='attack')damage=5+Math.floor(p.FOR*.65+p.DES*.2)+die(0,4,rng);else fail('Ação desconhecida.');
 damage+=b.unitAttack;b.enemyHp=Math.max(0,b.enemyHp-damage);b.turn++;let hits=0;
 if(b.enemyHp===0){s.gold+=c.gold;s.xp+=Math.round(c.gold*.6);s.wins[b.region]++;for(const id of b.unitIds)s.units.find(u=>u.id===id).xp+=Math.round(c.gold*.4);s.corpses.push({id:b.id,species:c.id,at:now});log(s,'Vitória sobre '+c.name+'! +'+c.gold+' ouro.',now);if(s.wins[b.region]===find(regions,b.region).threshold)log(s,'Domínio conquistado: '+find(regions,b.region).name,now);s.battle=null;}
 else {hits=Math.max(1,Math.round((c.attack+die(0,4,rng)-Math.floor(p.CON*.23))*(a.move==='guard'?.35:1)));b.hp=Math.max(0,b.hp-hits);b.last='Causou '+damage+' de dano. Sofreu '+hits+'.';if(b.hp===0){log(s,'Derrota. Recuou para a cripta sem perder recursos.',now);s.battle=null;}}break;}
 case 'retreat':if(!s.battle)fail('Sem batalha.');s.battle=null;log(s,'Retirada para a cripta.',now);break;
 case 'buyDiamond':if(s.gold<CONFIG.diamondPrice)fail('Ouro insuficiente.');s.gold-=CONFIG.diamondPrice;s.diamonds++;log(s,'Diamante adquirido.',now);break;
 case 'raise':{const corpse=s.corpses.find(c=>c.id===a.id);if(!corpse||s.diamonds<1)fail('Precisa de um cadáver e um diamante.');s.diamonds--;s.corpses=s.corpses.filter(c=>c.id!==a.id);s.units.push({id:uid(),species:corpse.species,xp:0,raisedAt:now});log(s,find(creatures,corpse.species).name+' reanimado.',now);break;}
 case 'mission':{const m=find(missions,a.id),ids=a.ids||[];if(!m||!ids.length)fail('Escolha participantes.');if(s.missions.filter(x=>!x.claimed).length>=CONFIG.missionSlots)fail('Limite de missões simultâneas.');if(ids.includes('hero')&&(s.battle||busy(s,'hero')))fail('O necromante está ocupado.');chosen(ids);const p=chance(s,m,ids);const roll=rng();const result=roll<p*.20?'excepcional':roll<p?'sucesso':roll<p+(1-p)*.55?'parcial':'fracasso';s.missions.push({id:uid(),template:m.id,unitIds:[...ids],start:now,end:now+m.duration*1000,chance:p,result,claimed:false});log(s,'Expedição iniciada: '+m.name,now);break;}
 case 'claim':{const x=s.missions.find(m=>m.id===a.id);if(!x||x.claimed||now<x.end)fail('Missão ainda indisponível.');const m=find(missions,x.template);const factor={excepcional:1.5,sucesso:1,parcial:.45,fracasso:0}[x.result];const gold=Math.round(m.gold*factor);s.gold+=gold;s.xp+=Math.round(m.xp*Math.max(.2,factor));for(const id of x.unitIds.filter(id=>id!=='hero'))s.units.find(u=>u.id===id).xp+=Math.round(m.xp*Math.max(.2,factor));x.claimed=true;log(s,m.name+': '+x.result+' (+ '+gold+' ouro).',now);s.missions=s.missions.filter(m=>!m.claimed).concat(s.missions.filter(m=>m.claimed).slice(-30));break;}
 default:fail('Ação inválida.');
 }
 s.seq++;return s;
}
