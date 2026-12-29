import {catalog as baseCatalog} from './catalog.js';
import {expandedCatalog} from './expanded-catalog.js';
import {renderMonster} from './visual.js';
import {anatomy,colors,parts,guessAnatomy,anatomyDefaults,visualConfig,generateVariants,renderAnatomy} from './anatomia.js';
import {createArena,arenaTurn,intention,powers} from './combat.js';
import {ATTR,DMG,EFFECTS,ROLES,normalizeDraft,readyErrors,makeBundle,parseBundle,openLibrary} from './library.js';
const catalog=[...baseCatalog,...expandedCatalog], byId=new Map(catalog.map(x=>[x.id,x]));
const $=id=>document.getElementById(id),text=(el,v)=>{el.textContent=v??'—';return el},node=(tag,v,cls)=>{const e=document.createElement(tag);if(v!==undefined)text(e,v);if(cls)e.className=cls;return e};
const uid=()=> 'workshop:'+crypto.randomUUID();
const setMessage=m=>text($('message'),m), slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').slice(0,60)||'criatura';
let db,saved=new Map(),active=catalog[0],draftId=active.id,importData=null,importImage=null,arena=null,abilities=[],currentStatus='draft',galleryRound=0,legacyFamily='abissal';
function choices(el,items){el.replaceChildren(...items.map(([v,label])=>{const o=node('option',label);o.value=v;return o}))}
const regionOf=x=>String(x?.region||'Não definida').replace(/^regiao:/,'').replace(/-/g,' ');
const simple=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
choices($('anatomy'),Object.entries(anatomy));choices($('palette'),Object.keys(colors).map(x=>[x,x==='custom'?'Personalizada':x]));choices($('role'),ROLES.map(x=>[x,x]));choices($('rarity'),['comum','incomum','raro','épico','lendário'].map(x=>[x,x]));choices($('reanimation'),['cadáver','ritual especial','não reanimável'].map(x=>[x,x]));choices($('power'),[['ability','Usar habilidade selecionada'],...Object.entries(powers).map(([k,v])=>[k,v.name+' — '+v.effect])]);for(const [k,v] of Object.entries(parts))choices($(k==='eyes'?'eyeType':k),Object.entries(v));
choices($('regionFilter'),[['','Todas'],...[...new Set(catalog.map(regionOf))].sort().map(x=>[x,x])]);
for(const k of ATTR){const l=node('label',k),i=node('input');i.type='number';i.id='attr-'+k;i.min='1';i.max='60';l.append(i);$('attributes').append(l);}
for(const k of DMG){const row=node('div',undefined,'affinity');row.append(node('span',k));for(const [prefix,label] of [['res-','Resiste'],['weak-','Fraco']]){const l=node('label',label),i=node('input');i.type='checkbox';i.id=prefix+k;i.addEventListener('change',()=>{if(i.checked)$(prefix==='res-'?'weak-'+k:'res-'+k).checked=false;});l.append(i);row.append(l)}$('affinities').append(row);}
function draftSource(d){return byId.get(d.sourceId)||{id:d.sourceId,name:d.name,type:'original',status:'rascunho local',moves:d.abilities.map(a=>({name:a.name,description:a.description})),region:null,source:d.reference}}
function list(){
 const q=simple($('search').value),mode=$('filter').value,region=$('regionFilter').value;
 const refs=mode==='saved'||mode==='ready'?[]:catalog.map(x=>({id:x.id,name:x.name,x,local:false}));
 const drafts=mode==='source'?[]:[...saved.values()].filter(d=>mode!=='ready'||d.status==='ready').map(d=>({id:d.id,name:d.name,x:draftSource(d),local:true,d}));
 const arr=[...drafts,...refs].filter(e=>(!region||regionOf(e.x)===region)&&simple(e.name+' '+e.x.type+' '+regionOf(e.x)).includes(q));
 text($('count'),arr.length+' exibidos · '+catalog.length+' referências · '+saved.size+' na biblioteca');
 $('list').replaceChildren(...arr.map(e=>{const b=node('button',e.name,'entry'+(draftId===e.id&&(e.local===saved.has(draftId))?' active':''));b.append(node('small',e.local?(e.d.status==='ready'?'Pronto · ':'Rascunho · ')+regionOf(e.x):regionOf(e.x)+' · '+e.x.status));b.onclick=()=>select(e.x,e.local?e.d:null);return b}));
}
function stat(display,container){container.append(node('span',display,'stat'))}
function showReference(x){
 const div=$('reference');div.replaceChildren(node('p',x.instinct||'Instinto ainda não definido.','sub'));
 if(x.appearance)div.append(node('p',x.appearance));if(x.ecology)div.append(node('p',x.ecology,'sub'));
 const stats=node('div',undefined,'stats'),dw=x.dw;if(x.dnd){stat('D&D · ND '+(x.dnd.nd??'—'),stats);stat('PV '+(x.dnd.pv??'—'),stats);stat('CA '+(x.dnd.ca??'—'),stats);}else stat('D&D · sem ficha vinculada',stats);
 if(dw?.pv!=null){stat('DW · PV '+dw.pv,stats);stat('Armadura '+(dw.armadura??'—'),stats);stat('Dano '+(dw.dano?.expressao??dw.dano??'—'),stats);}else stat('DW · sem estatísticas numéricas',stats);
 div.append(stats);
 if(x.dnd?.atributos)div.append(node('p',ATTR.map(k=>k+' '+(x.dnd.atributos[k]??'—')).join(' · '),'sub'));
 if(x.dnd?.acoes?.length){const det=node('details'),sum=node('summary','Ações D&D da fonte');det.append(sum);for(const a of x.dnd.acoes)det.append(node('p',typeof a==='string'?a:(a.nome||''),'sub'));div.append(det);}
 for(const m of x.moves||[]){const block=node('div',undefined,'move');block.append(node('strong',m.name),node('p',m.description));div.append(block);}
 if(x.source){const a=node('a','Abrir registro original');a.href='https://github.com/pedromaintenance/monstros-carcaca/blob/main/'+x.source;a.target='_blank';a.rel='noopener';div.append(a);}
}
const blankAbility=()=>({name:'Novo poder',description:'',effect:'dano',element:'físico',power:8,cost:0,cooldown:0});
function defaults(x){
 const guess=guessAnatomy(x),visual={...anatomyDefaults(guess),seed:x.id.split(':').pop()};
 const moves=x.moves?.length?x.moves.slice(0,6).map(m=>({...blankAbility(),name:m.name.slice(0,100),description:m.description.slice(0,600)})):[{...blankAbility(),name:'Investida'}];
 return normalizeDraft({schema:2,id:x.id,sourceId:x.id,name:x.name,visual,abilities:moves,description:x.appearance||'',habitat:regionOf(x),role:x.dw?.modo==='sem_estatisticas'||/não combatente|fenômeno|social/i.test(x.role||'')?'não combatente':'atacante',reanimation:x.dw?.modo==='sem_estatisticas'?'não reanimável':'cadáver',reference:x.source,power:'ability',move:moves[0].name});
}
function readVisual(){return visualConfig({legacyFamily,anatomy:$('anatomy').value,palette:$('palette').value,seed:$('seed').value,crest:$('crest').value,wings:$('wings').value,tail:$('tail').value,armor:$('armor').value,eyes:$('eyeType').value,pattern:$('pattern').value,scale:$('scale').value,flip:$('flip').checked,custom:[0,1,2,3].map(i=>$('color'+i).value)})}
function applyVisual(v){const d=visualConfig(v);legacyFamily=d.legacyFamily;for(const k of ['anatomy','palette','seed','crest','wings','tail','armor','pattern','scale'])$(k).value=d[k];$('eyeType').value=d.eyes;$('flip').checked=d.flip;d.custom.forEach((c,i)=>$('color'+i).value=c);}
function field(label,el){const l=node('label',label);l.append(el);return l}
function renderAbilities(){
 const target=$('abilities');target.replaceChildren();
 abilities.forEach((a,i)=>{const card=node('div',undefined,'ability'),head=node('div',undefined,'sectionhead'),title=node('strong','Poder '+(i+1)),remove=node('button','×','remove');remove.title='Remover habilidade';remove.onclick=()=>{abilities.splice(i,1);markDirty();renderAbilities()};head.append(title,remove);card.append(head);
 const grid=node('div',undefined,'fields'),inputs=[['name','Nome','text'],['description','Descrição','textarea'],['effect','Efeito','select',EFFECTS],['element','Dano','select',DMG],['power','Potência','number',0,100],['cost','Essência','number',0,10],['cooldown','Recarga (turnos)','number',0,9]];
 for(const [key,label,type,min,max] of inputs){const el=node(type==='select'?'select':type==='textarea'?'textarea':'input');if(type==='select')choices(el,min.map(x=>[x,x]));else if(type!=='textarea'){el.type=type;if(type==='number'){el.min=min;el.max=max;}}el.value=a[key];el.addEventListener('input',()=>{a[key]=type==='number'?Number(el.value):el.value;markDirty();if(key==='name')refreshMoveChoices()});const l=field(label,el);if(key==='name'||key==='description')l.classList.add('full');grid.append(l)}card.append(grid);target.append(card);
 });
 $('addAbility').disabled=abilities.length>=12;refreshMoveChoices();
}
function refreshMoveChoices(){const old=$('move').value, names=[...new Set([...abilities.map(a=>a.name).filter(Boolean),...(active.moves||[]).map(m=>m.name)])];choices($('move'),(names.length?names:['Investida']).map(x=>[x,x]));if(names.includes(old))$('move').value=old;}
function select(x,d=null){
 active=x;const a=d?normalizeDraft(d):defaults(x);draftId=!d&&saved.has(a.id)?uid():a.id;currentStatus=a.status;galleryRound=0;text($('name'),a.name);text($('status'),d?(a.status==='ready'?'Pronto para o jogo':'Rascunho local'):x.status);$('status').classList.toggle('ready',a.status==='ready');$('draftName').value=a.name;applyVisual(a.visual);
 for(const k of ['tier','power','credits','frame','column','row','hp','defense','role','rarity','reanimation','habitat','description'])$(k).value=a[k];
 for(const k of ATTR)$('attr-'+k).value=a.attributes[k];for(const k of DMG){$('res-'+k).checked=a.resistances.includes(k);$('weak-'+k).checked=a.weaknesses.includes(k)}
 abilities=structuredClone(a.abilities);renderAbilities();if([...$('move').options].some(o=>o.value===a.move))$('move').value=a.move;
 importData=a.importData;importImage=null;$('file').value='';showReference(x);list();preview();renderGallery();arena=null;$('arena').replaceChildren();$('deleteDraft').disabled=!saved.has(draftId);setMessage('');
}
function markDirty(){if(currentStatus==='ready'){currentStatus='draft';text($('status'),'Alterações não aprovadas');$('status').classList.remove('ready');}}
document.querySelector('.editor').addEventListener('input',markDirty);document.querySelector('.source').addEventListener('input',markDirty);
function current(withSprite=true){
 const d=normalizeDraft({schema:2,id:draftId,sourceId:active.id,name:$('draftName').value.trim()||active.name,visual:readVisual(),attributes:Object.fromEntries(ATTR.map(k=>[k,$('attr-'+k).value])),abilities,role:$('role').value,rarity:$('rarity').value,reanimation:$('reanimation').value,habitat:$('habitat').value.trim(),hp:$('hp').value,defense:$('defense').value,resistances:DMG.filter(k=>$('res-'+k).checked),weaknesses:DMG.filter(k=>$('weak-'+k).checked),description:$('description').value,tier:$('tier').value,power:$('power').value,move:$('move').value,frame:$('frame').value,column:$('column').value,row:$('row').value,credits:$('credits').value.trim(),importData,reference:active.source||null,status:currentStatus,sprite:withSprite&&(!importData||importImage)?$('sprite').toDataURL('image/png'):null});return d;
}
function render(canvas,v){
 if(v.anatomy==='abstrato')renderMonster(canvas,{seed:v.seed,family:v.legacyFamily,palette:v.palette,colors:(v.palette==='custom'?v.custom:colors[v.palette]).filter((_,i)=>i!==1),horns:v.crest!=='none',eyes:v.eyes!=='none'});else renderAnatomy(canvas,v);
}
function preview(){const v=readVisual(),canvas=$('sprite');$('customColors').hidden=v.palette!=='custom';text($('scaleLabel'),v.scale+'%');
 if(importData){
 if(!importImage){const src=importData,img=new Image();img.onload=()=>{if(importData!==src)return;importImage=img;preview()};img.onerror=()=>setMessage('PNG inválido.');img.src=src;return;}
 const frame=Math.max(8,Math.min(256,Number($('frame').value)||64)),col=Math.max(0,Number($('column').value)||0),row=Math.max(0,Number($('row').value)||0),w=Math.min(frame,importImage.width),h=Math.min(frame,importImage.height),x=Math.min(col*frame,importImage.width-w),y=Math.min(row*frame,importImage.height-h);canvas.width=w;canvas.height=h;canvas.getContext('2d').drawImage(importImage,x,y,w,h,0,0,w,h);text($('visualLabel'),'PNG importado · quadro '+col+', '+row);
 }else{render(canvas,v);text($('visualLabel'),anatomy[v.anatomy]+' · '+v.palette+(v.anatomy==='abstrato'?' · sem peças modulares':''));}}
