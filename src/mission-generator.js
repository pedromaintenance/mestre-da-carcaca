import {civicJobs,civicRequest,civicRequestId,civicRequestOpen,resident,population,personalRequest,requestForId,storyBranches} from './society.js?v=0.8.4';
// Quadro persistente, offline e determinístico. A oferta muda somente ao ser resolvida.
import {ATTR,creatures,regions,missions} from './data.js?v=0.8.4';
import {localities,localityById,eventById} from './exploration-data.js?v=0.8.4';
import {servantStats,isConquered,gear,itemById,resourceDefs} from './balance.js?v=0.8.4';
export const BOARD_SIZE=20, TEAM_SIZE=5;
export const TIERS=[
 {id:1,name:'Recrutas',target:.70,durations:[60,180,300,600],reference:'Cinco recém-reanimados fracos'},
 {id:2,name:'Veterania',target:.50,durations:[300,600,900,1800],reference:'Cinco recém-reanimados fracos'},
 {id:3,name:'Legião',target:.70,durations:[900,1800,3600,5400],reference:'Cinco servos na média'},
 {id:4,name:'Elite',target:.50,durations:[1800,3600,7200,14400],reference:'Cinco servos na média'},
 {id:5,name:'Lendária',target:.60,durations:[7200,14400,21600,28800],reference:'Cinco melhores servos para os atributos'}
];
const weights=Array.from({length:TEAM_SIZE},(_,i)=>1/(1+i*.65));
const sum=xs=>xs.reduce((a,b)=>a+b,0), totalWeight=sum(weights);
const score=(st,a,b)=>st[a]*.75+st[b]*.25;
const weakCache=new Map();
function weakScore(a,b){const key=a+':'+b;if(!weakCache.has(key))weakCache.set(key,Math.min(...creatures.map(c=>score(c.stats,a,b))));return weakCache.get(key);}
export function referencePower(s,m){
 const weak=weakScore(m.attr,m.secondary);
 if(m.tier<=2)return weak*totalWeight;
 const scores=s.units.map(u=>score(servantStats(u),m.attr,m.secondary));
 if(m.tier<=4)return (scores.length?sum(scores)/scores.length:weak)*totalWeight;
 scores.sort((a,b)=>b-a);return sum(weights.map((w,i)=>w*(scores[i]??weak)));
}
const targetFor=(s,m)=>Math.max(1,referencePower(s,m)*Math.sqrt((1-TIERS[m.tier-1].target)/TIERS[m.tier-1].target));
export function calibratedMission(s,m){
 if(!m?.generated||m.locked||m.tier<=2)return m;
 return {...m,difficulty:targetFor(s,m)};
}
export const missionTeamLimit=(s,m,legacyLimit=3)=>m?.generated?TEAM_SIZE:legacyLimit;
const hash=str=>{let h=2166136261;for(const c of str){h=Math.imul(h^c.charCodeAt(0),16777619);}return h>>>0;};
function random(seed){let n=seed>>>0;return ()=>{n=(n+0x6D2B79F5)>>>0;let t=Math.imul(n^(n>>>15),1|n);t^=t+Math.imul(t^(t>>>7),61|t);return ((t^(t>>>14))>>>0)/4294967296;};}
const pick=(a,r)=>a[Math.floor(r()*a.length)];
const regionAllowed=(s,id)=>{const r=regions.find(r=>r.id===id);return !!r&&(s.playerId==='sandbox'||(s.legacyAccess||[]).includes(id)||r.requirements.every(p=>isConquered(s,p)));};
export function siteDiscovered(s,id){
 const site=localityById(id);
 return !!site&&!!(s.exploration?.visits?.[id]>0||s.progress?.scoutedSites?.[id]||s.settlements?.[id]?.owned||site.events.some(e=>s.exploration?.results?.[e]));
}
export function missionSources(s){
 const result=[{type:'crypt',id:'crypt',name:'Cripta',region:null}];
 for(const place of localities){
  if(!regionAllowed(s,place.region))continue;
  const base={id:place.id,name:place.name,region:place.region,site:place.id};
  if(siteDiscovered(s,place.id))result.push({...base,type:'explore'});
  if(s.settlements?.[place.id]?.owned)result.push({...base,type:'settlement'});
  for(const id of place.events)if(s.exploration?.results?.[id]?.outcome==='success'){
   const e=eventById(id);result.push({...base,type:'event',id,event:e.title});
  }
 }
 for(const r of regions)if(isConquered(s,r.id)&&regionAllowed(s,r.id))result.push({type:'domain',id:r.id,name:r.name,region:r.id});
 return result;
}
// Catálogo de ações e combinações de atributos; nomes/contexto variam sem inventar localidades.
const jobs={
 scout:[
 ['Reconhecimento','Mapear o terreno','DES','SAB',null,'Reconhecer rotas, perigos e oportunidades do local. Um sucesso abre missões permanentes de campo sem resolver os eventos narrativos.']
 ],
 crypt:[
 ['Coleta','Recolher fragmentos de osso','FOR','CON','wood','Recuperar materiais nos arredores seguros.'],
 ['Coleta','Separar minério e cascalho','FOR','DES','stone','Classificar os materiais trazidos à cripta.'],
 ['Geral','Ronda do ossuário','SAB','DES',null,'Patrulhar as galerias e registrar intrusões.'],
 ['Apoio','Reforçar as barricadas','FOR','CON','wood','Reparar as defesas e transportar suprimentos.'],
 ['Investigação','Catalogar selos antigos','INT','SAB',null,'Decifrar as marcas deixadas nos túmulos.'],
 ['Apoio','Organizar a logística','CAR','INT',null,'Coordenar a distribuição das provisões.'],
 ['Geral','Vigiar a passagem','CON','SAB',null,'Manter o turno de vigilância nas galerias.'],
 ['Coleta','Separar ervas funerárias','SAB','DES','herbs','Organizar componentes frágeis para alquimia.'],
 ['Coleta','Extrair argila do subsolo','CON','FOR','stone','Escavar um veio superficial para as oficinas.'],
 ['Investigação','Restaurar o índice tumular','INT','DES',null,'Reconstituir os registros de sepultamento deteriorados.'],
 ['Apoio','Transportar urnas lacradas','CON','FOR',null,'Levar urnas intactas entre depósitos.'],
 ['Geral','Inspecionar as comportas','DES','INT','iron','Verificar dobradiças e passagens alagadas.'],
 ['Investigação','Examinar resíduos de essência','INT','CON','crystal','Coletar amostras de pequenos vazamentos arcanos.'],
 ['Apoio','Recensear os trabalhadores','CAR','SAB',null,'Distribuir tarefas e organizar os registros de turnos.'],
 ['Coleta','Recuperar tábuas funerárias','FOR','DES','wood','Desmontar caixões abandonados e selecionar madeira útil.'],
 ['Reconhecimento','Mapear as galerias cegas','SAB','INT',null,'Traçar rotas entre corredores pouco conhecidos.'],
 ['Geral','Limpar passagens soterradas','FOR','CON','stone','Desobstruir o caminho até depósitos vazios.'],
 ['Apoio','Preparar o posto de cura','SAB','CAR','herbs','Separar reagentes e organizar as macas.'],
 ['Investigação','Testar os selos de contenção','INT','SAB','crystal','Identificar sinais de instabilidade na proteção da cripta.'],
 ['Coleta','Recolher ferragens antigas','DES','FOR','iron','Separar peças metálicas reaproveitáveis.'],
 ['Apoio','Mediar disputas de turnos','CAR','INT',null,'Coordenar os servos e evitar desperdício de trabalho.'],
 ['Reconhecimento','Inspecionar poços de drenagem','CON','DES',null,'Localizar trechos inundados e desvios utilizáveis.'],
 ['Geral','Preparar sinos de alarme','INT','DES','iron','Consertar mecanismos de aviso nos corredores.'],
 ['Coleta','Separar musgos luminosos','SAB','DES','herbs','Coletar reagentes em pequenas cavidades.']
 ],
 explore:[
 ['Reconhecimento','Traçar uma rota segura','DES','SAB',null,'Explorar caminhos ainda não mapeados.'],
 ['Coleta','Recuperar suprimentos','FOR','CON','wood','Trazer o que puder ser recuperado sem ocupar o local.'],
 ['Investigação','Ler os sinais da região','INT','SAB','crystal','Investigar os vestígios deixados no terreno.'],
 ['Apoio','Intermediar uma troca','CAR','SAB',null,'Negociar acesso e provisões com os habitantes.'],
 ['Incursão','Romper uma patrulha','FOR','DES','iron','Desarticular uma ameaça no caminho.'],
 ['Reconhecimento','Escoltar uma caravana','CON','CAR',null,'Acompanhar os viajantes por uma rota já descoberta.']
 ],
 settlement:[
 ['Coleta','Repor estoque de construção','FOR','CON','stone','Recolher matéria-prima para o assentamento.'],
 ['Apoio','Organizar turnos de produção','CAR','INT','wood','Dar apoio à administração e aos trabalhadores.'],
 ['Domínio','Inspecionar a guarnição','SAB','CON','iron','Revisar postos de guarda e reparar o perímetro.'],
 ['Domínio','Impedir saqueadores','FOR','DES','iron','Interceptar uma ameaça ao cofre local.'],
 ['Coleta','Colher componentes','SAB','DES','herbs','Recuperar reagentes sem comprometer o assentamento.']
 ],
 event:[
 ['Investigação','Seguir as pistas do encontro','INT','SAB','crystal','Investigar as consequências do evento resolvido.'],
 ['Contrato','Cumprir a promessa','CAR','SAB',null,'Entregar a ajuda ou favor que o encontro tornou possível.'],
 ['Incursão','Eliminar a ameaça remanescente','FOR','CON','iron','Resolver os perigos que ainda rondam o local.'],
 ['Reconhecimento','Acompanhar os sobreviventes','DES','CAR',null,'Proteger os envolvidos e descobrir novas informações.']
 ],
 domain:[
 ['Domínio','Proteger a rota de tributos','FOR','CON','iron','Garantir o transporte das receitas da região.'],
 ['Domínio','Fiscalizar o domínio','CAR','INT',null,'Coordenar os postos e administrar os recursos.'],
 ['Investigação','Buscar uma relíquia perdida','INT','SAB','crystal','Rastrear uma relíquia no território conquistado.'],
 ['Incursão','Expulsar uma força invasora','FOR','DES','stone','Responder a uma ameaça contra o domínio.']
 ]
};
// Catálogo permanente reconstruído do estado do mundo, não das 20 vagas.
// IDs determinísticos preservam a identidade das atividades para saves e especializações futuras.
const rankFor=id=>regions.find(r=>r.id===id)?.rank||0;
const permanentId=(type,id,jobIndex)=>'perm:'+type+':'+id+':'+jobIndex;
function permanentDefinition(source,jobIndex,tier){
 const [kind,job,attr,secondary,material,desc]=jobs[source.type][jobIndex],id=permanentId(source.type,source.id,jobIndex),rank=rankFor(source.region);
 const t=TIERS[tier-1],duration=t.durations[1+hash(id)%(t.durations.length-1)];
 const gold=Math.round((5+Math.sqrt(duration/60)*5)*(1+.65*(tier-1))*(1+.04*rank));
 const offer={id,generated:true,permanent:true,tier,job,name:source.event?job+' — '+source.event:job,kind,attr,secondary,region:source.region,site:source.site||null,sourceKind:source.type,sourceId:source.id,sourceName:source.name,description:desc+(source.event?' Evento: '+source.event+'.':''),duration,gold,xp:Math.max(3,Math.round(gold*.28)),material,diamonds:0,gearReward:null,special:false,difficulty:1};
 offer.difficulty=targetFor({units:[]},offer);
 return offer;
}
const permanentDefinitions=[];
for(const site of localities){
 const source={id:site.id,name:site.name,region:site.region,site:site.id},rank=rankFor(site.region),base=1+Math.min(2,Math.floor(rank/3));
 permanentDefinitions.push(permanentDefinition({...source,type:'scout'},0,rank===0?1:rank<=2?2:rank<=6?3:4));
 for(const [i,extra] of [[1,0],[2,1],[3,1],[4,2],[5,1]])permanentDefinitions.push(permanentDefinition({...source,type:'explore'},i,Math.min(5,base+extra)));
 for(const [i,extra] of [[0,0],[1,1],[2,1],[3,2],[4,0]])permanentDefinitions.push(permanentDefinition({...source,type:'settlement'},i,Math.min(5,base+extra)));
 for(const id of site.events){
  const ev=eventById(id),i=hash(id)%jobs.event.length;
  permanentDefinitions.push(permanentDefinition({...source,id,type:'event',event:ev.title},i,Math.min(5,base+2)));
 }
}
for(const r of regions)for(const [i,extra] of [[0,1],[1,0],[2,1],[3,2]])permanentDefinitions.push(permanentDefinition({id:r.id,name:r.name,region:r.id,type:'domain'},i,Math.min(5,2+Math.floor(r.rank/4)+extra)));
const permanentIndex=new Map(permanentDefinitions.map(m=>[m.id,m]));
export function permanentAvailable(s,m){
 if(!m?.permanent||!permanentIndex.has(m.id)||!regionAllowed(s,m.region))return false;
 switch(m.sourceKind){
  case 'scout':return true;
  case 'explore':return siteDiscovered(s,m.site);
  case 'event':return s.exploration?.results?.[m.sourceId]?.outcome==='success';
  case 'settlement':return s.settlements?.[m.site]?.owned===true;
  case 'domain':return isConquered(s,m.region);
  default:return false;
 }
}
export function permanentMissions(s){
 // Reutiliza o cálculo para ofertas do mesmo nível/atributos dentro de uma leitura.
 const targets=new Map();
 return permanentDefinitions.filter(m=>permanentAvailable(s,m)).map(m=>{
  if(m.tier<=2)return {...m};
  const key=[m.tier,m.attr,m.secondary].join(':');
  if(!targets.has(key))targets.set(key,targetFor(s,m));
  return {...m,difficulty:targets.get(key)};
 });
}
export function scoutMissionId(site){return permanentId('scout',site,0);}
export function completePermanentMission(s,m){
 if(m.permanent&&m.sourceKind==='scout'&&localityById(m.site)){
  s.progress.scoutedSites??={};
  const wasKnown=siteDiscovered(s,m.site);
  s.progress.scoutedSites[m.site]=true;
  return !wasKnown;
 }
 return false;
}
function makeOffer(s,board,tier){
 const serial=++board.serial,r=random(hash(board.seed+':'+serial)),t=TIERS[tier-1],sources=missionSources(s),outside=sources.filter(x=>x.type!=='crypt');
 const specialSources=outside.filter(x=>['event','settlement','domain'].includes(x.type));
 // Prioriza fontes descobertas; contrato raro a cada ciclo de quatro vagas altas, quando há fonte elegível.
 const special=tier>=4&&specialSources.length>0&&(serial%4===0||r()<.22);
 let source=special?pick(specialSources,r):outside.length&&r()<.78?pick(outside,r):sources[0];
 // Retira ofertas idênticas do mesmo quadro; permite variações de duração/atributos.
 const jobPool=jobs[source.type],unused=jobPool.filter(j=>!board.offers.some(o=>o.sourceId===source.id&&o.sourceKind===source.type&&o.job===j[1]));
 const [kind,job,attr,secondary,material,desc]=pick(unused.length?unused:jobPool,r);
 const rank=regions.find(x=>x.id===source.region)?.rank||0;
 const duration=special?Math.max(14400,pick(t.durations,r)):pick(t.durations,r);
 const gold=Math.round((5+Math.sqrt(duration/60)*5)*(1+.65*(tier-1))*(1+.04*rank)*(special?1.25:1));
 const xp=Math.max(3,Math.round(gold*.28));
 const rareGear=special?gear.filter(i=>i.tier<=rank&&i.tier>=Math.max(0,rank-1)):[],diamond=special&&(r()<.5||!rareGear.length);
 const offer={generated:true,id:'gen:'+board.seed+':'+serial,tier,job,name:special?'★ '+job:job,kind,attr,secondary,region:source.region,site:source.site||null,sourceKind:source.type,sourceId:source.id,sourceName:source.name,description:desc+(source.event?' Evento: '+source.event+'.':'')+(special?' Recompensa rara reservada para sucesso completo.':''),duration,gold,xp,material,diamonds:diamond?1:0,gearReward:special&&!diamond?pick(rareGear,r).id:null,special,difficulty:1};
 offer.difficulty=targetFor(s,offer);
 return offer;
}
export function migrateMissionBoard(s){
 s.progress.scoutedSites??={};
 if(s.missionBoard!==undefined)return;
 const board={version:1,seed:hash(s.playerId+':'+s.lastNow).toString(36),serial:0,offers:[]};
 for(const t of TIERS)for(let i=0;i<4;i++)board.offers.push(makeOffer(s,board,t.id));
 s.missionBoard=board;
}
export function civicMissionDefinition(site,r){
 const loc=localityById(site),job=civicJobs[r?.kind];if(!loc||!job||!Number.isSafeInteger(r.hour)||r.hour<0||!Number.isSafeInteger(r.issuer)||r.issuer<0||r.issuer>=population(site))return null;
 const [name,kind,attr,secondary]=job,tier=Math.min(4,1+Math.floor(rankFor(loc.region)/2)),duration=TIERS[tier-1].durations[1],gold=Math.round((5+Math.sqrt(duration/60)*5)*(1+.65*(tier-1))),id=civicRequestId(site,r);
 const m={id,generated:true,civic:true,tier,job:name,name,kind,attr,secondary,region:loc.region,site,sourceKind:'civic',sourceId:site,sourceName:loc.name,request:{...r},description:resident(site,r.issuer,r.hour).name+(storyBranches.some(b=>b.kind===r.kind)?' propõe um acordo duradouro. '+storyBranches.find(b=>b.kind===r.kind).description+' Expira em 48h se não aceito.':' solicita ajuda após uma ocorrência local. Sucesso melhora o bem-estar e a reputação; o pedido expira em 48h se não aceito.'),duration,gold,xp:Math.max(3,Math.round(gold*.28)),material:null,diamonds:0,gearReward:null,special:false,difficulty:1};
 m.difficulty=targetFor({units:[]},m);return m;
}
export function civicMissions(s,now=s.lastNow){return [...new Set([...Object.keys(s.society?.requests||{}),...Object.keys(s.society?.stories||{})])].filter(id=>regionAllowed(s,localityById(id)?.region)).flatMap(id=>[civicRequest(s,id),personalRequest(s,id)].filter(r=>r&&civicRequestOpen(s,id,now,r)).map(r=>calibratedMission(s,civicMissionDefinition(id,r))));}
export function civicMissionAvailable(s,m,now=s.lastNow){const r=requestForId(s,m.site,m.id);return !!r&&regionAllowed(s,m.region)&&civicRequestOpen(s,m.site,now,r);}
export function missionById(s,id){
 const active=s.missions.find(x=>x.template===id&&!x.claimed&&x.offer);
 if(active)return active.offer;
 if(id?.startsWith('civic:')){const site=id.split(':')[1],r=requestForId(s,site,id),m=r&&civicMissionDefinition(site,r);return m&&m.id===id?calibratedMission(s,m):s.missions.find(x=>x.template===id&&x.offer)?.offer||null;}
 const p=permanentIndex.get(id);
 if(p)return permanentAvailable(s,p)?calibratedMission(s,p):null;
 const o=s.missionBoard?.offers.find(x=>x.id===id);
 return o?calibratedMission(s,o):s.missions.find(x=>x.template===id&&x.offer)?.offer||missions.find(x=>x.id===id);
}
export function boardMissions(s){return (s.missionBoard?.offers||[]).map(o=>missionById(s,o.id));}
export function rotateMission(s,id){
 const b=s.missionBoard,i=b.offers.findIndex(x=>x.id===id);
 if(i<0)throw Error('Oferta já substituída.');
 const tier=b.offers[i].tier;b.offers.splice(i,1);b.offers.splice(i,0,makeOffer(s,b,tier));
}
export function specialAvailable(s,m){
 if(!m||!m.region||!regionAllowed(s,m.region))return false;
 if(m.domain)return isConquered(s,m.region);
 if(m.quarry)return !!s.progress?.seenSpecies?.[m.quarry];
 if(!m.chain)return false;
 if(m.prerequisite)return !!s.progress?.contracts?.[m.prerequisite];
 return missionSources(s).some(x=>x.region===m.region&&['event','settlement','domain'].includes(x.type));
}
const validNum=n=>Number.isFinite(n)&&n>=0;
export function validOffer(o){
 if(o?.civic){const m=civicMissionDefinition(o.site,o.request);return !!m&&Object.keys(m).filter(k=>k!=='difficulty'&&k!=='request').every(k=>m[k]===o[k])&&Number.isFinite(o.difficulty)&&o.difficulty>=1&&!o.permanent;}

 if(!o?.generated||typeof o.id!=='string'||!(o.permanent?permanentIndex.has(o.id):/^gen:[a-z0-9]+:[1-9]\d*$/.test(o.id))||!TIERS.some(t=>t.id===o.tier)||!ATTR.includes(o.attr)||!ATTR.includes(o.secondary)||!o.name||!o.description||!jobs[o.sourceKind]||!jobs[o.sourceKind].some(j=>j[1]===o.job&&j[0]===o.kind&&j[2]===o.attr&&j[3]===o.secondary&&j[4]===o.material)||typeof o.sourceName!=='string'||typeof o.special!=='boolean')return false;
 if(o.permanent){
  const m=permanentIndex.get(o.id);
  if(!m||['tier','job','kind','attr','secondary','region','site','sourceKind','sourceId','material','duration','gold','xp','diamonds','gearReward','special'].some(k=>o[k]!==m[k]))return false;
 }
 if(o.region!==null&&!regions.some(r=>r.id===o.region)||o.site!==null&&localityById(o.site)?.region!==o.region)return false;
 if(o.sourceKind==='crypt'?(o.region!==null||o.site!==null||o.sourceId!=='crypt'):o.sourceKind==='domain'?(o.sourceId!==o.region||o.site!==null):o.sourceKind==='event'?(eventById(o.sourceId)?.site!==o.site):o.sourceId!==o.site||!localityById(o.site))return false;
 return [o.duration,o.gold,o.xp,o.difficulty,o.diamonds].every(validNum)&&o.duration>=60&&o.duration<=43200&&o.difficulty>=1&&Number.isSafeInteger(o.gold)&&Number.isSafeInteger(o.xp)&&[0,1].includes(o.diamonds)&&(!o.gearReward||!!itemById(o.gearReward))&&(!o.material||resourceDefs.some(r=>r.id===o.material))&&(!o.diamonds&&!o.gearReward||o.special&&o.tier>=4);
}
export function validMissionBoard(s){
 const scouted=s.progress?.scoutedSites;if(scouted!==undefined&&(!scouted||typeof scouted!=='object'||Array.isArray(scouted)||Object.entries(scouted).some(([id,v])=>!localityById(id)||v!==true)))return false;
 const b=s.missionBoard;if(b===undefined)return true;
 if(!(b?.version===1&&typeof b.seed==='string'&&/^[a-z0-9]+$/.test(b.seed)&&Number.isSafeInteger(b.serial)&&b.serial>=BOARD_SIZE&&Array.isArray(b.offers)&&b.offers.length===BOARD_SIZE&&new Set(b.offers.map(o=>o?.id)).size===BOARD_SIZE&&b.offers.every(o=>validOffer(o)&&o.id.startsWith('gen:'+b.seed+':')&&Number(o.id.split(':')[2])<=b.serial)&&TIERS.every(t=>b.offers.filter(o=>o.tier===t.id).length===4)))return false;
 const active=s.missions.filter(x=>!x.claimed&&x.offer);
 return new Set(active.map(x=>x.template)).size===active.length&&active.every(x=>(x.offer.civic?validOffer(x.offer)&&!!requestForId(s,x.offer.site,x.template):x.offer.permanent?validOffer(x.offer):b.offers.some(o=>o.id===x.template&&o.tier===x.offer.tier)));
}
