import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,act,validate,migrate} from '../src/engine.js';
import {population,worldPopulation,resident} from '../src/society.js';
import {localities} from '../src/exploration-data.js';
import {settlement,siteResource} from '../src/territory.js';
import {stock} from '../src/logistics.js';
const at=Date.UTC(2026,11,30,12),H=3600000,site=localities.find(x=>x.region==='grama').id,mat=siteResource(site);
function game(){const s=fresh(at);s.gold=5000;s.resources.wood=100;s.resources.stone=100;const d=settlement(s,site);d.owned=true;d.nextRaid=at+100*H;d.stock.gold=250;d.stock[mat]=95;s.settlements[site]=d;return s;}
test('thousands of residents have stable identities, varied symmetric encounters and shared locations',()=>{
 assert.ok(worldPopulation()>5000);
 const ids=new Set();
 for(const loc of localities)for(let i=0;i<population(loc.id);i++){const r=resident(loc.id,i,123),p=resident(loc.id,r.partner,123);assert.equal(p.partner,i);assert.equal(p.activity,r.activity);assert.equal(p.anchor,r.anchor);assert.notEqual(p.id,r.id);assert.equal(resident(loc.id,i,124).id,r.id);ids.add(r.id);}
 assert.equal(ids.size,worldPopulation());assert.equal(new Set(Array.from({length:12},(_,i)=>resident(site,0,i).partner)).size,12);
});
test('world ticks count encounters once, cap offline history and migrate older saves',()=>{
 let s=game();delete s.society;assert.ok(validate(s));migrate(s);assert.equal(s.society.interactions,0);s=act(s,{type:'worldTick'},at+H);assert.equal(s.society.interactions,worldPopulation()/2);s=act(s,{type:'worldTick'},at+H);assert.equal(s.society.hours,1);s=act(s,{type:'worldTick'},at+200*H);assert.equal(s.society.hours,73);assert.ok(validate(s));
});
test('investment runs settlement production, local market and autonomous workshop without spending central gold',()=>{
 let s=game();for(const building of ['labor','market','outpost','watch'])s=act(s,{type:'societyBuild',id:site,building},at);s=act(s,{type:'industryBuild',id:site},at);const g=s.gold;
 s=act(s,{type:'worldTick'},at+H,()=>.99);assert.equal(s.gold,g);assert.ok(s.industry.orders[site]?.autonomous);assert.ok(s.society.sites[site].last.some(x=>x.includes('Feira vendeu')));assert.ok(Object.values(s.logistics.convoys).some(c=>c.route==='society:'+site));assert.ok(validate(s));
 s=act(s,{type:'societyPause',id:site},at+H);s=act(s,{type:'worldTick'},at+2*H,()=>.99);assert.equal(s.gold,g);assert.ok(!s.industry.orders[site]);assert.ok(stock(s,site,'r:'+mat)>0);assert.ok(s.society.sites[site].paused);assert.ok(validate(s));assert.throws(()=>act(s,{type:'societyBuild',id:site,building:'labor'},at+2*H));
});

