import {atlas,normalize} from './atlas-data.js';
import {bestiary} from './bestiario-data.js';
import {almanac} from './almanaque-data.js';
import {economy} from './economia-data.js';
export const slug=s=>normalize(s).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
export function indexCatalogs(){
 const out=[],add=(category,title,body,url)=>out.push({category,title,body:String(body??''),url});
 const query=(page,id,type)=>page+'?'+new URLSearchParams({q:id,...(type?{type}:{})});
 for(const r of atlas()){add('Regiões',r.name,r.desc+' '+r.id,'atlas.html#region-'+r.id);for(const s of r.sites)add('Assentamentos',s.name,[r.name,s.kind,s.id,s.npc.name].join(' '),'atlas.html#site-'+s.id);}
 for(const c of bestiary())add('Criaturas',c.name,[c.id,c.regionName,c.description,c.servantPower.name,...c.sites.map(s=>s.name)].join(' '),query('bestiario.html',c.id));
 for(const [type,rows] of Object.entries(almanac()))for(const r of rows)add('Aventuras',r.name,[r.id,r.description,r.siteName,r.category].filter(Boolean).join(' '),query('almanaque.html',r.id,type));
 for(const r of economy())add('Economia',r.name,[r.id,r.category,r.description].join(' '),query('economia.html',r.id));
 return out;
}
export function indexBooks(books,docs){const out=[];for(const [file,title] of books){let heading=title,anchor='',lines=[],seen=new Map(),fenced=false;const flush=()=>{if(lines.length||anchor)out.push({category:'Documentos',title:heading,body:title+' '+lines.join(' '),url:'#'+file+(anchor?'/'+anchor:'')});lines=[];};for(const line of (docs.get(file)||'').split(/\r?\n/)){if(line.startsWith('```')){fenced=!fenced;continue;}if(fenced)continue;const h=line.match(/^#{1,6}\s+(.+)/);if(h){flush();heading=h[1];const base=slug(heading),n=seen.get(base)||0;seen.set(base,n+1);anchor=base+(n?'-'+n:'');}else if(line.trim())lines.push(line);}flush();}return out;}
const searchText=s=>normalize(s).replace(/[-‐‑–—]+/g,' ').replace(/\s+/g,' ').trim();
export function findRecords(rows,query,category='',limit=60){const q=searchText(query);if(!q)return [];const tokens=q.split(/\s+/);return rows.filter(r=>!category||r.category===category).map(r=>{const t=searchText(r.title),b=searchText(r.body);if(!tokens.every(k=>t.includes(k)||b.includes(k)))return null;return {...r,score:(t===q?1000:t.startsWith(q)?300:t.includes(q)?150:0)+tokens.reduce((n,k)=>n+(t.includes(k)?20:1),0)};}).filter(Boolean).sort((a,b)=>b.score-a.score||a.title.localeCompare(b.title,'pt-BR')).slice(0,limit);}
