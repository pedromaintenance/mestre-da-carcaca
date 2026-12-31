import {politicsSite,personality} from './society.js?v=0.8.4';
import {cargoDefs,depotName} from './logistics.js?v=0.8.4';
import {industries} from './industry.js?v=0.8.4';
import {professions,professionXP,professionLevel} from './professions.js?v=0.8.4';
// Resultado de uma ação já salva. Somente apresenta diferenças reais do estado;
// não concede recompensas, não modifica o save e não depende da conexão.
import {eventById,localityById} from './exploration-data.js?v=0.8.4';
import {creatures,regions,missions,quests,upgrades} from './data.js?v=0.8.4';
import {level,conquered,regionOpen,missionStatus} from './engine.js?v=0.8.4';
import {resourceDefs,gear,vitals} from './balance.js?v=0.8.4';
import {rituals,ritualQuote} from './rituals.js?v=0.8.4';
import {games} from './minigames.js?v=0.8.4';
import {domainState,domainPaths} from './domains.js?v=0.8.4';
import {siteDiscovered,permanentMissions} from './mission-generator.js?v=0.8.4';
import {speciesState} from './collection.js?v=0.8.4';
function civicRewardNote(before,after,rows){
 const groups=new Map();for(const x of rows){const m=x.offer;if(!m?.civic)continue;const k=m.site+':'+personality(m.site,m.request.issuer).group;groups.set(k,{site:m.site,group:personality(m.site,m.request.issuer).group});}
 if(!groups.size)return '';const delta=[...groups.values()].reduce((n,x)=>n+politicsSite(after,x.site).renown[x.group]-politicsSite(before,x.site).renown[x.group],0);const pacts=rows.filter(x=>x.offer?.civic&&before.society?.stories?.[x.offer.site]?.phase!=='resolved'&&after.society?.stories?.[x.offer.site]?.phase==='resolved').length;return ' · Reputação comunitária: '+(delta>=0?'+':'')+delta+'.'+(pacts?' · Acordo permanente firmado!':'');
}
const find=(list,id)=>list.find(x=>x.id===id);
const number=n=>Number(n).toLocaleString('pt-BR');

