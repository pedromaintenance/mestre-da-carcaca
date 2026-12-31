// Logística jogável, inspirada na circulação material do Atlas XLI/XLII.
// Os trajetos, preços e probabilidades são abstrações do jogo, não cartografia canônica.
import {resourceDefs,actorFor,actorPower,healthy,wear} from './balance.js?v=0.8.0';
import {localities,localityById} from './exploration-data.js?v=0.8.0';
import {regions} from './data.js?v=0.8.0';
import {siteResource} from './territory.js?v=0.8.0';
import {professionMultiplier,awardProfession} from './professions.js?v=0.8.0';
import {industries,recipeById,recipeAvailable,recipeBudget,applyIndustry,industryAssignment} from './industry.js?v=0.8.0';
import {dayKey} from './minigames.js?v=0.8.0';
const nat=n=>Number.isSafeInteger(n)&&n>=0, obj=o=>o&&typeof o==='object'&&!Array.isArray(o);
export const CENTRAL='central',MAX_CARGO=100,TRADE_CAP=40;
export const cargoDefs=[...resourceDefs.map(r=>({...r,key:r.id,refined:false})),...industries.map(f=>({id:f.id,key:'r:'+f.id,name:f.refined,icon:f.refinedIcon,refined:true}))];
const cargo=k=>cargoDefs.find(r=>r.key===k);
export const depotName=id=>id===CENTRAL?'Cripta — estoque central':localityById(id)?.name||'Local desconhecido';
export const depotIds=s=>[CENTRAL,...localities.filter(x=>s.settlements?.[x.id]?.owned).map(x=>x.id)];
const own=(s,id)=>id===CENTRAL||!!localityById(id)&&s.settlements?.[id]?.owned===true;
const rank=id=>regions.find(r=>r.id===localityById(id)?.region)?.rank||0;
const region=id=>localityById(id)?.region;
export function migrateLogistics(s){s.logistics??={refined:{},convoys:{},market:{},rules:{},budget:0,reserve:0,day:'',spent:0,arrived:0,delivered:0,ambushes:0,traded:0,autoOrders:0,last:null};return s;}
export function stock(s,id,key){const r=cargo(key);if(!r||!own(s,id))return 0;return r.refined?(id===CENTRAL?s.industry.refined[r.id]:s.logistics.refined[id]?.[r.id]||0):(id===CENTRAL?s.resources[r.id]:s.settlements[id].stock[r.id]);}
function adjust(s,id,key,n){const r=cargo(key);if(!r||!own(s,id)||!nat(stock(s,id,key)+n))throw Error('Estoque inválido.');const target=r.refined?(id===CENTRAL?s.industry.refined:(s.logistics.refined[id]??={})):id===CENTRAL?s.resources:s.settlements[id].stock;target[r.id]=stock(s,id,key)+n;}
export const convoyAssignment=(s,id)=>Object.values(s.logistics?.convoys||{}).find(c=>c.ids.includes(id))||null;
export const convoyReady=(s,now)=>Object.values(s.logistics.convoys).filter(c=>c.end<=now);
function routeTheme(from,to){
 const rs=[region(from),region(to)];
 if(rs.includes('thargrid'))return ['Galerias e depósitos','Desmoronamento ou patrulha'];
 if(rs.some(r=>['costa','foz','ilhas','mar','cauda','aguas'].includes(r)))return ['Passagem costeira','Pilha de destroços ou cobrança de passagem'];
 if(rs.some(r=>['rio','drakport'].includes(r)))return ['Circulação fluvial','Posto tributário ou patrulha'];
 if(rs.some(r=>['eldroth','ironwood'].includes(r)))return ['Travessia de refúgios','Trilha bloqueada ou vigia'];
 if(rs.includes('grama'))return ['Caminhos de abastecimento','Desvio entre hortas e despensas'];
 return ['Caminho de suprimentos','Emboscada ou terreno instável'];
}
export function convoyQuote(s,from,to,key,count,ids=[]){
 if(!own(s,from)||!own(s,to)||from===to||!cargo(key)||!nat(count)||count<1||count>MAX_CARGO||!Array.isArray(ids))return null;
 const distance=1+Math.abs(rank(from)-rank(to))+(from!==CENTRAL&&to!==CENTRAL&&region(from)!==region(to)?1:0);
 const danger=7+8*Math.max(rank(from),rank(to))+distance*3+count*.25;
 const escort=ids.reduce((n,id)=>n+actorPower(s,id,'CON','DES')*professionMultiplier(actorFor(s,id),'guard'),0);
 const scout=ids.reduce((n,id)=>n+actorPower(s,id,'DES','SAB')*professionMultiplier(actorFor(s,id),'scout'),0);
 const risk=Math.max(.04,Math.min(.65,.10+danger/(danger+45)*.55/(1+escort/18)));
 const minutes=Math.max(3,Math.ceil((5+distance*6+count*.12)/(1+.4*scout/(scout+40))));
 const [theme,event]=routeTheme(from,to);
 return {cost:Math.ceil(3+distance*2+count*.08),minutes,risk,theme,event,loss:Math.max(1,Math.ceil(count*.25))};
}
export function marketQuote(s,site,key,now){
 if(site===CENTRAL||!own(s,site)||!cargo(key))return null;const r=cargo(key),local=siteResource(site)===r.id,base=(r.refined?12:4)+(r.id==='crystal'?4:r.id==='iron'?2:0),day=dayKey(now),m=s.logistics.market[site];
 return {buy:Math.ceil(base*(local?1.15:1.65)),sell:Math.max(1,Math.floor(base*(local?.55:.90))),left:Math.max(0,TRADE_CAP-(m?.day===day?m.used:0))};
}
export function availableBudget(s,now){const d=s.logistics;return Math.max(0,Math.min(d.budget-(d.day===dayKey(now)?d.spent:0),s.gold-d.reserve));}
const eligible=(s,id,busy)=>id!=='hero'&&s.units.some(u=>u.id===id)&&healthy(s,id)&&!busy(id);
const ruleReady=(s,site,r,now,ctx)=>!s.industry.orders[site]&&recipeAvailable(s,site,recipeById(r.recipe),ctx.regionOpen)&&eligible(s,r.actor,ctx.busy)&&r.count<=recipeBudget(s,recipeById(r.recipe),r.local?site:null)&&recipeById(r.recipe).gold*r.count<=availableBudget(s,now);
export const automationDue=(s,now,ctx)=>Object.entries(s.logistics?.rules||{}).some(([site,r])=>ruleReady(s,site,r,now,ctx));
export function updateAutomation(s,now,ctx){
 // No retroactive spending: restart only at current world tick, not once per missed day.
 for(const [site,r] of Object.entries(s.logistics.rules)){
  if(!ruleReady(s,site,r,now,ctx))continue;
  const d=s.logistics,day=dayKey(now);if(d.day!==day){d.day=day;d.spent=0;}
  applyIndustry(s,{type:'industryStart',id:site,...r,auto:true},now,ctx);
  d.spent+=recipeById(r.recipe).gold*r.count;d.autoOrders++;
 }
}
function claim(s,id,now,ctx){const d=s.logistics,c=d.convoys[id];if(!c||now<c.end)throw Error('Caravana ainda em trânsito.');
 const delivered=c.count-c.lost;adjust(s,c.to,c.key,delivered);d.arrived++;d.delivered+=delivered;if(c.lost)d.ambushes++;
 for(const id of c.ids){if(c.lost)wear(s,id,Math.max(1,Math.ceil((rank(c.to)+2)*.8)),0);awardProfession(actorFor(s,id),'scout',c.lost?4:10);awardProfession(actorFor(s,id),'guard',c.lost?4:8);}
 d.last={id,from:c.from,to:c.to,key:c.key,delivered,lost:c.lost,event:c.event};delete d.convoys[id];ctx.log('Caravana: '+delivered+' entregues em '+depotName(c.to)+(c.lost?' · '+c.lost+' perdidos em '+c.event:'.'));return c;
}
export function applyLogistics(s,a,now,ctx){const d=s.logistics;
 switch(a.type){
 case 'logisticsSend':{
  const ids=a.ids;if(!Array.isArray(ids)||ids.length>3||new Set(ids).size!==ids.length||!ids.every(id=>eligible(s,id,ctx.busy)))throw Error('Escolta indisponível.');
  const q=convoyQuote(s,a.from,a.to,a.key,a.count,ids);if(!q||stock(s,a.from,a.key)<a.count||s.gold<q.cost)throw Error('Carga ou ouro insuficiente.');
  adjust(s,a.from,a.key,-a.count);s.gold-=q.cost;const id='c'+(s.seq+1);d.convoys[id]={from:a.from,to:a.to,key:a.key,count:a.count,ids:[...ids],start:Math.floor(now),end:Math.floor(now+q.minutes*60000),lost:ctx.rng()<q.risk?q.loss:0,event:q.event};ctx.markUsed(ids);ctx.log('Caravana enviada: '+depotName(a.to));break;}
 case 'logisticsClaim':claim(s,a.id,now,ctx);break;
 case 'logisticsClaimAll':{const done=Object.entries(d.convoys).filter(([,c])=>c.end<=now);if(!done.length)throw Error('Nenhuma caravana pronta.');for(const [id] of done)claim(s,id,now,ctx);break;}
 case 'logisticsTrade':{
  const q=marketQuote(s,a.id,a.key,now),n=a.count;if(!q||!nat(n)||n<1||n>q.left||!['buy','sell'].includes(a.side))throw Error('Cota comercial indisponível.');
  if(a.side==='buy'){if(s.gold<q.buy*n)throw Error('Ouro insuficiente.');s.gold-=q.buy*n;adjust(s,a.id,a.key,n);}
  else{if(stock(s,a.id,a.key)<n)throw Error('Estoque insuficiente.');adjust(s,a.id,a.key,-n);s.gold+=q.sell*n;}
  const day=dayKey(now),m=d.market[a.id];d.market[a.id]={day,used:(m?.day===day?m.used:0)+n};d.traded+=n;ctx.log('Mercado de '+depotName(a.id)+': '+n+' unidades.');break;}
 case 'logisticsBudget':if(!nat(a.budget)||a.budget>100000||!nat(a.reserve)||a.reserve>1000000)throw Error('Orçamento inválido.');d.budget=a.budget;d.reserve=a.reserve;break;
 case 'logisticsRule':{const r=recipeById(a.recipe);if(!recipeAvailable(s,a.id,r,ctx.regionOpen)||!s.units.some(u=>u.id===a.actor)||!nat(a.count)||a.count<1||a.count>100||typeof a.local!=='boolean'||!d.budget)throw Error('Configure o orçamento e uma ordem válida.');d.rules[a.id]={recipe:a.recipe,actor:a.actor,count:a.count,local:a.local};break;}
 case 'logisticsStop':delete d.rules[a.id];break;
 default:throw Error('Ação logística inválida.');
 }
}
export function validLogistics(s){
 if(s.logistics===undefined)return true;const d=s.logistics;
 if(!obj(d)||!['refined','convoys','market','rules'].every(k=>obj(d[k]))||!['budget','reserve','spent','arrived','delivered','ambushes','traded','autoOrders'].every(k=>nat(d[k]))||d.budget>100000||d.reserve>1000000||typeof d.day!=='string')return false;
 if(!Object.entries(d.refined).every(([id,x])=>id!==CENTRAL&&own(s,id)&&obj(x)&&Object.entries(x).every(([k,v])=>industries.some(f=>f.id===k)&&nat(v))))return false;
 if(!Object.entries(d.market).every(([id,m])=>id!==CENTRAL&&own(s,id)&&obj(m)&&typeof m.day==='string'&&nat(m.used)&&m.used<=TRADE_CAP))return false;
 if(!Object.entries(d.rules).every(([id,r])=>own(s,id)&&id!==CENTRAL&&s.industry?.workshops[id]&&recipeById(r?.recipe)?.family===siteResource(id)&&s.units.some(u=>u.id===r.actor)&&nat(r.count)&&r.count>=1&&r.count<=100&&typeof r.local==='boolean'))return false;
 const active=new Set();
 for(const [id,c] of Object.entries(d.convoys)){
  if(!/^c\d+$/.test(id)||!obj(c)||!own(s,c.from)||!own(s,c.to)||c.from===c.to||!cargo(c.key)||!nat(c.count)||c.count<1||c.count>MAX_CARGO||!nat(c.lost)||c.lost!==0&&c.lost!==Math.ceil(c.count*.25)||!nat(c.start)||!nat(c.end)||c.end<=c.start||typeof c.event!=='string'||!Array.isArray(c.ids)||c.ids.length>3)return false;
  for(const id of c.ids){if(active.has(id)||id==='hero'||!s.units.some(u=>u.id===id)||industryAssignment(s,id)||s.missions.some(m=>!m.claimed&&m.unitIds.includes(id))||s.training?.some(x=>x.unitId===id)||s.battle?.unitIds?.includes(id)||s.arcade?.active?.status==='playing'&&s.arcade.active.actor===id||Object.values(s.settlements).some(x=>[...x.guards,...x.workers,...(x.assault?.ids||[])].includes(id)))return false;active.add(id);}
 }
 return true;
}
