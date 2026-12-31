// Deterministic residents: stable identity, hourly routine and social pairing, compact saves.
// Names, schedules and interactions are fictional procedural gameplay, not canonical lore.
import {localities,localityById} from './exploration-data.js?v=0.8.4';
import {regions} from './data.js?v=0.8.4';
import {siteResource,stockLimit,economicRecord} from './territory.js?v=0.8.4';
import {recipeById,recipeAvailable,applyIndustry} from './industry.js?v=0.8.4';
import {CENTRAL,stock,marketQuote,cargoRoom,applyLogistics,sendAutonomousSupply,convoyQuote} from './logistics.js?v=0.8.4';
const H=3600000,nat=n=>Number.isSafeInteger(n)&&n>=0,obj=o=>o&&typeof o==='object'&&!Array.isArray(o);
const hash=x=>{let h=2166136261;for(const c of String(x))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;};
const level=id=>regions.find(r=>r.id===localityById(id)?.region)?.rank||0;
const populations=new Map(localities.map(x=>[x.id,80+level(x.id)*12]));
export const population=id=>populations.get(id)||0;
export const worldPopulation=()=>localities.reduce((n,x)=>n+population(x.id),0);
const names=['Ari','Nera','Miro','Tala','Vero','Luma','Iska','Rin','Sora','Oren','Dara','Ivo','Mara','Tavi','Eli','Nilo','Zira','Boro','Cora','Kian','Yara','Nim','Ravi','Una'];
const surnames=['das Brumas','da Ponte','do Sal','da Rocha','das Cinzas','do Vale','do Brejo','do Limo','das Flores','do Porto','do Musgo','do Ferro','da Lua','da Areia','do Vento','das Raízes'];
const jobs=['Agricultor','Artesão','Mercador','Carregador','Vigia','Curandeiro','Escriba','Viajante','Pescador','Coletor','Cozinheiro','Pedreiro'];
const acts=['conversaram','trocaram notícias','dividiram uma tarefa','negociaram provisões','repararam ferramentas','contaram histórias','debateram uma decisão','organizaram o caminho'];
const anchors=['moradia','oficina','praça','mercado','portão','armazém'];
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n)),MEMORY=336,EVENT_CAP=8;
const siteSeeds=new Map(localities.map(x=>[x.id,hash(x.id)]));
const mix=(a,b,c)=>{let x=Math.imul(a^b,0x45d9f3b)^Math.imul(c,0x27d4eb2d);x=Math.imul(x^(x>>>16),0x45d9f3b);return (x^(x>>>16))>>>0;};
const pairIndex=(site,index,hour)=>{const half=population(site)/2,shift=(hour+siteSeeds.get(site))%half;return index%2===0?2*((index/2+shift)%half)+1:2*((Math.floor(index/2)-shift+half)%half);};
export const factions=[{id:'labor',name:'Círculo dos Ofícios',value:'Trabalho e autonomia',goal:'Melhorar as condições dos ofícios'},{id:'care',name:'Rede de Amparo',value:'Cuidado e partilha',goal:'Garantir abrigo e provisões'},{id:'trade',name:'Liga de Trocas',value:'Circulação e negociação',goal:'Manter trocas e caminhos abertos'},{id:'watch',name:'Pacto da Vigília',value:'Segurança e ordem',goal:'Proteger moradores e depósitos'},{id:'culture',name:'Círculo das Histórias',value:'Memória e expressão',goal:'Preservar relatos, festas e tradições'}];
export const discussionTopics=['Trabalho','Cuidado','Comércio','Segurança','Cultura'];
const disposition=['Reservado','Pragmático','Curioso','Conciliador','Impulsivo','Persistente'];
export function personality(site,index){
 if(!nat(index)||index>=population(site))return null;
 const seed=mix(siteSeeds.get(site),index+1,71),group=seed%factions.length,temper=(seed>>>8)%disposition.length,faith=(seed>>>16)%4;
 return {group,faction:factions[group].id,temper,temperament:disposition[temper],value:factions[group].value,ambition:factions[group].goal,belief:['Tradição dos antepassados','Devoção comunitária','Curiosidade espiritual','Sem culto declarado'][faith],topic:discussionTopics[group]};
}
const encounterDelta=(site,a,b,hour,since=Infinity)=>{let n=mix(siteSeeds.get(site),Math.min(a,b)+1,hour)%100;if(hour>=since){const x=personality(site,a),y=personality(site,b);n=clamp(n+(x.group===y.group?12:-3)+(x.temper===3||y.temper===3?5:0)-(x.temper===4||y.temper===4?5:0),0,99);}return n<20?-2:n<32?0:n<85?1:2;};
const politicsDefault=()=>({influence:[50,50,50,50,50],renown:[0,0,0,0,0],friction:Array(10).fill(0),contacts:{},day:-1,talks:0,lastRequest:0,completed:0,failed:0,missions:0,relief:0});
export const politicsSite=(s,id)=>s.society?.politics?.[id]||politicsDefault();
const politicsState=(s,id)=>s.society.politics[id]??=politicsDefault();
export const socialKnown=(s,id)=>!!(s.settlements?.[id]?.owned||s.exploration?.visits?.[id]>0||s.progress?.scoutedSites?.[id]||localityById(id)?.events.some(e=>s.exploration?.results?.[e]));
export const socialContact=(s,id,index)=>politicsSite(s,id).contacts[index]||{score:0,last:-1,talks:0};
const groupPairs=factions.flatMap((_,a)=>factions.slice(a+1).map((_,j)=>[a,a+j+1]));
export function politicalTensions(s,id){const p=politicsSite(s,id);return groupPairs.map(([a,b],i)=>({a:factions[a].name,b:factions[b].name,score:p.friction?.[i]||0})).sort((a,b)=>b.score-a.score);}
export function politicalGroups(s,id){const p=politicsSite(s,id),members=factions.map(()=>0);for(let i=0;i<population(id);i++)members[personality(id,i).group]++;return factions.map((f,i)=>({...f,index:i,members:members[i],influence:p.influence[i],renown:p.renown[i]}));}
export function canSocialTalk(s,id,index,now=s.lastNow){const p=politicsSite(s,id),day=Math.floor(now/H/24);return socialKnown(s,id)&&!!personality(id,index)&&socialContact(s,id,index).last<day&&(p.day!==day||p.talks<3);}
function reputation(s,id,index,delta,day,talk=false){const p=politicsState(s,id),group=personality(id,index).group;const old=socialContact(s,id,index),prev=p.renown[group];p.contacts[index]={score:clamp(old.score+delta,-100,100),last:talk?day:old.last,talks:old.talks+(talk?1:0)};p.renown[group]=clamp(p.renown[group]+delta,-100,100);
 const keys=Object.keys(p.contacts);if(keys.length>24){const drop=keys.filter(k=>Number(k)!==index&&Number(k)!==storySite(s,id)?.issuer).sort((a,b)=>p.contacts[a].last-p.contacts[b].last||Math.abs(p.contacts[a].score)-Math.abs(p.contacts[b].score)||Number(a)-Number(b))[0];delete p.contacts[drop];}return p.renown[group]-prev;
}
export const storyBranches=[
 {id:'supply',kind:'personalSupply',name:'Acordo de abastecimento',description:'Compra de materiais na feira local com desconto de 10% (mínimo 1 ouro), sem alterar a venda.'},
 {id:'guard',kind:'personalGuard',name:'Pacto de proteção',description:'Moradores contribuem com +4 de defesa enquanto o assentamento for seu.'},
 {id:'care',kind:'personalCare',name:'Rede de solidariedade',description:'A comunidade produz até 1 provisão civil adicional por hora.'}
];
export const storySite=(s,id)=>s.society?.stories?.[id]||null;
const personalKind=k=>storyBranches.some(b=>b.kind===k);
export const storyPact=(s,id)=>storySite(s,id)?.phase==='resolved'?storySite(s,id).branch:null;
export const civicJobs={personalSupply:['Firmar acordo de abastecimento','Apoio','CAR','INT'],personalGuard:['Organizar a vigília comunitária','Apoio','CON','SAB'],personalCare:['Organizar a rede de amparo','Apoio','CAR','SAB'],shortage:['Abastecer a comunidade','Apoio','FOR','CAR'],interruption:['Restaurar a produção','Apoio','INT','DES'],dispute:['Mediar a disputa','Apoio','CAR','SAB'],cooperation:['Ajudar no mutirão','Apoio','FOR','CON'],festival:['Apoiar a celebração','Apoio','CAR','DES']};
export const civicRequestId=(site,r)=>'civic:'+site+':'+r.hour+':'+r.kind+':'+r.issuer;
export function civicRequest(s,site){return s.society?.requests?.[site]||null;}
export function civicRequestActive(s,site,r=civicRequest(s,site)){return !!r&&s.missions.some(m=>!m.claimed&&m.template===civicRequestId(site,r));}
export function civicRequestOpen(s,site,now=s.lastNow,r=civicRequest(s,site)){return !!r&&socialKnown(s,site)&&Math.floor(now/H)<r.hour+48&&!civicRequestActive(s,site,r);}
export function personalRequest(s,site){const t=storySite(s,site);return t?.phase==='task'?t.request:null;}
export function requestForId(s,site,id){return [civicRequest(s,site),personalRequest(s,site)].find(r=>r&&civicRequestId(site,r)===id)||null;}
export function storyChoicesAvailable(s,site,now=s.lastNow){
 const t=storySite(s,site);if(!t||t.phase==='resolved'||!socialKnown(s,site)||Math.floor(now/H)<t.readyAt||socialContact(s,site,t.issuer).score<8)return false;
 return t.phase==='choice'||t.phase==='task'&&!civicRequestActive(s,site,t.request)&&!civicRequestOpen(s,site,now,t.request);
}
function startStory(s,id,index,hour){
 if(!storySite(s,id)&&socialContact(s,id,index).score>=8)s.society.stories[id]={issuer:index,created:hour,phase:'choice',branch:null,readyAt:hour,attempts:0,request:null,history:[[hour,'invited','']]};
}
function storyNote(t,hour,event,branch){t.history.push([hour,event,branch]);t.history=t.history.slice(-6);}
function chooseStory(s,id,branch,now){
 const opt=storyBranches.find(b=>b.id===branch),t=storySite(s,id),hour=Math.floor(now/H);
 if(!opt||!storyChoicesAvailable(s,id,now))throw Error('Acordo pessoal indisponível.');
 t.phase='task';t.branch=branch;t.attempts++;t.request={hour,kind:opt.kind,issuer:t.issuer};storyNote(t,hour,'chosen',branch);
}

