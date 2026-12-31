import {population,worldPopulation,resident,improvements,societySite,societyDue,civicSite,civicPriority,civicGovernor,civicDemand,civicEventText,civicTotals,residentRelations,residentHistory,household,mapPopulation,personality,politicalGroups,politicalTensions,politicsSite,socialContact,canSocialTalk,discussionTopics,factions,storyBranches,storySite,storyChoicesAvailable,personalRequest,enduringRelations} from './society.js?v=0.8.4';
import {CENTRAL,cargoDefs,depotName,depotIds,stock,convoyAssignment,convoyReady,convoyQuote,marketQuote,availableBudget,automationDue,cargoRoom,cargoCapacity,routePlan,contractOffer,rescueCost} from './logistics.js?v=0.8.4';
import {industries,industryById,recipes,recipeById,workshopCost,recipeAvailable,recipeBudget,recipeTime,artisanCandidates,orderReady,orderEnd,industryReady,industryDue,industryAssignment,craftXP,craftRank} from './industry.js?v=0.8.4';
import {readyMissions,healingPlan,staffingPlan,collectibleSites,territoryOverview,gearBatchLimit} from './management.js?v=0.8.4';
import {professions,professionById,professionXP,professionProgress,professionPercent,mainProfession,missionProfession,missionCareerXP} from './professions.js?v=0.8.4';
import {TIERS,boardMissions,missionById,missionTeamLimit,specialAvailable,missionSources,permanentMissions,scoutMissionId,siteDiscovered,civicMissions} from './mission-generator.js?v=0.8.4';
import {chronicleCategories} from './objective-catalog.js?v=0.8.4';
import {chronicleMetrics} from './chronicle.js?v=0.8.4';
import {localities,microEvents,localityById,eventById,regionSites} from './exploration-data.js?v=0.8.4';
import {currentSite,siteProgress,eventPayout,eventChallenge} from './exploration.js?v=0.8.4';
import {ATTR,creatures,regions,missions,CONFIG,profiles,quests,upgrades,servantPowers} from './data.js?v=0.8.4';
import {fresh,migrate,validate,stats,level,capacity,busy,available,nowFor,chance,regionOpen,act,uid,unitStats,partyLimit,missionSlots,conquered,questValue,upgradeCost,intent,missionStatus,combatReadyParty} from './engine.js?v=0.8.4';
import {games,glyphs,dayKey,adjacentTraps,pipeGlyphs,neighbors,guardConflict} from './minigames.js?v=0.8.4';
import {anatomyDefaults,renderAnatomy} from '../oficina/anatomia.js';
import {load,save,loadProfile,loadLegacy,loadEndpoint,setEndpoint,setActive} from './storage.js?v=0.8.4';
import {api,startLogin,finishLogin,validEndpoint,fillEndpoints} from './sync.js?v=0.8.4';
import {rewardSummary} from './rewards.js?v=0.8.4';
import {rankCandidates,partyCost,eligibleParty,weakestParty,servantPower} from './party.js?v=0.8.4';
import {domainPaths,domainState,domainCost,tributeYield,domainDeveloped,DOMAIN_MAX} from './domains.js?v=0.8.4';
import {collectionStates,collectionLabels,speciesState,collectionStats,habitatOf,servantProgress} from './collection.js?v=0.8.4';
import {gridLayout} from './layout.js?v=0.8.4';
import {syncProfile,syncPresentation,cloudDirty} from './cloud-save.js?v=0.8.4';
import {programs,trainingSlots,trainingFor,trainingXP} from './training.js?v=0.8.4';
import {avatarStats,vitals,healthy,healCost,bond,resourceDefs,gear,gearSlots,itemById,actorFor} from './balance.js?v=0.8.4';
import {rituals,ritualQuote} from './rituals.js?v=0.8.4';
import {settlement,assignment,guardLimit,stockLimit,warehouseCost,defenseStrength,raidStrength,defenseCost,productionRate,siteResource,assaultChance,territoryDue} from './territory.js?v=0.8.4';
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const C=id=>creatures.find(c=>c.id===id),M=id=>missionById(state(),id),R=id=>regions.find(r=>r.id===id);
const tabs=[['world','🗺','Mundo'],['army','☠','Servos'],['missions','📜','Missões'],['games','✦','Rituais'],['base','🏰','Cripta'],['log','📖','Crônica']];
let record,tab='world',selected=new Set(),missionId='',locked=false,noticeTimer,syncError='',offlineReady=false,endpoint='',authError='';
let careerFilter='all',bulk=null,industrySite='',industryDialog=null;
let settlementAdvanced=false,residentLimit=12,showResidents=false;
let logModeL='community',logFrom=CENTRAL,logTo='',logKey='wood',logCount=5,logIds=new Set(),logSite='',logTradeCount=1,logMin=10,logMax=25,logKeep=0,logPriority=2;
let worldMode='encounters',armyMode='units',logMode='quests',baseMode='hub',missionRegion='all',missionKind='all',missionTier='all',missionSource='all',missionSite='',missionReturn='board',armySearch='',missionMode='board',choice=null;
let settlementId='',assaultTeam=new Set(),settlementFilter='all';
let ritualId='',ritualTarget='',ritualDonor='',ritualAttr='FOR';
let questCategory='all',questStatus='pending',questSearch='';
let fieldRegion='',armyFilter='all',domainId='',domainPath='',combatFx=null,trainingProgram='exercise',trainingActor='',syncing=false;
const state=()=>record.game;
const sandbox=new URLSearchParams(location.search).get('teste')==='1';
const isLocal=()=>['local','sandbox'].includes(record?.game.playerId);
const clock=()=>Date.now()+(record?.clockOffset||0);
const statusOf=(s,m)=>{const status=missionStatus(s,m,nowFor(s,clock()));return status==='open'&&!m.generated&&(m.chain||m.quarry||m.domain)&&!specialAvailable(s,m)?'locked':status;};
const teamLimit=(s,m)=>missionTeamLimit(s,m,partyLimit(s));
const txtTime=ms=>{let s=Math.max(0,Math.ceil(ms/1000));return [Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(x=>String(x).padStart(2,'0')).join(':')};
function notice(text){const n=$('#notice');n.textContent=text;n.style.display='block';clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>n.style.display='none',4000);}
const button=(label,action,id='',clazz='',disabled=false)=>'<button class="'+clazz+'" data-action="'+action+'" data-id="'+esc(id)+'" '+(disabled?'disabled':'')+'>'+esc(label)+'</button>';
const bar=(v,max)=>'<div class="bar"><i style="width:'+Math.max(0,Math.min(100,100*v/Math.max(1,max)))+'%"></i></div>';
const dur=m=>m.duration<3600?Math.round(m.duration/60)+' min':m.duration/3600+' h';
const fmt=n=>Number(n).toLocaleString('pt-BR');
const sprite=(id,cls='',zombie=false)=>'<canvas class="sprite '+cls+'" width="48" height="48" data-sprite="'+esc(id)+'" '+(zombie?'data-zombie="1"':'')+' aria-label="'+esc(C(id)?.name||'Necromante')+'"></canvas>';
const money=(g,d=0,xp=0)=>'<span class="reward">🪙 '+fmt(g)+(d?' · 💎 '+d:'')+(xp?' · XP '+xp:'')+'</span>';
let gridCols=2;
const catalog=(items,key)=>{
 const view=$('#view'),width=Math.max(0,view.clientWidth-12);
 gridCols=gridLayout(key,width).cols;
 return items;
};
// Keep the position of each screen during updates and when returning from details.
const scrollPositions=new Map();
let renderedScreen='';
const screenKey=s=>JSON.stringify([tab,
 tab==='world'?[worldMode,domainId,settlementId,s.region,s.battle?'battle':s.arcade.active?.field&&s.arcade.active.status==='playing'?'challenge-'+s.arcade.active.field.stage:'field']:
 tab==='army'?[armyMode,armyFilter,armySearch,careerFilter]:
 tab==='missions'?[missionMode,missionMode==='detail'?missionId:missionRegion,missionTier,missionSource,missionSite]:
 tab==='base'?[baseMode,industrySite,logModeL]:tab==='log'?[logMode,fieldRegion,questCategory,questStatus,questSearch]:tab==='games'?ritualId:'']);
