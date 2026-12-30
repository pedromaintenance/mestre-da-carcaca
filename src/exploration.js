// Motor de exploração offline. Não depende de datas externas, não cria fontes de ouro infinitas.
// Catálogo de 100 cenas de campo; cada cena concede XP/recursos apenas uma vez por save.
import {localityById,eventById,regionSites} from './exploration-data.js?v=0.4.1';
import {dayKey,games} from './minigames.js?v=0.4.1';
import {regions,creatures} from './data.js?v=0.4.1';
import {oddsCurve} from './balance.js?v=0.4.1';
const object=x=>x&&typeof x==='object'&&!Array.isArray(x);
const count=x=>Number.isSafeInteger(x)&&x>=0;
const cap=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
export function currentSite(s){return localityById(s.exploration?.locations?.[s.region])||regionSites(s.region)[0];}
export function siteProgress(s,id){
 const site=localityById(id),p=s.exploration?.results||{};
 const done=site?.events.filter(e=>p[e]).length||0;
 const trust=site?.events.reduce((n,e)=>n+(p[e]?.trust||0),0)||0;
 return {done,total:site?.events.length||0,trust,visits:s.exploration?.visits?.[id]||0};
}
export const pendingEvents=(s,site)=>site.events.map(eventById).filter(e=>!s.exploration?.results?.[e.id]);
const validResult=(id,v)=>{const e=eventById(id);return !!(e&&object(v)&&e.options.some(o=>o.id===v.choice)&&['success','partial'].includes(v.outcome)&&count(v.at)&&count(v.trust)&&v.trust<=2&&(v.outcome==='success'?v.trust>=1:v.trust===0));};
function validActive(s,active){
 if(active===null)return true;
 if(!object(active)||typeof active.id!=='string'||!active.id||!count(active.at))return false;
 const site=localityById(active.site);
 if(!site||site.region!==s.region||site.id!==currentSite(s)?.id)return false;
 if(active.kind==='monster')return site.pool.includes(active.species);
 if(active.kind==='event')return site.events.includes(active.eventId)&&(active.revisit===true?site.events.every(id=>s.exploration?.results?.[id]):!s.exploration?.results?.[active.eventId]);
 return false;
}
const validDay=(id,d)=>regions.some(r=>r.id===id)&&typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d);
const validRevisit=v=>v===null||!!(object(v)&&typeof v.encounter==='string'&&eventById(v.eventId)?.options.some(o=>o.id===v.choice)&&['success','partial'].includes(v.outcome)&&v.trust===0&&count(v.at));
export function validExploration(s){
 const e=s.exploration;if(e===undefined||e===null)return true; // legacy saves
 return !!(object(e)&&object(e.locations)&&object(e.results)&&object(e.visits)&&object(e.streaks)&&object(e.repeatDays)&&validRevisit(e.lastRevisit)&&
 Object.entries(e.locations).every(([r,id])=>localityById(id)?.region===r)&&
 Object.entries(e.results).every(([id,v])=>validResult(id,v))&&
 Object.entries(e.visits).every(([id,v])=>localityById(id)&&count(v))&&
 Object.entries(e.streaks).every(([id,v])=>localityById(id)&&count(v)&&v<=2)&&Object.entries(e.repeatDays).every(([id,d])=>validDay(id,d))&&validActive(s,e.active));
}
export function migrateExploration(s){
 const e=object(s.exploration)?s.exploration:{};
 const filter=(o,p)=>Object.fromEntries(Object.entries(object(o)?o:{}).filter(p));
 s.exploration={locations:filter(e.locations,([r,id])=>localityById(id)?.region===r),results:filter(e.results,([id,v])=>validResult(id,v)),
 visits:filter(e.visits,([id,v])=>localityById(id)&&count(v)),streaks:filter(e.streaks,([id,v])=>localityById(id)&&count(v)&&v<=2),repeatDays:filter(e.repeatDays,([id,d])=>validDay(id,d)),lastRevisit:validRevisit(e.lastRevisit??null)?(e.lastRevisit??null):null,active:e.active??null};
 if(!validActive(s,s.exploration.active)||s.battle)s.exploration.active=null;
 return s;
}
const sample=(items,rng)=>items[Math.min(items.length-1,Math.floor(cap(rng(),0,.999999999)*items.length))];
export function drawExploration(s,site,now,rng,makeId){
 const e=s.exploration,events=pendingEvents(s,site),streak=e.streaks[site.id]||0;
 const encounter={id:makeId(),site:site.id,at:Math.floor(now)};
 // 45% de cenas quando disponíveis, garantia após dois encontros de fauna consecutivos.
 if(events.length&&(streak>=2||rng()<.45)){
  e.streaks[site.id]=0;return {...encounter,kind:'event',eventId:sample(events,rng).id};
 }
 // Um reencontro diário por região depois de concluir as duas histórias do local.
 // O registro original e a confiança ficam intactos; o pagamento é bem menor.
 if(!events.length&&e.repeatDays[site.region]!==dayKey(now)&&rng()<.20){
  return {...encounter,kind:'event',eventId:sample(site.events,rng),revisit:true};
 }
 if(events.length)e.streaks[site.id]=Math.min(2,streak+1);
 // Espécies locais frequentes têm mais peso que guardiões. Nenhuma espécie é inalcançável.
 const rank=regions.find(r=>r.id===site.region),pool=site.pool.map(id=>creatures.find(c=>c.id===id));
 const weights=pool.map(c=>c.id===rank.boss?1:Math.max(2,8-Math.floor(c.threat/1.5)));
 const ordinary=weights.reduce((n,w,i)=>n+(pool[i].simple?w:0),0),wild=weights.reduce((n,w,i)=>n+(!pool[i].simple?w:0),0);
 // Humanoides comuns representam 60% dos encontros de fauna onde coexistem.
 if(ordinary&&wild)for(let i=0;i<weights.length;i++)if(pool[i].simple)weights[i]*=1.5*wild/ordinary;
 let pick=cap(rng(),0,.999999999)*weights.reduce((a,b)=>a+b,0);let species=pool.at(-1).id;
 for(let i=0;i<pool.length;i++){pick-=weights[i];if(pick<0){species=pool[i].id;break;}}
 return {...encounter,kind:'monster',species};
}
// O herói usa os dois atributos da abordagem. Até dois servos livres contribuem
// por atributo, com bônus total limitado a 5 pontos, independente do tamanho da legião.
export function eventOdds(s,event,option,heroStats,servantStats=[]){
 const [a,b]=option.attrs,r=regions.find(x=>x.id===event.region);
 const score=t=>t[a]*.8+t[b]*.2;
 const social=a==='CAR'||b==='CAR',personal=score(heroStats);
 const difficulty=Math.round((social?5:4)*(1.48**r.rank)+option.risk*2);
 const help=Math.min(social?personal*.12:Math.max(.5,personal*.3),servantStats.map(t=>score(t)*.08).sort((x,y)=>y-x).slice(0,2).reduce((x,y)=>x+y,0),5);
 const power=personal+help;
 const chance=social?Math.min(oddsCurve(power,difficulty),oddsCurve(heroStats.CAR,difficulty*.75)):oddsCurve(power,difficulty);
 return {chance,power,difficulty,help};
}
export function eventPayout(event,option,success,revisit=false){
 const rank=regions.find(r=>r.id===event.region).rank,risk=option.risk;
 if(!success)return {gold:0,bones:0,xp:revisit?1:2+Math.floor(rank/2),trust:0};
 const xp=7+rank*2+risk*3;
 const full={gold:option.reward==='gold'?20+rank*7+risk*12:0,bones:option.reward==='bones'?2+Math.floor(rank/2)+risk:0,
  xp:xp+(option.reward==='xp'?8+risk*3:0),trust:option.reward==='trust'?2:1};
 return revisit?{gold:Math.floor(full.gold*.35),bones:full.bones?Math.max(1,Math.floor(full.bones*.35)):0,xp:Math.max(2,Math.floor(full.xp*.35)),trust:0}:full;
}

// Map each approach to a skill challenge, varying among appropriate mechanics.
const challengeKinds={FOR:['dig','duel'],DES:['maze','mosaic','duel'],CON:['fish','maze'],INT:['runes','cipher','seals','pipes'],SAB:['alchemy','pairs'],CAR:['guards']};
export function eventChallenge(s,event,option,hero,servants=[]){
 const odds=eventOdds(s,event,option,hero,servants),kinds=challengeKinds[option.attrs[0]],hash=[...(event.id+option.id)].reduce((n,c)=>(n*31+c.charCodeAt(0))>>>0,0),kind=/\b(cabos|amarras|cord[ãa]o|linha|corda|pesca)\b/i.test(option.label)&&['FOR','DES','CON'].includes(option.attrs[0])?'fish':kinds[hash%kinds.length];
 const chance=odds.chance,bonus=chance>=.85?3:chance>=.65?2:chance>=.40?1:0,stages=chance<.12?3:chance<.40?2:1;
 return {...odds,kind,game:games.find(g=>g.id===kind),attribute:option.attrs[0],bonus,stages,label:stages===3?'Desafiador':stages===2?'Exigente':bonus>=2?'Favorável':'Equilibrado'};
}
