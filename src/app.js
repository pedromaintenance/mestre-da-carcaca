import {ATTR,creatures,regions,missions,CONFIG,profiles,quests,upgrades,servantPowers} from './data.js?v=0.2.3';
import {fresh,migrate,validate,stats,level,capacity,busy,available,nowFor,chance,regionOpen,act,uid,unitStats,partyLimit,missionSlots,conquered,questValue,upgradeCost,intent,gameRewardAvailable} from './engine.js?v=0.2.3';
import {games,glyphs,dayKey,adjacentTraps,pipeGlyphs,neighbors,guardConflict} from './minigames.js?v=0.2.3';
import {anatomyDefaults,renderAnatomy} from '../oficina/anatomia.js';
import {load,save,loadProfile,loadLegacy,loadEndpoint,setEndpoint,setActive} from './storage.js?v=0.2.3';
import {api,startLogin,finishLogin,validEndpoint,fillEndpoints} from './sync.js?v=0.2.3';
import {rewardSummary} from './rewards.js?v=0.2.3';
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const C=id=>creatures.find(c=>c.id===id),M=id=>missions.find(m=>m.id===id),R=id=>regions.find(r=>r.id===id);
const tabs=[['world','🗺','Mundo'],['army','☠','Servos'],['missions','📜','Missões'],['games','✦','Rituais'],['base','🏰','Cripta'],['log','📖','Crônica']];
let record,tab='world',selected=new Set(),missionId='ronda',locked=false,noticeTimer,syncError='',offlineReady=false,endpoint='',authError='';
let worldMode='encounters',armyMode='units',logMode='quests',baseMode='market',missionRegion='all',missionKind='all',gameActor='hero',pages={},armySearch='',showParty=false;
const state=()=>record.game;
const sandbox=new URLSearchParams(location.search).get('teste')==='1';
const isLocal=()=>['local','sandbox'].includes(record?.game.playerId);
const clock=()=>Date.now()+(record?.clockOffset||0);
const txtTime=ms=>{let s=Math.max(0,Math.ceil(ms/1000));return [Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(x=>String(x).padStart(2,'0')).join(':')};
function notice(text){const n=$('#notice');n.textContent=text;n.style.display='block';clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>n.style.display='none',4000);}
const button=(label,action,id='',clazz='',disabled=false)=>'<button class="'+clazz+'" data-action="'+action+'" data-id="'+esc(id)+'" '+(disabled?'disabled':'')+'>'+esc(label)+'</button>';
const bar=(v,max)=>'<div class="bar"><i style="width:'+Math.max(0,Math.min(100,100*v/Math.max(1,max)))+'%"></i></div>';
const dur=m=>m.duration<3600?Math.round(m.duration/60)+' min':m.duration/3600+' h';
const fmt=n=>Number(n).toLocaleString('pt-BR');
const sprite=(id,cls='',zombie=false)=>'<canvas class="sprite '+cls+'" width="48" height="48" data-sprite="'+esc(id)+'" '+(zombie?'data-zombie="1"':'')+' aria-label="'+esc(C(id)?.name||'Necromante')+'"></canvas>';
const money=(g,d=0,xp=0)=>'<span class="reward">🪙 '+fmt(g)+(d?' · 💎 '+d:'')+(xp?' · XP '+xp:'')+'</span>';
const paged=(items,key,size=matchMedia('(max-width:620px)').matches?2:4)=>{
 const max=Math.max(1,Math.ceil(items.length/size));const page=Math.max(0,Math.min(max-1,pages[key]||0));pages[key]=page;
 return {items:items.slice(page*size,(page+1)*size),controls:max>1?'<div class="pager">'+button('‹','page',key+'|'+(page-1),'',page===0)+'<small>'+ (page+1)+' / '+max+' · '+items.length+'</small>'+button('›','page',key+'|'+(page+1),'',page===max-1)+'</div>':''};
};
const subnav=(action,choices,current)=>'<div class="subnav">'+choices.map(([id,label])=>button(label,action,id,id===current?'primary':'')).join('')+'</div>';
const empty=t=>'<div class="empty">'+esc(t)+'</div>';
function picker(hero=false){const s=state(),ids=[...selected],units=available(s),cost=ids.filter(id=>id!=='hero').reduce((n,id)=>n+(C(s.units.find(u=>u.id===id)?.species)?.cost||0),0);return '<div class="party"><div class="row between"><small>Esquadrão · '+ids.length+'/'+partyLimit(s)+' · comando '+cost+'/'+capacity(s)+'</small>'+button(showParty?'Fechar':'Escolher','party')+'</div>'+(showParty?'<div class="party-list">'+(hero?'<label><input type="checkbox" data-unit="hero" '+(selected.has('hero')?'checked':'')+' '+(busy(s,'hero')?'disabled':'')+'> Necromante</label>':'')+units.map(u=>'<label><input type="checkbox" data-unit="'+esc(u.id)+'" '+(selected.has(u.id)?'checked':'')+'> '+C(u.species).icon+' '+esc(u.nickname||C(u.species).name)+' · '+C(u.species).cost+'</label>').join('')+(!units.length&&!hero?'<small>Nenhum servo disponível. Derrote e reanime criaturas primeiro.</small>':'')+'</div>':'')+'</div>';}
function renderSprites(){for(const canvas of document.querySelectorAll('canvas[data-sprite]')){const id=canvas.dataset.sprite,c=C(id),a=anatomyDefaults(c?.anatomy||'liche'),r=c?.region?R(c.region):R(state().region);a.seed=id;a.palette=canvas.dataset.zombie?'musgo':c?(c.profile==='arcano'?'sepulcro':c.profile==='veneno'?'veneno':r?.palette||a.palette):'sepulcro';if(canvas.dataset.zombie)a.eyes='glow';if(!c)a.armor='cloth';renderAnatomy(canvas,a);}}
function world(s,r){
 if(s.battle){const b=s.battle,c=C(b.species),i=intent(b);return '<div class="section-head"><div><small>'+esc(r.name)+'</small><h2>Confronto</h2></div><span class="tag">Turno '+(b.turn+1)+'</span></div><div class="battle-stage theme-'+r.palette+'"><div class="fighter">'+sprite('hero','hero-sprite')+'<strong>'+esc(s.name)+'</strong><div class="hp">PV '+b.hp+'/'+b.heroMax+'</div>'+bar(b.hp,b.heroMax)+'<small>Essência '+b.mana+'/'+b.manaMax+(b.poison?' · ☠ Veneno '+b.poison:'')+'</small></div><div class="versus">VS</div><div class="fighter enemy">'+sprite(c.id,'enemy-sprite')+'<strong>'+esc(c.name)+'</strong><div class="hp">PV '+b.enemyHp+'/'+b.enemyMax+'</div>'+bar(b.enemyHp,b.enemyMax)+'<small>'+profiles[c.profile].name+(b.curse?' · Enfraquecido':'')+(b.enemyGuard?' · Protegido':'')+'</small></div></div><div class="intent"><small>PRÓXIMA INTENÇÃO</small><strong>'+esc(i.name)+'</strong><small>'+esc(profiles[c.profile].description)+'</small></div>'+(b.unitIds.length?'<div class="support">'+b.unitIds.map(id=>{const u=s.units.find(u=>u.id===id);return u?sprite(u.species,'',true):''}).join('')+'<small>Servos: +'+b.unitAttack+' dano/turno</small></div>':'')+'<div class="combat-last">'+esc(b.last)+'</div><div class="moves">'+button('⚔ Golpear','strike','attack','primary')+button('✦ Feitiço · 1','strike','spell','',!b.mana)+button('⛨ Defender · +1','strike','guard')+button('☾ Maldição · 2','strike','curse','',b.mana<2)+button('♥ Drenar · 2','strike','drain','',b.mana<2)+button('☠ Comandar','strike','command','',!b.unitIds.length)+'</div>'+(b.unitIds.length?'<div class="servo-powers"><small>Poderes dos servos · recarga de 2 turnos</small><div class="moves">'+b.unitIds.map(id=>{const u=s.units.find(u=>u.id===id),c=C(u?.species),p=c&&servantPowers[c.profile],cd=b.unitCooldowns[id]||0;return p?button(c.name+' · '+p.name+(cd?' · '+cd+'t':' · '+p.cost+'✦'),'servoStrike',id,'',cd>0||b.mana<p.cost):''}).join('')+'</div></div>':'')+'<details class="rounds"><summary>Registro dos turnos</summary>'+b.history.map(x=>'<small>'+esc(x)+'</small>').join('')+'</details>'+button('Recuar','retreat','','danger');}
 const nav=subnav('worldMode',[['encounters','Encontros'],['map','Atlas · '+regions.length]],worldMode);
 if(worldMode==='map'){const p=paged(regions,'map',matchMedia('(max-width:620px)').matches?4:6);return '<div class="section-head"><div><h2>Atlas da Carcaça</h2><small>'+regions.filter(x=>regionOpen(s,x.id)).length+'/'+regions.length+' regiões acessíveis · '+regions.filter(x=>conquered(s,x.id)).length+' conquistadas</small></div></div>'+nav+'<div class="region-grid">'+p.items.map(q=>{const open=regionOpen(s,q.id),done=conquered(s,q.id),req=R(q.requires);return '<article class="region-tile theme-'+q.palette+' '+(!open?'closed':'')+'"><div class="row between"><span class="region-icon">'+q.icon+'</span><small>'+(!open?'🔒':done?'⚑ Domínio':q.id===s.region?'Aqui':'Aberta')+'</small></div><h3>'+esc(q.name)+'</h3><p>'+esc(q.desc)+'</p><small>'+(open?(s.wins[q.id]||0)+'/'+q.threshold+' vitórias · '+q.enemies.length+' espécies':'Requer '+esc(req.name))+'</small>'+bar(s.wins[q.id]||0,q.threshold)+button(q.id===s.region?'Explorar':'Viajar','travel',q.id,'primary',!open||busy(s,'hero'))+(done?button('Tributo diário','tribute',q.id,'',s.tribute[q.id]===dayKey(nowFor(s,clock()))):'')+'</article>'}).join('')+'</div>'+p.controls;}
 const p=paged(r.enemies,'encounters:'+r.id);
 return '<div class="world-banner theme-'+r.palette+'"><div class="row between"><div><small>REGIÃO ATUAL</small><h2>'+r.icon+' '+esc(r.name)+'</h2></div><span class="tag">'+(conquered(s,r.id)?'⚑ Conquistada':'⚑ '+s.wins[r.id]+'/'+r.threshold)+'</span></div><p>'+esc(r.desc)+'</p>'+bar(s.wins[r.id],r.threshold)+'</div>'+nav+picker()+'<div class="section-head"><small>'+r.enemies.length+' espécies · escolha um confronto</small>'+(conquered(s,r.id)?button('Receber tributo','tribute',r.id,'',s.tribute[r.id]===dayKey(nowFor(s,clock()))):'')+'</div><div class="grid encounter-grid">'+p.items.map(id=>{const c=C(id);return '<article class="monster-card"><div class="artbox theme-'+r.palette+'">'+sprite(id)+'<span class="threat">Ameaça '+c.threat+(id===r.boss?' · Guardião':'')+'</span></div><h3>'+esc(c.name)+'</h3><div class="meta">'+profiles[c.profile].name+' · PV '+c.hp+' · ATQ '+c.attack+'</div>'+money(c.gold,0,Math.round(c.gold*.6))+'<div class="card-actions">'+button('Ficha','inspect',id)+button('Desafiar','battle',id,'primary',busy(s,'hero'))+'</div>'+'</article>'}).join('')+'</div>'+p.controls;
}
function army(s){const nav=subnav('armyMode',[['units','Servos '+s.units.length],['corpses','Cadáveres '+s.corpses.length],['collection','Bestiário']],armyMode);let list=armyMode==='units'?s.units:armyMode==='corpses'?s.corpses:creatures.map(c=>({id:c.id,species:c.id}));list=list.filter(u=>C(u.species)?.name.toLowerCase().includes(armySearch.toLowerCase()));const p=paged(list,'army:'+armyMode,matchMedia('(max-width:620px)').matches?2:6);
 return '<div class="section-head"><div><h2>Necrópole</h2><small>Comando '+capacity(s)+' · máximo '+partyLimit(s)+' por grupo</small></div></div>'+nav+'<input class="search" id="armySearch" type="search" placeholder="Buscar espécie..." value="'+esc(armySearch)+'">'+(armyMode==='collection'?'<small>'+Object.keys(s.progress.defeated).length+'/'+creatures.length+' espécies registradas</small>':'')+'<div class="grid encounter-grid">'+(p.items.map(u=>{const c=C(u.species);let extra='';if(armyMode==='corpses')extra=button('Reanimar · 💎 1','raise',u.id,'primary',!s.diamonds||s.units.length>=CONFIG.maxUnits);else if(armyMode==='units'){const st=unitStats(u);extra='<small>'+ATTR.map(k=>k+' '+st[k]).join(' · ')+'</small><span class="tag">'+(busy(s,u.id)?'Ocupado':'Disponível')+' · XP '+u.xp+'</span>';}else extra='<small>'+esc(c.source)+'</small><span class="tag">'+(s.progress.defeated[c.id]?'Derrotado '+s.progress.defeated[c.id]+'x':'Não encontrado')+'</span>';return '<article class="monster-card"><div class="artbox">'+sprite(c.id,'',armyMode==='units')+'</div><h3>'+esc(c.name)+'</h3><div class="meta">'+profiles[c.profile].name+' · comando '+c.cost+'</div>'+button('Ficha','inspect',c.id)+extra+'</article>'}).join('')||empty(armyMode==='corpses'?'Derrote criaturas ou envie caçadores para obter cadáveres.':'Nenhum servo nesta seleção.'))+'</div>'+p.controls;
}
const activeMissions=s=>s.missions.filter(x=>!x.claimed);
function missionView(s){
 const active=activeMissions(s),ids=[...selected].filter(x=>x==='hero'?!s.battle&&!busy(s,x):available(s).some(u=>u.id===x));
 const pool=missions.filter(m=>(!m.region||regionOpen(s,m.region))&&(missionRegion==='all'||(missionRegion==='general'?!m.region:m.region===missionRegion))&&(missionKind==='all'||m.kind===missionKind));
 if(!pool.some(x=>x.id===missionId))missionId=pool[0]?.id||'';
 const m=M(missionId);let html='<div class="section-head"><div><h2>Expedições</h2><small>'+active.length+'/'+missionSlots(s)+' ativas · continuam com o jogo fechado</small></div></div><div class="mission-active">'+(active.map(x=>'<article class="active-order"><div><strong>'+esc(M(x.template).name)+'</strong><small>'+x.unitIds.length+' participante(s) · '+Math.round(x.chance*100)+'%</small></div><strong data-timer="'+x.end+'">'+txtTime(x.end-nowFor(s,clock()))+'</strong>'+button('Recolher','claim',x.id,'primary',nowFor(s,clock())<x.end)+'</article>').join('')||'<small>Nenhuma expedição em andamento.</small>')+'</div><div class="tile"><h3>Quadro de ordens</h3><div class="filter-line"><label>Região<select id="missionRegion"><option value="all">Todas abertas</option><option value="general" '+(missionRegion==='general'?'selected':'')+'>Gerais</option>'+regions.filter(r=>regionOpen(s,r.id)).map(r=>'<option value="'+r.id+'" '+(missionRegion===r.id?'selected':'')+'>'+esc(r.name)+'</option>').join('')+'</select></label><label>Tipo<select id="missionKind">'+['all','Geral','Reconhecimento','Coleta','Apoio','Investigação','Incursão','Caçada'].map(k=>'<option value="'+k+'" '+(missionKind===k?'selected':'')+'>'+(k==='all'?'Todos':k)+'</option>').join('')+'</select></label></div><small>'+pool.length+' disponíveis · '+missions.length+' no mundo</small>';
 if(m)html+='<select id="missionChoice" aria-label="Escolher missão">'+pool.map(x=>'<option value="'+esc(x.id)+'" '+(x.id===missionId?'selected':'')+'>'+esc(x.name)+' · '+dur(x)+'</option>').join('')+'</select><div class="row between"><span class="tag">'+dur(m)+' · '+m.attr+'/'+m.secondary+' · Dificuldade '+m.difficulty+'</span>'+money(m.gold,0,m.xp)+'</div><small>'+esc(m.quarry?'Sucesso recupera um cadáver para reanimar.':m.kind+' · '+(m.region?R(m.region).name:'Geral'))+'</small>'+picker(true)+'<div class="row between"><span>Chance estimada: '+(ids.length?Math.round(chance(s,m,ids)*100):0)+'%</span>'+button('Enviar expedição','mission',m.id,'primary',!ids.length||active.length>=missionSlots(s))+'</div>';
 else html+=empty('Não há ordens neste filtro.');return html+'</div>';
}
const board=(n,items)=>'<div class="puzzle board-'+n+'">'+items.join('')+'</div>';
const gp=(label,g,action,index='',cls='',disabled=false)=>'<button class="'+cls+'" data-action="gamePlay" data-id="'+esc(g.id)+'" data-move="'+esc(action)+'" data-index="'+esc(index)+'" '+(disabled?'disabled':'')+'>'+esc(label)+'</button>';
const glyphButtons=(g)=>glyphs.map((x,i)=>gp(x,g,'glyph',i,'glyph'));
function arcade(s){const g=s.arcade.active;
 if(!g||g.status!=='playing'){
 const actors=[{id:'hero',name:'Necromante',busy:busy(s,'hero')},...s.units.map(u=>({id:u.id,name:C(u.species).name,busy:busy(s,u.id)}))];if(!actors.some(x=>x.id===gameActor&&!x.busy))gameActor=actors.find(x=>!x.busy)?.id||'';
 const p=paged(games,'games',matchMedia('(max-width:620px)').matches?4:8);
 return '<div class="section-head"><div><h2>Salão dos Rituais</h2><small>'+games.length+' desafios · recompensas em até 2 vitórias por jogo/dia, 12 no total</small></div></div>'+(g?'<div class="result '+(g.status==='won'?'won':'')+'"><strong>'+(g.status==='won'?'Vitória':'Partida encerrada')+' · '+esc(g.message)+'</strong>'+(g.reward?money(g.reward.gold,0,g.reward.xp)+' · 🦴 '+g.reward.bones:'')+'</div>':'')+'<label>Participante<select id="gameActor">'+actors.map(x=>'<option value="'+esc(x.id)+'" '+(gameActor===x.id?'selected':'')+' '+(x.busy?'disabled':'')+'>'+esc(x.name)+(x.busy?' · ocupado':'')+'</option>').join('')+'</select></label><div class="region-grid games-grid">'+p.items.map(x=>'<article class="ritual-card"><span class="region-icon">'+x.icon+'</span><h3>'+esc(x.name)+'</h3><p>'+esc(x.desc)+'</p><small>'+x.attr+' · '+(gameRewardAvailable(s,x.id,nowFor(s,clock()))?'🪙 '+x.reward+'+ ouro':'Treino sem recompensa')+'</small>'+button('Jogar','gameStart',x.id,'primary',!gameActor)+'</article>').join('')+'</div>'+p.controls;
 }
 const def=games.find(x=>x.id===g.kind);let play='';
 switch(g.kind){
 case 'runes':play=g.reveal?'<p>Memorize os glifos e depois oculte a sequência.</p><div class="glyph-sequence">'+g.sequence.map(i=>'<span>'+glyphs[i]+'</span>').join('')+'</div>'+gp('Memorizei · começar',g,'hide','','primary'):'<p>Sequência: '+g.input.length+'/'+g.sequence.length+' · Erros: '+g.errors+'/'+g.max+'</p><div class="glyph-sequence">'+g.sequence.map((i,j)=>'<span>'+ (j<g.input.length?glyphs[i]:'?')+'</span>').join('')+'</div>'+board(3,glyphButtons(g));break;
 case 'alchemy':play='<div class="puzzle-score"><div><small>Alvo</small><strong>'+g.target+'</strong></div><div><small>Mistura</small><strong>'+g.total+'</strong></div></div><p>'+g.moves+'/'+g.max+' reagentes usados. Selecione pelo menos dois.</p>'+board(3,g.values.map((x,i)=>gp((x>0?'+':'')+x,g,'ingredient',i,'glyph')));break;
 case 'maze':play='<p>Passos '+g.moves+'/'+g.max+' · avance até o portal verde.</p>'+board(5,Array.from({length:25},(_,i)=>{let near=Math.abs(i%5-g.pos%5)+Math.abs(Math.floor(i/5)-Math.floor(g.pos/5))===1;return gp(i===g.pos?'☠':i===g.goal?'⚑':g.walls.includes(i)?'▧':g.seen.includes(i)?'·':'',g,'step',i,i===g.pos?'player-cell':i===g.goal?'goal-cell':g.walls.includes(i)?'wall-cell':'',!near||g.walls.includes(i));}));break;
 case 'seals':play='<p>Toques '+g.moves+'/'+g.max+' · apague todos os nove selos.</p>'+board(3,g.board.map((v,i)=>gp(v?'✦':'·',g,'seal',i,v?'lit-cell glyph':'glyph')));break;
 case 'dig':play='<p>Relíquias '+g.found+'/4 · maldições '+g.damage+'/'+(2+Math.min(1,g.bonus))+' · escavações '+g.moves+'/'+g.max+'</p><small>O número informa quantos selos amaldiçoados existem nas oito casas vizinhas.</small>'+board(4,Array.from({length:16},(_,i)=>{const open=g.open.includes(i);return gp(open?(g.traps.includes(i)?'☠':g.treasures.includes(i)?'♦':'·'):String(adjacentTraps(g,i)),g,'dig',i,open?(g.traps.includes(i)?'trap-cell':'goal-cell'):'',open)}));break;
 case 'cipher':play='<p>Tentativas '+g.moves+'/'+g.max+' · três glifos distintos.</p><div class="glyph-sequence">'+Array.from({length:3},(_,i)=>'<span>'+(g.guess[i]===undefined?'?':glyphs[g.guess[i]])+'</span>').join('')+'</div>'+board(3,glyphButtons(g))+gp('Apagar último',g,'erase')+'<div class="guesses">'+g.history.map(h=>'<div>'+h.guess.map(i=>glyphs[i]).join(' ')+' · '+h.exact+' posição certa · '+h.near+' fora do lugar</div>').join('')+'</div>';break;
 case 'duel':{const signal=['O boneco ergue a espada acima da cabeça.','O boneco protege o tronco com o escudo.','O boneco recua e prepara uma estocada.'];play='<div class="puzzle-score"><strong>⚔</strong><div><small>Acertos</small><strong>'+g.correct+'/'+g.moves+'</strong></div></div><p>Rodada '+(g.moves+1)+'/6: '+signal[g.pattern[g.moves]]+'</p><small>Golpe alto: aparar; guarda: flanquear; estocada: esquivar.</small><div class="moves">'+gp('Aparar',g,'counter',0)+gp('Flanquear',g,'counter',1)+gp('Esquivar',g,'counter',2)+'</div>';break;}
 case 'fish':{const wave=g.pattern[g.moves];play='<div class="puzzle-score"><div><small>Tensão</small><strong>'+g.tension+'/'+(9+Math.min(2,g.bonus))+'</strong>'+bar(g.tension,9+Math.min(2,g.bonus))+'</div><div><small>Distância</small><strong>'+Math.max(0,g.distance)+'</strong></div></div><p>Turno '+(g.moves+1)+'/'+g.max+' · '+(wave>0?'O peixe puxa a linha':wave<0?'O peixe cede':'Corrente estável')+'</p><small>Recolher aproxima 2, aumenta tensão 3. Soltar alivia 3, afasta 1. Esperar alivia 1.</small><div class="moves">'+gp('Recolher',g,'reel','','primary')+gp('Soltar',g,'release')+gp('Esperar',g,'wait')+'</div>';break;}
 case 'pairs':play='<p>Pares '+g.matched.length/2+'/6 · tentativas '+g.moves+'/'+g.max+'</p>'+board(4,g.cards.map((v,i)=>{const matched=g.matched.includes(i),open=g.open.includes(i);return gp(matched||open?glyphs[v]:'?',g,'card',i,matched?'goal-cell glyph':open?'lit-cell glyph':'glyph',matched||(g.open.length===1&&open));}));break;
 case 'mosaic':{const blank=g.board.indexOf(0);play='<p>Ordene 1–8, deixando o último espaço vazio. Movimentos '+g.moves+'/'+g.max+'</p>'+board(3,g.board.map((v,i)=>gp(v===0?'':String(v),g,'slide',i,v===0?'wall-cell':'glyph',!neighbors(blank,3).includes(i))));break;}
 case 'guards':play='<p>Guardiões '+g.guards.length+'/4 · movimentos '+g.moves+'/'+g.max+'</p><small>Não podem compartilhar linha, coluna ou diagonal. Toque em um guardião para removê-lo.</small>'+board(4,Array.from({length:16},(_,i)=>{const present=g.guards.includes(i),conflict=present&&guardConflict(g.guards,i);return gp(present?'♜':'·',g,'place',i,conflict?'trap-cell glyph':present?'goal-cell glyph':'glyph');}));break;
 case 'pipes':play='<p>Giros '+g.moves+'/'+g.max+' · conecte de entrada superior esquerda até saída inferior direita.</p><div class="row between"><small>ENTRADA →</small><small>→ SAÍDA</small></div>'+board(3,g.board.map((v,i)=>gp(pipeGlyphs[v],g,'rotate',i,(i===0||i===8?'lit-cell ':'')+'glyph')));break;
 }
 return '<div class="section-head"><div><small>'+def.icon+' '+(g.actor==='hero'?'Necromante':esc(C(s.units.find(u=>u.id===g.actor)?.species)?.name))+' · '+def.attr+' '+g.power+'</small><h2>'+esc(def.name)+'</h2></div>'+button('Abandonar','gameAbandon','','danger')+'</div><div class="puzzle-area">'+play+'<p class="tag">'+esc(g.message||'')+'</p></div>';
}
function base(s){const nav=subnav('baseMode',[['market','Mercado'],['build','Construções']],baseMode);
 if(baseMode==='market')return '<h2>Cripta do Necromante</h2>'+nav+'<div class="tile market-tile"><div class="big-symbol">💎</div><h3>Diamante necromântico</h3><p>Reanima qualquer cadáver derrotado. Uma criatura por diamante.</p>'+button('Comprar · '+CONFIG.diamondPrice+' ouro','buy','','primary',s.gold<CONFIG.diamondPrice)+'</div><div class="tile"><h3>Matéria óssea</h3><p>Receba ossos em batalhas, expedições, rituais e regiões conquistadas. Use-os para melhorar sua cripta.</p></div>';
 return '<h2>Cripta do Necromante</h2>'+nav+'<div class="region-grid">'+upgrades.map(u=>{const lv=s.upgrades[u.id],cost=upgradeCost(s,u);return '<article class="ritual-card"><span class="region-icon">'+u.icon+'</span><h3>'+esc(u.name)+'</h3><p>'+esc(u.description)+'</p><small>Nível '+lv+'/'+u.max+'</small>'+bar(lv,u.max)+button(lv>=u.max?'Máximo':'🪙 '+cost.gold+' · 🦴 '+cost.bone,'upgrade',u.id,'primary',lv>=u.max||s.gold<cost.gold||s.bones<cost.bone)+'</article>'}).join('')+'</div>';
}
function journal(s){const nav=subnav('logMode',[['quests','Objetivos'],['history','História'],['avatar','Avatar']],logMode);if(logMode==='history'){const p=paged(s.log,'history',8);return '<h2>Crônica de '+esc(s.name)+'</h2>'+nav+(p.items.map(x=>'<div class="log"><small>'+new Date(x.at).toLocaleString('pt-BR')+'</small><br>'+esc(x.msg)+'</div>').join('')||empty('A crônica ainda não foi escrita.'))+p.controls;}
 if(logMode==='avatar'){const p=stats(s);return '<h2>Crônica do Necromante</h2>'+nav+'<div class="tile"><h3>'+esc(s.name)+' · Nível '+level(s)+'</h3><p>XP no jogo '+fmt(s.xp)+' · atributos derivados do Avatar Upgrade e da progressão local.</p><div class="attrs">'+ATTR.map(k=>'<div><strong>'+k+' '+p[k]+'</strong><br><small>XP '+fmt(s.avatar.xp[k])+'</small></div>').join('')+'</div></div>';}
 const qs=[...quests].sort((a,b)=>Number(!!s.progress.questClaims[a.id])-Number(!!s.progress.questClaims[b.id])||Number(questValue(s,b)>=b.target)-Number(questValue(s,a)>=a.target));const p=paged(qs,'quests',matchMedia('(max-width:620px)').matches?3:5);
 return '<div class="section-head"><div><h2>Crônica do Necromante</h2><small>'+Object.keys(s.progress.questClaims).length+'/'+quests.length+' objetivos concluídos</small></div></div>'+nav+'<div class="quest-list">'+p.items.map(q=>{const v=questValue(s,q),claimed=s.progress.questClaims[q.id];return '<article class="quest"><div><h3>'+esc(q.name)+'</h3><small>'+esc(q.desc)+'</small>'+bar(v,q.target)+'<small>'+Math.min(v,q.target)+'/'+q.target+'</small> · '+money(q.gold,q.diamonds,q.xp)+'</div>'+button(claimed?'Recebido':'Recolher','quest',q.id,'primary',claimed||v<q.target)+'</article>'}).join('')+'</div>'+p.controls;
}
function render(){
 if(!record){$('#hud').innerHTML='';$('#nav').innerHTML='';$('#status').textContent='Carregando';$('#view').textContent=authError||'Carregando o save local…';return;}
 const s=state(),p=stats(s),r=R(s.region);
 $('#hud').innerHTML='<span title="Ouro">🪙 <strong>'+fmt(s.gold)+'</strong></span><span title="Diamantes">💎 <strong>'+s.diamonds+'</strong></span><span title="Matéria óssea">🦴 <strong>'+s.bones+'</strong></span><span title="Nível">☠ <strong>Nv. '+level(s)+'</strong></span><span title="Servos">👥 <strong>'+s.units.length+'</strong></span>';
 $('#status').textContent=locked?'Processando…':sandbox?'⚗ Modo teste':!navigator.onLine?'Offline · local':isLocal()?'Save local':syncError?'Sincronização pendente':record.syncedSeq===s.seq?'Sincronizado':'Alterações locais';
 $('#nav').innerHTML=tabs.map(([id,icon,label])=>'<button data-nav="'+id+'" class="'+(tab===id?'active':'')+'"><span>'+icon+'</span>'+label+(id==='missions'&&activeMissions(s).length?' <b>'+activeMissions(s).length+'</b>':'')+'</button>').join('');
 let html='';
 if(tab==='world')html=world(s,r);
 else if(tab==='army')html=army(s);
 else if(tab==='missions')html=missionView(s);
 else if(tab==='games')html=arcade(s);
 else if(tab==='base')html=base(s);
 else if(tab==='log')html=journal(s);
 else if(sandbox){html='<h2>Laboratório de campanha</h2><div class="tile"><p>Ambiente isolado: todas as regiões acessíveis, recursos e servos de teste. Nenhum progresso ou recompensa é enviado ao jogo principal.</p><a class="link-button" href="./">Voltar ao jogo principal</a>'+button('Reiniciar ambiente de teste','sandboxReset','','danger')+'</div>'; }
 else{html='<h2>Configurações</h2><div class="tile"><h3>Avatar Upgrade</h3><p>'+ (s.avatar.updatedAt?'Atributos importados em '+esc(new Date(s.avatar.updatedAt).toLocaleString('pt-BR')):'Modo inicial: atributos provisórios até a primeira sincronização.')+'</p><div class="attrs">'+ATTR.map(k=>'<div><strong>'+k+' '+p[k]+'</strong><br><small>XP '+s.avatar.xp[k]+'</small></div>').join('')+'</div></div><div class="tile"><h3>Sincronização · 60 min</h3><p>Local: IndexedDB · '+(offlineReady?'cache PWA ativo':'cache PWA ainda não confirmado')+' · revisão '+record.rev+'</p><p>Conta: '+(isLocal()?'Não vinculada — jogo local, sem acesso à nuvem':esc(record.profile.name)+' · '+esc(record.profile.email))+'</p><label>URL do backend de sincronização (/exec)<input id="endpoint" value="'+esc(record.settings.url||'')+'" placeholder="https://script.google.com/macros/s/.../exec"></label><label>URL de login Google (/exec)<input id="loginEndpoint" value="'+esc(record.settings.loginUrl||'')+'" placeholder="https://script.google.com/macros/s/.../exec"></label><div class="row">'+button('Salvar URLs','config')+button(isLocal()?'Vincular conta e sincronizar':'Sincronizar agora','sync','','primary')+(isLocal()?'':button('Restaurar da nuvem','restore','','danger')+button('Renovar login','renew')+button('Sair / trocar jogador','logout','','danger'))+'</div><small>Somente a sincronização e os dados do Avatar Upgrade exigem conta autorizada.</small><p>'+esc(syncError||'Última sincronização: '+(record.lastSync?new Date(record.lastSync).toLocaleString('pt-BR'):'nenhuma'))+'</p></div><div class="tile"><h3>Backup local</h3><div class="row">'+button('Exportar save JSON','export')+button('Importar save JSON','import')+'</div><input id="importFile" type="file" accept=".json,application/json" hidden><p>Importação substitui o progresso local. Faça backup antes.</p></div><div class="tile"><h3>Laboratório de campanha</h3><p>Teste regiões, servos e batalhas sem alterar seu save real.</p><a class="link-button" href="?teste=1">Abrir modo de teste</a></div>';}
 $('#view').innerHTML=html;renderSprites();
 if(locked)document.querySelectorAll('[data-action]').forEach(b=>b.disabled=true);
}
async function persist(){migrate(record.game);await save(record);}
async function run(a){
 const before=record.game;
 try{record.game=act(before,a,clock());await persist();}
 catch(e){record.game=before;notice(e.message);render();return null;}
 if(['mission','travel'].includes(a.type)){selected.clear();showParty=false;}
 if(a.type==='travel')worldMode='encounters';
 return rewardSummary(before,record.game,a);
}
function showReward(result){
 if(!result)return;
 const dlg=document.createElement('dialog');
 dlg.className='reward-dialog reward-'+result.tone;
 dlg.setAttribute('aria-labelledby','reward-title');
 dlg.setAttribute('aria-describedby','reward-subtitle');
 const art=result.art?sprite(result.art.id,'reward-sprite',result.art.zombie):'<span class="reward-emblem-icon" aria-hidden="true">'+esc(result.icon)+'</span>';
 dlg.innerHTML='<div class="reward-emblem" aria-hidden="true">'+art+'</div><h2 id="reward-title">'+esc(result.title)+'</h2><p id="reward-subtitle">'+esc(result.subtitle)+'</p>'+
 (result.items.length?'<div class="reward-loot" role="list" aria-label="Recompensas recebidas">'+result.items.map((item,i)=>'<div class="reward-item loot-'+item.key+'" role="listitem" style="--loot-i:'+i+'"><span class="loot-icon" aria-hidden="true">'+esc(item.icon)+'</span><strong>+'+fmt(item.amount)+'</strong><span class="loot-label">'+esc(item.label)+'</span>'+(item.detail?'<small>'+esc(item.detail)+'</small>':'')+'</div>').join('')+'</div>':'')+
 (result.milestones.length?'<div class="reward-milestones">'+result.milestones.map(m=>'<div>✦ '+esc(m)+'</div>').join('')+'</div>':'')+
 (result.note?'<p class="reward-note">'+esc(result.note)+'</p>':'')+
 '<button type="button" class="reward-continue primary" autofocus>Continuar</button>';
 document.body.append(dlg);
 dlg.addEventListener('close',()=>{dlg.remove();const active=document.querySelector('#nav button.active');if(active)active.focus({preventScroll:true});},{once:true});
 dlg.querySelector('.reward-continue').addEventListener('click',()=>dlg.close());
 renderSprites();
 dlg.showModal();
}

