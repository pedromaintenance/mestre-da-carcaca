import {regions,creatures} from '../src/data.js?v=0.8.4';
import {localities} from '../src/exploration-data.js?v=0.8.4';
import {population} from '../src/society.js?v=0.8.4';
import {siteResource} from '../src/territory.js?v=0.8.4';
export const resources={wood:'Madeira',stone:'Pedra',iron:'Ferro',herbs:'Ervas',crystal:'Cristal'};
export function atlas(){
 const species=new Map(creatures.map(c=>[c.id,c]));
 const regionMap=new Map(regions.map(r=>[r.id,r]));
 const resolve=(id,where)=>{const c=species.get(id);if(!c)throw Error('Espécie ausente: '+id+' em '+where);return {id:c.id,name:c.name,icon:c.icon};};
 return regions.map(r=>{
 const sites=localities.filter(s=>s.region===r.id).map(s=>({...s,population:population(s.id),resource:siteResource(s.id),fauna:s.pool.map(id=>resolve(id,s.id))}));
 return {...r,sites,population:sites.reduce((n,s)=>n+s.population,0),guardian:resolve(r.boss,r.id),prerequisites:r.requirements.map(id=>{if(!regionMap.has(id))throw Error('Região ausente: '+id);return {id,name:regionMap.get(id).name};}),fauna:r.enemies.map(id=>resolve(id,r.id))};
 });
}
export const normalize=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
export function filterAtlas(rows,{query='',resource='',sort='campaign'}={}){
 const q=normalize(query).trim();
 return rows.filter(r=>(!resource||r.sites.some(s=>s.resource===resource))&&(!q||normalize([r.name,r.id,r.desc,r.guardian.name,...r.fauna.map(c=>c.name),...r.sites.flatMap(s=>[s.name,s.id,s.kind,s.source,s.npc.name,s.npc.role,resources[s.resource],...s.fauna.map(c=>c.name)])].join(' ')).includes(q))).sort((a,b)=>sort==='name'?a.name.localeCompare(b.name,'pt-BR'):sort==='population'?b.population-a.population||a.index-b.index:a.index-b.index);
}