const subnav=(action,choices,current)=>'<div class="subnav">'+choices.map(([id,label])=>button(label,action,id,id===current?'primary':'')).join('')+'</div>';
const empty=t=>'<div class="empty">'+esc(t)+'</div>';
const attrLabels={FOR:'Força',DES:'Destreza',CON:'Constituição',INT:'Inteligência',SAB:'Sabedoria',CAR:'Carisma'};
const missionIcons={'Geral':'📜','Reconhecimento':'◈','Coleta':'⛏','Apoio':'⚑','Investigação':'✦','Incursão':'⚔','Caçada':'☠','Contrato':'📖','Domínio':'⚑'};
const missionKindsUI=['all','Geral','Reconhecimento','Coleta','Apoio','Investigação','Incursão','Caçada','Contrato','Domínio'];
const unitFor=(s,id)=>s.units.find(u=>u.id===id);
const displayName=(s,id)=>id==='hero'?'Necromante':id?.startsWith('resident-work:')?'Artífices locais':(unitFor(s,id)?.nickname||C(unitFor(s,id)?.species)?.name||'Servo');
const unitArt=(s,id,cls='')=>sprite(id==='hero'?'hero':unitFor(s,id)?.species||'hero',cls,id!=='hero');
const unitAttrs=(s,id,m)=>{const st=id==='hero'?stats(s):unitStats(unitFor(s,id));return m?m.attr+' '+st[m.attr]+' · '+m.secondary+' '+st[m.secondary]:'ATQ '+st.FOR+' · CON '+st.CON;};
const resourceLabel=id=>id==='gold'?{id:'gold',icon:'🪙',name:'Ouro'}:resourceDefs.find(r=>r.id===id);
const resourceStrip=(values,includeZero=false)=>'<div class="resource-strip">'+Object.entries(values).filter(([k,n])=>resourceLabel(k)&&(includeZero||n>0)).map(([k,n])=>'<span title="'+esc(resourceLabel(k).name)+'">'+resourceLabel(k).icon+' <b>'+fmt(n)+'</b></span>').join('')+'</div>';
const vitalBar=(n,max)=>'<span class="bar"><i style="width:'+Math.max(0,Math.min(100,100*n/Math.max(1,max)))+'%"></i></span>';
const vitalStrip=(s,id)=>{const v=vitals(s,id);return '<span class="vital-strip"><span title="Pontos de vida" class="vital-pv">♥ '+v.hp+'/'+v.hpMax+vitalBar(v.hp,v.hpMax)+'</span><span title="Essência" class="vital-mana">✦ '+v.essence+'/'+v.essenceMax+vitalBar(v.essence,v.essenceMax)+'</span></span>';};
const actorAction=(label,action,id,actor,cls='',disabled=false)=>'<button class="'+cls+'" data-action="'+action+'" data-id="'+esc(id)+'" data-actor="'+esc(actor)+'" '+(disabled?'disabled':'')+'>'+esc(label)+'</button>';
function healPanel(s,id){
 const v=vitals(s,id),can= !busy(s,id)||['guard','worker'].includes(assignment(s,id)?.role);
 const hp=healCost(s,id,'hp'),mp=healCost(s,id,'essence');
 return '<div class="tile recovery-panel">'+vitalStrip(s,id)+'<div class="card-actions">'+actorAction(hp?'♥ Curar · '+hp+' 🪙':'♥ Vida plena','heal','hp',id,'primary',!can||!hp||s.gold<hp)+actorAction(mp?'✦ Restaurar · '+mp+' 🪙':'✦ Essência plena','heal','essence',id,'',!can||!mp||s.gold<mp)+'</div>'+(id==='hero'&&v.hp===0&&s.gold<hp?button('Auxílio emergencial','emergency','','danger',!can||!!s.emergencyAt&&nowFor(s,clock())<s.emergencyAt+8*3600000):'')+'</div>';
}
const gearBonus=i=>Object.entries(i.bonus).map(([k,n])=>k+' +'+n).join(' · ');
function equipmentPanel(s,id){
 const a=actorFor(s,id),can=!busy(s,id)||['guard','worker'].includes(assignment(s,id)?.role);
 return '<h3>Equipamentos</h3><div class="equipment-slots">'+Object.entries(gearSlots).map(([slot,label])=>{const i=itemById(a?.equipment?.[slot]);return '<div class="tile"><small>'+label+'</small><strong>'+(i?i.icon+' '+esc(i.name):'Vazio')+'</strong>'+(i?'<small>'+gearBonus(i)+'</small>'+actorAction('Retirar','unequipGear',slot,id,'',!can):'')+'</div>';}).join('')+'</div><h3>Inventário</h3><div class="equipment-items">'+(gear.filter(i=>s.inventory[i.id]>0).map(i=>'<article class="tile"><strong>'+i.icon+' '+esc(i.name)+' ×'+s.inventory[i.id]+'</strong><small>'+gearBonus(i)+'</small>'+actorAction('Equipar','equipGear',i.id,id,'primary',!can)+'</article>').join('')||empty('Compre ou fabrique equipamentos na Cripta > Arsenal.'))+'</div>';
}
function openHero(s){const base=avatarStats(s),p=stats(s);detailDialog('Ficha do Necromante','<div class="species-sheet">'+sprite('hero','collection-sprite')+'<div><h3>'+esc(s.name)+'</h3><small>Nível necromântico '+level(s)+' · atributos importados do Avatar Upgrade</small></div></div><div class="attrs">'+ATTR.map(k=>'<div><small>'+k+'</small><strong>'+p[k]+'</strong><small>Avatar '+base[k]+'</small></div>').join('')+'</div>'+healPanel(s,'hero')+equipmentPanel(s,'hero'));}
const siteTile=(s,site)=>{const d=settlement(s,site.id);return '<button class="settlement-card theme-'+R(site.region).palette+'" data-action="settlementDetail" data-id="'+esc(site.id)+'"><span>'+site.icon+'</span><div><strong>'+esc(site.name)+'</strong><small>'+esc(R(site.region).name)+' · '+(d.owned?'Dominado · Administrar':d.assault?(nowFor(s,clock())>=d.assault.end?'Assalto concluído · Ver resultado':'Assalto em curso'):'Independente')+'</small><small>'+ (d.owned?'🏰 '+d.guards.length+'/'+guardLimit(d)+' · ⚒ '+d.workers.length:'🪙 '+d.stock.gold+' · '+resourceLabel(siteResource(site.id)).icon+' '+d.stock[siteResource(site.id)])+'</small></div><span>›</span></button>';};
function territoryDashboard(s){
 const v=territoryOverview(s),count=collectibleSites(s).length;
 if(!v.sites)return '';
 return '<section class="tile bulk-dashboard"><div class="row between"><h3>Administração da rede</h3>'+button('🪙 Recolher todos ('+count+')','settlementCollectAll','','primary',!count)+'</div><div class="bulk-metrics"><span><b>'+v.workers+'</b> trabalhadores</span><span><b>'+v.guards+'</b> defensores</span><span><b>'+v.risk+'</b> sob risco</span><span><b>'+v.full+'</b> depósitos cheios</span></div><small>Cofres disponíveis</small>'+resourceStrip(v.stock,true)+'<small>Produção estimada por hora (enquanto houver espaço)</small>'+resourceStrip({gold:Math.round(v.goldRate*100)/100,...Object.fromEntries(Object.entries(v.rates).map(([k,x])=>[k,Math.round(x*100)/100]))},true)+'</section>';
}
const afford=(s,c)=>s.gold>=c.gold&&s.resources.wood>=c.wood&&s.resources.stone>=c.stone;
const socialHour=h=>new Date(h*3600000).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
function communityResidents(s,site){
 const hour=s.society.lastHour,n=population(site.id),c=civicSite(s,site.id),demand=civicDemand(site.id),governor=civicGovernor(site.id,hour),story=storySite(s,site.id);
 return '<section class="tile"><div class="row between"><h3>👥 '+fmt(n)+' habitantes</h3>'+button(showResidents?'Recolher':'Conhecer moradores','societyResidents')+'</div><div class="bulk-metrics"><span><b>'+c.morale+'%</b> bem-estar</span><span><b>'+Math.floor(c.provisions/demand)+' h</b> provisões</span><span><b>'+fmt(c.cooperation)+'</b> cooperações</span><span><b>'+fmt(c.conflict)+'</b> conflitos</span></div><small>Prioridade local: <b>'+esc(civicPriority(s,site.id))+'</b> · regente: '+esc(governor.name)+' ('+esc(governor.orientation)+')'+'</small>'+(c.last.length?'<small class="community-note">'+esc(civicEventText(site.id,c.last[0]))+'</small>':'<small>As primeiras histórias aparecem após uma hora simulada.</small>')+'<div class="bulk-actions">'+button('Histórico local','societyHistory',site.id)+button('Facções e reputação','societyPolitics',site.id)+button('Exportar população','societyExport',site.id)+(story?button(story.phase==='resolved'?'✓ Acordo local':'📜 História pessoal','societyPolitics',site.id,story.phase==='resolved'?'':'primary'):'')+'</div>'+(showResidents?'<div class="resident-grid">'+Array.from({length:Math.min(n,residentLimit)},(_,i)=>{const r=resident(site.id,i,hour);return button(r.name+' · '+r.role,'residentDetail',JSON.stringify([site.id,i]),'resident-card');}).join('')+'</div>'+ (residentLimit<n?button('Ver mais moradores','societyMore'):''):'')+'</section>';
}
function storyCard(s,site,index=null){
 const t=storySite(s,site);if(!t||index!==null&&t.issuer!==index)return '';
 const now=nowFor(s,clock()),branch=storyBranches.find(x=>x.id===t.branch),offer=personalRequest(s,site),m=offer&&M('civic:'+site+':'+offer.hour+':'+offer.kind+':'+offer.issuer);
 const options=storyChoicesAvailable(s,site,now)?'<div class="politics-grid">'+storyBranches.map(b=>'<article class="tile"><strong>'+esc(b.name)+'</strong><small>'+esc(b.description)+'</small>'+button('Propor acordo','societyStory',JSON.stringify([site,b.id]),'primary')+'</article>').join('')+'</div>':'';
 return '<section class="tile"><h3>📜 História pessoal</h3><small>'+esc(resident(site,t.issuer).name)+' · '+(t.phase==='resolved'?'Acordo firmado':t.phase==='task'?'Contrato proposto':'Convite para um acordo')+'</small>'+(branch?'<strong>'+esc(branch.name)+'</strong><small>'+esc(branch.description)+'</small>':'')+(m&&statusOf(s,m)==='open'?button('Enviar expedição','civicMissionOpen',m.id,'primary'):m&&statusOf(s,m)==='active'?'<small>Expedição em andamento.</small>':'')+options+(!options&&t.phase!=='resolved'&&(!m||statusOf(s,m)==='done')?'<small>Recupere confiança (8) ou aguarde a próxima oportunidade.</small>':'')+'<small>'+t.attempts+' proposta(s) · '+t.history.map(e=>({invited:'convite',chosen:'proposta',resolved:'acordo',partial:'parcial',failed:'fracasso'})[e[1]]).join(' → ')+'</small></section>';
}
function openResident(s,site,i){
 const r=resident(site,i,s.society.lastHour);if(!r)return;
 const trait=personality(site,i),contact=socialContact(s,site,i),home=household(site,Math.floor(i/4),s.society.lastHour),other=resident(site,r.partner,s.society.lastHour),relations=residentRelations(s,site,i),history=residentHistory(s,site,i),bonds=enduringRelations(s,site,i);
 const person=j=>resident(site,j,s.society.lastHour);
 const link=j=>button(person(j).name,'residentDetail',JSON.stringify([site,j]),'resident-card');
 detailDialog(r.name,'<section class="tile"><strong>'+esc(r.role)+'</strong><small>'+esc(trait.temperament)+' · '+esc(factions[trait.group].name)+'</small><small>Valor: '+esc(trait.value)+' · Ambição: '+esc(trait.ambition)+'</small><small>'+esc(trait.belief)+' · Reputação '+contact.score+'</small><small>'+esc(localityById(site).name)+' · '+esc(r.anchor)+'</small><small>Encontro da hora: '+esc(other.name)+' · '+esc(r.activity)+'</small></section><h3>Conversar</h3><small>Escolha um assunto. Até 3 conversas por dia por local; cada pessoa uma vez por dia.</small><div class="resident-grid">'+discussionTopics.map((topic,j)=>button(topic,'societyTalk',JSON.stringify([site,i,j]),'',!canSocialTalk(s,site,i,nowFor(s,clock())))).join('')+'</div>'+storyCard(s,site,i)+'<h3>Núcleo de moradia</h3><small>'+(home.producing?'Em turno de produção de provisões':'Em outro turno de atividade')+'</small><div class="resident-grid">'+home.members.filter(j=>j!==i).map(link).join('')+'</div><h3>Relações · '+relations.length+'</h3><small>Memória das últimas 336 horas de calendário, somente encontros efetivamente simulados.</small><div class="resident-grid">'+(relations.slice(0,12).map(x=>'<button class="resident-card" data-action="residentDetail" data-id="'+esc(JSON.stringify([site,x.index]))+'"><strong>'+esc(person(x.index).name)+'</strong><small>'+esc(x.label)+' · '+x.meetings+' encontros · '+(x.score>0?'+':'')+x.score+'</small></button>').join('')||empty('Ainda não há encontros registrados.'))+'</div><h3>Laços duradouros</h3>'+(bonds.map(x=>'<div class="tile">'+link(x.index)+'<small>'+esc(x.label)+' · '+x.meetings+' encontros registrados · saldo '+x.score+'</small></div>').join('')||empty('Nenhum vínculo marcante registrado.'))+'<h3>Encontros recentes</h3>'+(history.map(x=>'<small class="community-note">'+esc(socialHour(x.hour)+' · '+person(x.partner).name+' · '+x.activity)+' '+(x.delta>0?'+'+x.delta:x.delta)+'</small>').join('')||empty('Aguardando a próxima hora.'))+'<small>ID: '+esc(r.id)+'</small>');
}
function openSocietyHistory(s,site){
 const c=civicSite(s,site);detailDialog('História · '+localityById(site).name,'<div class="bulk-metrics"><span><b>'+fmt(c.hours)+'</b> horas</span><span><b>'+fmt(c.events)+'</b> eventos</span><span><b>'+fmt(c.produced)+'</b> provisões produzidas</span><span><b>'+fmt(c.consumed)+'</b> consumidas</span><span><b>'+fmt(c.aidIn)+'</b> recebidas</span><span><b>'+fmt(c.aidOut)+'</b> cedidas</span></div><h3>Últimas ocorrências</h3>'+(c.last.map(e=>'<div class="tile"><small>'+esc(socialHour(e[0]))+'</small><strong>'+esc(civicEventText(site,e))+'</strong>'+[e[2],e[3]].filter(i=>i>=0).map(i=>button(resident(site,i,e[0]).name,'residentDetail',JSON.stringify([site,i]))).join('')+'</div>').join('')||empty('Ainda não há ocorrências.'))+'<small>Provisões civis pertencem à comunidade; não são recursos da Cripta.</small>');
}
function openSocietyPolitics(s,site){
 const p=politicsSite(s,site),pairs=politicalTensions(s,site),requests=civicMissions(s,nowFor(s,clock())).filter(m=>m.site===site);
 detailDialog('Facções · '+localityById(site).name,'<div class="bulk-metrics"><span><b>'+p.completed+'</b> pedidos atendidos</span><span><b>'+p.failed+'</b> não completos</span></div><div class="politics-grid">'+politicalGroups(s,site).map(f=>'<article class="tile"><strong>'+esc(f.name)+'</strong><small>'+f.members+' membros · '+esc(f.value)+'</small><small>Influência '+f.influence+'%</small>'+bar(f.influence,100)+'<small>Reputação '+(f.renown>0?'+':'')+f.renown+'</small></article>').join('')+'</div><h3>Relações entre grupos</h3>'+pairs.slice(0,3).map(r=>'<small class="community-note">'+esc(r.a+' × '+r.b)+' · '+(r.score>0?'Tensão '+r.score:r.score<0?'Cooperação '+(-r.score):'Neutro')+'</small>').join('')+storyCard(s,site)+'<h3>Pedidos comunitários</h3>'+(requests.map(m=>button(m.name,'civicMissionOpen',m.id,'primary')).join('')||empty('Nenhum pedido aberto.'))+'<small>Organizações procedurais desta partida, não facções canônicas da Carcaça.</small>');
}
function settlementCommunity(s,site,d){
 const x=societySite(s,site.id),c=defenseCost(d),w=warehouseCost(d),o=s.industry.orders[site.id],ledger=s.logistics.ledger[site.id]||{};
 const build=(icon,name,desc,cost,action,id,done=false)=>'<article class="tile community-build"><strong>'+icon+' '+esc(name)+'</strong><small>'+esc(desc)+'</small>'+(done?'<small class="community-built">✓ Instalada</small>':resourceStrip(cost,true)+button('Construir',action,id,'primary',!afford(s,cost)))+'</article>';
 return '<section class="tile"><div class="row between"><h3>Vida do assentamento</h3>'+button(x.paused?'Retomar gestão':'Pausar gestão','societyPause',site.id)+'</div><div class="bulk-metrics"><span><b>'+fmt(d.stock.gold)+' 🪙</b> cofre local</span><span><b>'+fmt(productionRate(s,site.id,d))+'/h</b> materiais</span><span><b>'+defenseStrength(s,d)+'</b> defesa</span><span><b>'+fmt(ledger.produced||0)+'</b> produzidos</span></div><small>'+ (x.paused?'Gestão autônoma pausada':'Gestão autônoma ativa · gastos operacionais saem do cofre local')+'</small>'+(d.lastRaid?'<small>'+ (d.lastRaid.won?'✓ Última incursão repelida':'⚠ Última incursão saqueou o cofre')+'</small>':'')+'<small>Próxima incursão: <b data-settlement-timer="'+d.nextRaid+'">'+txtTime(d.nextRaid-nowFor(s,clock()))+'</b></small></section>'+communityResidents(s,site)+'<h3>Melhorias do assentamento</h3><div class="industry-grid">'+improvements.map(b=>build(b.icon,b.name,b.desc,b.cost,'societyBuild',JSON.stringify([site.id,b.id]),x.builds[b.id])).join('')+build('⚒','Oficina','Artífices locais refinam insumos automaticamente.',workshopCost,'industryBuild',site.id,s.industry.workshops[site.id])+build('▣','Armazém · Nv. '+(d.warehouse||0),'Amplia os depósitos e a capacidade de produção.',w,'settlementWarehouse',site.id,(d.warehouse||0)>=10)+build('🏰','Fortificação · Nv. '+d.defense,'Reforça a defesa e amplia a guarnição.',c,'settlementUpgrade',site.id,d.defense>=10)+'</div><section class="tile"><h3>Atividade recente</h3>'+(o?'<small>⚒ '+esc(recipeById(o.recipe)?.name||'Oficina')+' · '+o.count+' unidades em produção</small>':'')+(x.last.length?x.last.map(m=>'<small class="community-note">'+esc(m)+'</small>').join(''): '<small>Aguardando as próximas decisões locais.</small>')+'</section>';
}
function settlementView(s,nav){
 const owned=Object.entries(s.settlements).filter(([id,d])=>d.owned).length;
 const head='<div class="section-head"><div><h2>Assentamentos</h2><small>'+owned+'/'+localities.length+' dominados · cofres, produção e defesa</small></div></div>'+nav;
 const site=localityById(settlementId);
 if(!site){const sites=localities.filter(x=>regionOpen(s,x.region)).filter(x=>settlementFilter==='all'||(settlementFilter==='owned'?settlement(s,x.id).owned:!!settlement(s,x.id).assault)).sort((a,b)=>Number(settlement(s,b.id).owned)-Number(settlement(s,a.id).owned)||Number(settlement(s,b.id).assault!==null)-Number(settlement(s,a.id).assault!==null)||R(a.region).index-R(b.region).index);return head+territoryDashboard(s)+subnav('settlementFilter',[['all','Todos'],['owned','Meus assentamentos '+owned],['assaults','Assaltos '+Object.values(s.settlements).filter(d=>d.assault).length]],settlementFilter)+'<div class="settlement-grid">'+(sites.map(x=>siteTile(s,x)).join('')||empty(settlementFilter==='owned'?'Nenhum assentamento conquistado. Vença um assalto e clique em Ver resultado.':'Nenhum assalto em curso.'))+'</div>';}
 const d=settlement(s,site.id),now=nowFor(s,clock()),r=R(site.region),cost=defenseCost(d);
 const title='<div class="domain-hero theme-'+r.palette+'"><div class="mission-title"><span class="region-icon">'+site.icon+'</span><div><small>'+esc(r.name)+' · Patamar '+(r.rank+1)+'</small><h2>'+esc(site.name)+'</h2></div>'+button('Voltar','settlementBack')+'</div><small>'+(d.owned?'⚑ Sob seu domínio':'Assentamento independente')+'</small>'+button('📜 Missões do local','localMissionCatalog',site.id,'site-missions-link')+'</div>';
 const vault='<section class="tile"><div class="row between"><h3>🪙 Cofre e depósitos</h3><small>'+ (d.owned?'Limite '+fmt(Math.round(stockLimit(s,d)*5))+' ouro · '+fmt(Math.round(stockLimit(s,d)))+' por material':'Saque possível')+'</small></div>'+resourceStrip(d.stock,true)+(d.owned?button('Recolher recursos','settlementCollect',site.id,'primary',!Object.values(d.stock).some(n=>n>0)):'')+'</section>';
 if(!d.owned){
  const ids=eligibleParty(s,[...assaultTeam],true).filter(id=>id!=='hero'||s.region===site.region),pct=ids.length?Math.round(100*assaultChance(s,site.id,ids)):0;
  const slots=Array.from({length:partyLimit(s)},(_,i)=>{const id=ids[i];return id?'<button class="team-slot filled" data-action="assaultRemove" data-id="'+esc(id)+'">'+unitArt(s,id,'slot-sprite')+'<strong>'+esc(displayName(s,id))+'</strong><small>Retirar</small></button>':'<button class="team-slot vacant" data-action="assaultPick" data-id="'+site.id+'"><span>+</span><small>Participante</small></button>';}).join('');
  const panel=d.assault?'<section class="tile"><h3>⚔ Assalto em curso</h3><small>Equipe: '+d.assault.ids.map(id=>esc(displayName(s,id))).join(' · ')+'</small><strong data-settlement-timer="'+d.assault.end+'">'+txtTime(d.assault.end-now)+'</strong>'+button('Ver resultado','settlementClaim',site.id,'primary',now<d.assault.end)+'</section>':'<section class="tile"><h3>⚔ Preparar assalto</h3><div class="team-slots" style="--slots:'+partyLimit(s)+'">'+slots+'</div><small>FOR / DES · Chance estimada '+pct+'% · '+Math.round((300+r.rank*360)/60)+' min</small>'+weakestButton(s,'assault',now<d.cooldown)+button(now<d.cooldown?'Aguarde '+txtTime(d.cooldown-now):'Enviar equipe','settlementAttack',site.id,'primary',!ids.length||now<d.cooldown)+(s.region!==site.region?'<small>Viaje à região para participar com o necromante.</small>':'')+'</section>';
  return head+title+communityResidents(s,site)+'<div class="territory-layout">'+vault+panel+'</div>';
 }
 const roster=(ids,role)=>ids.map(id=>'<div class="territory-member">'+unitArt(s,id,'active-sprite')+'<div><strong>'+esc(displayName(s,id))+'</strong>'+careerMini(unitFor(s,id),role==='guard'?'guard':'producer')+vitalStrip(s,id)+'</div>'+actorAction('Retirar','settlementRelease',site.id,id)+'</div>').join('');
 const guards='<section class="tile"><div class="row between"><h3>🏰 Guarnição</h3><small>'+d.guards.length+'/'+guardLimit(d)+' vagas</small></div><div class="row between"><strong>Defesa '+defenseStrength(s,d)+'</strong><small>Próximo ataque: força '+raidStrength(site.id)+'</small></div>'+bar(defenseStrength(s,d),raidStrength(site.id))+'<small>Próxima incursão: <b data-settlement-timer="'+d.nextRaid+'">'+txtTime(d.nextRaid-now)+'</b></small><small>+2 XP Sentinela por hora saudável de guarda</small>'+(d.lastRaid?'<div class="raid-result '+(d.lastRaid.won?'won':'lost')+'">'+(d.lastRaid.won?'✓ Incursão repelida.':'⚠ Incursão saqueou o cofre.')+' · '+d.lastRaid.defense+'/'+d.lastRaid.strength+(d.lastRaid.won?'':resourceStrip(d.lastRaid.lost))+'</div>':'')+roster(d.guards,'guard')+'<div class="bulk-actions">'+button('+ Lotar defensor','guardPick',site.id,'',d.guards.length>=guardLimit(d))+button('Lotar em grupo','bulkGuard',site.id,'primary',d.guards.length>=guardLimit(d))+button('Retirar todos','bulkReleaseGuard',site.id,'',!d.guards.length)+'</div>'+'<small>Fortificação '+d.defense+'/10 · +2 vagas por nível</small>'+resourceStrip(cost,true)+button('Melhorar fortificação','settlementUpgrade',site.id,'',d.defense>=10||s.gold<cost.gold||s.resources.wood<cost.wood||s.resources.stone<cost.stone)+'</section>';
 const workers='<section class="tile"><div class="row between"><h3>⚒ Produção</h3><small>'+d.workers.length+' trabalhadores</small></div><small>'+resourceLabel(siteResource(site.id)).icon+' '+fmt(productionRate(s,site.id,d))+'/h · 🪙 '+fmt(productionRate(s,site.id,d)*2)+'/h · +3 XP Artífice por hora produtiva</small>'+roster(d.workers,'worker')+'<div class="bulk-actions">'+button('+ Lotar trabalhador','workerPick',site.id)+button('Lotar em grupo','bulkWorker',site.id,'primary')+button('Retirar todos','bulkReleaseWorker',site.id,'',!d.workers.length)+'</div>'+'</section>';
 return head+title+settlementCommunity(s,site,d)+button(settlementAdvanced?'Fechar gestão manual':'⚙ Gestão manual (opcional)','settlementAdvanced')+(settlementAdvanced?button('⚒ Oficina do assentamento','industryOpen',site.id)+button('🚚 Estoque e comércio','logisticsSiteOpen',site.id)+'<div class="territory-layout">'+vault+guards+workers+'</div>':'');
}
function picker(hero=false,m=null){
 const s=state(),ids=hero?eligibleParty(s,[...selected],true,teamLimit(s,m)):s.combatParty,count=hero?teamLimit(s,m):partyLimit(s),cost=partyCost(s,ids),ready=hero?ids:combatReadyParty(s);
 const slots=Array.from({length:count},(_,i)=>{const id=ids[i],unavailable=id&&!ready.includes(id);return id?
 '<button class="team-slot filled '+(unavailable?'unavailable':'')+'" data-action="partySlot" data-id="'+esc(id)+'" aria-label="Alterar '+esc(displayName(s,id))+'">'+unitArt(s,id,'slot-sprite')+'<strong>'+esc(displayName(s,id))+'</strong><small>'+ (unavailable?(busy(s,id)?'Ocupado · mantido':'Incapacitado'):esc(unitAttrs(s,id,m)))+'</small><span class="slot-edit" aria-hidden="true">↺</span></button>':
 '<button class="team-slot vacant" data-action="partySlot" data-id="" aria-label="Adicionar participante '+(i+1)+'"><span aria-hidden="true">+</span><small>'+ (hero?'Adiciona':'Servo')+'</small></button>';}).join('');
 return '<section class="party squad-panel"><div class="row between"><h3>'+ (hero?'Equipe da missão':'Equipe de combate · fixa')+'</h3><small>'+ids.length+'/'+count+(ready.length<ids.length?' · '+ready.length+' livres':'')+'</small></div><div class="team-slots" style="--slots:'+count+'">'+slots+'</div>'+weakestButton(s,hero?'mission':'battle')+'</section>';
}
// A revisão confirma os participantes exatos, antes de alocá-los por tempo ou substituir a formação.
const weakestLabel=mode=>mode==='battle'?'Selecionar os mais fracos':'Enviar os mais fracos';
const weakestButton=(s,mode,disabled=false)=>button(weakestLabel(mode),'weakestReview',mode,'weakest-button',disabled||!s.units.some(u=>!busy(s,u.id)&&healthy(s,u.id)));
function reviewWeakest(mode){
 const s=state(),m=mode==='mission'?M(missionId):null,ids=weakestParty(s,teamLimit(s,m)),site=mode==='assault'?localityById(settlementId):null;
 if(!ids.length){notice('Nenhum servo livre e saudável.');return;}
 if(mode==='mission'&&(!m||statusOf(s,m)!=='open')){notice('Missão indisponível.');return;}
 if(mode==='assault'&&(!site||settlement(s,site.id).owned||settlement(s,site.id).assault||nowFor(s,clock())<settlement(s,site.id).cooldown)){notice('Assalto indisponível.');return;}
 if(!['mission','assault','battle'].includes(mode))return;
 const target=m?.id||site?.id||'',pct=m?Math.round(chance(s,m,ids)*100):site?Math.round(assaultChance(s,site.id,ids)*100):null;
 const duration=m?dur(m):site?Math.round((300+R(site.region).rank*360)/60)+' min':null;
 const dlg=document.createElement('dialog');dlg.className='creature-dialog collection-dialog weakest-review';dlg.setAttribute('aria-label',weakestLabel(mode));
 const roster=ids.map(id=>'<div class="weakest-card">'+unitArt(s,id,'weakest-sprite')+'<div class="weakest-info"><div class="weakest-name"><strong>'+esc(displayName(s,id))+'</strong><small>Poder '+fmt(servantPower(unitFor(s,id)))+'</small></div>'+vitalStrip(s,id)+'</div></div>').join('');
 dlg.innerHTML='<div class="choice-head"><div><h2>'+weakestLabel(mode)+'</h2><small>'+esc(m?.name||site?.name||'Formação fixa de combate')+'</small></div>'+button('Cancelar','closeInspect')+'</div><small class="weakest-summary">'+ids.length+' servos livres · menor poder · sem necromante. Substitui a equipe atual.</small><div class="weakest-roster">'+roster+'</div><div class="weakest-footer">'+(pct!==null?'<div class="weakest-probability"><div class="row between"><strong>Chance '+pct+'%</strong><small>◷ '+duration+'</small></div>'+bar(pct,100)+'</div>':'')+button(mode==='battle'?'Salvar formação':'Confirmar envio','weakestConfirm','','primary weakest-confirm')+'</div>';
 dlg.dataset.mode=mode;dlg.dataset.target=target;dlg.dataset.ids=JSON.stringify(ids);
 document.body.append(dlg);dlg.addEventListener('close',()=>dlg.remove(),{once:true});renderSprites();dlg.showModal();
}
const choiceIds=(s,mode)=>mode==='battle'?s.combatParty:mode==='mission'?eligibleParty(s,[...selected],true,teamLimit(s,M(missionId))):mode==='assault'?eligibleParty(s,[...assaultTeam],true):[];
function openChoice(context){
 const dlg=document.createElement('dialog');
 dlg.className='selection-dialog';dlg.setAttribute('aria-labelledby','choice-title');
 choice={...context,dlg};
 document.body.append(dlg);
 dlg.addEventListener('close',()=>{dlg.remove();if(choice?.dlg===dlg)choice=null;},{once:true});
 renderChoice();dlg.showModal();
}
function renderChoice(){
 const ctx=choice;if(!ctx)return;const s=state();let title='',hint='',cards=[];const scroll=ctx.dlg.querySelector('.choice-grid')?.scrollTop||0;
 if(ctx.mode==='region'){
  title='Escolha uma região';hint='Filtrar as missões do mundo';
  const options=[{id:'all',name:'Todas as regiões',icon:'🗺',palette:'osso'},...regions.filter(r=>regionOpen(s,r.id))];
  cards=options.map(r=>'<button class="choose-region theme-'+r.palette+' '+(missionRegion===r.id?'chosen':'')+'" data-action="chooseRegion" data-id="'+esc(r.id)+'"><span class="region-icon">'+r.icon+'</span><strong>'+esc(r.name)+'</strong></button>');
 }else{
  const m=ctx.mode==='mission'?M(missionId):null,g=ctx.mode==='ritual'?games.find(x=>x.id===ctx.gameId):null,t=ctx.mode==='training'?programs.find(x=>x.id===trainingProgram):null;
  title=t?'Escolha o servo em treinamento':ctx.mode==='ritual'?'Quem realizará o ritual?':ctx.replace?'Alterar participante':'Escolha um participante';
  hint=t?t.name+' · '+t.attr+' / '+t.secondary:m?m.name+' · '+attrLabels[m.attr]+' / '+attrLabels[m.secondary]:g?g.name+' · '+attrLabels[g.attr]:ctx.mode==='guard'?'Guarnição · CON / FOR':ctx.mode==='worker'?'Produção · trabalhadores livres':ctx.mode==='assault'?'Assalto · FOR / DES':'Equipe fixa · servos ocupados retornam quando livres';
  const ids=choiceIds(s,ctx.mode);
  const candidates=rankCandidates(s,{mission:m,game:g,training:t,selected:ids,replace:ctx.replace,mode:ctx.mode,siteId:ctx.siteId}).filter(u=>ctx.mode!=='assault'||u.id!=='hero'||s.region===localityById(ctx.siteId)?.region);
  cards=candidates.map(u=>{
   const relevant=u.attrs;
   const role=u.id==='hero'?'Avatar Upgrade':profiles[u.role]?.name||'Servo';
   return '<button class="candidate '+(u.badge==='Recomendado'?'recommended':'')+'" data-action="chooseActor" data-id="'+esc(u.id)+'"><span class="candidate-art">'+sprite(u.species,'candidate-sprite',u.id!=='hero')+'</span><span class="candidate-info"><span class="candidate-top">'+(u.badge?'<span class="candidate-badge">'+esc(u.badge)+'</span>':'')+'</span><strong>'+esc(u.name)+'</strong><small>'+esc(role)+(u.id==='hero'?'':' · Vínculo '+Math.round(100*bond(s,unitFor(s,u.id)))+'%')+(u.occupied?' · Ocupado':'')+'</small>'+careerMini(unitFor(s,u.id),u.profession)+'<span class="candidate-attrs">'+relevant.map(k=>'<span>'+k+' <b>'+u.stats[k]+'</b></span>').join('')+'</span>'+vitalStrip(s,u.id)+(t?'<span class="candidate-chance">+'+trainingXP(t,u.stats)+' XP</span>':u.chance!==null?'<span class="candidate-chance">Equipe: '+u.chance+'%</span>':'')+'</span></button>';
  });
 }
 ctx.dlg.innerHTML='<div class="choice-head"><div><h2 id="choice-title">'+esc(title)+'</h2><small>'+esc(hint)+' · '+cards.length+' opções</small></div>'+button('Fechar','closeChoice')+'</div>'+(['battle','mission','assault'].includes(ctx.mode)?weakestButton(s,ctx.mode):'')+'<div class="choice-grid '+(ctx.mode==='region'?'choice-regions':'')+'">'+(cards.join('')||empty('Nenhum participante disponível para esta vaga.'))+'</div>'+(ctx.replace?button('Retirar da equipe','removeActor',ctx.replace,'danger choice-remove'):'');
 ctx.dlg.querySelector('.choice-grid').scrollTop=scroll;
 renderSprites();
}
const spriteCache=new Map();
function paintSprite(canvas,anatomy){
 if(canvas.dataset.painted)return;
 const key=JSON.stringify(anatomy);let bitmap=spriteCache.get(key);
 if(!bitmap){bitmap=document.createElement('canvas');renderAnatomy(bitmap,anatomy);spriteCache.set(key,bitmap);}
 canvas.width=bitmap.width;canvas.height=bitmap.height;const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=false;ctx.drawImage(bitmap,0,0);canvas.dataset.painted='1';
}
function renderSprites(){for(const canvas of document.querySelectorAll('canvas[data-npc]')){const site=localities.find(x=>x.npc.id===canvas.dataset.npc);if(site){const a=anatomyDefaults(site.npc.anatomy);a.seed=site.npc.id;const code=[...site.npc.id].reduce((n,c)=>(n*31+c.charCodeAt(0))>>>0,0);
 if(site.npc.anatomy==='humanoide'){a.palette=['cobre','jade','areia','cinza','sepulcro','gelo','ocre','noite','marfim'][code%9];a.armor=['cloth','none','plates','runes'][Math.floor(code/9)%4];a.pattern=['none','stripes','scars','spots'][Math.floor(code/36)%4];if(/shadow fey|fada|gnom/i.test(site.npc.role))a.crest='ears';if(/orc/i.test(site.npc.role))a.palette='musgo';}
 paintSprite(canvas,a);}}for(const canvas of document.querySelectorAll('canvas[data-sprite]')){const id=canvas.dataset.sprite,c=C(id),a=anatomyDefaults(c?.anatomy||'liche'),r=c?.region?R(c.region):R(state().region);a.seed=id;a.palette=canvas.dataset.zombie?'musgo':c?(c.profile==='arcano'?'sepulcro':c.profile==='veneno'?'veneno':r?.palette||a.palette):'sepulcro';if(c?.race){a.armor=c.profile==='tanque'?'plates':c.profile==='arcano'?'runes':'cloth';if(['Elfo','Goblin','Orc'].includes(c.race))a.crest='ears';if(c.race==='Hobbit')a.scale=78;if(c.race==='Anão')a.scale=88;if(c.race==='Orc')a.scale=110;if(!canvas.dataset.zombie)a.palette=c.race==='Orc'||c.race==='Goblin'?'musgo':c.race==='Elfo'?'jade':c.race==='Hobbit'?'areia':'cobre';}if(canvas.dataset.zombie)a.eyes='glow';if(!c)a.armor='cloth';paintSprite(canvas,a);}}