import {civicSite,civicDemand,civicTotals,residentRelations,residentHistory,household,mapPopulation} from '../src/society.js';
test('every actual encounter contributes to the civic simulation and relationship memory survives reload',()=>{
 let s=fresh(at);s=act(s,{type:'worldTick'},at+72*H);
 const n=worldPopulation(),t=civicTotals(s);assert.ok(t.events>0);assert.ok(t.cooperation>0&&t.conflict>0);assert.ok(t.cooperation+t.conflict<=72*n/2);
 for(const loc of localities){const c=civicSite(s,loc.id);assert.equal(c.hours,72);assert.equal(c.provisions,civicDemand(loc.id)*12+c.produced-c.consumed+c.aidIn-c.aidOut);assert.ok(c.provisions>=0&&c.morale>=0&&c.morale<=100);}
 assert.equal(Object.values(s.society.civic).reduce((n,c)=>n+c.aidIn-c.aidOut,0),0);
 const r=residentRelations(s,site,0),h=residentHistory(s,site,0);assert.equal(r.reduce((n,x)=>n+x.meetings,0),72);assert.equal(h.length,8);
 for(const x of r){const reciprocal=residentRelations(s,site,x.index).find(a=>a.index===0);assert.equal(x.score,reciprocal.score);assert.equal(x.meetings,reciprocal.meetings);}
 const copy=JSON.parse(JSON.stringify(s));assert.ok(validate(copy));assert.deepEqual(residentRelations(copy,site,0),r);assert.deepEqual(act(copy,{type:'worldTick'},at+72*H).society,copy.society);
});
test('offline gaps never fabricate relationships, catchup is bounded and memory stays compact',()=>{
 let s=fresh(at);s=act(s,{type:'worldTick'},at+H);s=act(s,{type:'worldTick'},at+100*H);let r=residentRelations(s,site,0);assert.equal(r.reduce((n,x)=>n+x.meetings,0),73);
 assert.ok(!residentHistory(s,site,0,336).some(x=>x.hour>at/H+1&&x.hour<at/H+29));
 for(let i=1;i<=6;i++)s=act(s,{type:'worldTick'},at+(100+72*i)*H);
 assert.equal(residentRelations(s,site,0).reduce((n,x)=>n+x.meetings,0),336);assert.ok(JSON.stringify(s.society).length<65000);assert.ok(validate(s));
 const bad=structuredClone(s);bad.society.civic[site].morale=101;assert.ok(!validate(bad));
});
test('civic relief conserves all provisions, with no debit or credit to the player',()=>{
 let s=fresh(at);s=act(s,{type:'worldTick'},at+H);const other=localities.find(x=>x.region==='grama'&&x.id!==site).id;
 s.society.civic[site].provisions=0;s.society.civic[other].provisions=civicDemand(other)*24;const gold=s.gold,raw=structuredClone(s.resources),hour=at/H+1,wait=6-hour%6;
 s=act(s,{type:'worldTick'},(hour+wait)*H);assert.ok(s.society.civic[site].aidIn>0);assert.ok(s.society.civic[other].aidOut>0);assert.equal(s.gold,gold);assert.deepEqual(s.resources,raw);assert.ok(validate(s));
});
test('population export contains stable resident IDs and unresolved spatial anchors without private save data',()=>{
 const s=fresh(at),m=mapPopulation(s,site),ids=new Set(m.residents.map(x=>x.id)),anchors=new Set(m.anchors.map(a=>a.id));
 assert.equal(m.schema,'carcaca.population.v1');assert.equal(m.canonical,false);assert.equal(ids.size,population(site));assert.ok(m.anchors.every(a=>a.x===null&&a.y===null));
 for(const r of m.residents){assert.ok(anchors.has(r.home)&&anchors.has(r.anchor)&&ids.has(r.partner));assert.notEqual(r.id,r.partner);}
 assert.ok(!Object.hasOwn(m,'playerId'));assert.equal(household(site,0,0).members.length,4);assert.equal(household(site,0,0).provisions,1);assert.equal(household(site,0,1).provisions,0);
});
test('entreposto prioritizes a needy controlled community of its region before central storage',()=>{
 let s=game(),other=localities.find(x=>x.region==='grama'&&x.id!==site).id,d=settlement(s,other);d.owned=true;d.nextRaid=at+100*H;d.stock[mat]=0;s.settlements[other]=d;
 s=act(s,{type:'societyBuild',id:site,building:'outpost'},at);const gold=s.gold;
 s=act(s,{type:'worldTick'},at+H,()=>.99);const shipment=Object.values(s.logistics.convoys).find(c=>c.route==='society:'+site);assert.equal(shipment.to,other);assert.equal(s.gold,gold);assert.ok(validate(s));
 s=act(s,{type:'worldTick'},shipment.end,()=>.99);assert.equal(stock(s,other,mat),shipment.count);assert.equal(s.gold,gold);assert.ok(validate(s));
});

