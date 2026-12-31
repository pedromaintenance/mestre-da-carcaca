// Deterministic residents: stable identity, hourly routine and social pairing, compact saves.
// Names, schedules and interactions are fictional procedural gameplay, not canonical lore.
import {localities,localityById} from './exploration-data.js?v=0.8.1';
import {regions} from './data.js?v=0.8.1';
import {siteResource,stockLimit,economicRecord} from './territory.js?v=0.8.1';
import {recipeById,recipeAvailable,applyIndustry} from './industry.js?v=0.8.1';
import {CENTRAL,stock,marketQuote,cargoRoom,applyLogistics,sendAutonomousSupply,convoyQuote} from './logistics.js?v=0.8.1';
const H=3600000,nat=n=>Number.isSafeInteger(n)&&n>=0,obj=o=>o&&typeof o==='object'&&!Array.isArray(o);
const hash=x=>{let h=2166136261;for(const c of String(x))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;};
const level=id=>regions.find(r=>r.id===localityById(id)?.region)?.rank||0;
export const population=id=>localityById(id)?80+level(id)*12:0;
export const worldPopulation=()=>localities.reduce((n,x)=>n+population(x.id),0);
const names=['Ari','Nera','Miro','Tala','Vero','Luma','Iska','Rin','Sora','Oren','Dara','Ivo','Mara','Tavi','Eli','Nilo','Zira','Boro','Cora','Kian','Yara','Nim','Ravi','Una'];
const surnames=['das Brumas','da Ponte','do Sal','da Rocha','das Cinzas','do Vale','do Brejo','do Limo','das Flores','do Porto','do Musgo','do Ferro','da Lua','da Areia','do Vento','das Raízes'];
const jobs=['Agricultor','Artesão','Mercador','Carregador','Vigia','Curandeiro','Escriba','Viajante','Pescador','Coletor','Cozinheiro','Pedreiro'];
const acts=['conversaram','trocaram notícias','dividiram uma tarefa','negociaram provisões','repararam ferramentas','contaram histórias','debateram uma decisão','organizaram o caminho'];
const anchors=['moradia','oficina','praça','mercado','portão','armazém'];
export function resident(site,index,hour=0){
 const loc=localityById(site),n=population(site);if(!loc||!nat(index)||index>=n)return null;const seed=hash(site+':'+index),half=n/2,shift=((hour+hash(site))%half+half)%half,partner=index%2===0?2*((index/2+shift)%half)+1:2*((Math.floor(index/2)-shift+half)%half),activity=acts[hash(site+':'+hour+':'+Math.min(index,partner))%acts.length];
 const name=index===0?loc.npc.name:names[seed%names.length]+' '+surnames[Math.floor(seed/names.length)%surnames.length]+' · '+(index+1);
 return {id:site+':resident:'+index,site,index,name,role:index===0?loc.npc.role:jobs[(seed>>>8)%jobs.length],home:site+':home:'+Math.floor(index/4),anchor:anchors[hash(site+':'+Math.min(index,partner)+':'+hour)%anchors.length],partner,activity};
}
export const improvements=[
 {id:'labor',icon:'⚒',name:'Casa de ofícios',desc:'Moradores coletam 2 materiais e geram 4 ouro por hora, mesmo sem servos.',cost:{gold:120,wood:6,stone:6}},
 {id:'market',icon:'🪙',name:'Feira local',desc:'Vende excedentes e compra insumos para a oficina quando necessário, usando apenas o cofre local.',cost:{gold:90,wood:5,stone:3}},
 {id:'outpost',icon:'🚚',name:'Entreposto',desc:'Envia excedentes à Cripta por caravanas automáticas, pagando fretes com o cofre local.',cost:{gold:110,wood:8,stone:4}},
 {id:'watch',icon:'🛡',name:'Posto de vigília',desc:'Vigias moradores somam 4 à defesa territorial.',cost:{gold:100,wood:4,stone:8}}
];
export const societySite=(s,id)=>s.society?.sites[id]||{builds:{},paused:false,decisions:0,last:[]};
export function migrateSociety(s){s.society??={lastHour:Math.floor(s.lastNow/H),hours:0,interactions:0,sites:{}};return s;}
export function validSociety(s){const d=s.society;if(d===undefined)return true;return obj(d)&&nat(d.lastHour)&&nat(d.hours)&&nat(d.interactions)&&obj(d.sites)&&Object.entries(d.sites).every(([id,x])=>localityById(id)&&s.settlements?.[id]?.owned&&obj(x)&&obj(x.builds)&&Object.entries(x.builds).every(([k,v])=>improvements.some(i=>i.id===k)&&v===true)&&typeof x.paused==='boolean'&&nat(x.decisions)&&Array.isArray(x.last)&&x.last.length<=6&&x.last.every(v=>typeof v==='string'&&v.length<=240));}
export const societyDue=(s,now)=>Math.floor(now/H)>s.society.lastHour;
const siteState=(s,id)=>s.society.sites[id]??={builds:{},paused:false,decisions:0,last:[]};
function note(s,id,msg){const x=siteState(s,id);x.decisions++;x.last.unshift(msg);x.last=x.last.slice(0,6);}
function fund(s,site,cost,fn){
 const d=s.settlements[site];if(cost>Math.max(0,d.stock.gold-30))return false;
 // Reserve local funds, execute existing engine, and return any gold delta to local treasury.
 const before=s.gold;d.stock.gold-=cost;s.gold+=cost;fn();const delta=s.gold-before;s.gold=before;d.stock.gold+=delta;return true;
}
function govern(s,id,now,ctx){
 const d=s.settlements[id],x=societySite(s,id);if(x.paused)return;
 const mat=siteResource(id),r=recipeById('refine:'+mat),q=marketQuote(s,id,mat,now);
 // Maintain the existing FIFO/manual rules. Resident artisans only refine when no player plan exists.
 if(recipeAvailable(s,id,r,ctx.regionOpen)&&!s.industry.orders[id]&&!s.logistics.rules[id]&&!s.logistics.queue[id]?.length){
  if(x.builds.market&&stock(s,id,mat)<3&&q.left>=3&&cargoRoom(s,id,mat)>=3){
   const n=Math.min(6,q.left,cargoRoom(s,id,mat),Math.floor(Math.max(0,d.stock.gold-30)/q.buy));
   if(n>=3&&fund(s,id,n*q.buy,()=>applyLogistics(s,{type:'logisticsTrade',id,key:mat,count:n,side:'buy'},now,ctx)))note(s,id,'Feira adquiriu '+n+' insumos para a oficina.');
  }
  const raw=Math.floor(stock(s,id,mat)/3),room=cargoRoom(s,id,'r:'+mat),n=Math.min(5,raw,room,Math.floor(Math.max(0,d.stock.gold-30)/r.gold));
  if(n>=1&&fund(s,id,n*r.gold,()=>applyIndustry(s,{type:'industryStart',id,actor:'resident-work:'+id,autonomous:true,recipe:r.id,count:n,local:true,auto:true},now,ctx)))note(s,id,'Artífices locais iniciaram '+n+' × '+r.name+'.');
 }
 // Prefer refining over selling raw stock. A staffed market sells only surplus.
 if(x.builds.market){const quote=marketQuote(s,id,mat,now),n=Math.min(10,quote.left,Math.max(0,stock(s,id,mat)-60));
  if(n>0){fund(s,id,0,()=>applyLogistics(s,{type:'logisticsTrade',id,key:mat,count:n,side:'sell'},now,ctx));note(s,id,'Feira vendeu '+n+' unidades excedentes.');}
 }
 if(x.builds.outpost&&!Object.values(s.logistics.convoys).some(c=>c.route==='society:'+id)){
  const refined='r:'+mat,k=stock(s,id,refined)>10?refined:mat,keep=k===refined?10:50,n=Math.min(25,Math.max(0,stock(s,id,k)-keep),Math.max(0,100-stock(s,CENTRAL,k)-Object.values(s.logistics.convoys).filter(c=>c.to===CENTRAL&&c.key===k&&!c.contract).reduce((t,c)=>t+c.count,0)));
  const quote=convoyQuote(s,id,CENTRAL,k,n,[]);
  if(n>=5&&quote&&fund(s,id,quote.cost,()=>sendAutonomousSupply(s,{from:id,to:CENTRAL,key:k,count:n,ids:[],route:'society:'+id},now,ctx)))note(s,id,'Entreposto despachou '+n+' unidades à Cripta.');
 }
}
export function updateSociety(s,now,ctx){
 if(!societyDue(s,now))return;
 const d=s.society,hour=Math.floor(now/H),elapsed=Math.min(72,hour-d.lastHour);d.lastHour=hour;d.hours+=elapsed;d.interactions=Math.min(Number.MAX_SAFE_INTEGER,d.interactions+elapsed*worldPopulation()/2);
 // All residents pair once each simulated hour; deterministic schedule makes each encounter reconstructible.
 // Economic decisions occur once at the current tick; no retroactive purchases or freight.
 for(const id of Object.keys(s.settlements))if(s.settlements[id].owned)govern(s,id,now,ctx);
}
export function applySociety(s,a,ctx){
 const id=a.id,site=s.settlements[id];if(!localityById(id)||!site?.owned)throw Error('Conquiste o assentamento primeiro.');const x=siteState(s,id);
 if(a.type==='societyPause'){x.paused=!x.paused;return;}
 if(a.type!=='societyBuild')throw Error('Ação inválida.');const b=improvements.find(b=>b.id===a.building);if(!b||x.builds[b.id])throw Error('Melhoria indisponível.');
 const c=b.cost;if(s.gold<c.gold||s.resources.wood<c.wood||s.resources.stone<c.stone)throw Error('Recursos insuficientes.');
 s.gold-=c.gold;s.resources.wood-=c.wood;s.resources.stone-=c.stone;x.builds[b.id]=true;economicRecord(s,id,'spent',c.gold);note(s,id,b.name+' construída.');ctx.log('Melhoria em '+localityById(id).name+': '+b.name);
}
