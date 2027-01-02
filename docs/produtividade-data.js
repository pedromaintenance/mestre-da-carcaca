import {fresh} from '../src/engine.js?v=0.8.4';
import {creatures} from '../src/data.js?v=0.8.4';
import {localities} from '../src/exploration-data.js?v=0.8.4';
import {settlement,siteResource,productionRate,stockLimit,guardLimit,defenseStrength,raidStrength,updateTerritory,warehouseCost,defenseCost} from '../src/territory.js?v=0.8.4';
import {recipes,recipeTime,workshopCost} from '../src/industry.js?v=0.8.4';
import {convoyQuote} from '../src/logistics.js?v=0.8.4';
export {creatures,localities,recipes};
export function productivity({site=localities[0].id,species=creatures[0].id,level=1,career=0,craft=0,workers=5,guards=2,defense=0,warehouse=0,tower=0,labor=false,watch=false,hours=24,lot=20,escorts=0,recipe}={}){
 for(const [n,min,max] of [[level,1,100],[career,0,100],[craft,0,100],[workers,0,100],[guards,0,22],[defense,0,10],[warehouse,0,5],[tower,0,3],[hours,1,72],[lot,1,100],[escorts,0,3]])if(!Number.isInteger(n)||n<min||n>max)throw Error('Parâmetro inválido');
 if(!localities.some(x=>x.id===site)||!creatures.some(x=>x.id===species))throw Error('Local ou espécie inválida');
 const s=fresh(0),d=settlement(s,site),mat=siteResource(site);s.settlements[site]=d;Object.assign(d,{owned:true,defense,warehouse,nextRaid:Number.MAX_SAFE_INTEGER});for(const k of Object.keys(d.stock))d.stock[k]=0;
 s.upgrades.torre=tower;s.society.sites[site]={builds:{labor,watch}};
 const make=id=>({id,species,xp:180*(level-1)**2,wounds:0,spent:0,equipment:{},professions:Object.fromEntries(['producer','guard','scout'].map(k=>[k,50*career**2])),craftXP:{[mat]:50*craft**2}});
 const add=(prefix,n)=>Array.from({length:n},(_,i)=>{const u=make(prefix+i);s.units.push(u);return u.id;});
 d.workers=add('w',workers);d.guards=add('g',Math.min(guards,guardLimit(d)));const escortIds=add('e',escorts);add('artisan',1);
 const r=recipes.find(x=>x.id===recipe&&x.family===mat)||recipes.find(x=>x.family===mat);
 const rate=productionRate(s,site,d),capacity=stockLimit(s,d),strength=defenseStrength(s,d),raid=raidStrength(site),unitMs=recipeTime(s,site,r,'artisan0'),convoy=convoyQuote(s,site,'central',mat,lot,escortIds);
 updateTerritory(s,hours*3600000,()=>{});
 return {mat,rate,capacity:Math.round(capacity),goldCapacity:Math.round(capacity*5),produced:d.stock[mat],gold:d.stock.gold,strength,raid,guards:d.guards.length,guardLimit:guardLimit(d),safe:strength>=raid,recipe:r,unitMs,lotMs:unitMs*lot,convoy,expectedDelivery:lot-convoy.risk*convoy.loss,workshopCost,warehouseCost:warehouseCost(d),defenseCost:defenseCost(d),laborPayback:labor?120/4:null};
}