import {personality,politicalGroups,politicalTensions,politicsSite,socialContact,civicRequest,civicRequestId,canSocialTalk} from '../src/society.js';
import {civicMissions,validOffer,missionById} from '../src/mission-generator.js';
import {missionStatus} from '../src/engine.js';
import {chronicleMetrics} from '../src/chronicle.js';
test('personalities and factions are deterministic, and the new version does not rewrite old relationships',()=>{
 let s=game();s.society.personalitySince=s.society.lastHour+100; // old encounter algorithm
 s=act(s,{type:'worldTick'},at+24*H);const before=residentRelations(s,site,0);
 delete s.society.personalitySince;delete s.society.politics;delete s.society.requests;migrate(s);
 assert.deepEqual(residentRelations(s,site,0),before);assert.equal(s.society.personalitySince,s.society.lastHour+1);
 const groups=politicalGroups(s,site);assert.equal(groups.reduce((n,g)=>n+g.members,0),population(site));assert.equal(groups.length,5);
 assert.deepEqual(personality(site,6),personality(site,6));assert.equal(politicalTensions(s,site).length,10);
 s=act(s,{type:'worldTick'},at+25*H);assert.ok(validate(s));assert.equal(residentHistory(s,site,0,50).length,25);
});
test('conversation creates persistent reputation with bounded daily choices and no gold reward',()=>{
 let s=game();const g=s.gold,topic=personality(site,0).group;
 s=act(s,{type:'societyTalk',id:site,index:0,topic},at);assert.equal(socialContact(s,site,0).score,3);assert.equal(politicsSite(s,site).renown[topic],3);assert.equal(s.gold,g);
 assert.throws(()=>act(s,{type:'societyTalk',id:site,index:0,topic},at));for(let i=1;i<=2;i++)s=act(s,{type:'societyTalk',id:site,index:i,topic:personality(site,i).group},at);
 assert.ok(!canSocialTalk(s,site,3,at));assert.throws(()=>act(s,{type:'societyTalk',id:site,index:3,topic:0},at));assert.throws(()=>act(s,{type:'societyTalk',id:site,index:-1,topic:0},at));
 s=act(s,{type:'societyTalk',id:site,index:0,topic},at+24*H);assert.equal(socialContact(s,site,0).score,6);assert.ok(validate(s));assert.equal(s.gold,g);
});
function requestGame(){let s=game();s=act(s,{type:'worldTick'},at+72*H,()=>.99);const m=civicMissions(s).find(m=>m.site===site);assert.ok(m);return {s,m};}
test('actual civic occurrences generate independent expedições, locked offers survive expiry, rewards and reputation only once',()=>{
 let {s,m}=requestGame();const board=s.missionBoard.offers.map(x=>x.id),r=civicRequest(s,site);assert.equal(m.id,civicRequestId(site,r));assert.ok(validOffer(m));assert.ok(!validOffer({...m,gold:m.gold+1}));assert.equal(missionStatus(s,m), 'open');
 s=act(s,{type:'mission',id:m.id,ids:['hero']},s.lastNow,()=>0);const x=s.missions.at(-1);assert.equal(missionStatus(s,m),'active');assert.ok(validate(s));assert.deepEqual(s.missionBoard.offers.map(x=>x.id),board);
 s=act(s,{type:'worldTick'},s.lastNow+72*H,()=>.99);assert.equal(civicRequestId(site,civicRequest(s,site)),m.id);assert.equal(missionById(s,m.id).id,m.id);
 s=act(s,{type:'claim',id:x.id},s.lastNow);assert.equal(politicsSite(s,site).completed,1);assert.equal(socialContact(s,site,r.issuer).score,8);assert.equal(chronicleMetrics(s).civicCompleted,1);assert.equal(chronicleMetrics(s).civicHelped,1);assert.deepEqual(s.missionBoard.offers.map(x=>x.id),board);assert.ok(validate(s));assert.throws(()=>act(s,{type:'claim',id:x.id},s.lastNow));assert.equal(missionStatus(s,m),'done');
});
test('expired unaccepted and undiscovered civic requests cannot be dispatched; failed claims have consequences',()=>{
 let {s,m}=requestGame();assert.equal(missionStatus(s,m,(m.request.hour+48)*H),'done');assert.throws(()=>act(s,{type:'mission',id:m.id,ids:['hero']},(m.request.hour+48)*H));
 s=act(s,{type:'mission',id:m.id,ids:['hero']},s.lastNow,()=>.999999);const x=s.missions.at(-1);s=act(s,{type:'claim',id:x.id},x.end);assert.equal(politicsSite(s,site).failed,1);assert.equal(politicsSite(s,site).completed,0);assert.ok(socialContact(s,site,m.request.issuer).score<=2);assert.ok(validate(s));
 const unknown=fresh(at);assert.equal(civicMissions(act(unknown,{type:'worldTick'},at+72*H)).length,0);
});