const heroMoves=[
 ['attack','⚔','Golpear','Dano físico','Livre'],
 ['spell','✦','Feitiço','Dano arcano','1 essência'],
 ['guard','⛨','Defender','Reduz o dano recebido','Livre'],
 ['curse','☾','Maldição','Enfraquece o inimigo','2 essência'],
 ['drain','♥','Drenar','Dano arcano e cura','2 essência'],
 ['command','☠','Comandar','Ataque coordenado','Livre']
];
const moveCard=(id,icon,title,description,cost,disabled=false,primary=false)=>'<button class="combat-move '+(primary?'primary':'')+'" data-action="strike" data-id="'+id+'" '+(disabled?'disabled':'')+'><span class="move-icon">'+icon+'</span><span class="move-copy"><strong>'+esc(title)+'</strong><small>'+esc(description)+'</small><span>'+esc(cost)+'</span></span></button>';
function battleMoves(s,b){
 const main=heroMoves.map(([id,icon,title,desc,cost])=>moveCard(id,icon,title,desc,cost,id==='spell'&&!b.mana||['curse','drain'].includes(id)&&b.mana<2||id==='command'&&!b.unitIds.some(id=>healthy(s,id)),id==='attack'));
 const servos=b.unitIds.map(id=>{const u=unitFor(s,id),c=C(u?.species),p=c&&servantPowers[c.profile],cd=b.unitCooldowns[id]||0;return p?'<button class="combat-move servant-power-card" data-action="servoStrike" data-id="'+esc(id)+'" '+(cd>0||!healthy(s,id)||vitals(s,id).essence<p.cost?'disabled':'')+'>'+unitArt(s,id,'combat-power-sprite')+'<span class="move-copy"><strong>'+esc(p.name)+'</strong><small>'+esc(displayName(s,id))+'</small><span>'+ (cd?'Recarga · '+cd+'t':p.cost+' essência do servo')+'</span></span></button>':'';});
 return '<div class="combat-moves">'+main.join('')+'</div>'+(servos.length?'<div class="section-head"><h3>Poderes dos servos</h3><small>Recarga de 2 turnos</small></div><div class="combat-moves">'+servos.join('')+'</div>':'');
}
const combatDelta=(delta)=>delta===0?'': '<span class="combat-delta '+(delta>0?'delta-heal':'delta-damage')+'">'+(delta>0?'+':'')+delta+'</span>';
function npcArt(site,cls=''){return '<canvas class="sprite npc-sprite '+cls+'" width="48" height="48" data-npc="'+esc(site.npc.id)+'" aria-label="'+esc(site.npc.name)+'"></canvas>';}
function placeNpc(s,site){
 const p=siteProgress(s,site.id);
 return '<button class="npc-card" data-action="npcDetail" data-id="'+esc(site.id)+'">'+npcArt(site)+'<span><strong>'+esc(site.npc.name)+'</strong><small>'+esc(site.npc.role)+'</small></span><small class="npc-trust" title="Confiança local">♥ '+p.trust+'</small></button>';
}
function faunaPanel(s,site,r,active){
 return '<details class="fauna-panel" '+(!active||innerWidth>=621?'open':'')+'><summary>Fauna possível <span>'+site.pool.length+' espécies</span></summary><div class="fauna-grid">'+site.pool.map(id=>{
 const c=C(id),known=speciesState(s,id)!=='unknown';
 return '<button class="fauna-card" data-action="inspect" data-id="'+esc(id)+'">'+sprite(id,'fauna-sprite')+'<span><strong>'+esc(c.name)+'</strong><small>Ameaça '+c.threat+(id===r.boss?' · ♛ Guardião':'')+(known?' · ✓':'')+'</small></span></button>';
 }).join('')+'</div></details>';
}
function explorationPane(s,r,lead){
 const site=currentSite(s),active=s.exploration.active,busyHero=busy(s,'hero')||!healthy(s,'hero'),localCount=regionSites(r.id);
 const rp=localCount.reduce((a,x)=>a+siteProgress(s,x.id).done,0),sp=siteProgress(s,site.id),visits=sp.visits;
 const places='<div class="place-grid" aria-label="Localidades de '+esc(r.name)+'">'+localCount.map(x=>{
 const p=siteProgress(s,x.id),here=x.id===site.id;
 return '<button class="place-card '+(here?'current':'')+'" data-action="visitSite" data-id="'+esc(x.id)+'" '+(active&&active.site!==x.id||busyHero?'disabled':'')+' aria-pressed="'+here+'"><span class="place-icon">'+x.icon+'</span><span><strong>'+esc(x.name)+'</strong><small>'+esc(x.kind.replace('Espaço de jogo em âncora documentada','Núcleo de jogo'))+'</small></span><small class="place-count">'+p.done+'/'+p.total+'</small></button>';
 }).join('')+'</div>';
 let panel='';
 if(active?.kind==='event'){
  const ev=eventById(active.eventId),free=combatReadyParty(s).map(id=>unitStats(unitFor(s,id))),hero=stats(s);
  panel='<article class="field-event"><div class="row between"><small class="event-kicker">✦ '+(active.revisit?'REENCONTRO · RECOMPENSA DIÁRIA':'EVENTO DE CAMPO')+'</small><span class="tag">'+esc(site.name)+'</span></div>'+placeNpc(s,site)+'<h3>'+esc(ev.title)+'</h3><p>'+esc(ev.scene)+'</p><div class="event-options">'+ev.options.map(o=>{
   const challenge=eventChallenge(s,ev,o,hero,free),reward=eventPayout(ev,o,true,active.revisit===true),payout=(reward.gold?'🪙 '+reward.gold+' · ':'')+(reward.bones?'🦴 '+reward.bones+' · ':'')+'✧ '+reward.xp+' XP'+(reward.trust?' · ♥ '+reward.trust:'');
   return '<button class="event-option" data-action="exploreChoice" data-id="'+o.id+'" '+(busyHero?'disabled':'')+'><span><strong>'+esc(o.label)+'</strong><small>'+o.attrs.join(' / ')+' · '+(o.risk?'Ousada':'Cautelosa')+'</small><small class="event-reward">'+payout+'</small><small>'+challenge.game.icon+' '+esc(challenge.game.name)+' · '+challenge.stages+' etapa(s)</small></span><b>'+esc(challenge.label)+'</b></button>';
  }).join('')+'</div>'+button('Deixar para depois','exploreLeave',active.id,'')+'<small class="field-help">Seus atributos e servos de apoio definem a dificuldade. Vença o desafio para obter a recompensa'+(free.length?' · '+free.length+' na equipe':'')+'.</small></article>';
 }else if(active?.kind==='monster'){
  const c=C(active.species);
  panel='<article class="field-event monster-encounter"><div class="row between"><small class="event-kicker">⚔ ENCONTRO NA EXPLORAÇÃO</small><span class="tag">'+(c.id===r.boss?'♛ Guardião':'Ameaça '+c.threat)+'</span></div><div class="field-monster theme-'+r.palette+'">'+sprite(c.id,'field-monster-sprite')+'<div><h3>'+esc(c.name)+'</h3><small>'+esc(profiles[c.profile].name)+' · PV '+c.hp+' · ATQ '+c.attack+'</small><span>'+money(c.gold,0,Math.round(c.gold*.6))+'</span></div></div><div class="field-actions">'+button('Combater','battle',c.id,'primary',busyHero)+button('Ficha','inspect',c.id)+button('Seguir caminho','exploreLeave',active.id)+'</div></article>';
 }else{
  panel='<article class="field-event field-ready"><div class="row between"><div><h3>'+site.icon+' '+esc(site.name)+'</h3><small>'+sp.done+'/'+sp.total+' eventos · '+visits+' explorações'+(siteDiscovered(s,site.id)?' · Mapeado':'')+'</small></div><span class="tag">'+(sp.done===sp.total?'Histórias conhecidas':'Histórias a descobrir')+'</span></div>'+placeNpc(s,site)+'<button class="explore-main primary" data-action="explore" data-id="'+esc(site.id)+'" '+(busyHero?'disabled':'')+'><span aria-hidden="true">🧭</span><span><strong>Explorar local</strong><small>'+(busyHero?'Necromante ocupado':'Encontrar criaturas ou histórias')+'</small></span><span aria-hidden="true">›</span></button>'+button(statusOf(s,M(scoutMissionId(site.id)))==='active'?'◈ Reconhecimento em curso':'◈ Enviar reconhecimento','scoutMission',site.id,'scout-link',statusOf(s,M(scoutMissionId(site.id)))!=='open')+'</article>';
 }
 const top=active?'<div class="field-breadcrumb"><small>'+r.icon+' '+esc(r.name)+' / '+esc(site.name)+'</small></div>':'<div class="explore-top-grid">'+lead+'<div class="explore-head"><div class="section-head"><small>'+localCount.length+' localidades · '+rp+'/'+(localCount.length*2)+' eventos</small>'+(conquered(s,r.id)?button('Administrar domínio','domainDetail',r.id,''):'')+'</div>'+places+'</div></div>';
 return top+'<div class="field-operations">'+button('🏰 Assentamento','settlementDetail',site.id)+button('📜 Missões do local','localMissionCatalog',site.id)+(!active&&!s.progress.bosses[r.id]&&s.wins[r.id]>=r.threshold-1?button('♛ Desafiar guardião','guardianBattle',r.boss,'danger',busyHero):'')+'</div><div class="explore-columns">'+panel+'<aside class="field-sidebar">'+picker()+faunaPanel(s,site,r,active)+'</aside></div>';
}
function openNpc(s,id){
 const site=localityById(id);if(!site)return;
 const p=siteProgress(s,id),events=site.events.map(eventById);
 detailDialog(site.npc.name,'<div class="npc-profile">'+npcArt(site,'profile-portrait')+'<div><h3>'+esc(site.npc.role)+'</h3><small>'+site.icon+' '+esc(site.name)+'</small><p>♥ Confiança '+p.trust+' · '+p.done+'/'+p.total+' histórias resolvidas</p></div></div><div class="npc-memories">'+events.map(ev=>{
 const result=s.exploration.results[ev.id];return result?'<article class="tile"><strong>'+esc(ev.title)+'</strong><p>'+esc(result.outcome==='success'?ev.options.find(o=>o.id===result.choice).success:'A tentativa não se completou.')+'</p></article>':'<div class="tile"><small>✦ História ainda não encontrada</small></div>';
 }).join('')+'</div><small>Referência: Monstros Carcaça · '+esc(site.source)+' · adaptações de jogo, não fatos canonizados.</small>');
}

