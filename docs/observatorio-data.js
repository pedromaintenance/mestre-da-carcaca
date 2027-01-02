import {fresh,act} from '../src/engine.js?v=0.8.4';
import {localities} from '../src/exploration-data.js?v=0.8.4';
import {population,worldPopulation,civicSite,civicDemand,civicTotals,politicalGroups,politicalTensions,mapPopulation,residentHistory,societySite,improvements} from '../src/society.js?v=0.8.4';
import {settlement,siteResource} from '../src/territory.js?v=0.8.4';
export {localities,population,improvements};
const H=3600000;
export function observe({site=localities[0].id,hours=24,step=6,owned=false,builds=[],paused=false}={}){
 if(!localities.some(x=>x.id===site)||!Number.isInteger(hours)||hours<0||hours>168||![1,6,24,72].includes(step)||builds.some(k=>!improvements.some(b=>b.id===k)))throw Error('Cenário inválido');
 let s=fresh(0);const mat=siteResource(site);
 if(owned){const d=settlement(s,site);Object.assign(d,{owned:true,nextRaid:Number.MAX_SAFE_INTEGER});d.stock.gold=150;d.stock[mat]=100;s.settlements[site]=d;s.society.sites[site]={builds:Object.fromEntries(builds.map(k=>[k,true])),paused,decisions:0,last:[]};s.industry.workshops[site]=true;s.legacyAccess=[localities.find(x=>x.id===site).region];}
 const snapshot=()=>{const c=civicSite(s,site),d=s.settlements[site];return {hour:s.society.lastHour,provisions:c.provisions,morale:c.morale,cooperation:c.cooperation,conflict:c.conflict,gold:d?.stock.gold??null,raw:d?.stock[mat]??null,decisions:societySite(s,site).decisions};};
 const timeline=[snapshot()];for(let t=0;t<hours;){t=Math.min(hours,t+step);s=act(s,{type:'worldTick'},t*H,()=>.5);timeline.push(snapshot());}
 const c=civicSite(s,site);return {site,mat,population:population(site),world:worldPopulation(),hours:s.society.hours,interactions:s.society.interactions,totals:civicTotals(s),civic:c,demand:civicDemand(site),balance:civicDemand(site)*12+c.produced-c.consumed+c.aidIn-c.aidOut,groups:politicalGroups(s,site),tensions:politicalTensions(s,site),map:mapPopulation(s,site),timeline,decisions:societySite(s,site),history:residentHistory(s,site,0)};
}
