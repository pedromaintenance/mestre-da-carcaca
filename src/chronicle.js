import {careerMetrics,professions} from './professions.js?v=0.8.4';
// Permanent counters and high-water marks. Old snapshots are migrated once from
// evidence that still exists; no fabricated historical events or repeated backfill.
import {ATTR,regions,creatures,missions} from './data.js?v=0.8.4';
import {localities,regionSites} from './exploration-data.js?v=0.8.4';
import {avatarStats,isConquered} from './balance.js?v=0.8.4';
import {domainState} from './domains.js?v=0.8.4';
import {servantLevel} from './collection.js?v=0.8.4';
const missionDefs=new Map(missions.map(m=>[m.id,m]));
const countKeys=new Set(['missionSuccess','missionExceptional','missionLong','fieldWins','raidsWon','vaultCollections','vaultGold','vaultMaterials','sacrificeBones',...missions.filter(m=>m.kind).map(m=>'missionKind:'+m.kind),...['fusion','sacrifice','boil','restore','distill'].map(id=>'ritual:'+id)]);
const peakKeys=new Set([...professions.map(p=>'profession:'+p.id),'careerSpecialists','careerVersatile','careerVariety','careerXP','careerLevel','industryWorkshops','industrySpecialty','legionSize','servantLevel','servants5','servants10','activeMissions','workers','guards','productiveSites','alchemyMax','gearKinds','equippedServants','fullGearServants','heroGear','heroLevel','avatarMin',...ATTR.map(k=>'avatar:'+k)]);
const nat=n=>Number.isSafeInteger(n)&&n>=0;
const nn=n=>nat(n)?n:0;
const sum=values=>values.reduce((n,v)=>n+nn(v),0);
const object=o=>o&&typeof o==='object'&&!Array.isArray(o);
const truthKeys=o=>Object.keys(o||{}).filter(k=>o[k]);
const sanitize=(o,keys)=>Object.fromEntries(Object.entries(object(o)?o:{}).filter(([k,n])=>keys.has(k)&&nat(n)));
export function bumpChronicle(s,key,amount=1){
 if(!countKeys.has(key)||!nat(amount))throw Error('Contador de crônica inválido.');
 const counts=s.progress.chronicle.counts;counts[key]=Math.min(Number.MAX_SAFE_INTEGER,nn(counts[key])+amount);
}
export function countMission(s,m,result){
 if(!m||!['sucesso','excepcional'].includes(result))return;
 bumpChronicle(s,'missionSuccess');if(result==='excepcional')bumpChronicle(s,'missionExceptional');
 if(m.duration>=7200)bumpChronicle(s,'missionLong');if(m.kind)bumpChronicle(s,'missionKind:'+m.kind);
}
const gearOf=a=>Object.values(a?.equipment||{}).filter(Boolean);
function currentPeaks(s){
 const units=s.units||[],levels=units.map(servantLevel),owned=Object.values(s.settlements||{}).filter(d=>d.owned),avatar=avatarStats(s),gear=new Set(Object.entries(s.inventory||{}).filter(([,n])=>n>0).map(([id])=>id));
 for(const a of [s.hero,...units])for(const id of gearOf(a))gear.add(id);
 return {...careerMetrics(s),industryWorkshops:Object.keys(s.industry?.workshops||{}).length,industrySpecialty:Math.max(0,...units.map(u=>Math.max(0,...Object.values(u.craftXP||{}).map(x=>Math.floor(Math.sqrt(x/50)))))),legionSize:units.length,servantLevel:Math.max(0,...levels),servants5:levels.filter(n=>n>=5).length,servants10:levels.filter(n=>n>=10).length,activeMissions:(s.missions||[]).filter(m=>!m.claimed).length,
 workers:sum(owned.map(d=>d.workers.length)),guards:sum(owned.map(d=>d.guards.length)),productiveSites:owned.filter(d=>d.workers.length>0).length,
 alchemyMax:Math.max(0,...units.map(u=>Math.max(0,...Object.values(u.alchemy||{})))),gearKinds:gear.size,equippedServants:units.filter(u=>gearOf(u).length>0).length,fullGearServants:units.filter(u=>gearOf(u).length===3).length,heroGear:gearOf(s.hero).length,
 heroLevel:1+Math.floor(Math.sqrt(s.xp/40)),avatarMin:Math.min(...Object.values(avatar)),...Object.fromEntries(ATTR.map(k=>['avatar:'+k,avatar[k]]))};
}
export function recordChronicle(s){
 const p=s.progress.chronicle,now=currentPeaks(s);
 for(const [key,value] of Object.entries(now))if(nat(value))p.peaks[key]=Math.max(nn(p.peaks[key]),value);
}
export function migrateChronicle(s){
 const p=s.progress;
 if(!object(p.chronicle)||p.chronicle.version!==1){
  p.chronicle={version:1,counts:{},peaks:{}};
  for(const x of s.missions||[])if(x.claimed)countMission(s,x.offer||missionDefs.get(x.template),x.result);
  const field=Object.values(s.exploration?.results||{}).filter(r=>r.outcome==='success').length+(s.exploration?.lastRevisit?.outcome==='success'?1:0);
  if(field)bumpChronicle(s,'fieldWins',field);
  const wins=Object.values(s.settlements||{}).filter(d=>d.lastRaid?.won===true).length;if(wins)bumpChronicle(s,'raidsWon',wins);
  // The previous release kept ritual totals and a bounded log, but not per-kind totals.
  for(const entry of s.log||[]){
   const msg=String(entry.msg||'');if(!msg.startsWith('Ritual concluído · '))continue;
   const note=msg.slice('Ritual concluído · '.length);
   if(/^Nv\. \d+ \+ \d+ → Nv\./.test(note))bumpChronicle(s,'ritual:fusion');
   else if(/^\+\d+ matéria óssea/.test(note)){bumpChronicle(s,'ritual:sacrifice');bumpChronicle(s,'sacrificeBones',Number(note.match(/^\+(\d+)/)[1]));}
   else if(/^(FOR|DES|CON|INT|SAB|CAR) \+1 permanente/.test(note))bumpChronicle(s,'ritual:boil');
   else if(/^\+\d+ PV/.test(note))bumpChronicle(s,'ritual:restore');
   else if(/^\+1 essência/.test(note))bumpChronicle(s,'ritual:distill');
  }
  const improvements=sum((s.units||[]).map(u=>sum(Object.values(u.alchemy||{}))));
  p.chronicle.counts['ritual:boil']=Math.max(nn(p.chronicle.counts['ritual:boil']),improvements);
 }else{
  p.chronicle.counts=sanitize(p.chronicle.counts,countKeys);
  p.chronicle.peaks=sanitize(p.chronicle.peaks,peakKeys);
 }
 recordChronicle(s);
}
export function validChronicle(s){
 const c=s.progress?.chronicle;if(c===undefined)return true;
 return !!(object(c)&&c.version===1&&object(c.counts)&&object(c.peaks)&&Object.entries(c.counts).every(([k,n])=>countKeys.has(k)&&nat(n))&&Object.entries(c.peaks).every(([k,n])=>peakKeys.has(k)&&nat(n)));
}
// Compute once for the entire chronicle view/claim operation, not once per card.
export function chronicleMetrics(s){
 const p=s.progress||{},units=s.units||[],results=s.exploration?.results||{},visits=s.exploration?.visits||{},owned=Object.values(s.settlements||{}).filter(d=>d.owned),peaks=currentPeaks(s);
 const validSpecies=new Set(creatures.map(c=>c.id)),raised=new Set([...truthKeys(p.raisedSpecies),...units.map(u=>u.species)].filter(id=>validSpecies.has(id))),defeated=new Set(truthKeys(p.defeated).filter(id=>validSpecies.has(id)));
 const seen=new Set([...truthKeys(p.seenSpecies),...raised,...defeated,...(s.corpses||[]).map(c=>c.species),s.battle?.species].filter(id=>validSpecies.has(id)));
 const domainLevels=regions.map(r=>domainState(s,r.id).level);
 const political=Object.values(s.society?.politics||{});
 const stories=Object.values(s.society?.stories||{}),v={personalPacts:stories.filter(t=>t.phase==='resolved').length,personalInvites:stories.length,civicCompleted:sum(political.map(p=>p.completed)),civicHelped:political.filter(p=>p.completed>0).length,warehouseLevels:Object.values(s.settlements||{}).reduce((n,d)=>n+(d.warehouse||0),0),autoConvoys:nn(s.logistics?.autoConvoys),supplyContracts:nn(s.logistics?.contracts),queueOrders:nn(s.logistics?.queuedOrders),cargoRescues:nn(s.logistics?.rescues),convoysArrived:nn(s.logistics?.arrived),cargoDelivered:nn(s.logistics?.delivered),tradeVolume:nn(s.logistics?.traded),autoOrders:nn(s.logistics?.autoOrders),industryRefined:nn(s.industry?.produced),industryCrafted:nn(s.industry?.crafted),trained:nn(p.trained),wins:sum(Object.values(s.wins||{})),discovered:seen.size,raisedSpecies:raised.size,developed:domainLevels.filter(n=>n>0).length,domainOrders:nn(p.domainOrders),raised:p.raised??units.length,missions:nn(p.missions),games:nn(p.games),species:defeated.size,bosses:regions.filter(r=>p.bosses?.[r.id]).length,domains:regions.filter(r=>isConquered(s,r.id)).length,upgrades:sum(Object.values(s.upgrades||{})),gameTypes:truthKeys(p.gameTypes).length,
 humanoidRaised:creatures.filter(c=>c.simple&&raised.has(c.id)).length,contracts:truthKeys(p.contracts).length,locations:localities.filter(site=>nn(visits[site.id])>0).length,visits:sum(Object.values(visits)),events:Object.keys(results).length,trust:sum(Object.values(results).map(x=>x.trust)),
 settlements:owned.length,defenseLevels:sum(owned.map(d=>d.defense)),fortifiedSites:owned.filter(d=>d.defense>0).length,rituals:nn(p.rituals),maxDomains:domainLevels.filter(n=>n===3).length};
 for(const key of countKeys)v['count:'+key]=nn(p.chronicle?.counts?.[key]);
 for(const [key,value] of Object.entries(peaks))v[key]=Math.max(nn(p.chronicle?.peaks?.[key]),value);
 for(const [key,value] of Object.entries(s.upgrades||{}))v['upgrade:'+key]=nn(value);
 for(const r of regions){
  const sites=regionSites(r.id),id=r.id;
  v['region:'+id]=Number(isConquered(s,id));v['regionBoss:'+id]=Number(!!p.bosses?.[id]);
  v['regionVisit:'+id]=Number(sites.some(x=>nn(visits[x.id])>0));v['regionMapped:'+id]=Number(sites.length>0&&sites.every(x=>nn(visits[x.id])>0));
  v['regionStories:'+id]=Number(sites.length>0&&sites.every(x=>x.events.every(e=>!!results[e])));
  v['regionSettlement:'+id]=Number(sites.some(x=>s.settlements?.[x.id]?.owned));v['regionSettlementsAll:'+id]=Number(sites.length>0&&sites.every(x=>s.settlements?.[x.id]?.owned));
  v['regionBestiary:'+id]=Number(r.enemies.length>0&&r.enemies.every(x=>seen.has(x)));
 }
 return v;
}