function world(s,r){
 if(s.arcade.active?.field&&s.arcade.active.status==='playing')return fieldGame(s);
 if(s.battle){const b=s.battle,c=C(b.species),i=intent(b),fx=combatFx;combatFx=null;return '<div class="section-head"><div><small>'+esc(localityById(b.locationId)?.name||r.name)+'</small><h2>Confronto</h2></div><span class="tag">Turno '+(b.turn+1)+'</span></div><div class="battle-layout"><div class="battle-overview"><div class="battle-stage theme-'+r.palette+'"><div class="fighter '+(fx?'fighter-react':'')+'">'+sprite('hero','hero-sprite')+(fx?combatDelta(fx.hero):'')+'<strong>'+esc(s.name)+'</strong><div class="hp">PV '+b.hp+'/'+b.heroMax+'</div>'+bar(b.hp,b.heroMax)+'<small>Essência '+b.mana+'/'+b.manaMax+(b.poison?' · ☠ Veneno '+b.poison:'')+'</small></div><div class="versus">VS</div><div class="fighter enemy '+(fx?'fighter-react':'')+'">'+sprite(c.id,'enemy-sprite')+(fx?combatDelta(fx.enemy):'')+'<strong>'+esc(c.name)+'</strong><div class="hp">PV '+b.enemyHp+'/'+b.enemyMax+'</div>'+bar(b.enemyHp,b.enemyMax)+'<small>'+profiles[c.profile].name+(b.curse?' · Enfraquecido':'')+(b.enemyGuard?' · Protegido':'')+'</small></div></div><div class="intent"><small>PRÓXIMA INTENÇÃO</small><strong>'+esc(i.name)+'</strong><small>'+esc(profiles[c.profile].description)+'</small></div>'+(b.unitIds.length?'<div class="support">'+b.unitIds.map(id=>{const u=s.units.find(u=>u.id===id);return u?'<div class="support-unit">'+sprite(u.species,'',true)+vitalStrip(s,id)+'</div>':''}).join('')+'<small>Ataque de comando: ~'+b.unitAttack+' dano</small></div>':'')+'<div class="combat-last">'+esc(b.last)+'</div></div><div class="battle-actions">'+battleMoves(s,b)+'<details class="rounds"><summary>Registro dos turnos</summary>'+b.history.map(x=>'<small>'+esc(x)+'</small>').join('')+'</details>'+button('Recuar','retreat','','danger')+'</div></div>';}
 const nav=subnav('worldMode',[['encounters','Exploração'],['map','Atlas · '+regions.length],['domains','Domínios '+regions.filter(x=>conquered(s,x.id)).length],['settlements','🏰 Locais']],worldMode);
 if(worldMode==='settlements')return settlementView(s,nav);
 if(worldMode==='domains')return domainView(s,nav);
 if(worldMode==='map'){const p=catalog(regions,'map');return '<div class="section-head"><div><h2>Atlas da Carcaça</h2><small>'+regions.filter(x=>regionOpen(s,x.id)).length+'/'+regions.length+' regiões acessíveis · '+regions.filter(x=>conquered(s,x.id)).length+' conquistadas</small></div></div>'+nav+'<div class="region-grid">'+p.map(q=>{const open=regionOpen(s,q.id),done=conquered(s,q.id),req=R(q.requires);return '<article class="region-tile theme-'+q.palette+' '+(!open?'closed':'')+'"><div class="row between"><span class="region-icon">'+q.icon+'</span><small>'+(!open?'🔒':done?'⚑ Domínio':q.id===s.region?'Aqui':'Aberta')+'</small></div><h3>'+esc(q.name)+'</h3><small>Patamar '+(q.rank+1)+'</small><p>'+esc(q.desc)+'</p><small>'+(open?(s.wins[q.id]||0)+'/'+q.threshold+' vitórias · '+regionSites(q.id).length+' locais · '+q.enemies.length+' espécies':'Requer '+esc(q.requirements.map(id=>R(id).name).join(' + ')))+'</small>'+bar(s.wins[q.id]||0,q.threshold)+button(q.id===s.region?'Explorar':'Viajar','travel',q.id,'primary',!open||busy(s,'hero'))+(done?button('Administrar domínio','domainDetail',q.id,''):'')+'</article>'}).join('')+'</div>';}
 const lead='<div class="world-banner theme-'+r.palette+'"><div class="row between"><div><small>REGIÃO ATUAL</small><h2>'+r.icon+' '+esc(r.name)+'</h2></div><span class="tag">'+(conquered(s,r.id)?'⚑ Conquistada':'⚑ '+s.wins[r.id]+'/'+r.threshold)+'</span></div><p>'+esc(r.desc)+'</p>'+bar(s.wins[r.id],r.threshold)+'</div>';
 return nav+'<div class="hero-status">'+vitalStrip(s,'hero')+button('Ficha / Curar','heroDetail','','primary')+'</div>'+explorationPane(s,r,lead);
}
function domainView(s,nav){
 const count=regions.filter(r=>conquered(s,r.id)).length,head='<div class="section-head"><div><h2>Domínios da Carcaça</h2><small>'+count+'/'+regions.length+' conquistados · '+domainDeveloped(s)+' desenvolvidos</small></div></div>'+nav;
 const r=R(domainId);
 if(r){
  const unlocked=conquered(s,r.id),d=domainState(s,r.id),path=domainPaths.find(x=>x.id===d.path),preview=domainPaths.find(x=>x.id===domainPath),cost=domainCost(s,r.id),y=tributeYield(s,r.id),used=s.tribute[r.id]===dayKey(nowFor(s,clock())),m=M('domain:'+r.id),ms=statusOf(s,m);
  return head+'<div class="domain-dashboard"><section class="domain-hero theme-'+r.palette+'"><div class="mission-title"><span class="region-icon">'+r.icon+'</span><div><small>'+ (unlocked?'⚑ Domínio conquistado':'Território não conquistado')+'</small><h2>'+esc(r.name)+'</h2></div>'+button('Voltar','domainBack')+'</div><p>'+esc(r.desc)+'</p>'+bar(s.wins[r.id],r.threshold)+'<small>'+Math.min(s.wins[r.id],r.threshold)+'/'+r.threshold+' vitórias · '+(s.progress.bosses[r.id]?'Guardião vencido':'Guardião pendente')+'</small></section>'+
   (!unlocked?'<div class="domain-unlock"><span>⚔</span><div><h3>Conquiste a região</h3><p>Vença os confrontos e derrote o guardião para liberar tributo e especialização.</p></div>'+button('Viajar','travel',r.id,'primary',!regionOpen(s,r.id)||busy(s,'hero'))+'</div>':
    '<div class="domain-income"><div><small>Tributo diário</small><strong>🪙 '+y.gold+' · 🦴 '+y.bones+'</strong></div>'+button(used?'Tributo recebido':'Recolher tributo','tribute',r.id,'primary',used)+'</div>'+
    '<div class="section-head"><h3>Especialização permanente</h3><small>Nível '+d.level+'/'+DOMAIN_MAX+'</small></div>'+
    '<div class="domain-paths">'+domainPaths.map(x=>{
     const chosen=d.path===x.id,highlight=chosen||!d.path&&domainPath===x.id,disabled=!!d.path;
     return '<button class="domain-path '+(highlight?'chosen':'')+(disabled&&!chosen?' path-unavailable':'')+'" data-action="domainPath" data-id="'+x.id+'" '+(disabled?'disabled':'')+'><span class="domain-path-icon">'+x.icon+'</span><strong>'+esc(x.name)+'</strong><small>'+esc(x.description)+'</small><span class="domain-effect">'+esc(x.effect(chosen?d.level:1))+'</span>'+(chosen?'<span class="tag">Ativa · nível '+d.level+'</span>':highlight?'<span class="tag">Selecionada</span>':'')+'</button>';
    }).join('')+'</div>'+
    (cost?'<div class="domain-income"><div><small>'+ (path?'Próximo nível · '+esc(path.name):preview?'Lv. 1 · '+esc(preview.name):'Escolha um caminho para desenvolver')+'</small><strong>🪙 '+cost.gold+' · 🦴 '+cost.bones+'</strong>'+((path||preview)?'<small>'+esc((path||preview).effect(d.level+1))+'</small>':'')+'</div><button data-action="developDomain" data-id="'+r.id+'" data-path="'+esc(d.path||domainPath)+'" class="primary" '+(!(path||preview)||s.gold<cost.gold||s.bones<cost.bones?'disabled':'')+'>'+(path?'Aprimorar':'Estabelecer')+'</button></div>'+(!path&&preview?'<small>A escolha de especialização é definitiva para esta região.</small>':''):'<div class="domain-max">✦ Desenvolvimento máximo alcançado</div>')+
    '<div class="domain-order"><span>📜</span><div><h3>'+esc(m.name)+'</h3><small>Ordem diária · '+dur(m)+' · '+m.attr+' / '+m.secondary+'</small><p>'+esc(m.description)+'</p></div>'+button(ms==='open'?'Preparar expedição':ms==='active'?'Em curso':'Disponível amanhã','domainMission',m.id,'primary',ms!=='open')+'</div>'+button('📜 Missões permanentes do domínio','domainMissionCatalog',r.id,'site-missions-link'))+'</div><h3>Assentamentos da região</h3><div class="settlement-grid">'+regionSites(r.id).map(site=>siteTile(s,site)).join('')+'</div>';
 }
 const pool=[...regions].sort((a,b)=>Number(conquered(s,b.id))-Number(conquered(s,a.id))||Number(regionOpen(s,b.id))-Number(regionOpen(s,a.id))||a.index-b.index),p=catalog(pool,'domains');
 return head+'<div class="domain-grid">'+p.map(q=>{
  const owned=conquered(s,q.id),open=regionOpen(s,q.id),d=domainState(s,q.id),path=domainPaths.find(x=>x.id===d.path),y=tributeYield(s,q.id),ready=owned&&s.tribute[q.id]!==dayKey(nowFor(s,clock()));
  return '<button class="domain-card theme-'+q.palette+' '+(!open?'domain-locked':'')+'" data-action="domainDetail" data-id="'+q.id+'"><span class="domain-card-top"><span class="region-icon">'+q.icon+'</span><small>'+ (owned?'⚑ Conquistado':open?'Em disputa':'🔒 Bloqueado')+'</small></span><strong>'+esc(q.name)+'</strong>'+bar(s.wins[q.id],q.threshold)+'<span class="domain-card-foot">'+(owned?'<span>'+ (path?path.icon+' '+esc(path.name)+' '+d.level+'/'+DOMAIN_MAX:'Sem especialização')+'</span><span>'+ (ready?'✦ Tributo disponível':'🪙 '+y.gold+' · 🦴 '+y.bones)+'</span>':'<span>'+Math.min(s.wins[q.id],q.threshold)+'/'+q.threshold+' vitórias</span><span>Ver região ›</span>')+'</span></button>';
 }).join('')+'</div>';
}
const careerMini=(u,id)=>{const p=professionById(id);if(!u||!p)return '';const v=professionProgress(u,id);return '<small class="profession-mini">'+p.icon+' '+p.name+' · '+(v.level?'Nv. '+v.level+' · +'+fmt(professionPercent(u,id))+'%':'Aprendiz')+'</small>';};
function careerPanel(u){
 return '<h3>Profissões</h3><div class="career-sheet">'+professions.map(p=>{const v=professionProgress(u,p.id);return '<div class="tile career-progress"><strong>'+p.icon+' '+p.name+'</strong><small>Nv. '+v.level+' · +'+fmt(professionPercent(u,p.id))+'%</small>'+bar(v.earned,v.needed)+'<small>'+fmt(v.xp)+' / '+fmt(v.next)+' XP</small></div>';}).join('')+'</div>';
}
function careerView(s,nav){
 const normalize=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),q=normalize(armySearch),p=professionById(careerFilter);
 const roster=s.units.map(u=>({u,career:p?{...p,...professionProgress(u,p.id)}:mainProfession(u)})).filter(({u,career})=>(!p||career.xp>0)&&(!q||normalize(displayName(s,u.id)+' '+C(u.species)?.name+' '+(career?.name||'')).includes(q))).sort((a,b)=>(b.career?.xp||0)-(a.career?.xp||0)||Number(busy(s,a.u.id))-Number(busy(s,b.u.id))||displayName(s,a.u.id).localeCompare(displayName(s,b.u.id),'pt-BR'));
 return '<div class="section-head"><h2>Ofícios da legião</h2></div>'+nav+'<div class="career-filters">'+[{id:'all',icon:'☠',name:'Todos'},...professions].map(p=>{const n=p.id==='all'?s.units.length:s.units.filter(u=>professionProgress(u,p.id).level>0).length;return '<button class="career-filter '+(careerFilter===p.id?'primary':'')+'" data-action="careerFilter" data-id="'+p.id+'"><strong>'+p.icon+' '+p.name+'</strong><small>'+n+(p.id==='all'?' servos':' especialistas')+'</small></button>';}).join('')+'</div>'+(p?'<small>'+esc(p.desc)+'</small>':'')+'<div class="collection-toolbar"><input class="search" id="armySearch" type="search" placeholder="Buscar servo ou ofício..." aria-label="Buscar servo ou ofício" value="'+esc(armySearch)+'"><small>'+roster.length+' servos</small></div><div class="career-roster">'+(roster.map(({u,career})=>'<button class="career-card tile" data-action="unitDetail" data-id="'+esc(u.id)+'">'+unitArt(s,u.id,'career-sprite')+'<span><strong>'+esc(displayName(s,u.id))+'</strong><small>'+(!healthy(s,u.id)?'Incapacitado':busy(s,u.id)?'Ocupado':'Livre')+'</small>'+(career?careerMini(u,career.id)+bar(career.earned,career.needed)+'<small>'+fmt(career.xp)+' XP</small>':'<small>Sem ofício · envie em missões</small>')+'</span></button>').join('')||empty('Nenhum servo com experiência neste ofício.'))+'</div>';
}
function army(s){
 const cs=collectionStats(s);
 const nav=subnav('armyMode',[['units','Servos '+s.units.length],['corpses','Cadáveres '+s.corpses.length],['collection','Bestiário '+cs.discovered+'/'+cs.total],['careers','Profissões']],armyMode)+ '<div class="bulk-actions">'+button('♥ Cura coletiva','bulkHeal','','primary')+'</div>';
 if(armyMode==='careers')return careerView(s,nav)+'';
 const unitMode=armyMode==='units',collectionMode=armyMode==='collection', filters=unitMode?[['all','Todos'],['available','Livres'],['favorite','★ Favoritos'],['busy','Ocupados'],['wounded','Feridos']]:collectionMode?[['all','Todos'],['discovered','Avistadas+'],['defeated','Derrotadas+'],['raised','Reanimadas'],['unknown','Ocultas']]:[];
 const filterbar=filters.length?'<div class="collection-filters">'+filters.map(([id,label])=>button(label,'armyFilter',id,armyFilter===id?'primary':'')).join('')+'</div>':'';
 let list=unitMode?[...s.units]:collectionMode?creatures.map(c=>({id:c.id,species:c.id})):s.corpses;
 let query=armySearch.trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const searchable=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 list=list.filter(u=>{
  const c=C(u.species),status=speciesState(s,c.id),text=collectionMode&&status==='unknown'?habitatOf(c.id)?.name:c.name+' '+(u.nickname||'')+' '+profiles[c.profile].name+' '+(habitatOf(c.id)?.name||'');
  if(query&&!searchable(text).includes(query))return false;
  if(unitMode)return armyFilter==='wounded'?vitals(s,u.id).hp<vitals(s,u.id).hpMax||vitals(s,u.id).essence<vitals(s,u.id).essenceMax:armyFilter==='all'||armyFilter==='favorite'&&u.favorite||armyFilter==='available'&&!busy(s,u.id)&&healthy(s,u.id)||armyFilter==='busy'&&busy(s,u.id);
  if(collectionMode)return armyFilter==='all'||armyFilter==='discovered'&&status!=='unknown'||armyFilter==='defeated'&&['defeated','raised'].includes(status)||status===armyFilter;
  return true;
 });
 if(unitMode)list.sort((a,b)=>Number(b.favorite)-Number(a.favorite)||Number(busy(s,a.id))-Number(busy(s,b.id))||(b.lastUsedAt||0)-(a.lastUsedAt||0)||b.xp-a.xp);
 if(collectionMode)list.sort((a,b)=>collectionStates.indexOf(speciesState(s,b.species))-collectionStates.indexOf(speciesState(s,a.species)));
 if(!unitMode&&!collectionMode)list.sort((a,b)=>b.at-a.at);
 const p=catalog(list,'army:'+armyMode);
 const statsLine=collectionMode?'<div class="collection-summary"><div><strong>'+cs.discovered+'/'+cs.total+'</strong><small>Registradas</small>'+bar(cs.discovered,cs.total)+'</div><div><strong>'+cs.conquered+'</strong><small>Derrotadas</small></div><div><strong>'+cs.raised+'</strong><small>Reanimadas</small></div></div>':unitMode?'<div class="collection-summary"><div><strong>'+available(s).length+'/'+s.units.length+'</strong><small>Servos disponíveis</small></div><div><strong>'+s.units.filter(u=>!healthy(s,u.id)).length+'</strong><small>Incapacitados</small></div><div><strong>'+partyLimit(s)+'</strong><small>Por equipe</small></div></div>':'';
 return '<div class="section-head"><div><h2>'+ (collectionMode?'Bestiário da Carcaça':unitMode?'Exército dos mortos':'Ossuário')+'</h2></div></div>'+nav+statsLine+'<div class="collection-toolbar"><input class="search" id="armySearch" type="search" aria-label="Buscar espécie ou região" placeholder="Buscar espécie ou região..." value="'+esc(armySearch)+'"><small>'+list.length+' resultados</small></div>'+filterbar+'<div class="collection-grid">'+(p.map(u=>{
  const c=C(u.species),r=habitatOf(c.id),st=speciesState(s,c.id),hidden=collectionMode&&st==='unknown';
  if(collectionMode)return '<button class="collection-card species-'+st+' data-theme theme-'+(r?.palette||'osso')+'" data-action="speciesDetail" data-id="'+c.id+'"><span class="collection-art">'+(hidden?'<span class="species-hidden" aria-hidden="true">?</span>':sprite(c.id,'collection-sprite'))+'<span class="collection-badge">'+esc(collectionLabels[st])+'</span></span><strong>'+esc(hidden?'Espécie desconhecida':c.name)+'</strong><small>'+esc(r?.name||'Carcaça')+'</small>'+(!hidden?'<span class="collection-meta">'+esc(profiles[c.profile].name)+' · Ameaça '+c.threat+'</span>':'<span class="collection-meta">Encontre para registrar</span>')+'</button>';
  if(unitMode){const v=servantProgress(u),attrs=unitStats(u);return '<button class="collection-card servant-card theme-'+(r?.palette||'osso')+'" data-action="unitDetail" data-id="'+esc(u.id)+'"><span class="collection-art">'+sprite(c.id,'collection-sprite',true)+'<span class="collection-badge '+(busy(s,u.id)?'occupied':'')+'">'+(!healthy(s,u.id)?'Incapacitado':busy(s,u.id)?'Ocupado':'Disponível')+'</span><span class="level-rune">Nv. '+v.level+(u.favorite?' · ★':'')+'</span></span><strong>'+esc(displayName(s,u.id))+'</strong><small>'+esc(c.race||profiles[c.profile].name)+'</small>'+careerMini(u,mainProfession(u)?.id)+'<span class="servant-statline">'+ATTR.map(k=>'<span>'+k+' <b>'+attrs[k]+'</b></span>').join('')+'</span>'+vitalStrip(s,u.id)+bar(v.earned,v.needed)+'<small>XP '+fmt(u.xp)+'</small></button>';}
  return '<article class="collection-card corpse-card theme-'+(r?.palette||'osso')+'"><div class="collection-art">'+sprite(c.id,'collection-sprite')+'<span class="collection-badge">⚰ Cadáver</span></div><strong>'+esc(c.name)+'</strong><small>'+esc(c.race||profiles[c.profile].name)+'</small><div class="card-actions">'+button('Ficha','inspect',c.id)+button('💎 Reanimar','raise',u.id,'primary',!s.diamonds||s.units.length>=CONFIG.maxUnits)+'</div></article>';
 }).join('')||empty(collectionMode?'Nenhuma espécie nesta seleção.':unitMode?'Nenhum servo nesta seleção.':'Derrote criaturas ou envie caçadores para obter cadáveres.'))+'</div>';
}
function openBulk(mode,id=''){
 const dlg=document.createElement('dialog');dlg.className='creature-dialog bulk-dialog';document.body.append(dlg);
 bulk={mode,id,dlg,what:'both',budget:false,selected:new Set(),count:1};
 dlg.addEventListener('close',()=>{if(bulk?.dlg===dlg)bulk=null;dlg.remove();},{once:true});
 renderBulk();dlg.showModal();
}
function renderBulk(){
 const b=bulk;if(!b)return;const s=state(),dlg=b.dlg,oldScroll=dlg.querySelector('.bulk-roster')?.scrollTop||0;
 let title='',content='',action=null,disabled=false;
 if(b.mode==='heal'){
  title='Enfermaria da legião';const p=healingPlan(s,b.what,id=>busy(s,id),b.budget);b.action={type:'healBatch',what:b.what,ids:p.rows.map(x=>x.id),cost:p.cost};disabled=!p.rows.length||p.cost>s.gold;
  content='<div class="bulk-actions">'+[['hp','♥ Vida'],['essence','✦ Essência'],['both','Ambas']].map(([id,label])=>button(label,'bulkHealWhat',id,b.what===id?'primary':'')).join('')+'</div><div class="bulk-actions">'+button('Todos elegíveis','bulkBudget','all',!b.budget?'primary':'')+button('Dentro do orçamento','bulkBudget','budget',b.budget?'primary':'')+'</div><div class="bulk-metrics"><span><b>'+p.rows.length+'/'+p.eligible+'</b> tratamentos</span><span><b>🪙 '+fmt(p.cost)+'</b> custo</span><span><b>♥ '+fmt(p.hp)+'</b> PV</span><span><b>✦ '+fmt(p.essence)+'</b> essência</span></div><small>Saldo: '+fmt(s.gold)+' ouro. Inclui necromante, trabalhadores e defensores; exclui expedições, treinos e combates. No orçamento: necromante e feridos mais graves primeiro (se couberem).</small><div class="bulk-roster">'+(p.rows.map(x=>'<div class="bulk-row"><span><strong>'+esc(displayName(s,x.id))+'</strong><small>♥ '+x.hp+'/'+x.hpMax+' · ✦ '+x.essence+'/'+x.essenceMax+'</small></span><b>🪙 '+fmt(x.cost)+'</b></div>').join('')||empty('Nenhum tratamento disponível nesta seleção.'))+'</div>';
 }else if(['guard','worker'].includes(b.mode)){
  title=b.mode==='guard'?'Lotar defensores':'Lotar trabalhadores';const p=staffingPlan(s,b.id,b.mode,id=>busy(s,id)),valid=new Set(p.rows.map(x=>x.id));b.selected=new Set([...b.selected].filter(id=>valid.has(id)).slice(0,p.max));
  b.action={type:'settlementAssignBatch',id:b.id,role:b.mode,ids:[...b.selected]};disabled=!b.selected.size;
  const total=p.rows.filter(x=>b.selected.has(x.id)).reduce((n,x)=>n+x.score,0);
  content='<small>'+esc(localityById(b.id).name)+' · '+p.max+' vagas utilizáveis · equipe de combate no fim da recomendação</small><div class="bulk-actions">'+[1,5,10,p.max].filter((n,i,a)=>n>0&&a.indexOf(n)===i).map(n=>button(n===p.max?'Preencher '+n:'Melhores '+n,'bulkAuto',String(n),'',!p.max)).join('')+button('Limpar','bulkAuto','0')+'</div><div class="bulk-metrics"><span><b>'+b.selected.size+'</b> escolhidos</span><span><b>+'+fmt(Math.round(total*100)/100)+'</b> '+(b.mode==='guard'?'defesa bruta':'material/h')+'</span></div><div class="bulk-roster">'+(p.rows.map(x=>'<button class="bulk-row '+(b.selected.has(x.id)?'primary':'')+'" data-action="bulkToggle" data-id="'+esc(x.id)+'" '+(!b.selected.has(x.id)&&b.selected.size>=p.max?'disabled':'')+'><span><strong>'+(b.selected.has(x.id)?'✓ ':'+ ')+esc(displayName(s,x.id))+'</strong>'+careerMini(unitFor(s,x.id),b.mode==='guard'?'guard':'producer')+(x.reserved?'<small>Equipe fixa</small>':'')+'</span><b>'+fmt(Math.round(x.score*100)/100)+'</b></button>').join('')||empty('Nenhum servo livre e saudável.'))+'</div>';
 }else if(b.mode==='gear'){
  const i=itemById(b.id),max=gearBatchLimit(s,i);b.count=Math.max(1,Math.min(b.count,max));b.action={type:'buyGearBatch',id:b.id,count:b.count};disabled=max<1;title='Forjar em lote · '+i.name;
  content='<small>'+gearBonus(i)+' · '+max+' unidades possíveis</small><div class="bulk-actions">'+[1,5,10,25,max].filter((n,j,a)=>n>0&&a.indexOf(n)===j).map(n=>button(n===max?'Máx. '+n:String(n),'bulkGearCount',String(n),b.count===n?'primary':'',n>max)).join('')+'</div><h3>'+b.count+' unidades · custo total</h3>'+resourceStrip({gold:i.gold*b.count,...Object.fromEntries(Object.entries(i.materials).map(([k,n])=>[k,n*b.count]))},true);
 }else{
  const role=b.mode==='releaseGuard'?'guard':'worker',d=s.settlements[b.id],n=(role==='guard'?d.guards:d.workers).length;
  title='Retirar '+(role==='guard'?'guarnição':'trabalhadores');b.action={type:'settlementReleaseBatch',id:b.id,role};disabled=!n;content='<p>'+n+' servos retornarão à legião de '+esc(localityById(b.id).name)+'. '+(role==='guard'?'O assentamento perderá a defesa fornecida por eles.':'A produção será interrompida.')+'</p>';
 }
 dlg.innerHTML='<div class="choice-head"><h2>'+esc(title)+'</h2>'+button('Cancelar','closeInspect')+'</div>'+content+'<div class="bulk-footer">'+button(b.mode==='heal'?'Confirmar · 🪙 '+fmt(b.action.cost):'Confirmar','bulkConfirm','','primary',disabled)+'</div>';
 if(dlg.querySelector('.bulk-roster'))dlg.querySelector('.bulk-roster').scrollTop=oldScroll;
}
function detailDialog(title,html){
 const dlg=document.createElement('dialog');dlg.className='creature-dialog collection-dialog';dlg.setAttribute('aria-label',title);
 dlg.innerHTML='<div class="choice-head"><h2>'+esc(title)+'</h2>'+button('Fechar','closeInspect')+'</div>'+html;
 document.body.append(dlg);dlg.addEventListener('close',()=>dlg.remove(),{once:true});renderSprites();dlg.showModal();
}
function openSpecies(s,id){
 const c=C(id);if(!c)return;const status=speciesState(s,id),r=habitatOf(id);
 if(status==='unknown'){detailDialog('Espécie desconhecida','<div class="collection-art unknown-art"><span class="species-hidden">?</span></div><p>Habitat: '+esc(r?.name||'Carcaça')+'</p><p>Encontre esta espécie em um confronto ou recupere vestígios em uma caçada para registrar a ficha.</p>'+button('Visitar habitat','visitHabitat',r?.id||'','primary',!r||!regionOpen(s,r.id)||busy(s,'hero')));return;}
 const p=s.progress,m=M('hunt:'+r?.id+':'+id);
 detailDialog(c.name,'<div class="species-sheet"><div class="collection-art theme-'+(r?.palette||'osso')+'">'+sprite(id,'collection-sprite')+'<span class="collection-badge">'+collectionLabels[status]+'</span></div><div><p>'+esc(r?.name||'Carcaça')+'</p><strong>'+esc(profiles[c.profile].name)+' · Ameaça '+c.threat+'</strong><p>PV '+c.hp+' · ATQ '+c.attack+'</p><p>Derrotas registradas: '+(p.defeated[id]||0)+' · Reanimações: '+(p.raisedSpecies[id]||0)+'</p></div></div><p>'+esc(c.description)+'</p><div class="attrs">'+ATTR.map(k=>'<div><strong>'+k+' '+c.stats[k]+'</strong></div>').join('')+'</div><div class="power-panel"><small>Poder de servo</small><strong>'+esc(servantPowers[c.profile].name)+'</strong><p>'+esc(servantPowers[c.profile].effect)+'</p></div>'+(c.loreMoves?.length?'<details><summary>Movimentos do bestiário</summary>'+c.loreMoves.map(x=>'<p>'+esc(x)+'</p>').join('')+'</details>':'')+'<small>'+esc(c.source)+(c.dndND!=null?' · ND de referência '+esc(c.dndND):'')+'</small><div class="card-actions">'+button('Visitar habitat','visitHabitat',r?.id||'','',!r||!regionOpen(s,r.id)||busy(s,'hero'))+(m?button('Preparar caçada','openHunt',m.id,'primary',statusOf(s,m)!=='open'):'')+'</div>');
}
function openUnit(s,id){
 const u=unitFor(s,id);if(!u)return;const c=C(u.species),v=servantProgress(u),attrs=unitStats(u),role=profiles[c.profile],p=servantPowers[c.profile],mission=s.missions.find(m=>!m.claimed&&m.unitIds.includes(id)),activity=convoyAssignment(s,id)?'Escolta de caravana · '+depotName(convoyAssignment(s,id).to):industryAssignment(s,id)?'Oficina · '+recipeById(industryAssignment(s,id).recipe).name:assignment(s,id)?(assignment(s,id).role==='guard'?'Guarnição':assignment(s,id).role==='worker'?'Produção':'Assalto')+' · '+localityById(assignment(s,id).site).name:trainingFor(s,id)?'Em treinamento':mission?'Expedição · '+M(mission.template)?.name:s.battle?.unitIds.includes(id)?'Em combate':s.arcade.active?.actor===id&&s.arcade.active.status==='playing'?'Em desafio de campo':'Disponível';
 detailDialog(displayName(s,id),'<div class="species-sheet"><div class="collection-art">'+sprite(c.id,'collection-sprite',true)+'<span class="collection-badge">Nv. '+v.level+'</span></div><div><strong>'+esc(role.name)+' · Vínculo '+Math.round(100*bond(s,u))+'%'+'</strong><p>'+esc(activity)+'</p><small>XP '+fmt(u.xp)+' / '+fmt(v.next)+'</small>'+bar(v.earned,v.needed)+'<small>'+fmt(v.next-u.xp)+' XP até o nível '+(v.level+1)+'</small></div></div><div class="attrs">'+ATTR.map(k=>'<div><small>'+attrLabels[k]+'</small><strong>'+attrs[k]+'</strong><small>Base '+c.stats[k]+'</small></div>').join('')+'</div><div class="power-panel"><small>Poder ativo · '+p.cost+' essência</small><strong>'+esc(p.name)+'</strong><p>'+esc(p.effect)+'</p></div><div class="card-actions">'+button(u.favorite?'★ Remover favorito':'☆ Marcar favorito','favorite',u.id,'primary')+button('Ver espécie','unitSpecies',c.id)+'</div>'+healPanel(s,id)+careerPanel(u)+craftPanel(u)+equipmentPanel(s,id));
}
const activeMissions=s=>s.missions.filter(x=>!x.claimed);
function missionExtra(m,compact=false){
 const item=itemById(m.gearReward),resource=resourceLabel(m.material),rewards=[];
 if(m.diamonds)rewards.push('💎 '+m.diamonds+' diamante');
 if(item)rewards.push(item.icon+' '+esc(item.name));
 if(resource)rewards.push(resource.icon+' '+(compact?'2':'2 '+resource.name));
 if(!rewards.length)return '';
 return '<span class="mission-extra'+(m.special?' rare':'')+'">'+rewards.join(' · ')+(compact?'':' · sucesso completo')+'</span>';
}
function missionView(s){
 const active=activeMissions(s);
 const ready=active.filter(x=>nowFor(s,clock())>=x.end).length;
 const offers=boardMissions(s),running=offers.filter(m=>statusOf(s,m)==='active').length,permanent=permanentMissions(s),permanentRunning=permanent.filter(m=>statusOf(s,m)==='active').length;
 const civic=civicMissions(s,nowFor(s,clock())),specials=missions.filter(m=>(m.chain||m.domain)&&specialAvailable(s,m)&&statusOf(s,m)==='open');
 const nav=subnav('missionMode',[['board','Rotativas '+offers.length],['world','Mundo '+permanent.length],['special','Contratos '+specials.length],['civic','Comunidades '+civic.length],['active','Em curso '+active.length+(ready?' · '+ready+' ✓':'')]],missionMode==='detail'?missionReturn:missionMode);
 const head='<div class="section-head"><div><h2>Expedições</h2><small>'+ (offers.length-running)+' rotativas livres · '+(permanent.length-permanentRunning)+' permanentes livres · '+active.length+' em curso</small></div></div>'+nav+'<div class="bulk-actions">'+button('📜 Recolher todas ('+ready+')','claimBatch','','primary',!ready)+'</div>';
 if(missionMode==='active'){
  const p=catalog(active.sort((a,b)=>a.end-b.end),'activeMissions');
  return head+'<div class="mission-active">'+(p.map(x=>{const m=M(x.template),r=R(m.region),done=nowFor(s,clock())>=x.end;return '<article class="active-mission"><div class="active-banner theme-'+(r?.palette||'osso')+'"><span>'+ (m.chain?m.chainIcon:missionIcons[m.kind])+'</span><div><h3>'+esc(m.name)+'</h3><small>'+esc(m.sourceName||r?.name||'Geral')+(m.tier?' · N'+m.tier:'')+' · '+Math.round(x.chance*100)+'%</small></div></div><div class="active-unit-row">'+x.unitIds.map(id=>'<span title="'+esc(displayName(s,id))+'">'+unitArt(s,id,'active-sprite')+'<small>'+esc(displayName(s,id))+'</small></span>').join('')+'</div><div class="active-order"><small>'+(done?'Recompensa disponível':'Tempo restante')+'</small><strong data-timer="'+x.end+'">'+txtTime(x.end-nowFor(s,clock()))+'</strong>'+button('Recolher','claim',x.id,'primary',!done)+'</div></article>';}).join('')||empty('Nenhuma expedição em andamento. Escolha uma missão no quadro.'))+'</div>';
 }
 if(missionMode==='detail'){
  const m=M(missionId);if(!m||statusOf(s,m)!=='open'){missionMode=missionReturn;return missionView(s);}
  const ids=eligibleParty(s,[...selected],true,teamLimit(s,m)),cost=partyCost(s,ids),pct=ids.length?Math.round(chance(s,m,ids)*100):0,r=R(m.region);
  return head+'<div class="mission-layout"><div class="mission-detail theme-'+(r?.palette||'osso')+'"><div class="mission-title"><span class="region-icon">'+(m.chain?m.chainIcon:missionIcons[m.kind])+'</span><div><small>'+esc(m.sourceName||r?.name||'Geral')+' · '+esc(m.kind)+(m.generated?' · Nível '+m.tier+(m.permanent?' · Permanente':''):'')+(m.chain?' · Etapa '+m.step+'/'+m.steps:m.domain?' · Ordem diária':'')+'</small><h2>'+esc(m.name)+'</h2></div>'+button('Voltar','missionMode',missionReturn)+'</div>'+(m.chain?'<small class="contract-name">'+esc(m.chainName)+'</small>':'')+'<p>'+esc(m.description)+'</p><div class="mission-metrics"><div><small>Tempo</small><strong>◷ '+dur(m)+'</strong></div><div><small>Atributos</small><strong>'+m.attr+' / '+m.secondary+'</strong></div><div><small>Dificuldade</small><strong>'+Math.round(m.difficulty)+'</strong></div><div><small>Recompensa base</small><strong>🪙 '+m.gold+' · ✧ '+m.xp+'</strong></div></div>'+missionExtra(m)+'<small class="profession-mini">'+professionById(missionProfession(m)).icon+' '+professionById(missionProfession(m)).name+' · +'+missionCareerXP(m,'sucesso')+' XP por servo no sucesso</small>'+(m.generated?'<small class="mission-reference">'+esc(TIERS[m.tier-1].reference)+' · referência '+Math.round(TIERS[m.tier-1].target*100)+'%</small>':'')+(m.quarry?'<div class="hunt-prize">'+sprite(m.quarry,'hunt-sprite')+'<small>Caçada bem-sucedida recupera um cadáver.</small></div>':'')+'</div><div class="deployment-panel">'+picker(true,m)+'<div class="mission-deploy"><div><small>Chance estimada</small><strong>'+pct+'%</strong>'+bar(pct,100)+'</div>'+button('Enviar expedição','mission',m.id,'primary',!ids.length)+'</div>'+'</div></div>';
 }
 const categories=[['all','Todas'],['scout','◈ Reconhecimento'],['explore','🧭 Campo'],['event','✦ Eventos'],['settlement','🏰 Assentamentos'],['domain','⚑ Domínios']];
 const permanentPool=permanent.filter(m=>(missionRegion==='all'||m.region===missionRegion)&&(!missionSite||m.site===missionSite)&&(missionSource==='all'||m.sourceKind===missionSource));
 const pool=catalog(missionMode==='civic'?civic:missionMode==='special'?specials:missionMode==='world'?permanentPool:offers.filter(m=>missionTier==='all'||m.tier===Number(missionTier)),'missionBoard');
 const regionName=missionRegion==='all'?'Todas as regiões':R(missionRegion)?.name||'Todas as regiões';
 const filters=missionMode==='civic'?'<small class="mission-reference">Pedidos de moradores e contratos pessoais. Expiram em 48h se não aceitos; acordos pessoais oferecem benefícios permanentes.</small>':missionMode==='special'?'<small class="mission-reference">Contratos de história e ordens diárias surgem ao resolver eventos e conquistar territórios. Caçadas específicas ficam no Bestiário.</small>':missionMode==='world'?'<div class="mission-toolbar"><button class="region-filter" data-action="regionPicker"><span>🗺 '+esc(regionName)+'</span><span>›</span></button><small>'+pool.length+' nesta seleção</small></div>'+(missionSite?'<div class="mission-site-filter"><small>📍 '+esc(localityById(missionSite)?.name)+'</small>'+button('Limpar local','missionClearSite')+'</div>':'')+'<div class="mission-tier-filters">'+categories.map(([id,label])=>button(label,'missionSource',id,id===missionSource?'primary':'')).join('')+'</div><small class="mission-reference">Permanentes · reabrem ao recolher o resultado · não ocupam vagas rotativas.</small>':'<div class="mission-toolbar"><small>'+pool.length+' contratos nesta seleção</small><small>Nova oferta ao recolher o resultado</small></div><div class="mission-tier-filters">'+[['all','Todas'],...TIERS.map(t=>[String(t.id),'N'+t.id+' · '+t.name])].map(([id,label])=>button(label,'missionTier',id,id===missionTier?'primary':'')).join('')+'</div>';
 return head+filters+'<div class="mission-board">'+(pool.map(m=>{
  const r=R(m.region),status=statusOf(s,m),label=status==='active'?'Em curso':status==='open'?'':'Indisponível';
  const badge=m.generated?'<span class="mission-tier tier-'+m.tier+'">N'+m.tier+(m.special?' ★':'')+'</span>':'<span class="mission-tier tier-4">★</span>';
  return '<button class="mission-card theme-'+(r?.palette||'osso')+' '+(m.special?'mission-rare ':'')+(status!=='open'?'mission-locked':'')+'" data-action="selectMission" data-id="'+esc(m.id)+'" '+(status!=='open'?'disabled':'')+'><span class="mission-card-top"><span class="mission-type">'+badge+' '+(m.chain?m.chainIcon:missionIcons[m.kind])+' '+esc(m.kind)+'</span><small>◷ '+dur(m)+'</small></span><strong>'+esc(m.name)+'</strong><span class="mission-region">'+esc(m.sourceName||r?.name||'Geral')+(m.permanent&&m.sourceKind==='scout'?(siteDiscovered(s,m.site)?' · Mapeado':' · A mapear'):'')+(m.chain?' · '+m.step+'/'+m.steps:'')+'</span><span class="mission-card-meta"><span>'+m.attr+' / '+m.secondary+'</span><span>🪙 '+m.gold+' · ✧ '+m.xp+'</span></span>'+missionExtra(m,true)+(label?'<span class="mission-label">'+esc(label)+'</span>':'')+'</button>';
 }).join('')||empty(missionMode==='civic'?'Nenhum pedido disponível. Reconheça locais ou conquiste assentamentos e aguarde acontecimentos.':missionMode==='special'?'Explore, resolva eventos e conquiste assentamentos para desbloquear contratos.':missionMode==='world'?'Nenhuma missão permanente nesta seleção. Reconheça ou explore os locais e resolva eventos para abrir mais oportunidades.':'Nenhuma missão nesta seleção.'))+'</div>';
}
const board=(n,items)=>'<div class="puzzle board-'+n+'">'+items.join('')+'</div>';
const gp=(label,g,action,index='',cls='',disabled=false)=>'<button class="'+cls+'" data-action="gamePlay" data-id="'+esc(g.id)+'" data-move="'+esc(action)+'" data-index="'+esc(index)+'" '+(disabled?'disabled':'')+'>'+esc(label)+'</button>';
const glyphButtons=(g)=>glyphs.map((x,i)=>gp(x,g,'glyph',i,'glyph'));
function fieldGame(s){const g=s.arcade.active;
 const event=eventById(s.exploration.active.eventId),o=event.options.find(x=>x.id===g.field.choice);
 const def=games.find(x=>x.id===g.kind);let play='';
 switch(g.kind){
 case 'runes':play=g.reveal?'<p>Memorize os glifos e depois oculte a sequência.</p><div class="glyph-sequence">'+g.sequence.map(i=>'<span>'+glyphs[i]+'</span>').join('')+'</div>'+gp('Memorizei · começar',g,'hide','','primary'):'<p>Sequência: '+g.input.length+'/'+g.sequence.length+' · Erros: '+g.errors+'/'+g.max+'</p><div class="glyph-sequence">'+g.sequence.map((i,j)=>'<span>'+ (j<g.input.length?glyphs[i]:'?')+'</span>').join('')+'</div>'+board(3,glyphButtons(g));break;
 case 'alchemy':play='<div class="puzzle-score"><div><small>Alvo</small><strong>'+g.target+'</strong></div><div><small>Mistura</small><strong>'+g.total+'</strong></div></div><p>'+g.moves+'/'+g.max+' reagentes usados. Selecione pelo menos dois.</p>'+board(3,g.values.map((x,i)=>gp((x>0?'+':'')+x,g,'ingredient',i,'glyph')));break;
 case 'maze':play='<p>Passos '+g.moves+'/'+g.max+' · avance até o portal verde.</p>'+board(5,Array.from({length:25},(_,i)=>{let near=Math.abs(i%5-g.pos%5)+Math.abs(Math.floor(i/5)-Math.floor(g.pos/5))===1;return gp(i===g.pos?'☠':i===g.goal?'⚑':g.walls.includes(i)?'▧':g.seen.includes(i)?'·':'',g,'step',i,i===g.pos?'player-cell':i===g.goal?'goal-cell':g.walls.includes(i)?'wall-cell':'',!near||g.walls.includes(i));}));break;
 case 'seals':play='<p>Toques '+g.moves+'/'+g.max+' · apague todos os nove selos.</p>'+board(3,g.board.map((v,i)=>gp(v?'✦':'·',g,'seal',i,v?'lit-cell glyph':'glyph')));break;
 case 'dig':play='<p>Relíquias '+g.found+'/4 · maldições '+g.damage+'/'+(2+Math.min(1,g.bonus))+' · escavações '+g.moves+'/'+g.max+'</p><small>O número informa quantos selos amaldiçoados existem nas oito casas vizinhas.</small>'+board(4,Array.from({length:16},(_,i)=>{const open=g.open.includes(i);return gp(open?(g.traps.includes(i)?'☠':g.treasures.includes(i)?'♦':'·'):String(adjacentTraps(g,i)),g,'dig',i,open?(g.traps.includes(i)?'trap-cell':'goal-cell'):'',open)}));break;
 case 'cipher':play='<p>Tentativas '+g.moves+'/'+g.max+' · três glifos distintos.</p><div class="glyph-sequence">'+Array.from({length:3},(_,i)=>'<span>'+(g.guess[i]===undefined?'?':glyphs[g.guess[i]])+'</span>').join('')+'</div>'+board(3,glyphButtons(g))+gp('Apagar último',g,'erase')+'<div class="guesses">'+g.history.map(h=>'<div>'+h.guess.map(i=>glyphs[i]).join(' ')+' · '+h.exact+' posição certa · '+h.near+' fora do lugar</div>').join('')+'</div>';break;
 case 'duel':{const signal=['O boneco ergue a espada acima da cabeça.','O boneco protege o tronco com o escudo.','O boneco recua e prepara uma estocada.'];play='<div class="puzzle-score"><strong>⚔</strong><div><small>Acertos</small><strong>'+g.correct+'/'+g.moves+'</strong></div></div><p>Rodada '+(g.moves+1)+'/6: '+signal[g.pattern[g.moves]]+'</p><small>Golpe alto: aparar; guarda: flanquear; estocada: esquivar.</small><div class="moves">'+gp('Aparar',g,'counter',0)+gp('Flanquear',g,'counter',1)+gp('Esquivar',g,'counter',2)+'</div>';break;}
 case 'fish':{const wave=g.pattern[g.moves];play='<div class="puzzle-score"><div><small>Tensão</small><strong>'+g.tension+'/'+(9+Math.min(2,g.bonus))+'</strong>'+bar(g.tension,9+Math.min(2,g.bonus))+'</div><div><small>Distância</small><strong>'+Math.max(0,g.distance)+'</strong></div></div><p>Turno '+(g.moves+1)+'/'+g.max+' · '+(wave>0?'A linha fica mais tensa':wave<0?'A tensão alivia':'Tensão estável')+'</p><small>Recolher aproxima 2, aumenta tensão 3. Soltar alivia 3, afasta 1. Esperar alivia 1.</small><div class="moves">'+gp('Recolher',g,'reel','','primary')+gp('Soltar',g,'release')+gp('Esperar',g,'wait')+'</div>';break;}
 case 'pairs':play='<p>Pares '+g.matched.length/2+'/6 · tentativas '+g.moves+'/'+g.max+'</p>'+board(4,g.cards.map((v,i)=>{const matched=g.matched.includes(i),open=g.open.includes(i);return gp(matched||open?glyphs[v]:'?',g,'card',i,matched?'goal-cell glyph':open?'lit-cell glyph':'glyph',matched||(g.open.length===1&&open));}));break;
 case 'mosaic':{const blank=g.board.indexOf(0);play='<p>Ordene 1–8, deixando o último espaço vazio. Movimentos '+g.moves+'/'+g.max+'</p>'+board(3,g.board.map((v,i)=>gp(v===0?'':String(v),g,'slide',i,v===0?'wall-cell':'glyph',!neighbors(blank,3).includes(i))));break;}
 case 'guards':play='<p>Guardiões '+g.guards.length+'/4 · movimentos '+g.moves+'/'+g.max+'</p><small>Não podem compartilhar linha, coluna ou diagonal. Toque em um guardião para removê-lo.</small>'+board(4,Array.from({length:16},(_,i)=>{const present=g.guards.includes(i),conflict=present&&guardConflict(g.guards,i);return gp(g.blocked?.includes(i)?'▧':present?'♜':'·',g,'place',i,g.blocked?.includes(i)?'wall-cell':conflict?'trap-cell glyph':present?'goal-cell glyph':'glyph',g.blocked?.includes(i));}));break;
 case 'pipes':play='<p>Giros '+g.moves+'/'+g.max+' · conecte de entrada superior esquerda até saída inferior direita.</p><div class="row between"><small>ENTRADA →</small><small>→ SAÍDA</small></div>'+board(3,g.board.map((v,i)=>gp(pipeGlyphs[v],g,'rotate',i,(i===0||i===8?'lit-cell ':'')+'glyph')));break;
 }
 return '<div class="field-challenge"><div class="section-head"><div><small>'+esc(currentSite(s).name)+' · Etapa '+g.field.stage+'/'+g.field.stages+'</small><h2>'+esc(event.title)+'</h2><small>'+esc(o.label)+'</small></div>'+button('Desistir (falha)','gameAbandon','','danger')+'</div><div class="challenge-meta"><span>'+def.icon+' '+esc(def.name)+'</span><span>'+g.field.attribute+' '+fmt(Math.round(g.field.power*10)/10)+' / '+g.field.difficulty+'</span><span>Margem +'+g.field.bonus+'</span></div>'+bar(g.field.stage-1,g.field.stages)+'<div class="puzzle-area">'+play+(g.message?'<p class="tag">'+esc(g.message)+'</p>':'')+'</div></div>';
}
function ritualAction(){return {type:'ritual',ritual:ritualId,target:ritualTarget,donor:ritualDonor,attr:ritualAttr};}
function ritualSlot(s,role,caption){
 const id=role==='donor'?ritualDonor:ritualTarget,r=rituals.find(x=>x.id===ritualId),c=r.target==='corpse'?s.corpses.find(x=>x.id===id):unitFor(s,id),name=id==='hero'?'Necromante':c?(c.nickname||C(c.species)?.name):'';
 return '<button class="ritual-slot" data-action="ritualPick" data-id="'+role+'">'+(name?sprite(id==='hero'?'hero':c.species,'ritual-small',r.target!=='corpse'&&id!=='hero'):'<span class="ritual-plus">+</span>')+'<span><small>'+esc(caption)+'</small><strong>'+esc(name||'Escolher')+'</strong>'+(c&&r.target!=='corpse'?'<small>Nv. '+servantProgress(c).level+'</small>':'')+'</span><b>›</b></button>';
}
function ritualView(s){
 const v=vitals(s,'hero'),header='<div class="section-head"><div><h2>Alquimia da Carcaça</h2><small>Matéria óssea e essência</small></div>'+(ritualId?button('Voltar','ritualBack'):'')+'</div><div class="ritual-resources"><span>🦴 <b>'+fmt(s.bones)+'</b> ossos</span><span>✦ <b>'+v.essence+'/'+v.essenceMax+'</b> essência</span></div>';
 const r=rituals.find(x=>x.id===ritualId);
 if(!r)return header+'<div class="ritual-grid">'+rituals.map(x=>'<button class="ritual-entry" data-action="ritualOpen" data-id="'+x.id+'"><span class="ritual-icon">'+x.icon+'</span><span><strong>'+esc(x.name)+'</strong><small>'+esc(x.desc)+'</small></span><b>›</b></button>').join('')+'</div>';
 const a=ritualAction(),q=ritualQuote(s,a,id=>busy(s,id)),target=unitFor(s,ritualTarget),attrs=r.id==='boil'&&target?'<div class="ritual-attrs">'+ATTR.map(k=>'<button class="'+(ritualAttr===k?'primary':'')+'" data-action="ritualAttr" data-id="'+k+'"><small>'+attrLabels[k]+'</small><strong>'+unitStats(target)[k]+(ritualAttr===k?' → '+(unitStats(target)[k]+1):'')+'</strong></button>').join('')+'</div>':'';
 return header+'<article class="ritual-workbench"><div class="ritual-title"><span class="ritual-icon">'+r.icon+'</span><div><h3>'+esc(r.name)+'</h3><small>'+esc(r.desc)+'</small></div></div>'+ritualSlot(s,'target',r.target==='corpse'?'Cadáver':r.id==='fusion'?'Servo preservado':'Alvo')+(r.id==='fusion'?ritualSlot(s,'donor','Servo consumido'):'')+attrs+
 '<div class="ritual-quote"><div class="row between"><strong>🦴 '+fmt(q.bones)+' ossos</strong><strong>✦ '+q.essence+' essência</strong></div>'+(q.note?'<p>'+esc(q.note)+'</p>':'')+(!q.ok?'<small class="ritual-warning">'+esc(q.reason)+'</small>':'')+'</div>'+
 button(r.id==='fusion'?'Confirmar fusão':r.id==='sacrifice'?'Sacrificar cadáver':'Realizar ritual','ritualConfirm','','primary',!q.ok)+'</article>';
}
function openRitualPick(s,role){
 const r=rituals.find(x=>x.id===ritualId);if(!r)return;
 const selected=unitFor(s,ritualTarget);
 let list=r.target==='corpse'?s.corpses.map(c=>({id:c.id,species:c.species,name:C(c.species).name,sub:'🦴 +'+ritualQuote(s,{ritual:'sacrifice',target:c.id}).gainBones+' · ✦ '+Math.ceil(C(c.species).threat),corpse:true})):
 s.units.filter(u=>!busy(s,u.id)&&(role!=='donor'||selected&&u.id!==selected.id&&u.species===selected.species)).map(u=>({id:u.id,species:u.species,name:displayName(s,u.id),sub:'Nv. '+servantProgress(u).level+(u.favorite?' · ★':'')}));
 if(r.target==='actor'&&!busy(s,'hero'))list.unshift({id:'hero',species:'hero',name:'Necromante',sub:'Essência'});
 const dlg=document.createElement('dialog');dlg.className='selection-dialog ritual-pick';dlg.setAttribute('aria-label','Escolha do ritual');
 dlg.innerHTML='<div class="choice-head"><h2>'+esc(role==='donor'?'Escolha outro servo da mesma espécie':r.target==='corpse'?'Escolha um cadáver':'Escolha o alvo')+'</h2>'+button('Fechar','closeInspect')+'</div><div class="choice-grid">'+(list.map(u=>'<button class="ritual-pick-card" data-action="ritualSelect" data-role="'+role+'" data-id="'+esc(u.id)+'">'+sprite(u.species,'ritual-small',!u.corpse&&u.id!=='hero')+'<span><strong>'+esc(u.name)+'</strong><small>'+esc(u.sub)+'</small>'+(u.corpse?'':vitalStrip(s,u.id))+'</span></button>').join('')||empty('Nenhum alvo disponível.'))+'</div>';
 document.body.append(dlg);dlg.addEventListener('close',()=>dlg.remove(),{once:true});renderSprites();dlg.showModal();
}