function maybeRequest(s,id,hour,kind,a){
 if(!Object.hasOwn(civicJobs,kind)||personalKind(kind)||!socialKnown(s,id))return;
 const p=politicsState(s,id),old=civicRequest(s,id);if(civicRequestActive(s,id)||old&&hour<old.hour+48||p.lastRequest&&hour-p.lastRequest<24)return;
 const issuer=a>=0?a:civicGovernor(id,hour).index;s.society.requests[id]={hour,kind,issuer};p.lastRequest=hour;p.missions++;
}
export function resolveCivicRequest(s,m,result,now){
 const r=requestForId(s,m.site,m.id);if(!r)throw Error('Pedido comunitário inválido.');
 const p=politicsState(s,m.site),c=civicState(s,m.site),full=result==='sucesso'||result==='excepcional',partial=result==='parcial',delta=full?8:partial?2:-3;
 const change=reputation(s,m.site,r.issuer,delta,Math.floor(now/H/24));if(full)p.completed++;else p.failed++;
 c.morale=clamp(c.morale+(full?5:partial?1:-2),0,100);
 if(full&&['shortage','interruption'].includes(r.kind)){const n=Math.min(civicDemand(m.site)*2,Math.max(0,civicDemand(m.site)*24-c.provisions));c.provisions+=n;c.produced+=n;p.relief+=n;}
 civicEvent(s,m.site,s.society.lastHour,full?'requestSolved':partial?'requestPartial':'requestFailed',r.issuer);
 if(personalKind(r.kind)){
  const t=storySite(s,m.site),hour=Math.floor(now/H);storyNote(t,hour,full?'resolved':partial?'partial':'failed',t.branch);
  t.phase=full?'resolved':'choice';t.readyAt=hour+(full?0:24);t.request=null;if(!full)t.branch=null;
 }else{delete s.society.requests[m.site];if(full)startStory(s,m.site,r.issuer,Math.floor(now/H));}
 return (full?' Pedido comunitário atendido.':partial?' Ajuda parcial.':' Pedido não atendido.')+' Reputação da facção: '+(change>=0?'+':'')+change+'.'+(personalKind(r.kind)&&full?' Acordo permanente firmado.':'');
}