export function rewardSummary(before,after,action){
 if(!before||!after||after.seq<=before.seq)return null;
 const {type,id}=action;
 let title='',subtitle='',icon='✦',tone='victory',note='',art=null;
 if(type==='strike'){
  const battle=before.battle;
  if(!battle||after.battle)return null;
  const species=find(creatures,battle.species);
  if((after.progress.defeated[species.id]||0)===(before.progress.defeated[species.id]||0))return null;
  title='Vitória!';subtitle=species.name+' · confronto vencido';icon='⚔';art={id:species.id,zombie:false};
  if(!before.progress.bosses[battle.region]&&after.progress.bosses[battle.region]){
   title='Guardião derrotado!';icon='♛';
  }
  if(!after.corpses.some(c=>c.id===battle.id))note='O ossuário está cheio. Nenhum cadáver foi recuperado.';
 }else if(type==='settlementClaim'){
  const d=after.settlements?.[id];if(!before.settlements?.[id]?.assault||!d?.lastAssault)return null;
  title=d.lastAssault.won?'Assentamento conquistado!':'Assalto repelido';subtitle=localityById(id).name;icon='🏰';tone=d.lastAssault.won?'victory':'neutral';note=d.lastAssault.won?'Cofre parcialmente recuperado. Prepare as defesas: a primeira incursão acontece em 12 horas.':'A equipe sofreu desgaste. Tente novamente após o intervalo de recuperação.';
 }else if(['logisticsClaim','logisticsClaimAll'].includes(type)){
  const done=Object.entries(before.logistics.convoys).filter(([id])=>!after.logistics.convoys[id]).map(([,c])=>c),lost=done.reduce((n,c)=>n+c.lost-(c.recovered||0),0);
  title=done.length===1&&done[0].contract?'Contrato comercial entregue!':done.length===1?'Caravana recebida!':done.length+' caravanas recebidas!';subtitle=done.length===1?depotName(done[0].to):'Rede logística';icon='🚚';tone=lost?'neutral':'victory';note=lost?lost+' unidades perdidas · '+[...new Set(done.filter(c=>c.lost).map(c=>c.event))].join('; '):'Todas as cargas chegaram intactas.';
 }else if(type==='logisticsTrade'){
  title='Negociação concluída!';subtitle=depotName(id);icon='🪙';note=action.side==='buy'?'Materiais adicionados ao estoque local.':'Ouro recebido no tesouro central.';
 }else if(type==='settlementWarehouse'){title='Armazém ampliado!';subtitle=localityById(id).name;icon='▣';note='Capacidade territorial ampliada.';
 }else if(type==='industryBuild'){
  title='Oficina instalada!';subtitle=localityById(id).name;icon='⚒';note='Agora você pode refinar materiais e fabricar equipamentos.';
 }else if(['industryClaim','industryCollectAll'].includes(type)){
  title='Produção recolhida!';subtitle='Rede de oficinas';icon='⚒';
 }else if(type==='healBatch'){
  title='Legião recuperada!';subtitle=action.ids.length+' personagens tratados';icon='♥';note='Custo: '+number(before.gold-after.gold)+' ouro.';
 }else if(type==='buyGearBatch'){
  title='Lote de equipamentos pronto!';subtitle=find(gear,id).name;icon='⚒';note='Custo: '+number(before.gold-after.gold)+' ouro e os materiais previstos.';
 }else if(type==='settlementCollectAll'){
  title='Cofres recolhidos!';subtitle=(after.progress.chronicle.counts.vaultCollections-(before.progress.chronicle.counts.vaultCollections||0))+' assentamentos';icon='🪙';
 }else if(type==='claimBatch'){
  const completed=before.missions.filter(m=>!m.claimed&&m.end<=after.lastNow),counts=Object.fromEntries(['excepcional','sucesso','parcial','fracasso'].map(k=>[k,completed.filter(m=>m.result===k).length]));
  title=completed.length+' expedições recolhidas!';subtitle='Resultados da legião';icon='📜';note=counts.excepcional+' excepcionais · '+counts.sucesso+' sucessos · '+counts.parcial+' parciais · '+counts.fracasso+' fracassos.'+civicRewardNote(before,after,completed);
 }else if(type==='settlementCollect'){
  title='Cofre recolhido!';subtitle=localityById(id).name;icon='🪙';
 }else if(type==='settlementUpgrade'){
  title='Defesas aprimoradas!';subtitle=localityById(id).name;icon='🏰';note='+2 vagas na guarnição.';
 }else if(['gamePlay','gameAbandon'].includes(type)&&before.arcade.active?.field){
  const encounter=before.exploration?.active,e=eventById(encounter?.eventId),revisit=encounter?.revisit===true;
  const result=e&&(revisit?after.exploration?.lastRevisit:after.exploration?.results?.[e.id]);
  if(!encounter||after.exploration.active||!result||(revisit?result.encounter!==encounter.id:before.exploration.results[e.id]))return null;
  const success=result.outcome==='success',o=e.options.find(x=>x.id===result.choice);
  title=success?(revisit?'Reencontro resolvido!':'Evento resolvido!'):'Desafio fracassado';subtitle=e.title+' · '+localityById(e.site).name;icon=success?'✦':'📖';tone=success?'victory':'partial';note=(success?o.success:'A tentativa não se completou. Você ganhou experiência.')+(revisit?' · Recompensa reduzida da revisita diária.':'');
 }else if(type==='claim'){
  const m=before.missions.find(x=>x.id===id&&!x.claimed);
  if(!m||!after.missions.some(x=>x.id===id&&x.claimed))return null;
  const def=m.offer||find(missions,m.template);
  subtitle=def.name;icon='📜';
  const result={
   excepcional:['Sucesso excepcional!','victory','A expedição superou as expectativas.'],
   sucesso:['Missão concluída!','victory',''],
   parcial:['Sucesso parcial','partial','A expedição voltou com parte das recompensas.'],
   fracasso:['Expedição fracassada','neutral','Sem saque. A experiência adquirida permanece.']
  }[m.result];
  if(!result)return null;
  [title,tone,note]=result;note+=civicRewardNote(before,after,[m]);
  if(def.quarry&&['sucesso','excepcional'].includes(m.result)&&!after.corpses.some(c=>c.id===m.id)){
   note+=(note?' ':'')+'O ossuário está cheio. Nenhum cadáver foi recuperado.';
  }
 }else if(type==='ritual'){
  const r=rituals.find(x=>x.id===action.ritual),q=ritualQuote(before,action);
  if(!r||(after.progress.rituals||0)<=(before.progress.rituals||0))return null;
  title=r.name+' · ritual concluído!';subtitle=r.name;icon=r.icon;note=q.note;
  if(q.bones||q.essence)note+=' Custo: '+q.bones+' ossos · '+q.essence+' essência.';
 }else if(type==='quest'||type==='questBatch'){
  const ids=type==='quest'?[id]:action.ids,completed=ids.filter(x=>!before.progress.questClaims[x]&&after.progress.questClaims[x]);
  if(!completed.length)return null;
  title=completed.length===1?'Objetivo concluído!':completed.length+' objetivos concluídos!';subtitle=completed.length===1?find(quests,completed[0]).name:'Recompensas da Crônica';icon='🏆';
  if(completed.length>1)note='Todas as '+completed.length+' conquistas selecionadas foram registradas.';

 }else if(type==='tribute'){
  if(before.tribute[id]===after.tribute[id])return null;
  title='Tributo recebido!';subtitle=find(regions,id).name;icon='⚑';
 }else if(type==='raise'){
  const corpse=before.corpses.find(c=>c.id===id);
  if(!corpse||after.units.length<=before.units.length)return null;
  const species=find(creatures,corpse.species);
  title='Servo despertado!';subtitle=species.name;icon='☠';art={id:species.id,zombie:true};
  note='1 diamante consumido no ritual de reanimação.';
 }else if(type==='developDomain'){
  const old=domainState(before,id),next=domainState(after,id),path=domainPaths.find(x=>x.id===next.path);if(!path||next.level<=old.level)return null;
  title=old.level?'Domínio aprimorado!':'Domínio estabelecido!';subtitle=find(regions,id).name+' · '+path.name;icon=path.icon;note='Nível '+old.level+' → '+next.level+' · '+path.effect(next.level)+'.';
 }else if(type==='trainClaim'){
  const t=before.training?.find(x=>x.id===id),u=t&&after.units.find(x=>x.id===t.unitId);
  if(!t||!u||after.training.some(x=>x.id===id))return null;
  title='Treinamento concluído!';subtitle=u.nickname||find(creatures,u.species).name;icon='⚔';art={id:u.species,zombie:true};
  const old=before.units.find(x=>x.id===u.id),lv=x=>1+Math.floor(Math.sqrt(x/180));
  if(lv(u.xp)>lv(old.xp))note='Servo evoluiu: nível '+lv(old.xp)+' → '+lv(u.xp)+'.';
 }else if(type==='upgrade'){
  if(after.upgrades[id]<=before.upgrades[id])return null;
  const def=find(upgrades,id);title='Construção aprimorada!';subtitle=def.name;icon=def.icon;
  note='Nível '+before.upgrades[id]+' → '+after.upgrades[id]+'.';
 }else return null;

 const items=[];
 const add=(key,icon,label,amount,detail='')=>{if(amount>0)items.push({key,icon,label,amount,detail});};
 if(type==='healBatch'){
  add('healed','♥','PV restaurados',action.ids.reduce((n,id)=>n+Math.max(0,vitals(after,id).hp-vitals(before,id).hp),0));
  add('essence','✦','Essência restaurada',action.ids.reduce((n,id)=>n+Math.max(0,vitals(after,id).essence-vitals(before,id).essence),0));
 }
 add('gold','🪙','Ouro',after.gold-before.gold);
 add('diamonds','💎','Diamantes',after.diamonds-before.diamonds);
 add('xp','✧','XP do necromante',after.xp-before.xp);
 add('bones','🦴','Matéria óssea',after.bones-before.bones);
 if(['industryClaim','industryCollectAll'].includes(type))for(const f of industries){
  const sum=s=>(s.industry?.refined[f.id]||0)+Object.values(s.logistics?.refined||{}).reduce((n,x)=>n+(x[f.id]||0),0);
  add('refined:'+f.id,f.refinedIcon,f.refined,sum(after)-sum(before));
 }
 if(['logisticsClaim','logisticsClaimAll'].includes(type)){
  for(const r of cargoDefs){const n=Object.entries(before.logistics.convoys).filter(([id,c])=>!after.logistics.convoys[id]&&c.key===r.key).reduce((sum,[,c])=>sum+c.count-c.lost+(c.recovered||0),0);add('cargo:'+r.key,r.icon,r.name+' entregue',n);}
 }
 if(type==='logisticsTrade'&&action.side==='buy'){const r=cargoDefs.find(x=>x.key===action.key);add('trade:'+r.key,r.icon,r.name,action.count);}

 for(const i of gear)add('gear:'+i.id,i.icon,i.name,(after.inventory?.[i.id]||0)-(before.inventory?.[i.id]||0));
 if(!['logisticsClaim','logisticsClaimAll'].includes(type))for(const r of resourceDefs)add(r.id,r.icon,r.name,(after.resources?.[r.id]||0)-(before.resources?.[r.id]||0));
 if(['gamePlay','gameAbandon'].includes(type)&&before.arcade.active?.field){const e=eventById(before.exploration?.active?.eventId);if(!before.exploration.active.revisit)add('trust','♥','Confiança local',after.exploration.results[e.id].trust);}
 const oldUnits=new Map(before.units.map(u=>[u.id,u.xp]));
 const unitGains=after.units.filter(u=>oldUnits.has(u.id)&&u.xp>oldUnits.get(u.id)).map(u=>u.xp-oldUnits.get(u.id));
 if(type!=='ritual')add('servantXP','☠','XP dos servos',unitGains.reduce((a,b)=>a+b,0),unitGains.length?(unitGains.every(x=>x===unitGains[0])?number(unitGains[0])+' por servo · '+unitGains.length+' servo(s)':unitGains.length+' servos'):'');
 if(type==='ritual'){const q=ritualQuote(before,action);if(q.level)add('levels','☠','Nível final',q.level);if(action.ritual==='boil')add('attribute','✦',action.attr,1);if(q.hp)add('healed','♥','PV restaurados',q.hp);if(q.restoreEssence)add('essence','✦','Essência restaurada',q.restoreEssence);}
 const oldCorpses=new Set(before.corpses.map(c=>c.id));
 const corpses=after.corpses.filter(c=>!oldCorpses.has(c.id));
 add('corpses','⚰','Cadáver recuperado',corpses.length,corpses.map(c=>find(creatures,c.species)?.name).join(', '));
 add('servants','☠','Novo servo',after.units.length-before.units.length);
 const milestones=[];
 if(['claim','claimBatch','settlementClaim','settlementCollect','settlementCollectAll','industryClaim','industryCollectAll','logisticsClaim','logisticsClaimAll'].includes(type)){
  const prior=new Map(before.units.map(u=>[u.id,u]));let promotions=0;
  for(const p of professions){let gained=0;
   for(const u of after.units){const old=prior.get(u.id);if(!old)continue;gained+=Math.max(0,professionXP(u,p.id)-professionXP(old,p.id));const rank=professionLevel(u,p.id);if(rank>professionLevel(old,p.id)){promotions++;if(promotions<=6)milestones.push((u.nickname||find(creatures,u.species)?.name||'Servo')+' · '+p.name+' Nv. '+rank);}}
   add('profession:'+p.id,p.icon,'XP '+p.name,gained);
  }
  if(promotions>6)milestones.push('+'+(promotions-6)+' promoções de ofício');
 }
 for(const c of creatures){const old=speciesState(before,c.id),next=speciesState(after,c.id);if(next==='raised'&&old!=='raised')milestones.push('Nova espécie reanimada: '+c.name);else if(next==='defeated'&&old!=='defeated'&&old!=='raised')milestones.push('Espécie registrada: '+c.name);}
 if(type==='claim'){const previous=before.missions.find(x=>x.id===id),m=previous?.offer||find(missions,previous?.template);if(m?.permanent){if(m.sourceKind==='scout'&&!siteDiscovered(before,m.site)&&siteDiscovered(after,m.site)){const n=permanentMissions(after).filter(x=>x.site===m.site&&x.sourceKind==='explore').length;milestones.push('Local mapeado: '+m.sourceName+' · '+n+' novas missões permanentes');}milestones.push('Missão permanente disponível novamente.');}else if(m?.generated){const oldIds=new Set(before.missionBoard.offers.map(x=>x.id)),next=after.missionBoard.offers.find(x=>!oldIds.has(x.id));if(next)milestones.push('Nova missão N'+next.tier+': '+next.name);}if((m?.domain||m?.generated&&m.kind==='Domínio')&&after.progress.domainOrders>before.progress.domainOrders)milestones.push('Ordem de domínio concluída');}
 if(type==='claim'){const m=find(missions,before.missions.find(x=>x.id===id)?.template);if(m?.chain&&after.progress.contracts?.[m.id]&&!before.progress.contracts?.[m.id]){milestones.push(m.step===m.steps?'Contrato concluído: '+m.chainName:'Etapa '+m.step+'/'+m.steps+' concluída: '+m.chainName);const unlocked=missions.find(x=>x.prerequisite===m.id);if(unlocked&&missionStatus(after,unlocked)==='open')milestones.push('Nova missão: '+unlocked.name);}}
 if(level(after)>level(before))milestones.push('Nível '+level(after)+' alcançado!');
 for(const r of regions){
  if(conquered(after,r.id)&&!conquered(before,r.id))milestones.push('Região conquistada: '+r.name);
  if(regionOpen(after,r.id)&&!regionOpen(before,r.id))milestones.push('Nova região: '+r.name);
 }
 return {title,subtitle,icon,tone,note,art,items,milestones};
}