const refinedStrip=(values,all=false)=>'<div class="resource-strip refined-strip">'+industries.filter(f=>all||values[f.id]>0).map(f=>'<span title="'+esc(f.refined)+'">'+f.refinedIcon+' <b>'+fmt(values[f.id]||0)+'</b> '+esc(f.refined)+'</span>').join('')+'</div>';
const craftPanel=u=>'<h3>Especialidades industriais</h3><div class="career-sheet">'+industries.map(f=>'<div class="tile career-progress"><strong>'+f.icon+' '+esc(f.name)+'</strong><small>Nv. '+craftRank(u,f.id)+' · '+fmt(craftXP(u,f.id))+' XP</small></div>').join('')+'</div>';
function industryOrderCard(s,site,o,now){
 const r=recipeById(o.recipe),ready=orderReady(o,now),done=o.claimed+ready;
 return '<article class="tile industry-order" data-industry-site="'+esc(site)+'"><strong>'+r.icon+' '+esc(r.name)+' × '+o.count+'</strong><small>'+esc(localityById(site).name)+' · '+esc(displayName(s,o.actor))+' · '+(o.auto?'Recolha automática':'Recolha manual')+' · '+(o.local?'Estoque local':'Estoque central')+'</small><div class="row between"><span data-industry-progress>'+done+'/'+o.count+' produzidos · '+ready+' prontos</span><small data-industry-timer>'+txtTime(orderEnd(o)-now)+'</small></div>'+bar(done,o.count)+button('Recolher '+ready,'industryClaim',site,'primary',!ready)+'</article>';
}
function industryView(s,head){
 const d=s.industry,now=nowFor(s,clock()),ready=industryReady(s,now),owned=localities.filter(x=>s.settlements[x.id]?.owned);
 const header=head+'<section class="tile industry-stock"><h3>Depósito central</h3>'+resourceStrip(s.resources,true)+refinedStrip(d.refined,true)+'<small>O material recolhido dos assentamentos abastece a rede; escolha o estoque central ou o local ao preparar cada ordem.</small></section>';
 const allOrders='<div class="row between"><h3>Ordens industriais · '+Object.keys(d.orders).length+'</h3>'+button('Recolher todas ('+ready+')','industryCollectAll','','primary',!ready)+'</div><div class="industry-grid">'+(Object.entries(d.orders).map(([id,o])=>industryOrderCard(s,id,o,now)).join('')||empty('Nenhuma ordem em curso.'))+'</div>';
 const site=owned.find(x=>x.id===industrySite);
 if(!site)return header+allOrders+'<h3>Oficinas territoriais · '+Object.keys(d.workshops).length+'/'+owned.length+'</h3><div class="industry-grid">'+(owned.map(x=>{const f=industryById(siteResource(x.id));return '<button class="tile industry-site" data-action="industryOpen" data-id="'+esc(x.id)+'"><span class="region-icon">'+f.icon+'</span><span><strong>'+esc(x.name)+'</strong><small>'+esc(f.name)+' · '+(d.orders[x.id]?'Produzindo':d.workshops[x.id]?'Disponível':'Construir')+'</small></span><span>›</span></button>';}).join('')||empty('Conquiste um assentamento para instalar sua primeira oficina.'))+'</div>';
 const f=industryById(siteResource(site.id)),o=d.orders[site.id],built=d.workshops[site.id],canBuild=s.gold>=workshopCost.gold&&s.resources.wood>=workshopCost.wood&&s.resources.stone>=workshopCost.stone;
 return header+'<div class="row between"><div><h3>'+f.icon+' '+esc(f.name)+'</h3><small>'+esc(site.name)+'</small></div>'+button('Todas as oficinas','industryBack')+'</div><section class="tile"><strong>Estoque local</strong>'+depotStock(s,site.id)+button('Ver logística','logisticsFromOpen',site.id)+'</section>'+(!built?'<section class="tile"><h3>Instalar oficina</h3>'+resourceStrip(workshopCost,true)+button('Construir','industryBuild',site.id,'primary',!canBuild)+'</section>':(o?industryOrderCard(s,site.id,o,now):'<small>Oficina disponível · um artífice por ordem</small>')+'<div class="industry-grid">'+recipes.filter(r=>r.family===f.id).map(r=>{const open=recipeAvailable(s,site.id,r,regionOpen),max=Math.max(recipeBudget(s,r),recipeBudget(s,r,site.id));return '<article class="tile industry-recipe"><strong>'+r.icon+' '+esc(r.name)+'</strong><small>'+(r.kind==='refined'?'Refinamento':'Equipamento · Patamar '+(r.tier+1))+' · '+r.minutes+' min base/un.</small>'+resourceStrip({gold:r.gold,...r.raw},true)+refinedStrip(r.refined)+(r.kind==='gear'?'<small>'+gearBonus(itemById(r.output))+'</small>':'')+button(open?'Preparar ordem':'Plano bloqueado','industryPrepare',r.id,'primary',!open||!max||!!o||!available(s).length)+button('Enfileirar','industryQueuePrepare',r.id,'',!open||!s.logistics.budget||(s.logistics.queue[site.id]?.length||0)>=5)+'</article>';}).join('')+'</div>');
}
function openIndustryDialog(recipe,queue=false){
 const r=recipeById(recipe),s=state(),site=industrySite;if(!recipeAvailable(s,site,r,regionOpen)||!queue&&s.industry.orders[site])return;
 const dlg=document.createElement('dialog');dlg.className='creature-dialog bulk-dialog industry-dialog';document.body.append(dlg);
 const candidates=artisanCandidates(s,site,r,id=>busy(s,id)&&!(queue&&s.industry.orders[site]?.actor===id));industryDialog={dlg,site,recipe,queue,count:1,actor:candidates[0]?.id||'',auto:false,local:!recipeBudget(s,r)&&!!recipeBudget(s,r,site),repeat:false};
 dlg.addEventListener('close',()=>{if(industryDialog?.dlg===dlg)industryDialog=null;dlg.remove();},{once:true});
 renderIndustryDialog();dlg.showModal();
}
function renderIndustryDialog(){
 const b=industryDialog;if(!b)return;const s=state(),r=recipeById(b.recipe),max=b.queue?100:recipeBudget(s,r,b.local?b.site:null),candidates=artisanCandidates(s,b.site,r,id=>busy(s,id)&&!(b.queue&&s.industry.orders[b.site]?.actor===id)),row=candidates.find(c=>c.id===b.actor),p=b.dlg.querySelector('.bulk-roster')?.scrollTop||0;
 b.count=Math.max(1,Math.min(b.count,max));const q=b.count;
 b.dlg.innerHTML='<div class="choice-head"><h2>'+r.icon+' '+esc(r.name)+'</h2>'+button('Cancelar','closeInspect')+'</div><small>'+esc(localityById(b.site).name)+(b.queue?' · insumos serão reservados no despacho':' · até '+max+' unidades com os insumos atuais')+'</small><div class="bulk-actions">'+[1,5,10,25,max].filter((n,i,a)=>n>0&&n<=max&&a.indexOf(n)===i).map(n=>button(n===max?'Máx. '+n:String(n),'industryCount',String(n),q===n?'primary':'')).join('')+'</div><div class="bulk-actions">'+button('Estoque central','industryStock','central',!b.local?'primary':'')+button('Estoque local','industryStock','local',b.local?'primary':'')+(b.queue?'':button('Recolha manual','industryAuto','manual',!b.auto?'primary':'')+button('Recolha automática','industryAuto','auto',b.auto?'primary':'')+button(b.repeat?'✓ Repetir':'Repetir','industryRepeat','',b.repeat?'primary':'',!s.logistics.budget))+'</div><div class="bulk-metrics"><span><b>'+q+'</b> unidades</span><span><b>'+txtTime((row?.ms||0)*q)+'</b> duração total</span></div><small>'+(b.queue?'Fila: custo reservado apenas quando houver recursos, orçamento e artífice.':'Insumos reservados agora; repetição usa o orçamento diário configurado.')+'</small>'+resourceStrip({gold:r.gold*q,...Object.fromEntries(Object.entries(r.raw).map(([k,n])=>[k,n*q]))},true)+refinedStrip(Object.fromEntries(Object.entries(r.refined).map(([k,n])=>[k,n*q])))+'<div class="bulk-roster">'+(candidates.map(c=>'<button class="bulk-row '+(b.actor===c.id?'primary':'')+'" data-action="industryActor" data-id="'+esc(c.id)+'"><span><strong>'+(b.actor===c.id?'✓ ':'')+esc(displayName(s,c.id))+'</strong><small>Especialidade Nv. '+c.rank+(c.reserved?' · Equipe fixa':'')+'</small></span><b>'+txtTime(c.ms)+'/un.</b></button>').join('')||empty('Nenhum artífice livre.'))+'</div><div class="bulk-footer">'+button((b.queue?'Enfileirar · 🪙 ':'Confirmar · 🪙 ')+fmt(r.gold*q),'industryConfirm','','primary',!row||max<1)+'</div>';
 b.dlg.querySelector('.bulk-roster').scrollTop=p;
}
const cargoName=k=>cargoDefs.find(r=>r.key===k)?.name||k;
const depotButtons=(s,action,selected,exclude)=>'<div class="logistics-depots">'+depotIds(s).filter(id=>id!==exclude).map(id=>button(depotName(id),action,id,id===selected?'primary':'')).join('')+'</div>';
const depotStock=(s,id)=>'<div class="resource-strip">'+cargoDefs.filter(r=>stock(s,id,r.key)>0).map(r=>'<span title="'+esc(r.name)+'">'+r.icon+' <b>'+fmt(stock(s,id,r.key))+'</b></span>').join('')+'</div>';
const priorityName=n=>['','Baixa','Normal','Alta'][n||2];
const priorityButtons=(kind,id,index,r)=>'<div class="bulk-actions">'+[1,2,3].map(n=>button(priorityName(n),'logisticsPriority',JSON.stringify([kind,id,index,n]),(r.priority||2)===n?'primary':'')).join('')+'</div>';
function routeRules(s,now){
 const d=s.logistics;return '<h3>Rotas recorrentes · '+Object.keys(d.routes).length+'</h3><div class="industry-grid">'+(Object.entries(d.routes).map(([id,r])=>{const p=routePlan(s,r,now,{busy:id=>busy(s,id)}),transit=Object.values(d.convoys).some(c=>c.route===id);return '<article class="tile"><strong>'+esc(cargoName(r.key))+' · '+esc(depotName(r.from))+' → '+esc(depotName(r.to))+'</strong><small>Repor abaixo de '+r.min+' até '+r.max+' · reservar '+r.keep+' na origem</small><small>'+r.ids.length+' escoltas · '+(transit?'Em trânsito':p?'Pronta para despacho':'Aguardando estoque, escoltas ou orçamento')+'</small>'+priorityButtons('route',id,0,r)+button('Desativar rota','logisticsRouteStop',id)+'</article>';}).join('')||empty('Defina uma rota na aba Caravanas.'))+'</div>';
}
function managementView(s,head){
 const d=s.logistics,ids=depotIds(s),rows=ids.map(id=>({id,...(d.ledger[id]||{earned:0,spent:0,produced:0,lost:0,delivered:0})})),earned=rows.reduce((n,x)=>n+x.earned,0),spent=rows.reduce((n,x)=>n+x.spent,0);
 return head+'<section class="tile"><h3>Contabilidade desde a v0.8.4</h3><div class="bulk-metrics"><span><b>🪙 '+fmt(earned)+'</b> gerado</span><span><b>🪙 '+fmt(spent)+'</b> despesas</span><span><b>🪙 '+fmt(earned-spent)+'</b> saldo territorial</span><span><b>'+fmt(d.autoConvoys)+'</b> viagens auto</span></div><small>Ouro produzido inclui cofres locais; transferências internas não contam como receita. Não inclui combate, missões ou inventário.</small></section><div class="industry-grid">'+rows.map(r=>{const site=s.settlements[r.id],mat=site?siteResource(r.id):null;return '<article class="tile"><strong>'+esc(depotName(r.id))+'</strong>'+(site?'<small>'+site.workers.length+' trabalhadores · '+site.guards.length+' guardas · '+fmt(productionRate(s,r.id,site))+' '+esc(cargoName(mat))+'/h (potencial)</small>':'')+'<div class="bulk-metrics"><span><b>'+fmt(r.earned)+'</b> receita</span><span><b>'+fmt(r.spent)+'</b> despesas</span><span><b>'+fmt(r.earned-r.spent)+'</b> saldo</span><span><b>'+fmt(r.produced)+'</b> coletados</span><span><b>'+fmt(r.delivered)+'</b> entregues</span><span><b>'+fmt(r.lost)+'</b> perdidos</span></div></article>';}).join('')+'</div>';
}
function contractsView(s,top,now,owned){
 logIds=new Set([...logIds].filter(id=>available(s).some(u=>u.id===id)));
 return top+'<section class="tile"><h3>Contratos de abastecimento</h3><small>Um contrato diário por domínio. O NPC recebe a carga entregue e paga por unidade; não entra no estoque. Contratos de jogo inspirados no Atlas.</small><small>Origem da carga</small>'+depotButtons(s,'logisticsFrom',logFrom,'')+'<small>Escoltas · '+logIds.size+'/3</small><div class="logistics-escorts">'+available(s).map(u=>button((logIds.has(u.id)?'✓ ':'')+displayName(s,u.id),'logisticsEscort',u.id,logIds.has(u.id)?'primary':'',logIds.size===3&&!logIds.has(u.id))).join('')+'</div></section><div class="industry-grid">'+owned.map(id=>{const c=contractOffer(s,id,now),q=convoyQuote(s,logFrom,id,c.key,c.count,[...logIds]);return '<article class="tile"><strong>'+esc(c.npc)+'</strong><small>'+esc(depotName(id))+' · '+esc(c.theme)+'</small><strong>'+esc(cargoName(c.key))+' × '+c.count+'</strong><small>🪙 '+fmt(c.count*c.price)+' se íntegra · '+(q?'frete '+q.cost+' · '+q.minutes+' min':'escolha outra origem')+'</small>'+button(c.available?'Enviar contrato':'Contrato expedido hoje','logisticsContract',id,'primary',!c.available||!q||stock(s,logFrom,c.key)<c.count||s.gold<q.cost)+'</article>';}).join('')+'</div>';
}