import {storySite,storyChoicesAvailable,storyPact,personalRequest,enduringRelations} from '../src/society.js';
import {marketQuote} from '../src/logistics.js';
import {defenseStrength} from '../src/territory.js';
function invited(){
 let s=game(); // three days of voluntary conversation with the same resident
 for(let i=0;i<3;i++)s=act(s,{type:'societyTalk',id:site,index:0,topic:personality(site,0).group},at+i*24*H);
 assert.equal(storySite(s,site).phase,'choice');assert.ok(storyChoicesAvailable(s,site));return s;
}
test('personal contracts have independent slots, persist past expiry if active, and commit exactly one permanent branch',()=>{
 let {s,m}=requestGame();s=act(s,{type:'mission',id:m.id,ids:['hero']},s.lastNow,()=>0);
 s=act(s,{type:'claim',id:s.missions.at(-1).id},s.missions.at(-1).end);
 const original=storySite(s,site);assert.equal(original.issuer,m.request.issuer);
 s=act(s,{type:'worldTick'},s.lastNow+24*H);s=act(s,{type:'societyStory',id:site,branch:'supply'},s.lastNow+2*H);
 const r=personalRequest(s,site),offer=civicMissions(s).find(m=>m.request.kind==='personalSupply');assert.ok(offer);assert.ok(validate(s));assert.equal(offer.request.issuer,original.issuer);
 const price=marketQuote(s,site,mat,s.lastNow),board=s.missionBoard.offers.map(m=>m.id);
 s=act(s,{type:'mission',id:offer.id,ids:['hero']},s.lastNow,()=>0);const id=s.missions.at(-1).id;
 assert.throws(()=>act(s,{type:'societyStory',id:site,branch:'guard'},s.lastNow+72*H));
 s=act(s,{type:'worldTick'},s.lastNow+72*H);assert.ok(validate(s));assert.equal(personalRequest(s,site).hour,r.hour);
 s=act(s,{type:'claim',id},s.lastNow);assert.equal(storyPact(s,site),'supply');const after=marketQuote(s,site,mat,s.lastNow);assert.ok(after.buy<price.buy&&after.buy>after.sell);assert.equal(after.sell,price.sell);
 assert.equal(chronicleMetrics(s).personalPacts,1);assert.equal(chronicleMetrics(s).personalInvites,1);assert.deepEqual(s.missionBoard.offers.map(x=>x.id),board);assert.ok(validate(s));
 assert.throws(()=>act(s,{type:'claim',id},s.lastNow));assert.throws(()=>act(s,{type:'societyStory',id:site,branch:'guard'},s.lastNow));assert.equal(storyPact(JSON.parse(JSON.stringify(s)),site),'supply');
});
test('expired personal offer can be changed, failure has cooldown, and protection affects real territorial defense',()=>{
 let s=invited();s=act(s,{type:'societyStory',id:site,branch:'care'},s.lastNow);let o=civicMissions(s).find(m=>m.request.kind==='personalCare');assert.ok(o);
 assert.throws(()=>act(s,{type:'societyStory',id:site,branch:'guard'},s.lastNow));
 s=act(s,{type:'societyStory',id:site,branch:'guard'},s.lastNow+48*H);assert.equal(missionStatus(s,o),'done');o=civicMissions(s).find(m=>m.request.kind==='personalGuard');
 s=act(s,{type:'mission',id:o.id,ids:['hero']},s.lastNow,()=>.99999);s=act(s,{type:'claim',id:s.missions.at(-1).id},s.missions.at(-1).end);assert.equal(storyPact(s,site),null);assert.ok(!storyChoicesAvailable(s,site));
 const ready=s.lastNow+24*H;s=act(s,{type:'societyTalk',id:site,index:0,topic:personality(site,0).group},ready);assert.ok(storyChoicesAvailable(s,site));
 s=act(s,{type:'societyStory',id:site,branch:'guard'},ready);o=civicMissions(s).find(m=>m.request.kind==='personalGuard');const before=defenseStrength(s,s.settlements[site]);s=act(s,{type:'mission',id:o.id,ids:['hero']},ready,()=>0);s=act(s,{type:'claim',id:s.missions.at(-1).id},s.missions.at(-1).end);assert.equal(storyPact(s,site),'guard');assert.equal(defenseStrength(s,s.settlements[site]),before+4);assert.ok(validate(s));
});
test('long-term resident bonds persist past rolling encounter history, remain reciprocal and bounded',()=>{
 let s=game();s=act(s,{type:'worldTick'},at+72*H);const pair=s.society.bonds[site][0];assert.ok(pair);const initial=pair[3];
 for(let i=2;i<=8;i++)s=act(s,{type:'worldTick'},at+i*72*H);
 const x=enduringRelations(s,site,pair[0]).find(x=>x.index===pair[1]),y=enduringRelations(s,site,pair[1]).find(x=>x.index===pair[0]);assert.ok(x.meetings>initial);assert.equal(x.score,y.score);assert.equal(x.meetings,y.meetings);
 assert.ok(Object.values(s.society.bonds).every(x=>x.length<=4));assert.ok(validate(s));const copy=structuredClone(s);copy.society.bonds[site][0][1]=9999;assert.ok(!validate(copy));assert.ok(mapPopulation(s,site).residents[pair[0]].enduringRelations.some(x=>x.id===site+':resident:'+pair[1]));
});
test('8.3 snapshots migrate without discarding history, civic requests or active missions',()=>{
 let {s,m}=requestGame();s=act(s,{type:'mission',id:m.id,ids:['hero']},s.lastNow,()=>0);const copy=structuredClone(s);delete copy.society.stories;delete copy.society.bonds;assert.ok(validate(copy));migrate(copy);assert.deepEqual(copy.society.stories,{});assert.deepEqual(copy.society.bonds,{});assert.deepEqual(copy.missions,s.missions);assert.deepEqual(copy.society.requests,s.society.requests);assert.ok(validate(copy));
});
test('personal and ordinary community offers coexist, care is civil and never retroactive',()=>{
 let s=invited();s.settlements[site].nextRaid=s.lastNow+1000*H;for(let j=0;j<18&&!civicMissions(s).some(m=>m.site===site);j++)s=act(s,{type:'worldTick'},s.lastNow+12*H);const ordinary=civicMissions(s).find(m=>m.site===site);assert.ok(ordinary);
 s=act(s,{type:'societyStory',id:site,branch:'care'},s.lastNow);const offers=civicMissions(s).filter(m=>m.site===site);assert.equal(offers.length,2);assert.ok(offers.some(m=>m.id===ordinary.id));
 const m=offers.find(x=>x.request.kind==='personalCare');s=act(s,{type:'mission',id:m.id,ids:['hero']},s.lastNow,()=>0);s=act(s,{type:'claim',id:s.missions.at(-1).id},s.lastNow+6*H);assert.equal(storyPact(s,site),'care');
 let baseline=structuredClone(s);baseline.society.stories[site].phase='choice';baseline.society.stories[site].branch=null;
 const now=s.lastNow,initialGold=s.gold,initialRes=structuredClone(s.resources);
 // No bonus during already elapsed unprocessed hours, only subsequent hours.
 baseline=act(baseline,{type:'worldTick'},now);s=act(s,{type:'worldTick'},now);assert.equal(civicSite(s,site).produced,civicSite(baseline,site).produced);
 s=act(s,{type:'worldTick'},now+12*H);baseline=act(baseline,{type:'worldTick'},now+12*H);assert.ok(civicSite(s,site).produced>civicSite(baseline,site).produced);assert.equal(s.gold,initialGold);assert.deepEqual(s.resources,initialRes);assert.ok(validate(s));
});