const roles=['Abastecimento','Produção','Segurança','Comércio'];
const eventNames={aid:'Ajuda entre comunidades',received:'Chegada de provisões',shortage:'Escassez de provisões',harvest:'Colheita comunitária',dispute:'Disputa entre moradores',cooperation:'Mutirão comunitário',festival:'Celebração local',interruption:'Interrupção da produção',policy:'Conselho mudou a prioridade',shipment:'Expedição de abastecimento',requestSolved:'Pedido atendido pela legião',requestPartial:'Ajuda parcial da legião',requestFailed:'Pedido não atendido',dialogue:'Conversa com o necromante'};
export function relationLabel(score){return score<=-3?'Rivalidade':score<0?'Atrito':score>=5?'Aliança':score>=2?'Amizade':'Conhecido';}
export function residentRelations(s,site,index){
 if(!localityById(site)||index<0||index>=population(site)||!nat(index))return [];
 const rows=new Map();
 for(const [start,end] of s.society?.memory||[])for(let hour=start;hour<=end;hour++){
  const partner=pairIndex(site,index,hour),r=rows.get(partner)||{index:partner,score:0,meetings:0,last:0};
  r.score+=encounterDelta(site,index,partner,hour,s.society?.personalitySince);r.meetings++;r.last=hour;rows.set(partner,r);
 }
 return [...rows.values()].map(r=>({...r,label:relationLabel(r.score)})).sort((a,b)=>Math.abs(b.score)-Math.abs(a.score)||b.last-a.last||a.index-b.index);
}
export function residentHistory(s,site,index,limit=8){
 if(!localityById(site)||!nat(index)||index>=population(site))return [];
 const rows=[];for(const [start,end] of [...(s.society?.memory||[])].reverse())for(let hour=end;hour>=start&&rows.length<limit;hour--){const r=resident(site,index,hour);rows.push({hour,partner:r.partner,activity:r.activity,anchor:r.anchor,delta:encounterDelta(site,index,r.partner,hour,s.society?.personalitySince)});}return rows;
}
const demandFor=id=>Math.ceil(population(id)/16);
export function household(site,index,hour){
 if(!localityById(site)||!nat(index)||index>=Math.ceil(population(site)/4))return null;
 const active=(index+hour)%4===0;
 return {id:site+':home:'+index,index,members:Array.from({length:Math.min(4,population(site)-4*index)},(_,i)=>index*4+i),producing:active,provisions:active?1:0};
}
function initialCivic(id){const d=demandFor(id);return {provisions:d*12,morale:65,priority:0,hours:0,cooperation:0,conflict:0,produced:0,consumed:0,aidIn:0,aidOut:0,events:0,last:[]};}
export const civicSite=(s,id)=>s.society?.civic?.[id]||initialCivic(id);
export const civicPriority=(s,id)=>roles[civicSite(s,id).priority];
export function civicGovernor(id,hour=0){if(!population(id))return null;const seed=siteSeeds.get(id),index=1+seed%(population(id)-1);return {...resident(id,index,hour),orientation:roles[mix(seed,index,13)%roles.length],policy:mix(seed,index,13)%roles.length};}
export const civicDemand=demandFor;
const civicState=(s,id)=>s.society.civic[id]??=initialCivic(id);
// A small archive of actual encounters that became noteworthy. Each tracked pair is
// updated only when it really meets again, including after the 336 hour rolling window.
export function enduringRelations(s,id,index){return (s.society?.bonds?.[id]||[]).filter(b=>b[0]===index||b[1]===index).map(b=>({index:b[0]===index?b[1]:b[0],score:b[2],meetings:b[3],last:b[4],label:relationLabel(b[2])})).sort((a,b)=>b.meetings-a.meetings||a.index-b.index);}
function rememberBond(s,id,hour,a,b){
 if(a<0||b<0||pairIndex(id,a,hour)!==b)return;
 const list=s.society.bonds[id]??=[],x=Math.min(a,b),y=Math.max(a,b);
 if(list.some(r=>r[0]===x&&r[1]===y))return;
 if(list.length>=4)return; // retain first four consequential pairs, never erase their history
 list.push([x,y,encounterDelta(id,x,y,hour,s.society.personalitySince),1,hour]);
}
function tickBonds(s,id,hour){for(const b of s.society.bonds[id]||[]){if(b[4]<hour&&pairIndex(id,b[0],hour)===b[1]){b[2]=clamp(b[2]+encounterDelta(id,b[0],b[1],hour,s.society.personalitySince),-100,100);b[3]++;b[4]=hour;}}}