function logisticsView(s,head){
 const d=s.logistics,ids=depotIds(s),now=nowFor(s,clock()),owned=ids.slice(1),ready=convoyReady(s,now).length;
 if(!ids.includes(logFrom))logFrom=CENTRAL;if(!ids.includes(logTo)||logTo===logFrom)logTo=ids.find(x=>x!==logFrom)||'';
 if(!owned.includes(logSite))logSite=owned[0]||'';
 if(logModeL==='community'){const totals=civicTotals(s);return head+'<section class="tile"><h3>🌐 Mundo vivo</h3><div class="bulk-metrics"><span><b>'+fmt(worldPopulation())+'</b> habitantes</span><span><b>'+fmt(s.society.interactions)+'</b> encontros simulados</span><span><b>'+owned.length+'</b> domínios</span><span><b>'+fmt(totals.events)+'</b> acontecimentos</span></div></section><div class="settlement-grid">'+localities.filter(site=>regionOpen(s,site.region)).map(site=>siteTile(s,site)).join('')+'</div>'+button('⚙ Gestão avançada','logisticsMode','depots');}
 const top=head+button('⚒ Oficinas avançadas','baseMode','industry')+subnav('logisticsMode',[['community','Domínios'],['depots','Estoques'],['routes','Caravanas'],['market','Comércio'],['budget','Automação'],['contracts','Contratos'],['manage','Gestão']],logModeL);
 if(logModeL==='manage')return managementView(s,top);
 if(logModeL==='contracts'&&owned.length)return contractsView(s,top,now,owned);
 if(logModeL==='depots')return top+'<div class="industry-grid">'+ids.map(id=>'<article class="tile logistics-stock"><strong>▣ '+esc(depotName(id))+'</strong>'+depotStock(s,id)+(id===CENTRAL?'<small>Estoque central sem teto</small>':(()=>{const site=s.settlements[id],c=warehouseCost(site),max=cargoCapacity(s,id),used=Math.max(...cargoDefs.map(r=>stock(s,id,r.key)));return '<small>Armazém Nv. '+(site.warehouse||0)+' · '+fmt(max)+' por material</small>'+bar(used,max)+button('Ampliar · 🪙 '+c.gold+' · 🪵 '+c.wood+' · 🪨 '+c.stone,'settlementWarehouse',id,'',site.warehouse>=10||s.gold<c.gold||s.resources.wood<c.wood||s.resources.stone<c.stone)+button('Oficina','industryOpen',id);})())+button('Enviar carga','logisticsFromOpen',id,'primary',ids.length<2)+'</article>').join('')+'</div>'+(!owned.length?empty('Conquiste um assentamento para abrir a rede logística.'):'');
 if(logModeL==='budget')return top+'<section class="tile"><h3>Orçamento diário compartilhado</h3><small>Limite para rotas automáticas e novas ordens da fila/repetições. Não gasta retroativamente em dias offline.</small><div class="bulk-metrics"><span><b>'+fmt(d.budget)+'</b> limite/dia</span><span><b>'+fmt(d.day===dayKey(now)?d.spent:0)+'</b> gasto hoje</span><span><b>'+fmt(availableBudget(s,now))+'</b> disponível</span></div><small>Limite em ouro</small><div class="bulk-actions">'+[0,50,100,250,500,1000,2500,10000].map(n=>button(n?'🪙 '+n:'Desligar','logisticsBudget',String(n),d.budget===n?'primary':'')).join('')+'</div><small>Saldo mínimo protegido</small><div class="bulk-actions">'+[0,100,250,500,1000,5000].map(n=>button(String(n),'logisticsReserve',String(n),d.reserve===n?'primary':'')).join('')+'</div></section><h3>Regras de produção</h3><div class="industry-grid">'+(Object.entries(d.rules).map(([id,r])=>'<article class="tile"><strong>'+esc(depotName(id))+'</strong><small>'+esc(recipeById(r.recipe).name)+' × '+r.count+' · '+esc(displayName(s,r.actor))+'</small><small>'+(r.local?'Estoque local':'Estoque central')+' · '+(s.industry.orders[id]?'Em produção':d.budget?'Aguardando orçamento, material e artífice':'Pausada')+'</small>'+priorityButtons('repeat',id,0,r)+button('Desativar repetição','logisticsStop',id)+'</article>').join('')||empty('Defina uma ordem recorrente na janela de preparação da oficina.'))+'</div>'+routeRules(s,now)+'<h3>Filas de fabricação</h3><div class="industry-grid">'+(Object.entries(d.queue).flatMap(([id,rows])=>rows.map((r,i)=>'<article class="tile"><strong>'+esc(depotName(id))+' · #'+(i+1)+'</strong><small>'+esc(recipeById(r.recipe).name)+' × '+r.count+' · '+esc(displayName(s,r.actor))+'</small>'+priorityButtons('queue',id,i,r)+button('Remover da fila','logisticsQueueRemove',JSON.stringify([id,i]))+'</article>')).join('')||empty('Enfileire receitas na oficina.'))+'</div>';
 if(!owned.length)return top+empty('Conquiste um assentamento primeiro.');
 if(logModeL==='market'){
  const count=logTradeCount;return top+'<h3>Mercado regional</h3><small>Compra e venda de materiais no estoque local · cota compartilhada de 40 unidades/dia por assentamento.</small>'+depotButtons(s,'logisticsMarketSite',logSite,CENTRAL)+'<div class="bulk-actions">'+[1,5,10,20,40].map(n=>button(String(n),'logisticsTradeCount',String(n),count===n?'primary':'')).join('')+'</div><div class="industry-grid">'+cargoDefs.map(r=>{const q=marketQuote(s,logSite,r.key,now);return '<article class="tile"><strong>'+r.icon+' '+esc(r.name)+'</strong><small>'+stock(s,logSite,r.key)+' em estoque · '+q.left+' na cota</small>'+button('Comprar '+count+' · 🪙 '+q.buy*count,'logisticsBuy',r.key,'primary',q.left<count||s.gold<q.buy*count||cargoRoom(s,logSite,r.key)<count)+button('Vender '+count+' · 🪙 '+q.sell*count,'logisticsSell',r.key,'',q.left<count||stock(s,logSite,r.key)<count)+'</article>';}).join('')+'</div>';
 }
 const inTransit='<div class="row between"><h3>Caravanas · '+Object.keys(d.convoys).length+'</h3>'+button('Recolher todas ('+ready+')','logisticsClaimAll','','primary',!ready)+'</div><div class="industry-grid">'+(Object.entries(d.convoys).map(([id,c])=>'<article class="tile logistics-convoy"><strong>🚚 '+esc(cargoName(c.key))+' × '+c.count+'</strong><small>'+esc(depotName(c.from))+' → '+esc(depotName(c.to))+'</small><small>'+c.ids.length+' escoltas · '+(c.contract?'Contrato · ':c.auto?'Automática · ':'')+'<span data-convoy-timer="'+c.end+'">'+txtTime(c.end-now)+'</span></small>'+(!c.auto&&c.lost&&c.recovered===undefined?'<div class="cargo-incident" '+(c.end>now?'hidden':'')+'><small>⚠ '+esc(c.event)+' · '+c.lost+' em risco</small>'+button('Resgatar · 🪙 '+rescueCost(c),'logisticsRecoverPay',id,'',s.gold<rescueCost(c))+button('Desvio · +5 min','logisticsRecoverDetour',id,'',!c.ids.length)+'</div>':'')+button('Receber carga','logisticsClaim',id,'primary',c.end>now)+'</article>').join('')||empty('Nenhuma caravana em trânsito.'))+'</div>';
 logIds=new Set([...logIds].filter(id=>available(s).some(u=>u.id===id)));const count=Math.min(logCount,stock(s,logFrom,logKey),cargoRoom(s,logTo,logKey),100),q=convoyQuote(s,logFrom,logTo,logKey,count,[...logIds]);
 return top+inTransit+routeRules(s,now)+'<section class="tile"><h3>Despachar caravana</h3><small>Origem</small>'+depotButtons(s,'logisticsFrom',logFrom,logTo)+'<small>Destino</small>'+depotButtons(s,'logisticsTo',logTo,logFrom)+'<small>Carga</small><div class="logistics-cargo">'+cargoDefs.map(r=>button(r.icon+' '+r.name+' · '+stock(s,logFrom,r.key),'logisticsCargo',r.key,logKey===r.key?'primary':'')).join('')+'</div><div class="bulk-actions">'+[1,5,10,25,50,100].map(n=>button(n===100?'Máx. 100':String(n),'logisticsCount',String(n),logCount===n?'primary':'',n!==100&&n>stock(s,logFrom,logKey))).join('')+'</div><small>Escolta opcional · '+logIds.size+'/3</small><div class="logistics-escorts">'+available(s).map(u=>button((logIds.has(u.id)?'✓ ':'')+displayName(s,u.id),'logisticsEscort',u.id,logIds.has(u.id)?'primary':'',logIds.size===3&&!logIds.has(u.id))).join('')+'</div>'+(q?'<div class="bulk-metrics"><span><b>'+count+'</b> carga</span><span><b>'+q.minutes+' min</b> viagem</span><span><b>'+Math.round(q.risk*100)+'%</b> risco</span><span><b>🪙 '+q.cost+'</b> frete</span></div><small>'+esc(q.theme)+' · se houver incidente, perde '+q.loss+' unidades.</small>':'<small>Selecione material disponível e destino.</small>')+button('Despachar','logisticsSend','','primary',!q||s.gold<q.cost)+'</section><section class="tile"><h3>Automatizar esta rota</h3><small>Dispara quando destino + carga em trânsito ficam abaixo do mínimo. Preenche até a meta, preserva o estoque de origem e usa o orçamento diário.</small><small>Mínimo no destino</small><div class="bulk-actions">'+[5,10,25,50,100].map(n=>button(String(n),'routeMin',String(n),logMin===n?'primary':'')).join('')+'</div><small>Meta do destino</small><div class="bulk-actions">'+[25,50,100,150,250].map(n=>button(String(n),'routeMax',String(n),logMax===n?'primary':'',n<=logMin||n>cargoCapacity(s,logTo))).join('')+'</div><small>Reserva na origem</small><div class="bulk-actions">'+[0,10,25,50,100].map(n=>button(String(n),'routeKeep',String(n),logKeep===n?'primary':'')).join('')+'</div><small>Prioridade</small><div class="bulk-actions">'+[1,2,3].map(n=>button(priorityName(n),'routePriority',String(n),logPriority===n?'primary':'')).join('')+'</div>'+button('Salvar rota recorrente','logisticsRoute','','primary',!d.budget||!logTo||logMin>=logMax||logMax>cargoCapacity(s,logTo))+'</section>';
}

