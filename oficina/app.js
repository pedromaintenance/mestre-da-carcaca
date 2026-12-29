import {catalog} from './catalog.js';
import {families,palettes,renderMonster} from './visual.js';
import {createArena,arenaTurn,intention,powers} from './combat.js';
const $=id=>document.getElementById(id),text=(el,v)=>{el.textContent=v??'—';return el},node=(tag,v,cls)=>{const e=document.createElement(tag);if(v!==undefined)text(e,v);if(cls)e.className=cls;return e};
const KEY='mc-workshop-drafts-v1';
let saved={};try{saved=JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch{}
let active=catalog[0],importData=null,draftId=null,arena=null,importImage=null;
function choices(el,items){el.replaceChildren(...items.map(([v,label])=>{const o=node('option',label);o.value=v;return o}))}
choices($('family'),families.map(x=>[x,x]));choices($('palette'),Object.keys(palettes).map(x=>[x,x]));choices($('power'),Object.entries(powers).map(([k,v])=>[k,v.name+' — '+v.effect]));
const all=()=>[...catalog,...Object.values(saved).filter(x=>x.sourceId?.startsWith('workshop:')).map(x=>({id:x.sourceId,name:x.name,type:'original',status:'rascunho local',moves:[{name:x.move,description:'Movimento proposto'}],source:null}))];
function list(){let q=$('search').value.toLowerCase().trim();let arr=all().filter(x=>(x.name+' '+x.type).toLowerCase().includes(q));text($('count'),arr.length+' criaturas');$('list').replaceChildren(...arr.map(x=>{const b=node('button',x.name,'entry'+(active.id===x.id?' active':''));b.append(node('small',x.type+' · '+x.status));b.onclick=()=>select(x);return b;}))}
function stat(display,container){container.append(node('span',display,'stat'))}
function showReference(x){
 const div=$('reference');div.replaceChildren(node('p',x.instinct||'Instinto ainda não definido.','sub'));
 const stats=node('div',undefined,'stats');if(x.dnd){stat('D&D · ND '+(x.dnd.nd??'—'),stats);stat('PV '+(x.dnd.pv??'—'),stats);stat('CA '+(x.dnd.ca??'—'),stats);}else stat('D&D · sem ficha vinculada',stats);
 const dw=x.dw;if(dw?.pv!=null){stat('DW · PV '+dw.pv,stats);stat('Armadura '+(dw.armadura??'—'),stats);stat('Dano '+(dw.dano?.expressao??dw.dano??'—'),stats);}else stat('DW · sem estatísticas numéricas',stats);
 div.append(stats);
 for(const m of x.moves||[]){const block=node('div',undefined,'move');block.append(node('strong',m.name),node('p',m.description));div.append(block);}
 if(x.source){const a=node('a','Abrir registro original');a.href='https://github.com/pedromaintenance/monstros-carcaca/blob/main/'+x.source;a.target='_blank';a.rel='noopener';div.append(a);}
}
function defaults(x){return {sourceId:x.id,name:x.name,seed:x.id.split(':').pop(),family:x.type==='flora'?'vegetal':x.type==='fauna'?'inseto':x.type==='demonio'?'abissal':x.type==='fera_sobrenatural'?'fera':'espectro',palette:x.type==='demonio'?'sangue':x.type==='flora'?'musgo':'sepulcro',horns:false,eyes:true,tier:2,power:'hex',move:x.moves?.[0]?.name||'Investida',credits:'',frame:64,column:0,row:0,importData:null}}
function select(x){active=x;draftId=x.id;let d=saved[x.id]||defaults(x);text($('name'),x.name);text($('status'),x.status);for(const k of ['seed','family','palette','tier','power','credits','frame','column','row'])$(k).value=d[k]??defaults(x)[k];$('draftName').value=d.name;$('eyes').checked=d.eyes;$('horns').checked=d.horns;
 let moves=x.moves?.length?x.moves:[{name:'Investida'}];choices($('move'),moves.map(m=>[m.name,m.name]));if(d.move&&!moves.some(m=>m.name===d.move))$('move').append(new Option(d.move,d.move));$('move').value=d.move;importData=d.importData||null;importImage=null;$('file').value='';showReference(x);list();preview();arena=null;$('arena').replaceChildren();text($('message'),'');}
function current(){return {schema:1,sourceId:draftId,name:$('draftName').value.trim()||active.name,seed:$('seed').value,family:$('family').value,palette:$('palette').value,eyes:$('eyes').checked,horns:$('horns').checked,tier:Number($('tier').value),power:$('power').value,move:$('move').value,frame:Math.max(8,Math.min(256,Math.floor(Number($('frame').value)||64))),column:Math.max(0,Math.floor(Number($('column').value)||0)),row:Math.max(0,Math.floor(Number($('row').value)||0)),credits:$('credits').value.trim(),importData,reference:active.source||null}}
function preview(){const d=current(),canvas=$('sprite');if(importData){
 if(!importImage){const img=new Image();img.onload=()=>{if(importData!==img.src)return;importImage=img;preview()};img.onerror=()=>text($('message'),'PNG inválido.');img.src=importData;return;}
 const w=Math.min(d.frame,importImage.width),h=Math.min(d.frame,importImage.height),x=Math.min(d.column*d.frame,importImage.width-w),y=Math.min(d.row*d.frame,importImage.height-h);canvas.width=w;canvas.height=h;canvas.getContext('2d').drawImage(importImage,x,y,w,h,0,0,w,h);text($('visualLabel'),'PNG importado · quadro '+d.column+', '+d.row);
 }else{renderMonster(canvas,d);text($('visualLabel'),'Procedural · '+d.family);}}
function download(name,content,type){const a=document.createElement('a');const url=URL.createObjectURL(new Blob([content],{type}));a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
const filename=()=>current().name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').slice(0,60)||'criatura';
$('search').oninput=list;
$('new').onclick=()=>{const id='workshop:'+crypto.randomUUID();select({id,name:'Nova criatura',type:'original',status:'rascunho local',moves:[{name:'Investida',description:'Movimento experimental.'}]});};
for(const k of ['seed','family','palette','eyes','horns','frame','column','row'])$(k).addEventListener('input',preview);
$('random').onclick=()=>{$('seed').value=crypto.randomUUID().slice(0,8);importData=null;importImage=null;preview();};
$('file').onchange=()=>{const f=$('file').files[0];if(!f)return;if(f.type!=='image/png'||f.size>1000000){text($('message'),'Escolha PNG até 1 MB.');return;}const fr=new FileReader();fr.onload=()=>{importData=fr.result;importImage=null;preview();};fr.readAsDataURL(f);};
$('clear').onclick=()=>{importData=null;importImage=null;$('file').value='';preview()};
$('png').onclick=()=>{if(importData&&!$('credits').value.trim()){text($('message'),'Informe os créditos/licença antes de exportar o sprite importado.');return;}const a=document.createElement('a');a.href=$('sprite').toDataURL('image/png');a.download=filename()+'.png';a.click();if(importData)download(filename()+'-creditos.txt',$('credits').value,'text/plain')};
$('save').onclick=()=>{const d=current();try{const next={...saved,[d.sourceId]:d};localStorage.setItem(KEY,JSON.stringify(next));saved=next;text($('message'),'Rascunho salvo neste navegador.');list();}catch{ text($('message'),'Armazenamento cheio. Exporte o JSON para guardar.');}};
$('export').onclick=()=>{const d=current();if(d.importData&&!d.credits){text($('message'),'Informe os créditos/licença do sprite antes de exportar.');return;}download(filename()+'.json',JSON.stringify({...d,visualSource:d.importData?'importado':'pixel-sprite-generator MIT',sprite:$('sprite').toDataURL('image/png')},null,2),'application/json');text($('message'),'JSON exportado para a biblioteca.');};
function renderArena(){if(!arena)return;const s=arena,out=$('arena');out.replaceChildren(node('p',s.result?'Resultado: '+s.result:'Turno '+s.round+' · Intenção: '+intention(s),'sub'));const meters=node('div',undefined,'meters');
 for(const [a,cls,title] of [[s.hero,'meter','Necromante'],[s.foe,'meter foe',s.foe.name]]){const p=node('div',title+' · '+a.hp+'/'+a.max,cls);const bar=document.createElement('progress');bar.max=a.max;bar.value=a.hp;p.append(bar);meters.append(p);}out.append(meters,node('p','Essência: '+s.hero.mana+'/7 · Defesa inimiga: '+s.foe.armor,'sub'));
 const btns=node('div',undefined,'arenaButtons');for(const [id,name,cost] of [['attack','Golpear',0],['guard','Defender +2 essência',0],['curse','Maldição −2 essência',2],['bind','Vínculo −3 essência',3]]){const b=node('button',name);b.disabled=!!s.result||s.hero.mana<cost;b.onclick=()=>{try{arena=arenaTurn(arena,id);renderArena();}catch(e){text($('message'),e.message)}};btns.append(b);}out.append(btns);const log=node('div',undefined,'turnlog');s.log.forEach(l=>log.append(node('p',l)));out.append(log);
}
$('start').onclick=()=>{arena=createArena(current());renderArena();};select(catalog[0]);
