// Logística jogável, inspirada na circulação material do Atlas XLI/XLII.
// Os trajetos, preços e probabilidades são abstrações do jogo, não cartografia canônica.
import {resourceDefs,actorFor,actorPower,healthy,wear} from './balance.js?v=0.8.4';
import {localities,localityById} from './exploration-data.js?v=0.8.4';
import {regions} from './data.js?v=0.8.4';
import {siteResource,stockLimit,economicRecord} from './territory.js?v=0.8.4';
import {professionMultiplier,awardProfession} from './professions.js?v=0.8.4';
import {industries,recipeById,recipeAvailable,recipeBudget,applyIndustry,industryAssignment} from './industry.js?v=0.8.4';
import {dayKey} from './minigames.js?v=0.8.4';
const nat=n=>Number.isSafeInteger(n)&&n>=0, obj=o=>o&&typeof o==='object'&&!Array.isArray(o);
export const CENTRAL='central',MAX_CARGO=100,TRADE_CAP=40;
export const cargoDefs=[...resourceDefs.map(r=>({...r,key:r.id,refined:false})),...industries.map(f=>({id:f.id,key:'r:'+f.id,name:f.refined,icon:f.refinedIcon,refined:true}))];
const cargo=k=>cargoDefs.find(r=>r.key===k);
export const depotName=id=>id===CENTRAL?'Cripta — estoque central':localityById(id)?.name||'Local desconhecido';
export const depotIds=s=>[CENTRAL,...localities.filter(x=>s.settlements?.[x.id]?.owned).map(x=>x.id)];
const own=(s,id)=>id===CENTRAL||!!localityById(id)&&s.settlements?.[id]?.owned===true;
const rank=id=>regions.find(r=>r.id===localityById(id)?.region)?.rank||0;
const region=id=>localityById(id)?.region;
export function migrateLogistics(s){s.logistics??={refined:{},convoys:{},market:{},rules:{},budget:0,reserve:0,day:'',spent:0,arrived:0,delivered:0,ambushes:0,traded:0,autoOrders:0,last:null};const d=s.logistics;d.routes??={};d.queue??={};d.ledger??={};d.contractDays??={};d.autoConvoys??=0;d.contracts??=0;d.rescues??=0;d.queuedOrders??=0;return s;}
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
 const normal=Math.ceil(base*(local?1.15:1.65)),sell=Math.max(1,Math.floor(base*(local?.55:.90))),allied=s.society?.stories?.[site]?.phase==='resolved'&&s.society.stories[site].branch==='supply';
 return {buy:allied?Math.max(sell+1,normal-Math.max(1,Math.floor(normal*.1))):normal,sell,left:Math.max(0,TRADE_CAP-(m?.day===day?m.used:0))};
}
export function availableBudget(s,now){const d=s.logistics;return Math.max(0,Math.min(d.budget-(d.day===dayKey(now)?d.spent:0),s.gold-d.reserve));}
export const cargoCapacity=(s,id)=>id===CENTRAL?Infinity:Math.round(stockLimit(s,s.settlements[id]));
export function incoming(s,id,key){const orders=s.industry?.orders||{},o=orders[id],r=o&&recipeById(o.recipe);return Object.values(s.logistics.convoys).filter(c=>c.to===id&&c.key===key&&!c.contract).reduce((n,c)=>n+c.count,0)+(o?.local&&r?.kind==='refined'&&key==='r:'+r.output?o.count-o.claimed:0);}
export const cargoRoom=(s,id,key)=>!own(s,id)?0:Math.max(0,cargoCapacity(s,id)-stock(s,id,key)-incoming(s,id,key));
const eligible=(s,id,busy)=>id!=='hero'&&s.units.some(u=>u.id===id)&&healthy(s,id)&&!busy(id);
const ruleReady=(s,site,r,now,ctx)=>!s.industry.orders[site]&&recipeAvailable(s,site,recipeById(r.recipe),ctx.regionOpen)&&eligible(s,r.actor,ctx.busy)&&r.count<=recipeBudget(s,recipeById(r.recipe),r.local?site:null)&&recipeById(r.recipe).gold*r.count<=availableBudget(s,now);
const priority=r=>r.priority||2;
const routeId=r=>r.from+'|'+r.to+'|'+r.key;
export function routePlan(s,r,now,ctx){
 if(!s.logistics.budget||!own(s,r.from)||!own(s,r.to)||r.ids.some(id=>!eligible(s,id,ctx.busy)))return null;
 if(Object.values(s.logistics.convoys).some(c=>c.route===routeId(r)))return null;
 const present=stock(s,r.to,r.key)+incoming(s,r.to,r.key);
 if(present>=r.min)return null;
 const count=Math.min(r.max-present,Math.max(0,stock(s,r.from,r.key)-r.keep),cargoRoom(s,r.to,r.key),MAX_CARGO);
 const q=convoyQuote(s,r.from,r.to,r.key,count,r.ids);
 return q&&q.cost<=availableBudget(s,now)?{count,q}:null;
}
function automationJobs(s){
 const d=s.logistics,rows=[];
 for(const [site,items] of Object.entries(d.queue||{}))if(items.length)rows.push({kind:'queue',site,r:items[0]});
 for(const [site,r] of Object.entries(d.rules))if(!d.queue?.[site]?.length)rows.push({kind:'repeat',site,r});
 for(const [site,r] of Object.entries(d.routes||{}))rows.push({kind:'route',site,r});
 return rows.sort((a,b)=>priority(b.r)-priority(a.r)||a.kind.localeCompare(b.kind)||a.site.localeCompare(b.site));
}
const jobReady=(s,j,now,ctx)=>j.kind==='route'?!!routePlan(s,j.r,now,ctx):ruleReady(s,j.site,j.r,now,ctx);
export const automationDue=(s,now,ctx)=>Object.values(s.logistics?.convoys||{}).some(c=>c.auto&&c.end<=now)||automationJobs(s).some(j=>jobReady(s,j,now,ctx));
function debitBudget(s,now,amount){const d=s.logistics,day=dayKey(now);if(d.day!==day){d.day=day;d.spent=0;}d.spent+=amount;}
export function updateAutomation(s,now,ctx){
 // Resolve paid loads then start at most one new lot per configured workshop/route at the current tick.
 const d=s.logistics;for(const [id,c] of Object.entries(d.convoys))if(c.auto&&c.end<=now)claim(s,id,now,ctx);
 for(const j of automationJobs(s)){
  if(!jobReady(s,j,now,ctx))continue;
  if(j.kind==='route'){const plan=routePlan(s,j.r,now,ctx);send(s,{...j.r,count:plan.count,auto:true,route:j.site},now,ctx);debitBudget(s,now,plan.q.cost);d.autoConvoys++;continue;}
  applyIndustry(s,{type:'industryStart',id:j.site,...j.r,auto:true},now,ctx);
  debitBudget(s,now,recipeById(j.r.recipe).gold*j.r.count);d.autoOrders++;
  if(j.kind==='queue'){d.queue[j.site].shift();if(!d.queue[j.site].length)delete d.queue[j.site];d.queuedOrders++;}
 }
}
export function contractOffer(s,site,now){
 if(site===CENTRAL||!own(s,site))return null;const day=dayKey(now),n=Number(day.replaceAll('-','')),loc=localityById(site),defs=cargoDefs.filter(x=>!x.refined&&x.id!==siteResource(site)),k=defs[(n+localities.indexOf(loc))%defs.length].key,count=10+5*((n+localities.indexOf(loc))%3);
 return {site,key:k,count,price:marketQuote(s,site,k,now).buy+2,npc:loc.npc.name,day,available:s.logistics.contractDays?.[site]!==day,theme:routeTheme(CENTRAL,site)[0]};
}
export function rescueCost(c){return 4+c.lost*3;}
function send(s,a,now,ctx){
 const d=s.logistics,ids=a.ids;
 if(!Array.isArray(ids)||ids.length>3||new Set(ids).size!==ids.length||!ids.every(id=>eligible(s,id,ctx.busy)))throw Error('Escolta indisponível.');
 const q=convoyQuote(s,a.from,a.to,a.key,a.count,ids),contract=a.contract?contractOffer(s,a.to,now):null;
 if(a.contract&&(!contract?.available||a.key!==contract.key||a.count!==contract.count))throw Error('Contrato indisponível.');
 if(!q||stock(s,a.from,a.key)<a.count||s.gold<q.cost||!contract&&cargoRoom(s,a.to,a.key)<a.count)throw Error('Carga, capacidade ou ouro insuficiente.');
 adjust(s,a.from,a.key,-a.count);s.gold-=q.cost;economicRecord(s,a.from,'spent',q.cost);
 let i=s.seq+1;while(d.convoys['c'+i])i++;const id='c'+i;
 d.convoys[id]={from:a.from,to:a.to,key:a.key,count:a.count,ids:[...ids],start:Math.floor(now),end:Math.floor(now+q.minutes*60000),lost:ctx.rng()<q.risk?q.loss:0,event:q.event,auto:!!a.auto,...(a.route?{route:a.route}:{}),...(contract?{contract:{price:contract.price,day:contract.day}}:{})};
 if(contract)d.contractDays[a.to]=contract.day;ctx.markUsed(ids);ctx.log('Caravana enviada: '+depotName(a.to));return id;
}
export function sendAutonomousSupply(s,a,now,ctx){const id=send(s,{...a,auto:true,contract:false},now,ctx);s.logistics.autoConvoys++;return id;}
function claim(s,id,now,ctx){const d=s.logistics,c=d.convoys[id];if(!c||now<c.end)throw Error('Caravana ainda em trânsito.');
 const lost=c.lost-(c.recovered||0),delivered=c.count-lost;
 if(c.contract){const gold=delivered*c.contract.price;s.gold+=gold;economicRecord(s,c.to,'earned',gold);d.contracts++;}
 else adjust(s,c.to,c.key,delivered);
 economicRecord(s,c.to,'delivered',delivered);economicRecord(s,c.from,'lost',lost);d.arrived++;d.delivered+=delivered;if(c.lost)d.ambushes++;
 for(const id of c.ids){if(c.lost)wear(s,id,Math.max(1,Math.ceil((rank(c.to)+2)*.8)),0);awardProfession(actorFor(s,id),'scout',c.lost?4:10);awardProfession(actorFor(s,id),'guard',c.lost?4:8);}
 d.last={id,from:c.from,to:c.to,key:c.key,delivered,lost,event:c.event};delete d.convoys[id];ctx.log('Caravana: '+delivered+' entregues em '+depotName(c.to)+(lost?' · '+lost+' perdidos em '+c.event:'.'));return c;
}
export function applyLogistics(s,a,now,ctx){const d=s.logistics;
 switch(a.type){
 case 'logisticsSend':send(s,{...a,auto:false,route:null,contract:false},now,ctx);break;
 case 'logisticsContract':send(s,{...a,auto:false,route:null,contract:true},now,ctx);break;
 case 'logisticsRecover':{
  const c=d.convoys[a.id];if(!c||c.auto||c.end>now||!c.lost||c.recovered!==undefined)throw Error('Incidente indisponível.');
  if(a.mode==='pay'){const cost=rescueCost(c);if(s.gold<cost)throw Error('Ouro insuficiente.');s.gold-=cost;economicRecord(s,c.from,'spent',cost);c.recovered=c.lost;}
  else if(a.mode==='detour'&&c.ids.length){c.recovered=Math.ceil(c.lost/2);c.end=Math.floor(now+5*60000);for(const id of c.ids)wear(s,id,1,0);}
  else throw Error('Escolha inválida.');d.rescues++;break;}
 case 'logisticsRoute':{
  const r={from:a.from,to:a.to,key:a.key,ids:a.ids,min:a.min,max:a.max,keep:a.keep,priority:a.priority};
  if(!validRoute(s,r)||!d.budget)throw Error('Configure orçamento, rota e estoques válidos.');d.routes[routeId(r)]=r;break;}
 case 'logisticsRouteStop':delete d.routes[a.id];break;
 case 'logisticsQueue':{
  const r={recipe:a.recipe,actor:a.actor,count:a.count,local:a.local,priority:a.priority};
  if(!validOrderRule(s,a.id,r)||!recipeAvailable(s,a.id,recipeById(r.recipe),ctx.regionOpen)||!d.budget||(d.queue[a.id]?.length||0)>=5)throw Error('Fila indisponível; configure orçamento e oficina.');
  (d.queue[a.id]??=[]).push(r);break;}
 case 'logisticsQueueRemove':{
  const items=d.queue[a.id];if(!items||!nat(a.index)||a.index>=items.length)throw Error('Ordem indisponível.');items.splice(a.index,1);if(!items.length)delete d.queue[a.id];break;}
 case 'logisticsPriority':{
  if(![1,2,3].includes(a.priority))throw Error('Prioridade inválida.');
  const r=a.kind==='route'?d.routes[a.id]:a.kind==='queue'?d.queue[a.id]?.[a.index]:d.rules[a.id];if(!r)throw Error('Regra indisponível.');r.priority=a.priority;break;}
 case 'logisticsClaim':claim(s,a.id,now,ctx);break;
 case 'logisticsClaimAll':{const done=Object.entries(d.convoys).filter(([,c])=>c.end<=now);if(!done.length)throw Error('Nenhuma caravana pronta.');for(const [id] of done)claim(s,id,now,ctx);break;}
 case 'logisticsTrade':{
  const q=marketQuote(s,a.id,a.key,now),n=a.count;if(!q||!nat(n)||n<1||n>q.left||!['buy','sell'].includes(a.side))throw Error('Cota comercial indisponível.');
  if(a.side==='buy'){if(s.gold<q.buy*n||cargoRoom(s,a.id,a.key)<n)throw Error('Ouro insuficiente.');s.gold-=q.buy*n;economicRecord(s,a.id,'spent',q.buy*n);adjust(s,a.id,a.key,n);}
  else{if(stock(s,a.id,a.key)<n)throw Error('Estoque insuficiente.');adjust(s,a.id,a.key,-n);s.gold+=q.sell*n;economicRecord(s,a.id,'earned',q.sell*n);}
  const day=dayKey(now),m=d.market[a.id];d.market[a.id]={day,used:(m?.day===day?m.used:0)+n};d.traded+=n;ctx.log('Mercado de '+depotName(a.id)+': '+n+' unidades.');break;}
 case 'logisticsBudget':if(!nat(a.budget)||a.budget>100000||!nat(a.reserve)||a.reserve>1000000)throw Error('Orçamento inválido.');d.budget=a.budget;d.reserve=a.reserve;break;
 case 'logisticsRule':{const r=recipeById(a.recipe);if(!recipeAvailable(s,a.id,r,ctx.regionOpen)||!s.units.some(u=>u.id===a.actor)||!nat(a.count)||a.count<1||a.count>100||typeof a.local!=='boolean'||!d.budget)throw Error('Configure o orçamento e uma ordem válida.');d.rules[a.id]={recipe:a.recipe,actor:a.actor,count:a.count,local:a.local,priority:2};break;}
 case 'logisticsStop':delete d.rules[a.id];break;
 default:throw Error('Ação logística inválida.');
 }
}
const validPriority=r=>r.priority===undefined||[1,2,3].includes(r.priority);
const validOrderRule=(s,id,r)=>obj(r)&&own(s,id)&&id!==CENTRAL&&s.industry?.workshops[id]&&recipeById(r.recipe)?.family===siteResource(id)&&s.units.some(u=>u.id===r.actor)&&nat(r.count)&&r.count>=1&&r.count<=100&&typeof r.local==='boolean'&&validPriority(r);
const validRoute=(s,r)=>obj(r)&&own(s,r.from)&&own(s,r.to)&&r.from!==r.to&&!!cargo(r.key)&&Array.isArray(r.ids)&&r.ids.length<=3&&new Set(r.ids).size===r.ids.length&&r.ids.every(id=>s.units.some(u=>u.id===id))&&nat(r.min)&&r.min>=1&&nat(r.max)&&r.max>r.min&&r.max<=1000&&r.max<=cargoCapacity(s,r.to)&&nat(r.keep)&&r.keep<=1000&&validPriority(r);
export function validLogistics(s){
 if(s.logistics===undefined)return true;const d=s.logistics;
 if(!obj(d)||!['refined','convoys','market','rules'].every(k=>obj(d[k]))||!['budget','reserve','spent','arrived','delivered','ambushes','traded','autoOrders'].every(k=>nat(d[k]))||d.budget>100000||d.reserve>1000000||typeof d.day!=='string')return false;
 if(!['autoConvoys','contracts','rescues','queuedOrders'].every(k=>d[k]===undefined||nat(d[k])))return false;
 if(['routes','queue','ledger','contractDays'].some(k=>d[k]!==undefined&&!obj(d[k])))return false;
 if(!Object.entries(d.routes||{}).every(([id,r])=>validRoute(s,r)&&id===routeId(r)))return false;
 if(!Object.entries(d.queue||{}).every(([id,rows])=>Array.isArray(rows)&&rows.length>=1&&rows.length<=5&&rows.every(r=>validOrderRule(s,id,r))))return false;
 if(!Object.entries(d.ledger||{}).every(([id,r])=>own(s,id)&&obj(r)&&['earned','spent','produced','lost','delivered'].every(k=>nat(r[k]))))return false;
 if(!Object.entries(d.contractDays||{}).every(([id,day])=>own(s,id)&&id!==CENTRAL&&typeof day==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(day)))return false;
 if(!Object.entries(d.refined).every(([id,x])=>id!==CENTRAL&&own(s,id)&&obj(x)&&Object.entries(x).every(([k,v])=>industries.some(f=>f.id===k)&&nat(v))))return false;
 if(!Object.entries(d.market).every(([id,m])=>id!==CENTRAL&&own(s,id)&&obj(m)&&typeof m.day==='string'&&nat(m.used)&&m.used<=TRADE_CAP))return false;
 if(!Object.entries(d.rules).every(([id,r])=>own(s,id)&&id!==CENTRAL&&s.industry?.workshops[id]&&recipeById(r?.recipe)?.family===siteResource(id)&&s.units.some(u=>u.id===r.actor)&&nat(r.count)&&r.count>=1&&r.count<=100&&typeof r.local==='boolean'&&validPriority(r)))return false;
 const active=new Set();
 for(const [id,c] of Object.entries(d.convoys)){
  if(!/^c\d+$/.test(id)||!obj(c)||!own(s,c.from)||!own(s,c.to)||c.from===c.to||!cargo(c.key)||!nat(c.count)||c.count<1||c.count>MAX_CARGO||!nat(c.lost)||c.lost!==0&&c.lost!==Math.ceil(c.count*.25)||!nat(c.start)||!nat(c.end)||c.end<=c.start||typeof c.event!=='string'||!Array.isArray(c.ids)||c.ids.length>3||c.auto!==undefined&&typeof c.auto!=='boolean'||c.route!==undefined&&typeof c.route!=='string'||c.recovered!==undefined&&(!nat(c.recovered)||c.recovered>c.lost)||c.contract!==undefined&&(!obj(c.contract)||c.to===CENTRAL||!nat(c.contract.price)||c.contract.price<1||c.contract.price>100||typeof c.contract.day!=='string'))return false;
  for(const id of c.ids){if(active.has(id)||id==='hero'||!s.units.some(u=>u.id===id)||industryAssignment(s,id)||s.missions.some(m=>!m.claimed&&m.unitIds.includes(id))||s.training?.some(x=>x.unitId===id)||s.battle?.unitIds?.includes(id)||s.arcade?.active?.status==='playing'&&s.arcade.active.actor===id||Object.values(s.settlements).some(x=>[...x.guards,...x.workers,...(x.assault?.ids||[])].includes(id)))return false;active.add(id);}
 }
 return true;
}