async function synchronize(manual=false,restore=false){
 if(!record||isLocal())return;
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
 if(!record)return;
 if(b.dataset.nav){tab=b.dataset.nav;selected.clear();showParty=false;if(tab==='missions'&&!busy(state(),'hero'))selected.add('hero');$('#view').scrollTop=0;render();return;}if(!a)return;
 if(a==='sandboxReset'&&sandbox){if(confirm('Reiniciar somente o laboratório de campanha?')){record=sandboxRecord();await persist();tab='world';worldMode='map';selected.clear();render();}return;}
 if(a==='inspect'){const c=C(id);if(!c)return;const dlg=document.createElement('dialog');dlg.className='creature-dialog';dlg.innerHTML='<div class="row between"><h2>'+esc(c.name)+'</h2>'+button('Fechar','closeInspect')+'</div><div class="artbox">'+sprite(c.id)+'</div><p>'+esc(c.description)+'</p><div class="attrs">'+ATTR.map(k=>'<div><strong>'+k+' '+c.stats[k]+'</strong></div>').join('')+'</div><p><strong>'+esc(profiles[c.profile].name)+'</strong> · '+esc(profiles[c.profile].description)+'</p><small>PV '+c.hp+' · ATQ '+c.attack+' · Comando '+c.cost+' · Ameaça '+c.threat+'</small><p>'+money(c.gold,0,Math.round(c.gold*.6))+'</p><p><strong>Poder de servo:</strong> '+esc(servantPowers[c.profile].name)+' · '+esc(servantPowers[c.profile].effect)+'</p>'+(c.loreMoves?.length?'<details><summary>Movimentos do bestiário</summary>'+c.loreMoves.map(m=>'<p>'+esc(m)+'</p>').join('')+'</details>':'')+'<small>'+esc(c.source)+(c.dndND!==null&&c.dndND!==undefined?' · ND de referência '+esc(c.dndND):'')+'</small>';document.body.append(dlg);dlg.addEventListener('close',()=>dlg.remove());renderSprites();dlg.showModal();return;}
 if(a==='closeInspect'){b.closest('dialog')?.close();return;}
 if(a==='worldMode'){worldMode=id;render();return;}
 if(a==='armyMode'){armyMode=id;armySearch='';render();return;}
 if(a==='baseMode'){baseMode=id;render();return;}
 if(a==='logMode'){logMode=id;render();return;}
 if(a==='party'){showParty=!showParty;render();return;}
 if(a==='page'){const [key,num]=id.split('|');pages[key]=Number(num);$('#view').scrollTop=0;render();return;}
 if(sandbox&&['config','renew','sync','restore','logout','import','export'].includes(a))return;
 if(a==='config'||a==='renew'||(a==='sync'&&isLocal())){
 const url=$('#endpoint')?.value.trim()||record.settings.url,loginUrl=$('#loginEndpoint')?.value.trim()||record.settings.loginUrl;
 if(!validEndpoint(url)||!validEndpoint(loginUrl)){notice('Informe as duas URLs /exec válidas.');return;}
 if(!isLocal()&&record.settings.url&&record.settings.url!==url){notice('Saia do perfil antes de trocar o servidor de sincronização.');return;}
 record.settings={...record.settings,url,loginUrl};await persist();
 if(a==='config'){notice('URLs salvas.');render();return;}
 locked=true;try{await startLogin(record.settings);}catch(err){notice(err.message);}finally{locked=false;render();}return;
 }
 if(a==='logout'){
 if(!confirm('Sair deste perfil? O progresso local privado ficará salvo. Para reabri-lo, vincule novamente a conta Google.'))return;
 locked=true;try{if(navigator.onLine){try{await api(record.settings,{action:'logout'});}catch(e){notice('Não foi possível revogar a sessão remota; ela expirará.');}}const settings={url:record.settings.url,loginUrl:record.settings.loginUrl,token:''};record.settings.token='';await persist();record=await loadProfile('local')||localRecord();record.settings={...record.settings,...settings};await persist();await setActive('local');selected.clear();tab='world';syncError='';}catch(e){notice(e.message);}finally{locked=false;render();}return;}
 if(a==='sync'){await synchronize(true);return;}
 if(a==='restore'){if(confirm('Substituir o save local pelo da nuvem? Exporte um backup antes.'))await synchronize(true,true);return;}
 if(a==='export'){const blob=new Blob([JSON.stringify(state(),null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download='mestre-da-carcaca-save.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);return;}
 if(a==='import'){$('#importFile').click();return;}
 const map={travel:{type:'travel',id},battle:{type:'startBattle',id,ids:[...selected].filter(x=>x!=='hero'&&!busy(state(),x))},strike:{type:'strike',move:id},servoStrike:{type:'strike',move:'servo',unitId:id},retreat:{type:'retreat'},raise:{type:'raise',id},buy:{type:'buyDiamond'},mission:{type:'mission',id,ids:[...selected]},claim:{type:'claim',id},quest:{type:'quest',id},tribute:{type:'tribute',id},upgrade:{type:'upgrade',id},gameStart:{type:'gameStart',id,actor:gameActor},gamePlay:{type:'gamePlay',id,input:{action:b.dataset.move,index:Number(b.dataset.index)}},gameAbandon:{type:'gameAbandon'}};
 if(map[a]){locked=true;let result;try{result=await run(map[a]);}finally{locked=false;render();}showReward(result);}
});
document.addEventListener('change',async e=>{
 if(locked||!record)return;
 if(e.target.dataset.unit){const id=e.target.dataset.unit;if(e.target.checked){if(selected.size>=partyLimit(state())){notice('Limite de participantes.');render();return;}selected.add(id);}else selected.delete(id);render();}
 if(e.target.id==='missionChoice'){missionId=e.target.value;render();}
 if(e.target.id==='missionRegion'){missionRegion=e.target.value;render();}
 if(e.target.id==='missionKind'){missionKind=e.target.value;render();}
 if(e.target.id==='gameActor'){gameActor=e.target.value;render();}
 if(e.target.id==='armySearch'){armySearch=e.target.value;pages['army:'+armyMode]=0;render();}
 if(e.target.id==='importFile'&&e.target.files[0]){try{const game=JSON.parse(await e.target.files[0].text());if(!validate(game)||game.playerId!==state().playerId)throw Error('Save inválido ou de outro jogador.');if(!confirm('Substituir o save local?'))return;game.seq=Math.max(game.seq,state().seq)+1;record.game=game;record.pending=null;await persist();notice('Backup importado.');render();}catch(err){notice(err.message);}}
});
function localRecord(){const game=fresh();game.playerId='local';game.name='Necromante';return {game,profile:{id:'local',name:'Necromante'},settings:fillEndpoints({token:''}),rev:0,syncedSeq:-1,lastSync:0,pending:null};}
function sandboxRecord(){const rec=localRecord();const g=rec.game;g.playerId='sandbox';g.name='Necromante de teste';g.gold=2500;g.diamonds=15;g.bones=100;g.xp=1600;for(const k of ATTR)g.avatar.xp[k]=1600;for(const id of ['rato','esqueleto','lobo','aranha','espectro','golem','draco'])g.units.push({id:uid(),species:id,xp:200,raisedAt:Date.now()});g.progress.raised=g.units.length;g.upgrades.altar=2;g.upgrades.torre=1;g.upgrades.biblioteca=1;rec.profile={id:'sandbox',name:g.name};return rec;}
async function init(){
 try{
 if('serviceWorker'in navigator){const previousController=navigator.serviceWorker.controller;let refreshed=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(previousController&&!refreshed){refreshed=true;if(!locked&&!document.querySelector('.reward-dialog[open]'))location.reload();else notice('Versão nova instalada. Reabra o jogo depois de salvar.');}});navigator.serviceWorker.register('./sw.js').then(reg=>{reg.update().catch(()=>{});return navigator.serviceWorker.ready;}).then(()=>{offlineReady=true;if(tab==='settings')render();}).catch(e=>notice('Cache offline não instalado: '+e.message));}
 navigator.storage?.persist?.().catch(()=>{});
 if(sandbox){record=await loadProfile('sandbox')||sandboxRecord();if(!validate(record.game)||record.game.playerId!=='sandbox')record=sandboxRecord();await persist();worldMode='map';render();return;}
 const login=await finishLogin();
 if(login){
 const profile=login.profile;const settings={url:login.url,loginUrl:login.loginUrl,token:login.token};let local=await loadProfile(profile.id);
 const remote=await api(settings,{action:'pull',playerId:profile.id});
 if(remote.game&&(!validate(remote.game)||remote.game.playerId!==profile.id))throw Error('Save remoto inválido.');
 if(local&&(!validate(local.game)||local.game.playerId!==profile.id))throw Error('Save local incompatível, preservado.');
 if(!local){
 let draft=await loadProfile('local');let legacy=profile.id==='pedro'?await loadLegacy():null;
 const candidate=draft?.game?.seq>0?draft.game:legacy?.game;
 if(!remote.game&&candidate&&validate(candidate)&&confirm('Vincular o progresso local a '+profile.name+'? O save de origem permanece preservado.')){const game=structuredClone(candidate);game.playerId=profile.id;game.name=profile.name;local={game,rev:0,syncedSeq:-1,pending:null,lastSync:0};}
 else{const game=remote.game||fresh();game.playerId=profile.id;game.name=profile.name;local={game,rev:remote.rev,syncedSeq:remote.game?game.seq:-1,lastSync:0,pending:null};}}
 else if(local.syncedSeq===local.game.seq&&!local.pending&&remote.rev!==local.rev&&remote.game){local.game=remote.game;local.rev=remote.rev;local.syncedSeq=remote.game.seq;}
 if(remote.avatar)local.game.avatar=remote.avatar;local.profile=profile;local.settings=settings;local.expires=login.expires;local.clockOffset=remote.serverNow-Date.now();local.lastSync=0;record=local;await persist();await setActive(profile.id);
 }else{
 record=await load();
 if(!record||!validate(record.game)||!record.profile||record.profile.id!==record.game.playerId||record.game.playerId==='sandbox'||(record.game.playerId!=='local'&&!record.settings.token)){record=await loadProfile('local')||localRecord();await persist();await setActive('local');}
 }
 record.settings=fillEndpoints(record.settings);await persist();render();if(!isLocal()&&navigator.onLine)synchronize();
 }catch(e){authError=e.message;notice(e.message);try{record=sandbox?(await loadProfile('sandbox')||sandboxRecord()):(await loadProfile('local')||localRecord());record.settings=fillEndpoints(record.settings);await persist();if(!sandbox)await setActive('local');}catch(err){record=null;}render();}
}
window.addEventListener('online',()=>{render();if(record&&!isLocal())synchronize(true);});window.addEventListener('offline',render);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!locked){render();if(record&&!isLocal())synchronize();}});
setInterval(()=>{if(!record||locked)return;if(tab==='missions'){document.querySelectorAll('[data-timer]').forEach(el=>{let remaining=+el.dataset.timer-nowFor(state(),clock());el.textContent=txtTime(remaining);if(remaining<=0){const b=el.parentElement.querySelector('[data-action="claim"]');if(b)b.disabled=false;}});}if(!isLocal()&&navigator.onLine&&Date.now()-record.lastSync>=CONFIG.syncMinutes*60000&&Date.now()-(record.lastAttempt||0)>60000){record.lastAttempt=Date.now();synchronize();}},1000);
init();