function base(s){
 const nav=subnav('baseMode',[['hub','Cripta'],['train','Treino'],['market','Mercado'],['build','Obras'],['arsenal','Arsenal'],['logistics','Domínios'],...(baseMode==='industry'?[['industry','Oficinas']]:[])],baseMode);
 const head='<div class="section-head"><div><h2>Cripta do Necromante</h2><small>'+available(s).length+' servos livres · '+s.corpses.length+' cadáveres · '+s.training.length+'/'+trainingSlots(s)+' treinos</small></div></div>'+nav;
 if(baseMode==='industry')return industryView(s,head);
 if(baseMode==='logistics')return logisticsView(s,head);
 if(baseMode==='hub'){
  const ready=regions.filter(r=>conquered(s,r.id)&&s.tribute[r.id]!==dayKey(nowFor(s,clock()))).length;
  const stations=[
   ['altar','⚰','Altar de reanimação',s.corpses.length+' cadáveres · '+s.diamonds+' 💎','Reanimar','cryptCorpses'],
   ['train','⚔','Câmara de treinamento',s.training.length+'/'+trainingSlots(s)+' vagas · '+s.training.filter(x=>x.end<=nowFor(s,clock())).length+' prontas','Treinar','baseMode'],
   ['treasury','🪙','Tesouraria',ready+' tributos disponíveis','Recolher','baseMode'],
   ['market','💎','Mercado',CONFIG.diamondPrice+' ouro por diamante','Comprar','baseMode'],
   ['library','📚','Arquivo de grimórios',Object.keys(servantPowers).length+' escolas de poder','Consultar','baseMode'],
   ['watch','🏰','Torre de Vigília',Object.values(s.settlements).filter(d=>d.owned).length+' assentamentos','Administrar','cryptTerritory'],
   ['build','⚒','Forja e construções',Object.values(s.upgrades).reduce((sum,v)=>sum+v,0)+' níveis construídos','Aprimorar','baseMode'],
   ['army','☠','Legião',s.units.length+' servos','Ver servos','cryptArmy'],['hero','♥','Enfermaria',vitals(s,'hero').hp+'/'+vitals(s,'hero').hpMax+' PV · cura coletiva','Recuperar','bulkHeal'],['arsenal','⚔','Arsenal','Equipar necromante e servos','Forjar','baseMode'],['industry','⚒','Oficinas avançadas',Object.keys(s.industry.workshops).length+' oficinas · '+Object.keys(s.industry.orders).length+' ordens','Produzir','baseMode'],['logistics','🏰','Domínios vivos',Object.keys(s.logistics.convoys).length+' caravanas · '+Object.keys(s.logistics.rules).length+' regras','Administrar','baseMode']
  ];
  return head+'<div class="crypt-grid">'+stations.map(([id,icon,title,detail,verb,action])=>'<button class="crypt-station" data-action="'+action+'" data-id="'+id+'"><span class="station-icon">'+icon+'</span><span><strong>'+esc(title)+'</strong><small>'+esc(detail)+'</small><span class="station-link">'+esc(verb)+' ›</span></span></button>').join('')+'</div>';
 }
 const back=button('← Cripta','baseMode','hub');
 if(baseMode==='arsenal'){
  return head+resourceStrip(s.resources,true)+'<div class="section-head"><h3>Equipamentos à venda</h3>'+button('Minha ficha','heroDetail')+'</div><div class="equipment-shop">'+gear.map(i=>{const open=regions.some(r=>r.rank>=i.tier&&regionOpen(s,r.id)),afford=s.gold>=i.gold&&Object.entries(i.materials).every(([k,n])=>s.resources[k]>=n);return '<article class="tile"><span class="region-icon">'+i.icon+'</span><strong>'+esc(i.name)+'</strong><small>'+gearSlots[i.slot]+' · Patamar '+(i.tier+1)+'</small><small>'+gearBonus(i)+'</small>'+resourceStrip({gold:i.gold,...i.materials})+'<div class="bulk-actions">'+button(open?'Adquirir':'Bloqueado','buyGear',i.id,'',!open||!afford)+button('Em lote','bulkGear',i.id,'primary',!open||!afford)+'</div>'+'</article>';}).join('')+'</div>';
 }
 if(baseMode==='train'){
  const p=programs.find(x=>x.id===trainingProgram)||programs[0];
  const u=unitFor(s,trainingActor),allowed=u&&!busy(s,u.id);
  if(u&&!allowed)trainingActor='';
  const ready=nowFor(s,clock()),orders=s.training;
  return head+'<div class="section-head"><h3>Treinamento dos servos</h3><small>XP individual · sem saque</small></div><div class="training-layout"><section class="training-plan"><div class="training-programs">'+programs.map(q=>'<button class="training-program '+(q.id===p.id?'primary':'')+'" data-action="trainProgram" data-id="'+q.id+'"><span>'+q.icon+'</span><strong>'+esc(q.name)+'</strong><small>◷ '+dur(q)+' · '+q.attr+'/'+q.secondary+'</small><small>🪙 '+q.gold+' · 🦴 '+q.bones+'</small></button>').join('')+'</div><div class="training-assignment"><button class="train-slot" data-action="trainPick" aria-label="Escolher servo para treinamento" '+(orders.length>=trainingSlots(s)?'disabled':'')+'>'+(allowed?unitArt(s,u.id,'active-sprite')+'<span><strong>'+esc(displayName(s,u.id))+'</strong><small>+'+trainingXP(p,unitStats(u))+' XP</small></span>':'<span class="plus">+</span><span>Escolher servo</span>')+'</button><div class="training-deploy"><small>'+esc(p.description)+'</small><strong>🪙 '+p.gold+' · 🦴 '+p.bones+'</strong>'+button('Iniciar treino','trainStart',p.id,'primary',!allowed||orders.length>=trainingSlots(s)||s.gold<p.gold||s.bones<p.bones)+'</div></div></section><section class="training-orders"><div class="section-head"><h3>Treinos em curso</h3><small>'+orders.length+'/'+trainingSlots(s)+'</small></div>'+(orders.length?orders.map(t=>{const def=programs.find(q=>q.id===t.program),done=ready>=t.end;return '<article class="training-order">'+unitArt(s,t.unitId,'active-sprite')+'<div><strong>'+esc(displayName(s,t.unitId))+'</strong><small>'+esc(def.name)+' · +'+t.xp+' XP</small><small data-training-status>'+ (done?'Treino concluído':'Tempo restante')+'</small><strong data-training-timer="'+t.end+'">'+txtTime(t.end-ready)+'</strong></div>'+button('Recolher','trainClaim',t.id,'primary',!done)+'</article>';}).join(''):empty('Nenhum servo treinando.'))+'<small>O servo fica ocupado até recolher o XP. A Cripta de Servos libera mais vagas nos níveis 2 e 4.</small></section></div>';
 }
 if(baseMode==='treasury'){
  const list=regions.filter(r=>conquered(s,r.id)),p=catalog(list,'domains'),today=dayKey(nowFor(s,clock()));
  return head+'<div class="section-head"><h3>Tributos dos territórios</h3>'+back+'</div><div class="domain-grid">'+(p.map(r=>{const y=tributeYield(s,r.id),used=s.tribute[r.id]===today;return '<article class="domain-card theme-'+r.palette+'"><div class="row between"><span class="region-icon">'+r.icon+'</span><small>'+ (used?'Recebido hoje':'Disponível')+'</small></div><strong>'+esc(r.name)+'</strong>'+money(y.gold)+'<small>🦴 '+y.bones+'</small>'+button(used?'Recebido':'Recolher tributo','tribute',r.id,'primary',used)+'</article>';}).join('')||empty('Conquiste uma região para receber tributos.'))+'</div>';
 }
 if(baseMode==='library'){
  const p=catalog(Object.entries(servantPowers),'build');
  return head+'<div class="section-head"><h3>Catálogo de poderes</h3>'+back+'</div><div class="region-grid power-grid">'+p.map(([id,power])=>'<article class="ritual-card"><small>'+esc(profiles[id].name)+'</small><h3>'+esc(power.name)+'</h3><p>'+esc(power.effect)+'</p><small>'+power.attr+' · '+power.cost+' essência · Recarga 2 turnos</small><small>'+s.units.filter(u=>C(u.species)?.profile===id).length+' servos vinculados</small></article>').join('')+'</div>';
 }
 if(baseMode==='market')return head+'<div class="market-grid"><div class="tile market-tile"><div class="big-symbol">💎</div><h3>Diamante necromântico</h3><p>Reanima qualquer cadáver derrotado. Uma criatura por diamante.</p>'+button('Comprar · '+CONFIG.diamondPrice+' ouro','buy','','primary',s.gold<CONFIG.diamondPrice)+'</div><div class="tile"><h3>Matéria óssea</h3><p>Receba ossos em batalhas, expedições, rituais e regiões conquistadas.</p>'+button('Ver tributos','baseMode','treasury')+'</div><div class="tile crypt-status"><span class="region-icon">🏰</span><h3>Instalações</h3><p>'+upgrades.length+' construções · '+Object.values(s.upgrades).reduce((sum,v)=>sum+v,0)+' níveis erguidos</p><p>Servos e expedições sem limite de comando</p>'+button('Ver construções','baseMode','build','primary')+'</div></div>';
 const p=catalog(upgrades,'build');return head+'<div class="region-grid build-grid">'+p.map(u=>{const lv=s.upgrades[u.id],cost=upgradeCost(s,u);return '<article class="ritual-card"><span class="region-icon">'+u.icon+'</span><h3>'+esc(u.name)+'</h3><p>'+esc(u.description)+(u.id==='cripta'?' Mais uma vaga de treinamento nos níveis 2 e 4.':'')+'</p><small>Nível '+lv+'/'+u.max+'</small>'+bar(lv,u.max)+button(lv>=u.max?'Máximo':'🪙 '+cost.gold+' · 🦴 '+cost.bone,'upgrade',u.id,'primary',lv>=u.max||s.gold<cost.gold||s.bones<cost.bone)+'</article>'}).join('')+'</div>';
}
const normalized=t=>String(t||'').normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();
function questRows(s,metrics=chronicleMetrics(s)){
 return quests.map(q=>{const value=questValue(s,q,metrics),claimed=!!s.progress.questClaims[q.id];return {q,value,claimed,ready:!claimed&&value>=q.target,ratio:Math.min(1,value/q.target)};});
}
function visibleQuests(rows){
 const query=normalized(questSearch.trim());
 return rows.filter(({q,claimed,ready})=>(questCategory==='all'||q.category===questCategory)&&
 (questStatus==='all'||questStatus==='pending'&&!claimed||questStatus==='ready'&&ready||questStatus==='done'&&claimed)&&
 (!query||normalized(q.name+' '+q.desc+' '+(R(q.region)?.name||'')).includes(query)));
}
function questJournal(s,nav){
 const rows=questRows(s),done=rows.filter(x=>x.claimed).length,ready=rows.filter(x=>x.ready).length;
 const cats=[{id:'all',icon:'🏆',name:'Todas'},...chronicleCategories];
 const visible=visibleQuests(rows).sort((a,b)=>Number(a.claimed)-Number(b.claimed)||Number(b.ready)-Number(a.ready)||b.ratio-a.ratio||a.q.target-b.q.target||a.q.name.localeCompare(b.q.name,'pt-BR'));
 const p=catalog(visible,'quests'),selectedReady=visible.filter(x=>x.ready).length;
 const cards=p.map(({q,value,claimed,ready,ratio})=>{
  const cat=chronicleCategories.find(c=>c.id===q.category);
  return '<article class="quest '+(claimed?'quest-done':ready?'quest-ready':ratio?'quest-progress':'')+'"><div class="quest-content"><div class="quest-meta"><small>'+cat.icon+' '+esc(cat.name)+'</small>'+(ready?'<small class="quest-ready-label">✓ Pronto</small>':'')+'</div><h3>'+esc(q.name)+'</h3><small class="quest-description">'+esc(q.desc)+'</small><div class="quest-progress-line">'+bar(value,q.target)+'<small>'+fmt(Math.min(value,q.target))+'/'+fmt(q.target)+'</small></div><div class="quest-loot">'+(q.gold?'<span>🪙 '+fmt(q.gold)+'</span>':'')+(q.diamonds?'<span>💎 '+fmt(q.diamonds)+'</span>':'')+(q.bones?'<span>🦴 '+fmt(q.bones)+'</span>':'')+(q.xp?'<span>✧ '+fmt(q.xp)+'</span>':'')+'</div></div>'+button(claimed?'✓ Recebido':ready?'Recolher':'Em progresso','quest',q.id,ready?'primary':'',claimed||!ready)+'</article>';
 }).join('');
 return '<div class="section-head"><div><h2>Crônica do Necromante</h2><small>'+fmt(done)+'/'+fmt(quests.length)+' objetivos recebidos · '+ready+' prontos</small></div></div>'+nav+
 '<div class="chronicle-summary"><div class="chronicle-meter"><div class="row between"><strong>🏆 '+fmt(done)+' conquistas</strong><small>'+Math.floor(done/quests.length*100)+'%</small></div>'+bar(done,quests.length)+'</div>'+button('Recolher '+selectedReady,'questBatch','','primary chronicle-claim-all',selectedReady<1)+'</div>'+
 '<div class="quest-status-filter">'+[['pending','A conquistar'],['ready','Prontos '+ready],['done','Recebidos '+done],['all','Todos']].map(([id,label])=>button(label,'questStatus',id,questStatus===id?'primary':'')).join('')+'</div>'+
 '<div class="quest-category-grid">'+cats.map(c=>{const group=c.id==='all'?rows:rows.filter(x=>x.q.category===c.id),n=group.filter(x=>x.ready).length;return '<button data-action="questCategory" data-id="'+c.id+'" class="'+(questCategory===c.id?'primary':'')+'" aria-pressed="'+(questCategory===c.id)+'"><span>'+c.icon+' '+esc(c.name)+'</span>'+(n?'<b>'+n+'</b>':'')+'</button>';}).join('')+'</div>'+
 '<div class="quest-search-row"><input id="questSearch" type="search" value="'+esc(questSearch)+'" placeholder="Buscar objetivo…" aria-label="Buscar objetivo"><small>'+fmt(visible.length)+' resultados</small></div>'+
 '<div class="quest-list">'+(cards||empty(questStatus==='ready'?'Nenhum objetivo pronto nesta seleção.':'Nenhum objetivo nesta seleção.'))+'</div>';
}
function journal(s){const nav=subnav('logMode',[['quests','Objetivos'],['history','História'],['field','Exploração'],['avatar','Avatar']],logMode);if(logMode==='history'){const p=catalog(s.log,'history');return '<h2>Crônica de '+esc(s.name)+'</h2>'+nav+'<div class="history-grid">'+(p.map(x=>'<div class="log"><small>'+new Date(x.at).toLocaleString('pt-BR')+'</small><br>'+esc(x.msg)+'</div>').join('')||empty('A crônica ainda não foi escrita.'))+'</div>';}
 if(logMode==='field'){
 const results=s.exploration.results,total=Object.keys(results).length,head='<div class="section-head"><div><h2>Diário de exploração</h2><small>'+total+'/'+microEvents.length+' eventos · '+Object.keys(s.exploration.visits).length+'/'+localities.length+' localidades exploradas</small></div></div>'+nav;
 if(fieldRegion){const r=R(fieldRegion);return head+button('← Todas as regiões','fieldRegion','')+'<h3>'+esc(r.name)+'</h3><div class="field-archive-detail">'+regionSites(r.id).map(site=>'<article class="tile"><h3>'+site.icon+' '+esc(site.name)+'</h3>'+placeNpc(s,site)+site.events.map(id=>{const result=results[id],e=eventById(id);return result?'<div class="field-record"><strong>'+esc(e.title)+'</strong><small>'+esc(result.outcome==='success'?e.options.find(o=>o.id===result.choice).success:'Tentativa parcial · experiência adquirida')+'</small></div>':'<div class="field-record"><small>✦ História não descoberta</small></div>';}).join('')+'</article>').join('')+'</div>';}
 const p=catalog(regions,'history:fieldArchive');return head+'<div class="history-grid field-archive">'+p.map(r=>{const sites=regionSites(r.id),done=sites.reduce((n,x)=>n+siteProgress(s,x.id).done,0);return '<button class="place-card" data-action="fieldRegion" data-id="'+r.id+'"><span class="place-icon">'+r.icon+'</span><span><strong>'+esc(r.name)+'</strong><small>'+sites.length+' locais · '+sites.filter(x=>siteProgress(s,x.id).visits).length+' explorados</small></span><small class="place-count">'+done+'/'+(sites.length*2)+'</small></button>';}).join('')+'</div>';
 }
 if(logMode==='avatar'){const p=stats(s);return '<h2>Crônica do Necromante</h2>'+nav+'<div class="tile"><h3>'+esc(s.name)+' · Nível '+level(s)+'</h3><p>XP no jogo '+fmt(s.xp)+' · atributos derivados do Avatar Upgrade e da progressão local.</p><div class="attrs">'+ATTR.map(k=>'<div><strong>'+k+' '+p[k]+'</strong><br><small>XP '+fmt(s.avatar.xp[k])+'</small></div>').join('')+'</div></div>';}
 return questJournal(s,nav);

}
function renderSave(){
 const b=$('#saveButton'),status=$('#saveState'),p=syncPresentation(record,{online:navigator.onLine,busy:syncing,error:syncError,sandbox});
 b.disabled=!record||locked;b.dataset.kind=p.kind;b.title=p.confirmed?'Progresso confirmado na nuvem. Pode trocar de dispositivo.':syncError||'Salvar localmente e sincronizar com a nuvem quando disponível.';
 status.textContent=p.label;
 status.setAttribute('aria-live','polite');
 $('#status').disabled=!record||locked;
}
function render(){
 gridCols=2;renderSave();
 if(!record){$('#hud').innerHTML='';$('#nav').innerHTML='';$('#view').textContent=authError||'Carregando o save local…';return;}
 const s=state(),p=stats(s),r=R(s.region),readyQuests=questRows(s).filter(x=>x.ready).length;if(tab==='missions')selected=new Set(eligibleParty(s,[...selected],true,teamLimit(s,M(missionId))));
 $('#hud').innerHTML='<span title="Ouro">🪙 <strong>'+fmt(s.gold)+'</strong></span><span title="Diamantes">💎 <strong>'+s.diamonds+'</strong></span><span title="Matéria óssea">🦴 <strong>'+s.bones+'</strong></span><span title="Nível">☠ <strong>Nv. '+level(s)+'</strong></span><span title="Servos">👥 <strong>'+s.units.length+'</strong></span>';

 $('#nav').innerHTML=tabs.map(([id,icon,label])=>'<button data-nav="'+id+'" class="'+(tab===id?'active':'')+'"><span>'+icon+'</span>'+label+(id==='missions'&&activeMissions(s).length?' <b>'+activeMissions(s).length+'</b>':id==='world'&&s.arcade.active?.field&&s.arcade.active.status==='playing'?' <b>✦</b>':id==='log'&&readyQuests?' <b class="chronicle-nav-count" title="'+readyQuests+' objetivos prontos">'+(readyQuests>99?'99+':readyQuests)+'</b>':'')+'</button>').join('');
 let html='';
 if(tab==='world')html=world(s,r);
 else if(tab==='army')html=army(s);
 else if(tab==='missions')html=missionView(s);
 else if(tab==='games')html=ritualView(s);
 else if(tab==='base')html=base(s);
 else if(tab==='log')html=journal(s);
 else if(sandbox){html='<h2>Laboratório de campanha</h2><div class="tile"><p>Ambiente isolado: todas as regiões acessíveis, recursos e servos de teste. Nenhum progresso ou recompensa é enviado ao jogo principal.</p><a class="link-button" href="./">Voltar ao jogo principal</a>'+button('Reiniciar ambiente de teste','sandboxReset','','danger')+'</div>'; }
 else{html='<h2>Configurações</h2><div class="settings-grid"><div class="tile"><h3>Avatar Upgrade</h3><p>'+ (s.avatar.updatedAt?'Atributos importados em '+esc(new Date(s.avatar.updatedAt).toLocaleString('pt-BR')):'Modo inicial: atributos provisórios até a primeira sincronização.')+'</p><div class="attrs">'+ATTR.map(k=>'<div><strong>'+k+' '+p[k]+'</strong><br><small>XP '+s.avatar.xp[k]+'</small></div>').join('')+'</div></div><div class="tile"><h3>Sincronização · 60 min</h3><p>Local: IndexedDB · '+(offlineReady?'cache PWA ativo':'cache PWA ainda não confirmado')+' · revisão '+record.rev+'</p><p>Conta: '+(isLocal()?'Não vinculada — jogo local, sem acesso à nuvem':esc(record.profile.name)+' · '+esc(record.profile.email))+'</p><label>URL do backend de sincronização (/exec)<input id="endpoint" value="'+esc(record.settings.url||'')+'" placeholder="https://script.google.com/macros/s/.../exec"></label><label>URL de login Google (/exec)<input id="loginEndpoint" value="'+esc(record.settings.loginUrl||'')+'" placeholder="https://script.google.com/macros/s/.../exec"></label><div class="row">'+button('Salvar URLs','config')+button(isLocal()?'Vincular conta e sincronizar':'Sincronizar agora','sync','','primary')+(isLocal()?'':button('Restaurar da nuvem','restore','','danger')+button('Renovar login','renew')+button('Sair / trocar jogador','logout','','danger'))+'</div><small>Somente a sincronização e os dados do Avatar Upgrade exigem conta autorizada.</small><p>'+esc(syncError||'Última sincronização: '+(record.lastSync?new Date(record.lastSync).toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo'}):'nenhuma'))+'</p></div><div class="tile"><h3>Backup local</h3><div class="row">'+button('Exportar save JSON','export')+button('Importar save JSON','import')+'</div><input id="importFile" type="file" accept=".json,application/json" hidden><p>Importação substitui o progresso local. Faça backup antes.</p></div><div class="tile"><h3>Laboratório de campanha</h3><p>Teste regiões, servos e batalhas sem alterar seu save real.</p><a class="link-button" href="?teste=1">Abrir modo de teste</a></div></div>';}
 const view=$('#view'),nextScreen=screenKey(s);
 if(renderedScreen)scrollPositions.set(renderedScreen,view.scrollTop);
 if(scrollPositions.size>100)scrollPositions.delete(scrollPositions.keys().next().value);
 renderedScreen=nextScreen;
 view.style.setProperty('--cols',gridCols);view.dataset.tab=tab;view.innerHTML=html;
 view.scrollTop=scrollPositions.get(nextScreen)||0;
 renderSprites();
 if(locked)document.querySelectorAll('#app [data-action]').forEach(b=>b.disabled=true);
}
async function persist(target=record){migrate(target.game);await save(target);}
async function run(a){
 const before=record.game;
 try{record.game=act(before,a,clock());await persist();}
 catch(e){record.game=before;notice(e.message);render();return null;}
 if(a.type==='strike'&&before.battle&&record.game.battle)combatFx={hero:record.game.battle.hp-before.battle.hp,enemy:record.game.battle.enemyHp-before.battle.enemyHp};
 if(['mission','travel'].includes(a.type)){selected.clear();}if(a.type==='mission'){missionMode='active';notice('Expedição enviada.');}
 if(a.type==='settlementAttack'){assaultTeam.clear();notice('Assalto enviado.');}if(a.type==='buyGear')notice('Equipamento guardado no inventário.');
 if(a.type==='setCombatParty')notice('Equipe de combate salva localmente.');
 if(a.type==='industryStart')notice('Ordem industrial iniciada.');if(a.type==='logisticsSend')notice('Caravana despachada.');if(a.type==='logisticsTrade')notice('Negociação concluída.');
 if(a.type==='trainStart'){trainingActor='';notice('Treinamento iniciado.');}
 if(a.type==='gamePlay'||a.type==='gameAbandon'||a.type==='exploreChoice')worldMode='encounters';
 if(a.type==='travel'){worldMode='encounters';domainId='';domainPath='';settlementId='';}
 return rewardSummary(before,record.game,a);
}
function showReward(result){
 if(!result)return;
 const dlg=document.createElement('dialog');
 dlg.className='reward-dialog reward-'+result.tone;
 dlg.setAttribute('aria-labelledby','reward-title');
 dlg.setAttribute('aria-describedby','reward-subtitle');
 const art=result.art?sprite(result.art.id,'reward-sprite',result.art.zombie):'<span class="reward-emblem-icon" aria-hidden="true">'+esc(result.icon)+'</span>';
 dlg.innerHTML='<div class="reward-emblem" aria-hidden="true">'+art+'</div><h2 id="reward-title">'+esc(result.title)+'</h2><p id="reward-subtitle">'+esc(result.subtitle)+'</p>'+
 (result.items.length?'<div class="reward-loot" role="list" aria-label="Recompensas recebidas">'+result.items.map((item,i)=>'<div class="reward-item loot-'+item.key+'" role="listitem" style="--loot-i:'+i+'"><span class="loot-icon" aria-hidden="true">'+esc(item.icon)+'</span><strong>+'+fmt(item.amount)+'</strong><span class="loot-label">'+esc(item.label)+'</span>'+(item.detail?'<small>'+esc(item.detail)+'</small>':'')+'</div>').join('')+'</div>':'')+
 (result.milestones.length?'<div class="reward-milestones">'+result.milestones.map(m=>'<div>✦ '+esc(m)+'</div>').join('')+'</div>':'')+
 (result.note?'<p class="reward-note">'+esc(result.note)+'</p>':'')+
 '<button type="button" class="reward-continue primary" autofocus>Continuar</button>';
 document.body.append(dlg);
 dlg.addEventListener('close',()=>{dlg.remove();const active=document.querySelector('#nav button.active');if(active)active.focus({preventScroll:true});},{once:true});
 dlg.querySelector('.reward-continue').addEventListener('click',()=>dlg.close());
 renderSprites();
 dlg.showModal();
}

async function synchronize(manual=false,restore=false,force=false){
 if(!record||locked)return;
 if(isLocal()||!navigator.onLine||!record.settings.url){
  if(manual){locked=true;renderSave();try{await persist();notice(sandbox?'Progresso do laboratório salvo neste dispositivo.':isLocal()?'Salvo localmente. Vincule a conta Google em Ajustes para salvar na nuvem.':'Salvo neste dispositivo. Sem conexão com a nuvem; não troque de aparelho ainda.');}catch(e){notice('Falha ao salvar localmente: '+e.message);}finally{locked=false;renderSave();}}
  return;
 }
 if(!manual&&(document.querySelector('dialog[open]')||(!force&&Date.now()-(record.lastSync||0)<CONFIG.syncMinutes*60000)))return;
 locked=true;syncing=true;syncError='';record.lastAttempt=Date.now();renderSave();
 try{
  const result=await syncProfile(record,{request:payload=>api(record.settings,payload),persist,validate,makeId:uid,restore});
  if(result.kind==='restored'){selected.clear();trainingActor='';notice('Save restaurado da nuvem.');}
  else if(result.kind==='pulled'){selected.clear();trainingActor='';notice('Progresso mais recente da nuvem carregado.');}
  else if(manual)notice('Salvo na nuvem! Pode trocar de dispositivo.');
 }catch(e){syncError=e.message;if(e.code==='AUTH_REQUIRED')syncError+=' Use Renovar login em Ajustes.';notice('Não confirmado na nuvem. Save local preservado: '+syncError);}finally{locked=false;syncing=false;render();}
}
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b||locked)return;
 const id=b.dataset.id,a=b.dataset.action;
 if(!record)return;
 if(b.dataset.nav){tab=b.dataset.nav;selected.clear();render();return;}if(!a)return;
 if(a==='saveNow'){await synchronize(true);return;}
 if(a==='sandboxReset'&&sandbox){if(confirm('Reiniciar somente o laboratório de campanha?')){record=sandboxRecord();await persist();tab='world';worldMode='map';missionMode='board';missionId='';selected.clear();render();}return;}
 if(a==='inspect'){const c=C(id);if(!c)return;const dlg=document.createElement('dialog');dlg.className='creature-dialog';dlg.innerHTML='<div class="row between"><h2>'+esc(c.name)+'</h2>'+button('Fechar','closeInspect')+'</div><div class="artbox">'+sprite(c.id)+'</div><p>'+esc(c.description)+'</p><div class="attrs">'+ATTR.map(k=>'<div><strong>'+k+' '+c.stats[k]+'</strong></div>').join('')+'</div><p><strong>'+esc(profiles[c.profile].name)+'</strong> · '+esc(profiles[c.profile].description)+'</p><small>PV '+c.hp+' · ATQ '+c.attack+' · Ameaça '+c.threat+'</small><p>'+money(c.gold,0,Math.round(c.gold*.6))+'</p><p><strong>Poder de servo:</strong> '+esc(servantPowers[c.profile].name)+' · '+esc(servantPowers[c.profile].effect)+'</p>'+(c.loreMoves?.length?'<details><summary>Movimentos do bestiário</summary>'+c.loreMoves.map(m=>'<p>'+esc(m)+'</p>').join('')+'</details>':'')+'<small>'+esc(c.source)+(c.dndND!==null&&c.dndND!==undefined?' · ND de referência '+esc(c.dndND):'')+'</small>';document.body.append(dlg);dlg.addEventListener('close',()=>dlg.remove());renderSprites();dlg.showModal();return;}
 if(['bulkHeal','bulkGuard','bulkWorker','bulkReleaseGuard','bulkReleaseWorker','bulkGear'].includes(a)){openBulk(({bulkHeal:'heal',bulkGuard:'guard',bulkWorker:'worker',bulkReleaseGuard:'releaseGuard',bulkReleaseWorker:'releaseWorker',bulkGear:'gear'})[a],id);return;}
 if(bulk&&['bulkHealWhat','bulkBudget','bulkAuto','bulkToggle','bulkGearCount'].includes(a)){
  if(a==='bulkHealWhat')bulk.what=id;if(a==='bulkBudget')bulk.budget=id==='budget';if(a==='bulkGearCount')bulk.count=Number(id);
  if(a==='bulkAuto'){const p=staffingPlan(state(),bulk.id,bulk.mode,id=>busy(state(),id));bulk.selected=new Set(p.rows.slice(0,Math.min(p.max,Number(id))).map(x=>x.id));}
  if(a==='bulkToggle'){if(bulk.selected.has(id))bulk.selected.delete(id);else bulk.selected.add(id);}renderBulk();return;
 }
 if(a==='bulkConfirm'&&bulk){const action=bulk.action;bulk.dlg.close();locked=true;let result;try{result=await run(action);}finally{locked=false;render();}showReward(result);return;}
 if(a==='closeInspect'){b.closest('dialog')?.close();return;}
 if(a==='logisticsSiteOpen'||a==='logisticsFromOpen'){tab='base';baseMode='logistics';logModeL=a==='logisticsSiteOpen'?'market':'routes';if(a==='logisticsSiteOpen')logSite=id;else logFrom=id;render();return;}
 if(['logisticsMode','logisticsFrom','logisticsTo','logisticsCargo','logisticsCount','logisticsEscort','logisticsMarketSite','logisticsTradeCount','routeMin','routeMax','routeKeep','routePriority'].includes(a)){
  if(a==='logisticsMode')logModeL=id;if(a==='logisticsFrom')logFrom=id;if(a==='logisticsTo')logTo=id;if(a==='logisticsCargo')logKey=id;if(a==='logisticsCount')logCount=Number(id);
  if(a==='logisticsEscort'){if(logIds.has(id))logIds.delete(id);else if(logIds.size<3)logIds.add(id);}if(a==='logisticsMarketSite')logSite=id;if(a==='logisticsTradeCount')logTradeCount=Number(id);if(a==='routeMin')logMin=Number(id);if(a==='routeMax')logMax=Number(id);if(a==='routeKeep')logKeep=Number(id);if(a==='routePriority')logPriority=Number(id);render();return;
 }
 if(['logisticsSend','logisticsClaim','logisticsClaimAll','logisticsBuy','logisticsSell','logisticsBudget','logisticsReserve','logisticsStop','logisticsRoute','logisticsRouteStop','logisticsPriority','logisticsQueueRemove','logisticsRecoverPay','logisticsRecoverDetour','logisticsContract','settlementWarehouse'].includes(a)){
  let action={type:a,id};
  if(a==='logisticsSend')action={type:a,from:logFrom,to:logTo,key:logKey,count:Math.min(logCount,stock(state(),logFrom,logKey),cargoRoom(state(),logTo,logKey),100),ids:[...logIds]};
  if(a==='logisticsRoute')action={type:a,from:logFrom,to:logTo,key:logKey,ids:[...logIds],min:logMin,max:logMax,keep:logKeep,priority:logPriority};
  if(a==='logisticsPriority'){const [kind,site,index,priority]=JSON.parse(id);action={type:a,kind,id:site,index,priority};}
  if(a==='logisticsQueueRemove'){const [site,index]=JSON.parse(id);action={type:a,id:site,index};}
  if(a==='logisticsRecoverPay'||a==='logisticsRecoverDetour')action={type:'logisticsRecover',id,mode:a==='logisticsRecoverPay'?'pay':'detour'};
  if(a==='logisticsContract'){const c=contractOffer(state(),id,nowFor(state(),clock()));action={type:a,from:logFrom,to:id,key:c.key,count:c.count,ids:[...logIds]};}
  if(a==='logisticsBuy'||a==='logisticsSell')action={type:'logisticsTrade',id:logSite,key:id,count:logTradeCount,side:a==='logisticsBuy'?'buy':'sell'};
  if(a==='logisticsBudget'||a==='logisticsReserve')action={type:'logisticsBudget',budget:a==='logisticsBudget'?Number(id):state().logistics.budget,reserve:a==='logisticsReserve'?Number(id):state().logistics.reserve};
  locked=true;let result;try{result=await run(action);}finally{locked=false;render();}showReward(result);return;
 }
 if(a==='industryOpen'){tab='base';baseMode='industry';industrySite=id;render();return;}
 if(a==='industryBack'){industrySite='';render();return;}
 if(a==='industryPrepare'||a==='industryQueuePrepare'){openIndustryDialog(id,a==='industryQueuePrepare');return;}
 if(industryDialog&&['industryCount','industryActor','industryAuto','industryStock','industryRepeat'].includes(a)){if(a==='industryCount')industryDialog.count=Number(id);if(a==='industryActor')industryDialog.actor=id;if(a==='industryAuto'){industryDialog.auto=id==='auto';if(!industryDialog.auto)industryDialog.repeat=false;}if(a==='industryStock')industryDialog.local=id==='local';if(a==='industryRepeat'){industryDialog.repeat=!industryDialog.repeat;if(industryDialog.repeat)industryDialog.auto=true;}renderIndustryDialog();return;}
 if(a==='industryConfirm'&&industryDialog){const b=industryDialog,action={type:b.queue?'logisticsQueue':'industryStart',id:b.site,recipe:b.recipe,actor:b.actor,count:b.count,auto:b.auto,local:b.local,repeat:b.repeat,priority:2};b.dlg.close();locked=true;let result;try{result=await run(action);}finally{locked=false;render();}showReward(result);return;}
 if(a==='worldMode'){worldMode=id;domainId='';domainPath='';settlementId='';settlementFilter='all';assaultTeam.clear();render();return;}
 if(a==='settlementFilter'){if(['all','owned','assaults'].includes(id)){settlementFilter=id;settlementId='';render();}return;}
 if(a==='heroDetail'){openHero(state());return;}
 if(a==='cryptTerritory'){tab='world';worldMode='settlements';settlementId='';settlementFilter='owned';render();return;}
 if(a==='settlementAdvanced'){settlementAdvanced=!settlementAdvanced;render();return;}
 if(a==='societyResidents'){showResidents=!showResidents;render();return;}
 if(a==='societyMore'){residentLimit+=12;render();return;}
 if(a==='residentDetail'){const [site,i]=JSON.parse(id);b.closest('dialog')?.close();openResident(state(),site,i);return;}
 if(a==='societyPolitics'){openSocietyPolitics(state(),id);return;}
 if(a==='societyStory'){const [site,branch]=JSON.parse(id);b.closest('dialog')?.close();locked=true;try{await run({type:a,id:site,branch});}finally{locked=false;render();}openSocietyPolitics(state(),site);return;}
 if(a==='societyTalk'){const [site,index,topic]=JSON.parse(id);b.closest('dialog')?.close();locked=true;try{await run({type:a,id:site,index,topic});}finally{locked=false;render();}openResident(state(),site,index);return;}
 if(a==='civicMissionOpen'){const m=M(id);if(statusOf(state(),m)!=='open')return;b.closest('dialog')?.close();tab='missions';missionId=id;missionReturn='civic';missionMode='detail';selected.clear();render();return;}
 if(a==='societyHistory'){openSocietyHistory(state(),id);return;}
 if(a==='societyExport'){const data=mapPopulation(state(),id);if(!data)return;const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download=id+'-populacao.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);return;}
 if(a==='societyBuild'||a==='societyPause'){const [site,building]=a==='societyBuild'?JSON.parse(id):[id];locked=true;try{await run({type:a,id:site,building});}finally{locked=false;render();}return;}
 if(a==='settlementDetail'){settlementAdvanced=false;showResidents=false;residentLimit=12;if(!regionOpen(state(),localityById(id)?.region))return;tab='world';worldMode='settlements';settlementId=id;assaultTeam.clear();render();return;}
 if(a==='settlementBack'){settlementId='';assaultTeam.clear();render();return;}
 if(a==='weakestReview'){b.closest('dialog')?.close();reviewWeakest(id);return;}
 if(a==='weakestConfirm'){
  const dlg=b.closest('.weakest-review');if(!dlg)return;
  const mode=dlg.dataset.mode,target=dlg.dataset.target,ids=JSON.parse(dlg.dataset.ids||'[]');
  if(!['mission','assault','battle'].includes(mode)||!ids.length||eligibleParty(state(),ids,false,teamLimit(state(),mode==='mission'?M(target):null)).length!==ids.length){dlg.close();notice('A equipe mudou. Revise os servos disponíveis.');render();return;}
  dlg.close();locked=true;let result;
  try{result=await run(mode==='battle'?{type:'setCombatParty',ids}:mode==='mission'?{type:'mission',id:target,ids}:{type:'settlementAttack',id:target,ids});}finally{locked=false;render();}
  showReward(result);return;
 }
 if(a==='assaultPick'||a==='guardPick'||a==='workerPick'){openChoice({mode:a==='assaultPick'?'assault':a==='guardPick'?'guard':'worker',siteId:id});return;}
 if(a==='assaultRemove'){assaultTeam.delete(id);render();return;}
 if(['heal','equipGear','unequipGear','emergency'].includes(a)){
  const actor=b.dataset.actor||'hero';b.closest('dialog')?.close();locked=true;try{await run(a==='heal'?{type:'heal',id:actor,what:id}:a==='emergency'?{type:'emergency'}:{type:a,id,actor});}finally{locked=false;render();}
  if(actor==='hero')openHero(state());else openUnit(state(),actor);return;
 }
 if(a==='domainDetail'){if(!R(id))return;worldMode='domains';domainId=id;domainPath='';render();return;}
 if(a==='domainBack'){domainId='';domainPath='';render();return;}
 if(a==='domainPath'){if(domainPaths.some(p=>p.id===id)&&!domainState(state(),domainId).path){domainPath=id;render();}return;}
 if(a==='localMissionCatalog'||a==='domainMissionCatalog'||a==='scoutMission'){const site=a==='domainMissionCatalog'?null:localityById(id),r=site?.region||id;if(!regionOpen(state(),r))return;missionRegion=r;missionSite=site?.id||'';missionSource=a==='domainMissionCatalog'?'domain':a==='scoutMission'?'scout':'all';missionReturn='world';selected.clear();tab='missions';missionMode='world';if(a==='scoutMission'){const target=scoutMissionId(id);if(statusOf(state(),M(target))==='open'){missionId=target;missionMode='detail';}}render();return;}
 if(a==='domainMission'||a==='openHunt'){const m=M(id);if(!m||statusOf(state(),m)!=='open')return;b.closest('dialog')?.close();tab='missions';missionId=id;missionReturn='special';missionMode='detail';selected.clear();render();return;}
 if(a==='visitHabitat'){b.closest('dialog')?.close();tab='world';selected.clear();worldMode='encounters';locked=true;try{await run({type:'travel',id});}finally{locked=false;render();}return;}
 if(a==='npcDetail'){openNpc(state(),id);return;}
 if(a==='fieldRegion'){fieldRegion=id;render();return;}
 if(a==='speciesDetail'||a==='unitSpecies'){b.closest('dialog')?.close();openSpecies(state(),id);return;}
 if(a==='unitDetail'){openUnit(state(),id);return;}
 if(a==='armyFilter'){armyFilter=id;render();return;}
 if(a==='favorite'){b.closest('dialog')?.close();}
 
 if(a==='careerFilter'){careerFilter=id;render();return;}
 if(a==='armyMode'){careerFilter='all';armyMode=id;armyFilter='all';armySearch='';render();return;}
 if(a==='baseMode'){if(id==='logistics')logModeL='community';if(id==='industry')industrySite='';baseMode=id;render();return;}
 if(a==='cryptCorpses'||a==='cryptArmy'){tab='army';armyMode=a==='cryptCorpses'?'corpses':'units';armyFilter='all';armySearch='';render();return;}
 if(a==='cryptMissions'){tab='missions';missionMode='active';selected.clear();render();return;}
 if(a==='trainProgram'){trainingProgram=id;render();return;}
 if(a==='trainPick'){openChoice({mode:'training'});return;}
 if(a==='logMode'){logMode=id;fieldRegion='';render();return;}
 if(a==='questStatus'){questStatus=id;render();return;}
 if(a==='questCategory'){questCategory=id;render();return;}
 if(a==='missionMode'){missionMode=id;selected.clear();if(id==='board')missionId='';render();return;}
 if(a==='missionTier'){missionTier=id;missionMode='board';render();return;}
 if(a==='missionSource'){missionSource=id;missionMode='world';render();return;}
 if(a==='missionClearSite'){missionSite='';render();return;}
 if(a==='regionPicker'){openChoice({mode:'region'});return;}
 if(a==='selectMission'){if(statusOf(state(),M(id))!=='open')return;missionId=id;missionReturn=missionMode;missionMode='detail';selected.clear();render();return;}
 if(a==='partySlot'){openChoice({mode:tab==='missions'?'mission':'battle',replace:id||null});return;}
 if(a==='ritualOpen'){ritualId=id;ritualTarget='';ritualDonor='';ritualAttr='FOR';render();return;}
 if(a==='ritualBack'){ritualId='';ritualTarget='';ritualDonor='';render();return;}
 if(a==='ritualPick'){openRitualPick(state(),id);return;}
 if(a==='ritualSelect'){if(b.dataset.role==='donor')ritualDonor=id;else{ritualTarget=id;ritualDonor='';}b.closest('dialog')?.close();render();return;}
 if(a==='ritualAttr'){ritualAttr=id;render();return;}
 if(a==='ritualConfirm'){
  const input=ritualAction();locked=true;let result;try{result=await run(input);if(result&&input.ritual==='sacrifice')ritualTarget='';if(result&&input.ritual==='fusion')ritualDonor='';}finally{locked=false;render();}showReward(result);return;
 }
 if(a==='closeChoice'){choice?.dlg.close();return;}
 if(a==='chooseRegion'){missionRegion=id;missionSite='';missionMode='world';choice?.dlg.close();render();return;}
 if(a==='removeActor'){const mode=choice?.mode;choice?.dlg.close();if(mode==='battle'){locked=true;try{await run({type:'setCombatParty',ids:state().combatParty.filter(x=>x!==id)});}finally{locked=false;render();}}else{selected.delete(id);render();}return;}
 if(a==='chooseActor'){
  const ctx=choice;if(!ctx)return;const m=ctx.mode==='mission'?M(missionId):null,g=ctx.mode==='ritual'?games.find(x=>x.id===ctx.gameId):null,t=ctx.mode==='training'?programs.find(x=>x.id===trainingProgram):null;
  const list=rankCandidates(state(),{mission:m,game:g,training:t,selected:choiceIds(state(),ctx.mode),replace:ctx.replace,mode:ctx.mode,siteId:ctx.siteId});
  if(!list.some(x=>x.id===id)){notice('Participante indisponível.');renderChoice();return;}
  if(ctx.mode==='guard'||ctx.mode==='worker'){ctx.dlg.close();locked=true;try{await run({type:'settlementAssign',id:ctx.siteId,actor:id,role:ctx.mode});}finally{locked=false;render();}return;}
  if(ctx.mode==='assault'){if(assaultTeam.size<partyLimit(state())&&(id!=='hero'||state().region===localityById(ctx.siteId)?.region))assaultTeam.add(id);ctx.dlg.close();render();return;}
  if(ctx.mode==='training'){trainingActor=id;ctx.dlg.close();render();return;}
  const ids=[...choiceIds(state(),ctx.mode)];if(ctx.replace){const i=ids.indexOf(ctx.replace);if(i>=0)ids[i]=id;else ids.push(id);}else if(ids.length<teamLimit(state(),m))ids.push(id);
  ctx.dlg.close();
  if(ctx.mode==='battle'){locked=true;try{await run({type:'setCombatParty',ids});}finally{locked=false;render();}return;}
  selected=new Set(ids);render();return;
 }
 if(sandbox&&['config','renew','sync','restore','logout','import','export'].includes(a))return;
 if(a==='config'||a==='renew'||(a==='sync'&&isLocal())){
 const url=$('#endpoint')?.value.trim()||record.settings.url,loginUrl=$('#loginEndpoint')?.value.trim()||record.settings.loginUrl;
 if(!validEndpoint(url)||!validEndpoint(loginUrl)){notice('Informe as duas URLs /exec válidas.');return;}
 if(!isLocal()&&record.settings.url&&record.settings.url!==url){notice('Saia do perfil antes de trocar o servidor de sincronização.');return;}
 record.settings={...record.settings,url,loginUrl};await persist();
 if(a==='config'){notice('URLs salvas.');render();return;}
 locked=true;try{await startLogin(record.settings);}catch(err){notice(err.message);}finally{locked=false;render();}return;
 }
 if(a==='logout'){
 if(!confirm('Sair deste perfil? O progresso local privado ficará salvo. Para reabri-lo, vincule novamente a conta Google.'))return;
 locked=true;try{if(navigator.onLine){try{await api(record.settings,{action:'logout'});}catch(e){notice('Não foi possível revogar a sessão remota; ela expirará.');}}const settings={url:record.settings.url,loginUrl:record.settings.loginUrl,token:''};record.settings.token='';await persist();record=await loadProfile('local')||localRecord();record.settings={...record.settings,...settings};await persist();await setActive('local');selected.clear();tab='world';syncError='';}catch(e){notice(e.message);}finally{locked=false;render();}return;}
 if(a==='sync'){await synchronize(true);return;}
 if(a==='restore'){if(confirm('Substituir o save local pelo da nuvem? Exporte um backup antes.'))await synchronize(true,true);return;}
 if(a==='export'){const blob=new Blob([JSON.stringify(state(),null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download='mestre-da-carcaca-save.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);return;}
 if(a==='import'){$('#importFile').click();return;}
 const map={industryBuild:{type:'industryBuild',id},industryClaim:{type:'industryClaim',id},industryCollectAll:{type:'industryCollectAll'},claimBatch:{type:'claimBatch'},settlementCollectAll:{type:'settlementCollectAll'},guardianBattle:{type:'startBattle',id},buyGear:{type:'buyGear',id},settlementAttack:{type:'settlementAttack',id,ids:[...assaultTeam]},settlementClaim:{type:'settlementClaim',id},settlementRelease:{type:'settlementRelease',id,actor:b.dataset.actor},settlementUpgrade:{type:'settlementUpgrade',id},settlementCollect:{type:'settlementCollect',id},trainStart:{type:'trainStart',program:id,id:trainingActor},trainClaim:{type:'trainClaim',id},favorite:{type:'favorite',id},developDomain:{type:'developDomain',id,path:b.dataset.path},travel:{type:'travel',id},visitSite:{type:'visitSite',id},explore:{type:'explore',id},exploreLeave:{type:'exploreLeave',id},exploreChoice:{type:'exploreChoice',id,encounter:state().exploration.active?.id},battle:{type:'startBattle',id,encounter:state().exploration.active?.id},strike:{type:'strike',move:id},servoStrike:{type:'strike',move:'servo',unitId:id},retreat:{type:'retreat'},raise:{type:'raise',id},buy:{type:'buyDiamond'},mission:{type:'mission',id,ids:[...selected]},claim:{type:'claim',id},quest:{type:'quest',id},questBatch:a==='questBatch'?{type:'questBatch',ids:visibleQuests(questRows(state())).filter(x=>x.ready).map(x=>x.q.id)}:null,tribute:{type:'tribute',id},upgrade:{type:'upgrade',id},gamePlay:{type:'gamePlay',id,input:{action:b.dataset.move,index:Number(b.dataset.index)}},gameAbandon:{type:'gameAbandon'}};
 if(map[a]){locked=true;let result;try{result=await run(map[a]);}finally{locked=false;render();}showReward(result);}
});
let armySearchTimer,questSearchTimer;
document.addEventListener('input',e=>{
 if(e.target.id==='questSearch'&&!locked&&record){
  clearTimeout(questSearchTimer);const input=e.target;questSearch=input.value;
  questSearchTimer=setTimeout(()=>{if(tab!=='log'||logMode!=='quests'||!input.isConnected)return;const focused=document.activeElement===input;render();if(focused){$('#questSearch')?.focus({preventScroll:true});}},150);return;
 }
 if(e.target.id!=='armySearch'||locked||!record)return;
 clearTimeout(armySearchTimer);const input=e.target,mode=armyMode;armySearch=input.value;
 armySearchTimer=setTimeout(()=>{if(tab!=='army'||armyMode!==mode||!input.isConnected)return;const focused=document.activeElement===input;render();if(focused){const next=$('#armySearch');next?.focus({preventScroll:true});}},180);
});
document.addEventListener('change',async e=>{
 if(locked||!record)return;
 
 if(e.target.id==='importFile'&&e.target.files[0]){try{const game=JSON.parse(await e.target.files[0].text());if(!validate(game)||game.playerId!==state().playerId)throw Error('Save inválido ou de outro jogador.');if(!confirm('Substituir o save local?'))return;game.seq=Math.max(game.seq,state().seq)+1;record.game=game;record.pending=null;await persist();notice('Backup importado.');render();}catch(err){notice(err.message);}}
});
function localRecord(){const game=fresh();game.playerId='local';game.name='Necromante';return {game,profile:{id:'local',name:'Necromante'},settings:fillEndpoints({token:''}),rev:0,syncedSeq:-1,lastSync:0,pending:null};}
function sandboxRecord(){const rec=localRecord();const g=rec.game;g.playerId='sandbox';g.region='vandar';g.name='Necromante de teste';g.gold=2500;g.diamonds=15;g.bones=100;g.xp=1600;for(const k of ATTR)g.avatar.xp[k]=1600;for(const id of ['rato','esqueleto','lobo','aranha','espectro','golem','draco'])g.units.push({id:uid(),species:id,xp:200,raisedAt:Date.now()});g.progress.raised=g.units.length;g.upgrades.altar=2;g.upgrades.torre=1;g.upgrades.biblioteca=1;rec.profile={id:'sandbox',name:g.name};return rec;}
async function init(){
 try{
 if('serviceWorker'in navigator){const previousController=navigator.serviceWorker.controller;let refreshed=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(previousController&&!refreshed){refreshed=true;if(!locked&&!document.querySelector('dialog[open]'))location.reload();else notice('Versão nova instalada. Reabra o jogo depois de salvar.');}});navigator.serviceWorker.register('./sw.js').then(reg=>{reg.update().catch(()=>{});return navigator.serviceWorker.ready;}).then(()=>{offlineReady=true;if(tab==='settings')render();}).catch(e=>notice('Cache offline não instalado: '+e.message));}
 navigator.storage?.persist?.().catch(()=>{});
 if(sandbox){record=await loadProfile('sandbox')||sandboxRecord();if(!validate(record.game)||record.game.playerId!=='sandbox')record=sandboxRecord();await persist();worldMode='map';render();return;}
 const login=await finishLogin();
 if(login){
 const profile=login.profile;const settings={url:login.url,loginUrl:login.loginUrl,token:login.token};let local=await loadProfile(profile.id);
 const remote=await api(settings,{action:'pull',playerId:profile.id});
 if(remote.game&&(!validate(remote.game)||remote.game.playerId!==profile.id))throw Error('Save remoto inválido.');
 if(local&&(!validate(local.game)||local.game.playerId!==profile.id))throw Error('Save local incompatível, preservado.');
 if(!local){
 let draft=await loadProfile('local');let legacy=profile.id==='pedro'?await loadLegacy():null;
 const candidate=draft?.game?.seq>0?draft.game:legacy?.game;
 if(!remote.game&&candidate&&validate(candidate)&&confirm('Vincular o progresso local a '+profile.name+'? O save de origem permanece preservado.')){const game=structuredClone(candidate);game.playerId=profile.id;game.name=profile.name;local={game,rev:0,syncedSeq:-1,pending:null,lastSync:0};}
 else{const game=remote.game||fresh();game.playerId=profile.id;game.name=profile.name;local={game,rev:remote.rev,syncedSeq:remote.game?game.seq:-1,lastSync:0,pending:null};}}
 else if(local.syncedSeq===local.game.seq&&!local.pending&&remote.rev!==local.rev&&remote.game){local.game=remote.game;local.rev=remote.rev;local.syncedSeq=remote.game.seq;}
 if(remote.avatar)local.game.avatar=remote.avatar;local.profile=profile;local.settings=settings;local.expires=login.expires;local.clockOffset=remote.serverNow-Date.now();local.lastSync=0;record=local;await persist();await setActive(profile.id);
 }else{
 record=await load();
 if(!record||!validate(record.game)||!record.profile||record.profile.id!==record.game.playerId||record.game.playerId==='sandbox'||(record.game.playerId!=='local'&&!record.settings.token)){record=await loadProfile('local')||localRecord();await persist();await setActive('local');}
 }
 record.settings=fillEndpoints(record.settings);await persist();render();if(!isLocal()&&navigator.onLine)synchronize(false,false,true);
 }catch(e){authError=e.message;notice(e.message);try{record=sandbox?(await loadProfile('sandbox')||sandboxRecord()):(await loadProfile('local')||localRecord());record.settings=fillEndpoints(record.settings);await persist();if(!sandbox)await setActive('local');}catch(err){record=null;}render();}
}
let resizeTimer;
window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{
 if(!record||locked||document.activeElement?.matches('input,textarea'))return;
 render();if(choice)renderChoice();
},120);});
window.addEventListener('online',()=>{render();if(record&&!isLocal())synchronize(true);});window.addEventListener('offline',render);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!locked){render();if(record&&!isLocal())synchronize(false,false,!cloudDirty(record)&&Date.now()-(record.lastAttempt||0)>30000);}});
setInterval(()=>{if(!record||locked)return;
 const now=nowFor(state(),clock());
 for(const el of document.querySelectorAll('[data-industry-site]')){const o=state().industry.orders[el.dataset.industrySite];if(!o)continue;const ready=orderReady(o,now);el.querySelector('[data-industry-timer]').textContent=txtTime(orderEnd(o)-now);el.querySelector('[data-industry-progress]').textContent=(o.claimed+ready)+'/'+o.count+' produzidos · '+ready+' prontos';const b=el.querySelector('[data-action="industryClaim"]');b.disabled=!ready;b.textContent='Recolher '+ready;el.querySelector('.bar i').style.width=100*(o.claimed+ready)/o.count+'%';}
 for(const el of document.querySelectorAll('[data-convoy-timer]')){const remaining=+el.dataset.convoyTimer-now;el.textContent=txtTime(remaining);if(remaining<=0){const tile=el.closest('.tile');tile.querySelector('[data-action="logisticsClaim"]').disabled=false;const incident=tile.querySelector('.cargo-incident');if(incident)incident.hidden=false;}}
 const allConvoys=document.querySelector('[data-action="logisticsClaimAll"]');if(allConvoys){const n=convoyReady(state(),now).length;allConvoys.disabled=!n;allConvoys.textContent='Recolher todas ('+n+')';}
 const allIndustry=document.querySelector('[data-action="industryCollectAll"]');if(allIndustry){const n=industryReady(state(),now);allIndustry.disabled=!n;allIndustry.textContent='Recolher todas ('+n+')';}
 for(const el of document.querySelectorAll('[data-settlement-timer]')){const t=+el.dataset.settlementTimer;el.textContent=txtTime(t-now);if(t<=now){const b=el.closest('.tile')?.querySelector('[data-action="settlementClaim"]');if(b)b.disabled=false;}}
 if(!document.querySelector('dialog[open]')&&(societyDue(state(),now)||territoryDue(state(),now)||industryDue(state(),now)||automationDue(state(),now,{busy:id=>busy(state(),id),regionOpen}))){
  locked=true;run({type:'worldTick'}).finally(()=>{locked=false;render();});return;
 }if(tab==='base'&&baseMode==='train'){document.querySelectorAll('[data-training-timer]').forEach(el=>{const remaining=+el.dataset.trainingTimer-nowFor(state(),clock());el.textContent=txtTime(remaining);if(remaining<=0){const b=el.closest('.training-order')?.querySelector('[data-action="trainClaim"]');if(b)b.disabled=false;const label=el.parentElement.querySelector('[data-training-status]');if(label)label.textContent='Treino concluído';}});}if(tab==='missions'){const n=readyMissions(state(),now).length,all=document.querySelector('[data-action="claimBatch"]');if(all){all.disabled=!n;all.textContent='📜 Recolher todas ('+n+')';}document.querySelectorAll('[data-timer]').forEach(el=>{let remaining=+el.dataset.timer-nowFor(state(),clock());el.textContent=txtTime(remaining);if(remaining<=0){const b=el.parentElement.querySelector('[data-action="claim"]');if(b){b.disabled=false;const label=el.parentElement.querySelector('small');if(label)label.textContent='Recompensa disponível';}}});}if(!isLocal()&&navigator.onLine&&Date.now()-record.lastSync>=CONFIG.syncMinutes*60000&&Date.now()-(record.lastAttempt||0)>60000){record.lastAttempt=Date.now();synchronize();}},1000);
init();