function useVisual(v){markDirty();importData=null;importImage=null;$('file').value='';applyVisual(v);preview();}
function renderGallery(){const v=readVisual(),variants=generateVariants({...v,seed:v.seed+'-'+galleryRound},8);$('variants').replaceChildren(...variants.map((p,i)=>{const b=node('button',undefined,'variant'),c=node('canvas');render(c,p);b.append(c,node('span',p.palette));b.title='Aplicar variante '+(i+1);b.onclick=()=>useVisual(p);return b;}))}
function download(name,content,type){const a=document.createElement('a');const url=URL.createObjectURL(new Blob([content],{type}));a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
$('search').oninput=list;$('filter').onchange=list;$('regionFilter').onchange=list;
$('new').onclick=()=>select({id:uid(),name:'Nova criatura',type:'original',status:'rascunho local',moves:[],source:null});
$('anatomy').onchange=()=>{const old=readVisual();useVisual({...anatomyDefaults(old.anatomy),seed:old.seed});renderGallery();};
for(const k of ['seed','palette','crest','wings','tail','armor','eyeType','pattern','scale','flip','frame','column','row','color0','color1','color2','color3'])$(k).addEventListener('input',preview);
$('random').onclick=()=>{useVisual({...readVisual(),seed:crypto.randomUUID().slice(0,8)});renderGallery()};
$('randomAll').onclick=()=>{const ids=Object.keys(anatomy).filter(k=>k!=='abstrato'),id=ids[Math.floor(Math.random()*ids.length)],seed=crypto.randomUUID().slice(0,8),v=generateVariants({...anatomyDefaults(id),seed},8)[3];useVisual(v);renderGallery()};
$('refreshVariants').onclick=()=>{galleryRound++;renderGallery()};
$('file').onchange=()=>{const f=$('file').files[0];if(!f)return;if(f.type!=='image/png'||f.size>1000000){setMessage('Escolha PNG até 1 MB.');return;}const fr=new FileReader();fr.onload=()=>{importData=fr.result;importImage=null;preview();};fr.readAsDataURL(f);};
$('clear').onclick=()=>{useVisual(readVisual());};
$('png').onclick=()=>{let d=current();if(!d.sprite||d.importData&&!d.credits){setMessage('Aguarde o PNG ou informe seus créditos/licença.');return;}const a=document.createElement('a');a.href=d.sprite;a.download=slug(d.name)+'.png';a.click();if(d.importData)download(slug(d.name)+'-creditos.txt',d.credits,'text/plain')};
async function saveDraft({copy=false,ready=false}={}){
 let d=current();if(copy){d.id=uid();d.status='draft';}else d.status=ready?'ready':'draft';
 const missing=ready?readyErrors(d):[];if(missing.length){setMessage('Faltam: '+missing.join(', '));return;}if(!d.sprite){setMessage('Aguarde a prévia do sprite.');return;}
 try{await db.put(d);saved.set(d.id,d);draftId=d.id;currentStatus=d.status;text($('status'),d.status==='ready'?'Pronto para o jogo':'Rascunho local');$('status').classList.toggle('ready',d.status==='ready');text($('name'),d.name);$('deleteDraft').disabled=false;list();setMessage(copy?'Variante salva com ID independente.':ready?'Criatura marcada como pronta.':'Rascunho salvo neste navegador.');}catch(e){setMessage('Não foi possível salvar. Exporte o JSON.');}
}
$('save').onclick=()=>saveDraft();$('copyDraft').onclick=()=>saveDraft({copy:true});$('ready').onclick=()=>saveDraft({ready:true});
$('deleteDraft').onclick=async()=>{if(!saved.has(draftId)||!confirm('Excluir apenas este rascunho local?'))return;try{await db.remove(draftId);saved.delete(draftId);select(active);setMessage('Rascunho excluído; referência preservada.');}catch{setMessage('Não foi possível excluir.')}};
$('export').onclick=()=>{const d=current();try{if(!d.sprite)throw Error('Aguarde a prévia do sprite.');const b=makeBundle([d]);download(slug(d.name)+'.json',JSON.stringify(b.creatures[0],null,2),'application/json');setMessage('Ficha exportada.');}catch(e){setMessage(e.message)}};
$('bundle').onclick=()=>{try{if(!saved.size)throw Error('Salve criaturas primeiro.');const b=makeBundle([...saved.values()]);download('mestre-carcaca-biblioteca.json',JSON.stringify(b,null,2),'application/json');setMessage(b.creatures.length+' criaturas exportadas.');}catch(e){setMessage(e.message)}};
$('importBundle').onclick=()=>$('bundleFile').click();$('bundleFile').onchange=async()=>{const f=$('bundleFile').files[0];if(!f)return;try{if(f.size>40*1024*1024)throw Error('Arquivo excede 40 MB.');const raw=parseBundle(await f.text()),arr=raw.map(d=>saved.has(d.id)?{...d,id:uid()}:d);await db.putAll(arr);for(const d of arr)saved.set(d.id,d);$('filter').value='saved';list();setMessage(arr.length+' criaturas importadas; conflitos preservados como variantes.');}catch(e){setMessage(e.message||'Falha na importação.');}finally{$('bundleFile').value=''}};
$('addAbility').onclick=()=>{if(abilities.length<12){abilities.push(blankAbility());markDirty();renderAbilities()}};
function renderArena(){if(!arena)return;const s=arena,out=$('arena');out.replaceChildren(node('p',s.result?'Resultado: '+s.result:'Turno '+s.round+' · Intenção: '+intention(s),'sub'));const meters=node('div',undefined,'meters');
 for(const [a,cls,title] of [[s.hero,'meter','Necromante'],[s.foe,'meter foe',s.foe.name]]){const p=node('div',title+' · '+a.hp+'/'+a.max,cls);const bar=document.createElement('progress');bar.max=a.max;bar.value=a.hp;p.append(bar);meters.append(p);}out.append(meters,node('p','Essência: '+s.hero.mana+'/7 · Defesa inimiga: '+s.foe.armor,'sub'));
 const btns=node('div',undefined,'arenaButtons');for(const [id,name,cost] of [['attack','Golpear',0],['guard','Defender +2 essência',0],['curse','Maldição −2 essência',2],['bind','Vínculo −3 essência',3]]){const b=node('button',name);b.disabled=!!s.result||s.hero.mana<cost;b.onclick=()=>{try{arena=arenaTurn(arena,id);renderArena();}catch(e){setMessage(e.message)}};btns.append(b);}out.append(btns);const log=node('div',undefined,'turnlog');s.log.forEach(l=>log.append(node('p',l)));out.append(log);
}
$('start').onclick=()=>{arena=createArena(current(false));renderArena();};
try{
 db=await openLibrary();const stored=await db.all();saved=new Map(stored.map(d=>[d.id,normalizeDraft(d)]));
 const legacy=localStorage.getItem('mc-workshop-migrated-v2')?{}:JSON.parse(localStorage.getItem('mc-workshop-drafts-v1')||'{}');const migration=Object.values(legacy).filter(d=>d?.sourceId&&!saved.has(d.sourceId)).map(d=>normalizeDraft(d));if(migration.length){await db.putAll(migration);migration.forEach(d=>saved.set(d.id,d));localStorage.setItem('mc-workshop-migrated-v2','1');}
 select(catalog[0]);
}catch(e){select(catalog[0]);setMessage('Armazenamento indisponível. Exporte fichas manualmente.');$('save').disabled=$('ready').disabled=$('copyDraft').disabled=$('bundle').disabled=$('importBundle').disabled=true;}

if('serviceWorker' in navigator)navigator.serviceWorker.register('../sw.js').catch(()=>{});
