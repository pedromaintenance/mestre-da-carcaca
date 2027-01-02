const books=[['MANUAL_V084.md','Manual do jogador'],['MECANICAS_V084.md','Enciclopédia de mecânicas'],['ARQUITETURA_V084.md','Arquitetura e dados'],['MANUTENCAO_V084.md','Manual de manutenção'],['AUDITORIA_V084.md','Auditoria e rastreabilidade'],['GDD_V084.md','Game Design Document'],['ECONOMIA_V084.md','Enciclopédia econômica']];
const $=id=>document.getElementById(id), repo='https://github.com/pedromaintenance/mestre-da-carcaca/blob/main/';
const el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n};
const normalize=s=>s.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();
const slug=s=>normalize(s).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const docs=new Map();
function link(label,url){const a=el('a',label);a.href=url;return a}
function inline(n,s){const re=/(\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\x60([^\x60]+)\x60)/g;let pos=0;for(const m of s.matchAll(re)){n.append(document.createTextNode(s.slice(pos,m.index)));if(m[2]){let target=m[3];if(books.some(b=>b[0]===target))n.append(link(m[2],'#'+target));else{let url;try{url=new URL(target,repo+'docs/');}catch{}if(url&&['https:','http:'].includes(url.protocol))n.append(link(m[2],url.href));else n.append(document.createTextNode(m[2]));}}else n.append(el(m[4]?'strong':'code',m[4]||m[5]));pos=m.index+m[0].length;}n.append(document.createTextNode(s.slice(pos)));return n}
function render(file,anchor){const root=$('reader');root.replaceChildren();$('toc').replaceChildren();for(const a of $('nav').children){if(a.hash==='#'+file)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}
const raw=docs.get(file);if(!raw){root.append(el('p','Documento indisponível.'),link('Consultar original',repo+'docs/'+file));return}
let code=null,table=null,list=null;const seen=new Map();
for(const line of raw.split(/\r?\n/)){if(line.startsWith('\x60\x60\x60')){if(code){root.append(el('pre',code.join('\n')));code=null}else code=[];continue}if(code){code.push(line);continue}
if(line.startsWith('|')){list=null;if(/^\|[\s:|-]+\|$/.test(line))continue;if(!table){table=el('table');root.append(table)}const tr=el('tr');for(const cell of line.slice(1).replace(/\|$/,'').split('|'))tr.append(inline(el(table.rows.length?'td':'th'),cell.trim()));table.append(tr);continue}table=null;
const h=line.match(/^(#{1,6})\s+(.+)/);if(h){list=null;const tag=el('h'+Math.min(6,h[1].length+1),h[2]);const base=slug(h[2]);const count=seen.get(base)||0;seen.set(base,count+1);tag.id=base+(count?'-'+count:'');root.append(tag);$('toc').append(link(h[2],'#'+file+'/'+tag.id));continue}
const li=line.match(/^(\s*)([-*]|\d+\.)\s+(.+)/);if(li){const kind=/\d/.test(li[2])?'ol':'ul';if(!list||list.tagName.toLowerCase()!==kind){list=el(kind);root.append(list)}list.append(inline(el('li'),li[3]));continue}list=null;if(line.trim())root.append(inline(el('p'),line))}
if(code)root.append(el('pre',code.join('\n')));root.append(link('Markdown original no GitHub',repo+'docs/'+file));if(anchor)requestAnimationFrame(()=>document.getElementById(anchor)?.scrollIntoView());else window.scrollTo(0,0)}
function route(){let [file,anchor]=location.hash.slice(1).split('/');if(!books.some(b=>b[0]===file))file=books[0][0];render(file,anchor)}
function search(){const q=normalize($('search').value.trim()),out=$('results');out.replaceChildren();if(!q)return;let count=0;for(const [file,title] of books){let heading='',anchor='',seen=new Map();for(const line of (docs.get(file)||'').split('\n')){const h=line.match(/^#{1,6}\s+(.+)/);if(h){heading=h[1];const base=slug(heading),n=seen.get(base)||0;seen.set(base,n+1);anchor=base+(n?'-'+n:'')}if(normalize(line).includes(q)&&count<40){const a=link(title+' · '+heading,'#'+file+'/'+anchor);a.append(el('small',' — '+line.slice(0,180)));out.append(a);count++}}}if(!count)out.append(el('p','Nenhum resultado.'))}
for(const [file,title] of books)$('nav').append(link(title,'#'+file));
await Promise.all(books.map(async ([file])=>{try{const r=await fetch(file);if(!r.ok)throw Error(r.status);docs.set(file,await r.text())}catch{}}));
$('search').addEventListener('input',search);window.addEventListener('hashchange',route);route();
