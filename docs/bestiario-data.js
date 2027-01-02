import {ATTR,creatures,regions,profiles,servantPowers} from '../src/data.js?v=0.8.4';
import {localities} from '../src/exploration-data.js?v=0.8.4';
import {normalize} from './atlas-data.js';
export {ATTR};
export function bestiary(){
 const byRegion=new Map(regions.map(r=>[r.id,r]));
 return creatures.map(c=>{const region=byRegion.get(c.region),profile=profiles[c.profile],power=servantPowers[c.profile];if(!region||!profile||!power)throw Error('Referência inválida: '+c.id);
 return {...c,regionName:region.name,profileInfo:profile,servantPower:power,sites:localities.filter(s=>s.pool.includes(c.id)).map(s=>({id:s.id,name:s.name,region:s.region})),attributeTotal:ATTR.reduce((n,k)=>n+c.stats[k],0)};});
}
export function filterBestiary(rows,{query='',region='',profile='',threat='',category='',sort='name'}={}){
 const q=normalize(query).trim(),keys={threat:'threat',hp:'hp',attack:'attack',power:'attributeTotal'},key=keys[sort];
 return rows.filter(c=>(!region||c.region===region)&&(!profile||c.profile===profile)&&(!threat||c.threat===Number(threat))&&(!category||(category==='boss'?c.boss:!c.boss))&&(!q||normalize([c.name,c.id,c.anatomy,c.race,c.source,c.signature,c.description,c.profileInfo.name,c.servantPower.name,c.regionName,...(c.loreMoves||[]),...c.sites.map(s=>s.name)].join(' ')).includes(q))).sort((a,b)=>(key?b[key]-a[key]:0)||a.name.localeCompare(b.name,'pt-BR')||a.id.localeCompare(b.id));
}
