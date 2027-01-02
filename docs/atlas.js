import {related,creatureLink,regionEvents,catalogLink} from './related.js';
import {atlas,resources,filterAtlas} from './atlas-data.js';
const $=id=>document.getElementById(id);
const el=(tag,value,cls)=>{const n=document.createElement(tag);if(value!==undefined)n.textContent=value;if(cls)n.className=cls;return n;};
const fmt=n=>n.toLocaleString('pt-BR');
function line(parent,label,value){const p=el('p');p.append(el('strong',label+': '),document.createTextNode(String(value)));parent.append(p);}
function tags(parent,items){const div=el('div');for(const item of items)div.append(el('span',item,'tag'));parent.append(div);}
try{
 const rows=atlas();
 for(const [id,name] of Object.entries(resources)){const o=el('option',name);o.value=id;$('resource').append(o);}
 for(const [label,value] of [['Regiões',rows.length],['Localidades',rows.reduce((n,r)=>n+r.sites.length,0)],['Habitantes procedurais',rows.reduce((n,r)=>n+r.population,0)],['Microeventos',rows.reduce((n,r)=>n+r.sites.reduce((m,s)=>m+s.events.length,0),0)]]){const d=el('div',undefined,'stat');d.append(el('small',label),el('strong',fmt(value)));$('stats').append(d);}
 function render(){
 const filtered=filterAtlas(rows,{query:$('search').value,resource:$('resource').value,sort:$('sort').value});
 $('count').textContent=filtered.length+' de '+rows.length+' regiões · filtros selecionam regiões inteiras';$('cards').replaceChildren();
 for(const r of filtered){const c=el('article',undefined,'card');c.id='region-'+r.id;c.append(el('h2',r.icon+' '+r.name),el('small',r.id+' · Rank '+r.rank),el('p',r.desc));
 line(c,'População',fmt(r.population));line(c,'Conquista',r.threshold+' vitórias + guardião');line(c,'Guardião',r.guardian.name);related(c,[[r.guardian.name,creatureLink(r.guardian.id)],['Eventos regionais',regionEvents(r.id)],['Bestiário regional',catalogLink('bestiario',{region:r.id})]]);
 line(c,'Pré-requisitos',r.prerequisites.map(x=>x.name).join(', ')||'Nenhum');
 tags(c,[...new Set(r.sites.map(s=>resources[s.resource]))]);
 const fauna=el('details');fauna.append(el('summary','Fauna regional ('+r.fauna.length+')'));related(fauna,r.fauna.map(x=>[x.icon+' '+x.name,creatureLink(x.id)]));c.append(fauna);
 for(const s of r.sites){const d=el('details');d.id='site-'+s.id;d.append(el('summary',s.icon+' '+s.name),el('small',s.id));line(d,'Tipo',s.kind);line(d,'Fonte no catálogo',s.source);line(d,'População',fmt(s.population));line(d,'Recurso',resources[s.resource]);line(d,'Morador de referência',s.npc.name+' · '+s.npc.role);line(d,'Anatomia',s.npc.anatomy);line(d,'Microeventos',s.events.length);related(d,s.fauna.map(x=>[x.icon+' '+x.name,creatureLink(x.id)]));related(d,[['Eventos locais',catalogLink('almanaque',{type:'events',q:s.name})],['Recursos',catalogLink('economia',{q:resources[s.resource]})],['Observatório',catalogLink('observatorio',{site:s.id})]]);c.append(d);}
 $('cards').append(c);}
 if(!filtered.length)$('cards').append(el('p','Nenhuma região corresponde aos filtros.'));
 }
 for(const id of ['search','resource','sort'])$(id).addEventListener(id==='search'?'input':'change',render);render();
 const target=document.getElementById(location.hash.slice(1));if(target){if(target.tagName==='DETAILS')target.open=true;target.scrollIntoView();}
}catch(e){$('count').textContent='Catálogo indisponível';$('error').textContent=e.message;}
