import {ATTR,creatures,regions,missions,CONFIG} from './data.js';
import {fresh,validate,stats,level,capacity,busy,available,nowFor,chance,regionOpen,act,uid,unitStats} from './engine.js';
import {load,save,loadProfile,loadLegacy,loadEndpoint,setEndpoint,setActive} from './storage.js';
import {api,startLogin,finishLogin,validEndpoint} from './sync.js';
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const C=id=>creatures.find(c=>c.id===id),M=id=>missions.find(m=>m.id===id),R=id=>regions.find(r=>r.id===id);
const tabs=[['world','🗺️','Explorar'],['army','💀','Exército'],['missions','📜','Missões'],['market','💎','Mercado'],['log','📖','Crônica'],['settings','⚙️','Ajustes']];
let record,tab='world',selected=new Set(),missionId='ronda',locked=false,noticeTimer,syncError='',offlineReady=false,endpoint='',authError='';
const state=()=>record.game;
const clock=()=>Date.now()+(record?.clockOffset||0);
const txtTime=ms=>{let s=Math.max(0,Math.ceil(ms/1000));return [Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(x=>String(x).padStart(2,'0')).join(':')};
function notice(text){const n=$('#notice');n.textContent=text;n.style.display='block';clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>n.style.display='none',4000);}
const button=(label,action,id='',clazz='',disabled=false)=>'<button class="'+clazz+'" data-action="'+action+'" data-id="'+esc(id)+'" '+(disabled?'disabled':'')+'>'+esc(label)+'</button>';
const bar=(v,max)=>'<div class="bar"><i style="width:'+Math.max(0,Math.min(100,100*v/max))+'%"></i></div>';
const dur=m=>m.duration<3600?Math.round(m.duration/60)+' min':m.duration/3600+' h';
function picker(hero=false){const s=state();return '<div class="stack"><small>Participantes (até '+CONFIG.partyLimit+')</small><div class="row">'+(hero?'<label><input type="checkbox" data-unit="hero" '+(selected.has('hero')?'checked':'')+' '+(busy(s,'hero')||s.battle?'disabled':'')+'> Necromante</label>':'')+available(s).map(u=>'<label><input type="checkbox" data-unit="'+esc(u.id)+'" '+(selected.has(u.id)?'checked':'')+'> '+C(u.species).icon+' '+esc(C(u.species).name)+' ('+C(u.species).cost+')</label>').join('')+'</div></div>';}
function render(){
 if(!record){
 $('#hud').innerHTML='';$('#nav').innerHTML='';$('#status').textContent='Acesso restrito';
 $('#view').innerHTML='<div class="hero"><small>PORTÕES DA CARCAÇA</small><h2>Entre com sua conta Google</h2><p>Somente os dois jogadores autorizados podem sincronizar e iniciar um perfil.</p></div><div class="tile"><label>URL do backend (/exec)<input id="endpoint" value="'+esc(endpoint)+'" placeholder="https://script.google.com/macros/s/.../exec"></label>'+button('Entrar com Google','login','','primary',locked||!navigator.onLine)+'<small>'+esc(authError||'Após o primeiro acesso, o perfil pode jogar offline neste dispositivo.')+'</small></div>';return;
 }
 const s=state(),p=stats(s),r=R(s.region);
 $('#hud').innerHTML='<span>🪙 <strong>'+s.gold+'</strong> ouro</span><span>💎 <strong>'+s.diamonds+'</strong></span><span>☠ <strong>Nv. '+level(s)+'</strong></span><span>👥 <strong>'+s.units.length+'</strong></span><span>⚑ <strong>'+capacity(s)+'</strong> comando</span>';
 $('#status').textContent=locked?'Processando…':!navigator.onLine?'Offline · local':!record.settings.url?'Save local':syncError?'Sincronização pendente':record.syncedSeq===s.seq?'Sincronizado':'Alterações locais';
 $('#nav').innerHTML=tabs.map(([id,icon,label])=>'<button data-nav="'+id+'" class="'+(tab===id?'active':'')+'"><span>'+icon+'</span>'+label+'</button>').join('');
 let html='';
 if(tab==='world'){
 if(s.battle){const b=s.battle,c=C(b.species);html='<h2>Confronto · '+esc(r.name)+'</h2><div class="battle"><div class="tile"><div class="art">☠️</div><h3>'+esc(s.name)+'</h3><span>PV '+b.hp+'/'+b.heroMax+'</span>'+bar(b.hp,b.heroMax)+'<small>Mana '+b.mana+'/3 · Turno '+b.turn+'</small></div><div class="tile enemy"><div class="art">'+c.icon+'</div><h3>'+esc(c.name)+'</h3><span>PV '+b.enemyHp+'/'+b.enemyMax+'</span>'+bar(b.enemyHp,b.enemyMax)+'</div></div><p>'+esc(b.last)+'</p><div class="controls">'+button('Atacar','strike','attack','primary')+button('Feitiço','strike','spell','',!b.mana)+button('Defender','strike','guard')+button('Retirada','retreat','','danger')+'</div>';}
 else {html='<div class="hero"><small>REGIÃO ATUAL</small><h2>'+esc(r.name)+'</h2><p>'+esc(r.desc)+'</p><span class="tag">'+s.wins[r.id]+'/'+r.threshold+' vitórias para domínio'+(s.wins[r.id]>=r.threshold?' · Conquistado':'')+'</span></div><div class="row">'+regions.map(q=>button(q.name,'travel',q.id,q.id===r.id?'primary':'',!regionOpen(s,q.id)||busy(s,'hero'))).join('')+'</div><p class="muted">Escolha seu séquito e desafie uma criatura.</p>'+picker()+ '<div class="grid">'+r.enemies.map(id=>{const c=C(id);return '<div class="tile"><div class="art">'+c.icon+'</div><h3>'+esc(c.name)+'</h3><p>PV '+c.hp+' · ATQ '+c.attack+' · +'+c.gold+' ouro</p>'+button('Desafiar','battle',c.id,'primary',busy(s,'hero'))+'</div>'}).join('')+'</div>';}
 }else if(tab==='army'){
 html='<h2>Necrópole</h2><p class="muted">Capacidade de comando por grupo: '+capacity(s)+'. Cada reanimação custa 1 diamante.</p><h3>Cadáveres ('+s.corpses.length+')</h3><div class="grid">'+(s.corpses.map(x=>{const c=C(x.species);return '<div class="tile"><div class="art">'+c.icon+'</div><h3>'+esc(c.name)+'</h3>'+button('Reanimar · 💎 1','raise',x.id,'primary',!s.diamonds)+'</div>'}).join('')||'<p class="muted">Derrote criaturas para obter cadáveres.</p>')+'</div><h3 style="margin-top:16px">Seu exército</h3><div class="grid">'+(s.units.map(u=>{const c=C(u.species);return '<div class="tile"><div class="art">'+c.icon+'</div><h3>'+esc(c.name)+'</h3><p>XP '+u.xp+' · Comando '+c.cost+' · '+(busy(s,u.id)?'Ocupado':'Disponível')+'</p><small>'+ATTR.map(k=>k+' '+unitStats(u)[k]).join(' · ')+'</small></div>'}).join('')||'<p class="muted">Nenhum morto-vivo reanimado.</p>')+'</div>';
 }else if(tab==='missions'){
 const m=M(missionId);const ids=[...selected].filter(x=>x==='hero'?!s.battle&&!busy(s,x):available(s).some(u=>u.id===x));
 html='<h2>Quadro de expedições</h2><p class="muted">'+s.missions.filter(x=>!x.claimed).length+'/'+CONFIG.missionSlots+' missões ativas. O tempo avança mesmo com o jogo fechado.</p><div class="grid">'+(s.missions.filter(x=>!x.claimed).map(x=>'<div class="tile"><h3>'+esc(M(x.template).name)+'</h3><p>'+x.unitIds.length+' participante(s) · '+Math.round(x.chance*100)+'%</p><strong data-timer="'+x.end+'">'+txtTime(x.end-nowFor(s,clock()))+'</strong>'+bar(nowFor(s,clock())-x.start,x.end-x.start)+button('Recolher recompensa','claim',x.id,'primary',nowFor(s,clock())<x.end)+'</div>').join('')||'<p class="muted">Nenhuma expedição ativa.</p>')+'</div><div class="tile" style="margin-top:12px"><h3>Nova missão</h3><select id="missionChoice">'+missions.map(x=>'<option value="'+x.id+'" '+(x.id===missionId?'selected':'')+'>'+esc(x.name)+' · '+dur(x)+'</option>').join('')+'</select><p>'+m.attr+' / '+m.secondary+' · '+m.gold+' ouro em sucesso</p>'+picker(true)+'<span>Chance estimada: '+(ids.length?Math.round(chance(s,m,ids)*100):0)+'%</span>'+button('Enviar expedição','mission',m.id,'primary',!ids.length)+'</div>';
 }else if(tab==='market'){html='<h2>Mercado dos Ossos</h2><div class="tile" style="margin-top:12px"><div class="art">💎</div><h3>Diamante necromântico</h3><p>Permite reanimar um cadáver, independentemente da espécie.</p>'+button('Comprar · '+CONFIG.diamondPrice+' ouro','buy','','primary',s.gold<CONFIG.diamondPrice)+'</div>';}
 else if(tab==='log'){html='<h2>Crônica de '+esc(s.name)+'</h2><p class="muted">XP necromântico '+s.xp+' · Vitórias '+Object.values(s.wins).reduce((a,b)=>a+b,0)+'</p>'+ (s.log.map(x=>'<div class="log"><small>'+new Date(x.at).toLocaleString('pt-BR')+'</small><br>'+esc(x.msg)+'</div>').join('')||'<p>A crônica ainda não foi escrita.</p>');}
 else{html='<h2>Configurações</h2><div class="tile"><h3>Avatar Upgrade</h3><p>'+ (s.avatar.updatedAt?'Atributos importados em '+esc(new Date(s.avatar.updatedAt).toLocaleString('pt-BR')):'Modo inicial: atributos provisórios até a primeira sincronização.')+'</p><div class="attrs">'+ATTR.map(k=>'<div><strong>'+k+' '+p[k]+'</strong><br><small>XP '+s.avatar.xp[k]+'</small></div>').join('')+'</div></div><div class="tile"><h3>Sincronização · 60 min</h3><p>Local: IndexedDB · '+(offlineReady?'cache PWA ativo':'cache PWA ainda não confirmado')+' · revisão '+record.rev+'</p><p>Conta: '+esc(record.profile.name)+' · '+esc(record.profile.email)+'</p><div class="row">'+button('Sincronizar agora','sync','','primary')+button('Restaurar da nuvem','restore','','danger')+button('Renovar login','renew')+button('Sair / trocar jogador','logout','','danger')+'</div><small>Cooperação futura: expedições conjuntas serão adicionadas em um próximo ciclo.</small><p>'+esc(syncError||'Última sincronização: '+(record.lastSync?new Date(record.lastSync).toLocaleString('pt-BR'):'nenhuma'))+'</p></div><div class="tile"><h3>Backup local</h3><div class="row">'+button('Exportar save JSON','export')+button('Importar save JSON','import')+'</div><input id="importFile" type="file" accept=".json,application/json" hidden><p>Importação substitui o progresso local. Faça backup antes.</p></div>';}
 $('#view').innerHTML=html;
 if(locked)document.querySelectorAll('[data-action]').forEach(b=>b.disabled=true);
}
async function persist(){await save(record);}
async function run(a){const before=record.game;try{record.game=act(before,a,clock());await persist();selected.clear();}catch(e){record.game=before;notice(e.message);}render();}
async function synchronize(manual=false,restore=false){
 if(!record)return;
 if(locked||!record.settings.url||!navigator.onLine){if(manual)notice('Configure o backend e conecte-se à internet.');return;}
 if(!manual&&Date.now()-record.lastSync<CONFIG.syncMinutes*60000)return;
 locked=true;render();syncError='';
 try{
 if(restore){const response=await api(record.settings,{action:'pull',playerId:state().playerId});if(!response.game||!validate(response.game)||response.game.playerId!==state().playerId)throw Error('Nenhum save válido na nuvem.');record.game=response.game;record.rev=response.rev;record.syncedSeq=record.game.seq;record.pending=null;record.lastSync=Date.now();record.clockOffset=response.serverNow-Date.now();if(response.avatar){record.game.avatar=response.avatar;}await persist();notice('Save restaurado.');return;}
 // Reuse a durable request ID and its snapshot after a timeout. Never overwrite another device revision.
 if(record.syncedSeq!==state().seq||record.pending){
 if(!record.pending){record.pending={requestId:uid(),baseRev:record.rev,game:structuredClone(state())};await persist();}
 const sent=record.pending;
 const response=await api(record.settings,{action:'push',playerId:state().playerId,...sent});
 record.clockOffset=response.serverNow-Date.now();record.rev=response.rev;record.syncedSeq=sent.game.seq;record.pending=null;
 if(response.avatar)record.game.avatar=response.avatar;
 }else{const response=await api(record.settings,{action:'pull',playerId:state().playerId});record.clockOffset=response.serverNow-Date.now();if(response.rev!==record.rev){throw Error('Outra sessão alterou a nuvem. Exporte seu save e use Restaurar da nuvem para trocar de dispositivo.');}if(response.avatar)record.game.avatar=response.avatar;}
 record.lastSync=Date.now();await persist();if(manual)notice('Sincronização concluída.');
 }catch(e){syncError=e.message;if(e.code==='AUTH_REQUIRED')syncError+=' Use Renovar login em Ajustes.';notice('Save local preservado: '+syncError);}finally{locked=false;render();}
}
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b||locked)return;
 const id=b.dataset.id,a=b.dataset.action;
 if(a==='login'||a==='renew'){
 const url=a==='renew'?record.settings.url:$('#endpoint').value.trim();if(!validEndpoint(url)){notice('Informe o URL /exec válido.');return;}endpoint=url;locked=true;try{await setEndpoint(url);await startLogin(url);}catch(err){authError=err.message;notice(err.message);}finally{locked=false;render();}return;
 }
 if(!record)return;
 if(b.dataset.nav){tab=b.dataset.nav;selected.clear();render();return;}if(!a)return;
 if(a==='logout'){
 if(!confirm('Sair deste perfil? O progresso local permanecerá salvo. Será necessário entrar com Google para reabri-lo.'))return;
 locked=true;try{if(navigator.onLine){try{await api(record.settings,{action:'logout'});}catch(e){notice('Não foi possível revogar a sessão remota; ela expirará.');}}record.settings.token='';await persist();await setActive(null);record=null;selected.clear();tab='world';syncError='';}catch(e){notice(e.message);}finally{locked=false;render();}return;}

 if(a==='sync'){await synchronize(true);return;}
 if(a==='restore'){if(confirm('Substituir o save local pelo da nuvem? Exporte um backup antes.'))await synchronize(true,true);return;}
 if(a==='export'){const blob=new Blob([JSON.stringify(state(),null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download='mestre-da-carcaca-save.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);return;}
 if(a==='import'){$('#importFile').click();return;}
 const map={travel:{type:'travel',id},battle:{type:'startBattle',id,ids:[...selected].filter(x=>x!=='hero')},strike:{type:'strike',move:id},retreat:{type:'retreat'},raise:{type:'raise',id},buy:{type:'buyDiamond'},mission:{type:'mission',id,ids:[...selected]},claim:{type:'claim',id}};
 if(map[a]){locked=true;try{await run(map[a]);}finally{locked=false;render();}}
});
document.addEventListener('change',async e=>{
 if(locked||!record)return;
 if(e.target.dataset.unit){if(e.target.checked)selected.add(e.target.dataset.unit);else selected.delete(e.target.dataset.unit);render();}
 if(e.target.id==='missionChoice'){missionId=e.target.value;render();}
 if(e.target.id==='importFile'&&e.target.files[0]){try{const game=JSON.parse(await e.target.files[0].text());if(!validate(game)||game.playerId!==state().playerId)throw Error('Save inválido ou de outro jogador.');if(!confirm('Substituir o save local?'))return;game.seq=Math.max(game.seq,state().seq)+1;record.game=game;record.pending=null;await persist();notice('Backup importado.');render();}catch(err){notice(err.message);}}
});
async function init(){
 try{
 endpoint=await loadEndpoint()||'';
 if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{offlineReady=true;if(tab==='settings')render();}).catch(e=>notice('Cache offline não instalado: '+e.message));
 navigator.storage?.persist?.().catch(()=>{});
 const login=await finishLogin();
 if(login){
 endpoint=login.url;await setEndpoint(endpoint);
 const profile=login.profile;const settings={url:endpoint,token:login.token};let local=await loadProfile(profile.id);
 const remote=await api(settings,{action:'pull',playerId:profile.id});
 if(remote.game&&(!validate(remote.game)||remote.game.playerId!==profile.id))throw Error('Save remoto inválido.');
 if(local&&(!validate(local.game)||local.game.playerId!==profile.id))throw Error('Save local incompatível, preservado.');
 if(!local){let legacy=profile.id==='pedro'&&!remote.game?await loadLegacy():null;
 if(legacy&&validate(legacy.game)&&legacy.game.playerId==='pedro'&&confirm('Importar seu progresso local da versão 0.1 para esta conta?')){local={game:legacy.game,rev:0,syncedSeq:-1,pending:null,lastSync:0};}
 else{const game=remote.game||fresh();game.playerId=profile.id;game.name=profile.name;local={game,rev:remote.rev,syncedSeq:remote.game?game.seq:-1,lastSync:0,pending:null};}}
 else if(local.syncedSeq===local.game.seq&&!local.pending&&remote.rev!==local.rev&&remote.game){local.game=remote.game;local.rev=remote.rev;local.syncedSeq=remote.game.seq;}
 if(remote.avatar)local.game.avatar=remote.avatar;local.profile=profile;local.settings=settings;local.expires=login.expires;local.clockOffset=remote.serverNow-Date.now();local.lastSync=0;record=local;await persist();await setActive(profile.id);
 }else{record=await load();if(record&&(!validate(record.game)||!record.profile||!record.settings.token||record.profile.id!==record.game.playerId)){record=null;await setActive(null);}}
 render();if(record&&navigator.onLine)synchronize();
 }catch(e){authError=e.message;notice(e.message);record=null;render();}
}
window.addEventListener('online',()=>{render();if(record)synchronize(true);});window.addEventListener('offline',render);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!locked){render();if(record)synchronize();}});
setInterval(()=>{if(!record||locked)return;if(tab==='missions'){document.querySelectorAll('[data-timer]').forEach(el=>{let remaining=+el.dataset.timer-nowFor(state(),clock());el.textContent=txtTime(remaining);if(remaining<=0){const b=el.parentElement.querySelector('[data-action="claim"]');if(b)b.disabled=false;}});}if(navigator.onLine&&Date.now()-record.lastSync>=CONFIG.syncMinutes*60000&&Date.now()-(record.lastAttempt||0)>60000){record.lastAttempt=Date.now();synchronize();}},1000);
init();