function civicEvent(s,id,hour,kind,a=-1,b=-1,amount=0,other=''){
 const c=civicState(s,id);c.events++;c.last.unshift([hour,kind,a,b,amount,other]);c.last=c.last.slice(0,EVENT_CAP);if(['cooperation','dispute','festival','harvest'].includes(kind))rememberBond(s,id,hour,a,b);maybeRequest(s,id,hour,kind,a);
}
export function civicEventText(site,e){
 const [hour,kind,a,b,amount,other]=e,names=[a,b].filter(x=>x>=0).map(i=>resident(site,i,hour)?.name).filter(Boolean);
 return eventNames[kind]+(other?' · '+(localityById(other)?.name||other):'')+(names.length?' · '+names.join(' e '):'')+(amount?' · '+amount+' provisões':'');
}
export function civicTotals(s){return Object.values(s.society?.civic||{}).reduce((t,c)=>({events:t.events+c.events,cooperation:t.cooperation+c.cooperation,conflict:t.conflict+c.conflict,aid:t.aid+c.aidOut}),{events:0,cooperation:0,conflict:0,aid:0});}
function appendMemory(d,start,end){
 const floor=end-MEMORY+1,last=d.memory.at(-1);if(last&&last[1]+1===start)last[1]=end;else d.memory.push([start,end]);d.memory=d.memory.filter(r=>r[1]>=floor).map(r=>[Math.max(r[0],floor),r[1]]);
}
function simulateCivicHour(s,hour){
 for(const loc of localities){
  const id=loc.id,c=civicState(s,id),n=population(id),demand=demandFor(id),seed=siteSeeds.get(id),wave=mix(seed,hour,19)%7-3;
  const owned=s.settlements[id]?.owned,builds=societySite(s,id).builds;
  let good=0,bad=0,helper=-1,disputer=-1;const p=politicsState(s,id),pulse=factions.map(()=>0),participation=factions.map(()=>0),clashes=groupPairs.map(()=>0);
  for(let a=0;a<n;a+=2){const b=pairIndex(id,a,hour),delta=encounterDelta(id,a,b,hour,s.society.personalitySince);const ga=personality(id,a).group,gb=personality(id,b).group;pulse[ga]+=delta;pulse[gb]+=delta;participation[ga]++;participation[gb]++;if(ga!==gb){const k=groupPairs.findIndex(([i,j])=>i===Math.min(ga,gb)&&j===Math.max(ga,gb));clashes[k]+=delta<0?3:delta>0?-1:0;}if(delta>0){good++;if(delta===2)helper=a;}else if(delta<0){bad++;disputer=a;}}
  tickBonds(s,id,hour);c.hours++;c.cooperation+=good;c.conflict+=bad;if(hour%6===seed%6){const mean=pulse.reduce((a,b)=>a+b,0)/n;for(let i=0;i<pulse.length;i++)p.influence[i]=clamp(p.influence[i]+Math.sign(pulse[i]/Math.max(1,participation[i])-mean)+(p.influence[i]<30?1:p.influence[i]>70?-1:0),0,100);for(let i=0;i<clashes.length;i++)p.friction[i]=clamp(p.friction[i]+Math.sign(clashes[i])-(p.friction[i]>60?1:p.friction[i]<-60?-1:0),-100,100);}
  // Civil provisions are a separate closed simulation stock, never interchangeable with player inventory.
  const households=Math.ceil(n/4),active=Math.floor((households+3-(4-hour%4)%4)/4);
  const interrupted=mix(seed,Math.floor(hour/24),41)%9===0;
  if(interrupted&&hour%24===0)civicEvent(s,id,hour,'interruption');
  const yieldN=Math.max(0,active+wave-(interrupted?Math.ceil(demand/2):0)+(owned&&builds.labor?2:0)+(storyPact(s,id)==='care'&&hour>storySite(s,id).history.at(-1)[0]?1:0)+(c.morale>=75?1:c.morale<35?-2:0));
  const produced=Math.min(yieldN,Math.max(0,demand*24-c.provisions));c.provisions+=produced;c.produced+=produced;
  const used=Math.min(c.provisions,demand);c.provisions-=used;c.consumed+=used;
  const shortage=used<demand;c.morale=clamp(c.morale+(shortage?-3:c.provisions>demand*12?1:0)+(bad>n/6?-1:0),0,100);
  if(shortage&&hour%6===seed%6)civicEvent(s,id,hour,'shortage',-1,-1,demand-used);
  else if(hour%12===seed%12){
   const roll=mix(seed,hour,77)%4;
   if(c.morale>=75&&roll===0&&helper>=0){c.morale=clamp(c.morale+2,0,100);civicEvent(s,id,hour,'festival',helper,pairIndex(id,helper,hour));}
   else if(roll===1&&disputer>=0){c.morale=clamp(c.morale-2,0,100);civicEvent(s,id,hour,'dispute',disputer,pairIndex(id,disputer,hour));}
   else if(helper>=0){c.morale=clamp(c.morale+2,0,100);civicEvent(s,id,hour,roll===2?'harvest':'cooperation',helper,pairIndex(id,helper,hour));}
  }
  const territory=s.settlements[id],governor=civicGovernor(id,hour),old=c.priority;
  c.priority=c.provisions<demand*6||c.morale<35?0:territory?.owned&&territory.lastRaid&&!territory.lastRaid.won?2:owned&&s.industry.workshops[id]?1:governor.policy;
  if(old!==c.priority)civicEvent(s,id,hour,'policy',governor.index);
 }
 // Abstract local mutual aid, restricted to the same gameplay macro-region. No map route is asserted.
 if(hour%6===0)for(const loc of localities){
  const to=civicState(s,loc.id),need=demandFor(loc.id);if(to.provisions>=need*6)continue;
  const from=localities.filter(x=>x.id!==loc.id&&x.region===loc.region).map(x=>({id:x.id,c:civicState(s,x.id)})).filter(x=>x.c.provisions>demandFor(x.id)*12).sort((a,b)=>b.c.provisions-a.c.provisions||a.id.localeCompare(b.id))[0];
  if(!from)continue;const count=Math.min(need*2,from.c.provisions-demandFor(from.id)*12,need*6-to.provisions);if(count<=0)continue;
  from.c.provisions-=count;to.provisions+=count;from.c.aidOut+=count;to.aidIn+=count;civicEvent(s,from.id,hour,'aid',-1,-1,count,loc.id);civicEvent(s,loc.id,hour,'received',-1,-1,count,from.id);
 }
}
export function mapPopulation(s,site){
 const loc=localityById(site);if(!loc)return null;const hour=s.society.lastHour;
 return {schema:'carcaca.population.v1',canonical:false,site:{id:loc.id,name:loc.name,region:loc.region},hour,anchors:anchors.filter(a=>a!=='moradia').map(a=>({id:site+':anchor:'+a,kind:a,x:null,y:null})).concat(Array.from({length:Math.ceil(population(site)/4)},(_,i)=>({id:site+':home:'+i,kind:'moradia',x:null,y:null}))),residents:Array.from({length:population(site)},(_,i)=>{const r=resident(site,i,hour);return {id:r.id,name:r.name,role:r.role,anatomy:r.anatomy,home:r.home,anchor:r.anchor==='moradia'?r.meetingHome:site+':anchor:'+r.anchor,partner:site+':resident:'+r.partner,activity:r.activity,personality:personality(site,i),enduringRelations:enduringRelations(s,site,i).map(b=>({...b,id:site+':resident:'+b.index}))};})};
}

export function resident(site,index,hour=0){
 const loc=localityById(site),n=population(site);if(!loc||!nat(index)||index>=n)return null;const seed=hash(site+':'+index),half=n/2,shift=((hour+hash(site))%half+half)%half,partner=index%2===0?2*((index/2+shift)%half)+1:2*((Math.floor(index/2)-shift+half)%half),activity=acts[hash(site+':'+hour+':'+Math.min(index,partner))%acts.length];
 const name=index===0?loc.npc.name:names[seed%names.length]+' '+surnames[Math.floor(seed/names.length)%surnames.length]+' · '+(index+1);
 return {id:site+':resident:'+index,site,index,name,anatomy:loc.npc.anatomy,role:index===0?loc.npc.role:jobs[(seed>>>8)%jobs.length],home:site+':home:'+Math.floor(index/4),anchor:anchors[hash(site+':'+Math.min(index,partner)+':'+hour)%anchors.length],partner,activity,meetingHome:site+':home:'+Math.floor(Math.min(index,partner)/4)};
}
export const improvements=[
 {id:'labor',icon:'⚒',name:'Casa de ofícios',desc:'Moradores coletam 2 materiais e geram 4 ouro por hora, mesmo sem servos.',cost:{gold:120,wood:6,stone:6}},
 {id:'market',icon:'🪙',name:'Feira local',desc:'Vende excedentes e compra insumos para a oficina quando necessário, usando apenas o cofre local.',cost:{gold:90,wood:5,stone:3}},
 {id:'outpost',icon:'🚚',name:'Entreposto',desc:'Envia excedentes à Cripta por caravanas automáticas, pagando fretes com o cofre local.',cost:{gold:110,wood:8,stone:4}},
 {id:'watch',icon:'🛡',name:'Posto de vigília',desc:'Vigias moradores somam 4 à defesa territorial.',cost:{gold:100,wood:4,stone:8}}
];
export const societySite=(s,id)=>s.society?.sites[id]||{builds:{},paused:false,decisions:0,last:[]};
export function migrateSociety(s){s.society??={lastHour:Math.floor(s.lastNow/H),hours:0,interactions:0,sites:{}};s.society.memory??=[];s.society.civic??={};s.society.politics??={};s.society.requests??={};s.society.stories??={};s.society.bonds??={};s.society.personalitySince??=s.society.lastHour+1;return s;}
function validPolitics(d,nowHour){
 if(d.personalitySince!==undefined&&(!nat(d.personalitySince)||d.personalitySince>d.lastHour+1))return false;
 const score=n=>Number.isInteger(n)&&n>=-100&&n<=100,vector=(a,fn)=>Array.isArray(a)&&a.length===factions.length&&a.every(fn);
 if(d.politics!==undefined&&(!obj(d.politics)||!Object.entries(d.politics).every(([id,p])=>population(id)&&obj(p)&&vector(p.influence,n=>nat(n)&&n<=100)&&vector(p.renown,score)&&Array.isArray(p.friction)&&p.friction.length===10&&p.friction.every(score)&&['talks','lastRequest','completed','failed','missions','relief'].every(k=>nat(p[k]))&&p.talks<=3&&Number.isInteger(p.day)&&p.day>=-1&&obj(p.contacts)&&Object.keys(p.contacts).length<=24&&Object.entries(p.contacts).every(([i,c])=>/^(0|[1-9]\d*)$/.test(i)&&Number(i)<population(id)&&obj(c)&&score(c.score)&&Number.isInteger(c.last)&&c.last>=-1&&nat(c.talks)))))return false;
 if(d.stories!==undefined&&(!obj(d.stories)||!Object.entries(d.stories).every(([id,t])=>population(id)&&obj(t)&&nat(t.issuer)&&t.issuer<population(id)&&nat(t.created)&&nat(t.readyAt)&&nat(t.attempts)&&['choice','task','resolved'].includes(t.phase)&&Array.isArray(t.history)&&t.history.length>=1&&t.history.length<=6&&t.history.every(e=>Array.isArray(e)&&e.length===3&&nat(e[0])&&['invited','chosen','resolved','partial','failed'].includes(e[1])&&['',...storyBranches.map(b=>b.id)].includes(e[2]))&&(t.phase==='choice'?t.branch===null&&t.request===null:storyBranches.some(b=>b.id===t.branch&&(t.phase==='resolved'?t.request===null:obj(t.request)&&t.request.kind===b.kind&&t.request.issuer===t.issuer&&nat(t.request.hour)&&t.request.hour<=nowHour))))))return false;
 if(d.bonds!==undefined&&(!obj(d.bonds)||!Object.entries(d.bonds).every(([id,rs])=>population(id)&&Array.isArray(rs)&&rs.length<=4&&new Set(rs.map(r=>Array.isArray(r)?r.slice(0,2).join(':'):'invalid')).size===rs.length&&rs.every(r=>Array.isArray(r)&&r.length===5&&nat(r[0])&&nat(r[1])&&r[0]<r[1]&&r[1]<population(id)&&score(r[2])&&nat(r[3])&&r[3]>0&&nat(r[4])&&r[4]<=d.lastHour))))return false;
 return d.requests===undefined||obj(d.requests)&&Object.entries(d.requests).every(([id,r])=>population(id)&&obj(r)&&nat(r.hour)&&r.hour<=d.lastHour&&Object.hasOwn(civicJobs,r.kind)&&!personalKind(r.kind)&&nat(r.issuer)&&r.issuer<population(id));
}
function validCivic(d){
 if(d.memory!==undefined&&(!Array.isArray(d.memory)||d.memory.length>MEMORY||!d.memory.every((r,i)=>Array.isArray(r)&&r.length===2&&r.every(nat)&&r[0]<=r[1]&&r[0]>=Math.max(0,d.lastHour-MEMORY+1)&&r[1]<=d.lastHour&&(!i||r[0]>d.memory[i-1][1]+1))))return false;
 if(d.civic===undefined)return true;
 return obj(d.civic)&&Object.entries(d.civic).every(([id,c])=>localityById(id)&&obj(c)&&['provisions','morale','priority','hours','cooperation','conflict','produced','consumed','aidIn','aidOut','events'].every(k=>nat(c[k]))&&c.provisions<=demandFor(id)*24&&c.morale<=100&&c.priority<roles.length&&Array.isArray(c.last)&&c.last.length<=EVENT_CAP&&c.last.every(e=>Array.isArray(e)&&e.length===6&&nat(e[0])&&e[0]<=d.lastHour&&Object.hasOwn(eventNames,e[1])&&[e[2],e[3]].every(i=>Number.isInteger(i)&&i>=-1&&i<population(id))&&nat(e[4])&&(e[5]===''||!!localityById(e[5]))));
}
export function validSociety(s){const d=s.society;if(d===undefined)return true;return obj(d)&&nat(d.lastHour)&&nat(d.hours)&&nat(d.interactions)&&obj(d.sites)&&validCivic(d)&&validPolitics(d,Math.floor(s.lastNow/H))&&Object.entries(d.sites).every(([id,x])=>localityById(id)&&s.settlements?.[id]?.owned&&obj(x)&&obj(x.builds)&&Object.entries(x.builds).every(([k,v])=>improvements.some(i=>i.id===k)&&v===true)&&typeof x.paused==='boolean'&&nat(x.decisions)&&Array.isArray(x.last)&&x.last.length<=6&&x.last.every(v=>typeof v==='string'&&v.length<=240));}
export const societyDue=(s,now)=>Math.floor(now/H)>s.society.lastHour;
const siteState=(s,id)=>s.society.sites[id]??={builds:{},paused:false,decisions:0,last:[]};
function note(s,id,msg){const x=siteState(s,id);x.decisions++;x.last.unshift(msg);x.last=x.last.slice(0,6);}
function fund(s,site,cost,fn,reserve=30){
 const d=s.settlements[site];if(cost>Math.max(0,d.stock.gold-reserve))return false;
 // Reserve local funds, execute existing engine, and return any gold delta to local treasury.
 const before=s.gold;d.stock.gold-=cost;s.gold+=cost;fn();const delta=s.gold-before;s.gold=before;d.stock.gold+=delta;return true;
}
function govern(s,id,now,ctx){
 const d=s.settlements[id],x=societySite(s,id);if(x.paused)return;
 const civic=civicSite(s,id),reserve=civic.priority===2?45:30,keepRaw=civic.priority===0?75:civic.priority===3?50:60;
 const mat=siteResource(id),r=recipeById('refine:'+mat),q=marketQuote(s,id,mat,now);
 // Maintain the existing FIFO/manual rules. Resident artisans only refine when no player plan exists.
 if(recipeAvailable(s,id,r,ctx.regionOpen)&&!s.industry.orders[id]&&!s.logistics.rules[id]&&!s.logistics.queue[id]?.length){
  if(x.builds.market&&stock(s,id,mat)<3&&q.left>=3&&cargoRoom(s,id,mat)>=3){
   const n=Math.min(6,q.left,cargoRoom(s,id,mat),Math.floor(Math.max(0,d.stock.gold-reserve)/q.buy));
   if(n>=3&&fund(s,id,n*q.buy,()=>applyLogistics(s,{type:'logisticsTrade',id,key:mat,count:n,side:'buy'},now,ctx)))note(s,id,'Feira adquiriu '+n+' insumos para a oficina.');
  }
  const raw=Math.floor(stock(s,id,mat)/3),room=cargoRoom(s,id,'r:'+mat),n=Math.min(civic.priority===0?2:civic.priority===1?5:3,raw,room,Math.floor(Math.max(0,d.stock.gold-reserve)/r.gold));
  if(n>=1&&fund(s,id,n*r.gold,()=>applyIndustry(s,{type:'industryStart',id,actor:'resident-work:'+id,autonomous:true,recipe:r.id,count:n,local:true,auto:true},now,ctx)))note(s,id,'Artífices locais iniciaram '+n+' × '+r.name+'.');
 }
 // Prefer refining over selling raw stock. A staffed market sells only surplus.
 if(x.builds.market){const quote=marketQuote(s,id,mat,now),n=Math.min(civic.priority===3?15:10,quote.left,Math.max(0,stock(s,id,mat)-keepRaw),Math.max(0,Math.floor((Math.round(stockLimit(s,d))*5-d.stock.gold)/quote.sell)));
  if(n>0){fund(s,id,0,()=>applyLogistics(s,{type:'logisticsTrade',id,key:mat,count:n,side:'sell'},now,ctx));note(s,id,'Feira vendeu '+n+' unidades excedentes.');}
 }
 if(x.builds.outpost&&!Object.values(s.logistics.convoys).some(c=>c.route==='society:'+id)){
  const refined='r:'+mat,k=stock(s,id,refined)>10?refined:mat,keep=k===refined?10:civic.priority===0?70:50;
  const needy=localities.filter(l=>l.id!==id&&s.settlements[l.id]?.owned&&l.region===localityById(id).region&&stock(s,l.id,k)<8&&!Object.values(s.logistics.convoys).some(c=>c.to===l.id&&c.key===k)).sort((a,b)=>stock(s,a.id,k)-stock(s,b.id,k)||a.id.localeCompare(b.id))[0];
  const to=needy?.id||CENTRAL,n=Math.min(25,Math.max(0,stock(s,id,k)-keep),cargoRoom(s,to,k),Math.max(0,(needy?20:100)-stock(s,to,k)-Object.values(s.logistics.convoys).filter(c=>c.to===to&&c.key===k&&!c.contract).reduce((t,c)=>t+c.count,0)));
  const quote=convoyQuote(s,id,to,k,n,[]);
  if(n>=5&&quote&&fund(s,id,quote.cost,()=>sendAutonomousSupply(s,{from:id,to,key:k,count:n,ids:[],route:'society:'+id},now,ctx),reserve)){note(s,id,'Entreposto despachou '+n+' unidades para '+(needy?.name||'a Cripta')+'.');if(needy){civicEvent(s,id,Math.floor(now/H),'shipment',-1,-1,0,to);}}
 }
}
export function updateSociety(s,now,ctx){
 if(!societyDue(s,now))return;
 const d=s.society,hour=Math.floor(now/H),elapsed=Math.min(72,hour-d.lastHour);d.lastHour=hour;appendMemory(d,hour-elapsed+1,hour);for(let h=hour-elapsed+1;h<=hour;h++)simulateCivicHour(s,h);d.hours+=elapsed;d.interactions=Math.min(Number.MAX_SAFE_INTEGER,d.interactions+elapsed*worldPopulation()/2);
 // All residents pair once each simulated hour; deterministic schedule makes each encounter reconstructible.
 // Economic decisions occur once at the current tick; no retroactive purchases or freight.
 for(const id of Object.keys(s.settlements))if(s.settlements[id].owned)govern(s,id,now,ctx);
}
export function applySociety(s,a,ctx){
 const id=a.id,site=s.settlements[id];
 if(a.type==='societyStory'){if(!localityById(id)||!ctx.regionOpen(s,localityById(id).region))throw Error('Local indisponível.');chooseStory(s,id,a.branch,s.lastNow);ctx.log('Contrato pessoal: '+storyBranches.find(b=>b.id===a.branch).name);return;}
 if(a.type==='societyTalk'){const index=a.index,topic=a.topic,day=Math.floor(s.lastNow/H/24);if(!localityById(id)||!ctx.regionOpen(s,localityById(id).region)||!canSocialTalk(s,id,index,s.lastNow)||!nat(topic)||topic>=factions.length)throw Error('Conversa indisponível.');const p=politicsState(s,id);if(p.day!==day){p.day=day;p.talks=0;}p.talks++;const delta=personality(id,index).group===topic?3:1;const change=reputation(s,id,index,delta,day,true);startStory(s,id,index,s.society.lastHour);civicEvent(s,id,s.society.lastHour,'dialogue',index);ctx.log('Conversa com '+resident(id,index).name+': +'+change+' reputação da facção.');return;}
 if(!localityById(id)||!site?.owned)throw Error('Conquiste o assentamento primeiro.');const x=siteState(s,id);
 if(a.type==='societyPause'){x.paused=!x.paused;return;}
 if(a.type!=='societyBuild')throw Error('Ação inválida.');const b=improvements.find(b=>b.id===a.building);if(!b||x.builds[b.id])throw Error('Melhoria indisponível.');
 const c=b.cost;if(s.gold<c.gold||s.resources.wood<c.wood||s.resources.stone<c.stone)throw Error('Recursos insuficientes.');
 s.gold-=c.gold;s.resources.wood-=c.wood;s.resources.stone-=c.stone;x.builds[b.id]=true;economicRecord(s,id,'spent',c.gold);note(s,id,b.name+' construída.');ctx.log('Melhoria em '+localityById(id).name+': '+b.name);
}
