// Motor experimental de arena, separado do progresso persistente.
export const powers={
 strike:{name:'Golpe',effect:'dano físico'},
 hex:{name:'Maldição',effect:'dano e enfraquecimento por 2 turnos'},
 ward:{name:'Proteção',effect:'absorve parte do dano'},
 drain:{name:'Dreno',effect:'dano e recuperação de PV'},
 snare:{name:'Aprisionar',effect:'dreno de essência e enfraquecimento'}
};
const roll=(n,rng)=>1+Math.floor(rng()*n);
const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));
export function createArena({tier=1,name='Criatura',power='strike',move='Investida',hp,defense,attributes,abilities=[],resistances=[],weaknesses=[]}={}){
 tier=clamp(Math.floor(Number(tier)||1),1,5);
 const max=Number.isFinite(hp)?clamp(Math.round(hp),1,9999):22+tier*13, armor=Number.isFinite(defense)?clamp(Math.round(defense),5,35):11+tier, attack=attributes?clamp(Math.floor((Number(attributes.FOR)||10)/4)+tier,1,20):2+tier;
 const selected=power==='ability'?abilities.find(a=>a.name===move)||abilities[0]:null;const special=selected?{effect:selected.effect,power:clamp(Number(selected.power)||0,0,100),cost:clamp(Number(selected.cost)||0,0,10),period:Math.max(2,(Number(selected.cooldown)||0)+1)}:null;
 return {round:1,hero:{hp:52,max:52,mana:7,guard:false,weaken:0,dot:0,dotTurns:0},foe:{name,hp:max,max,armor,attack,power,move,special,essence:10,resistances,weaknesses,guard:false,weaken:0,stun:false},log:['A criatura prepara '+move+'.'],result:null};
}
export function arenaTurn(prev,action,rng=Math.random){
 if(prev.result)throw Error('Duelo encerrado.');
 const s=structuredClone(prev),h=s.hero,e=s.foe;
 const note=m=>s.log.unshift(m);
 const dmg=(target,n,element)=>{if(target===e&&element){if(e.resistances?.includes(element))n=Math.floor(n*.5);if(e.weaknesses?.includes(element))n=Math.ceil(n*1.5);}const actual=Math.min(target.hp,Math.max(0,target.guard?Math.floor(n/2):n));target.hp-=actual;target.guard=false;return actual};
 const hit=(target,bonus,die)=>{const r=roll(20,rng),ok=r===20||(r!==1&&r+bonus>=((target===e)?e.armor:12));return {r,ok,damage:ok?roll(die,rng)+(r===20?roll(die,rng):0):0}};
 let a;
 if(action==='guard'){h.guard=true;h.mana=Math.min(7,h.mana+2);note('Defesa: dano reduzido e +2 essência.');}
 else if(action==='attack'){a=hit(e,5-(h.weaken?2:0),8);note('Golpe: d20 '+a.r+' · '+(a.ok?dmg(e,a.damage+4,'físico')+' dano':'errou'));}
 else if(action==='curse'){if(h.mana<2)throw Error('Essência insuficiente.');h.mana-=2;a=hit(e,6,10);if(a.ok){e.weaken=2;note('Maldição: '+dmg(e,a.damage+5,'necrótico')+' dano, alvo enfraquecido.');}else note('Maldição resistida.');}
 else if(action==='bind'){if(h.mana<3)throw Error('Essência insuficiente.');h.mana-=3;if(roll(6,rng)+roll(6,rng)+2>=9){e.stun=true;note('Vínculo: a ação inimiga foi interrompida.');}else note('O vínculo não resistiu.');}
 else throw Error('Ação inválida.');
 if(e.hp===0){s.result='vitória';note('Vitória no laboratório. Nenhum recurso do jogo foi alterado.');return s;}
 e.essence=Math.min(10,(e.essence??10)+1);
 if(e.stun){e.stun=false;note(e.name+' perdeu a ação.');}
 else{
  const chosen=e.special&&s.round%e.special.period===0&&e.essence>=e.special.cost?e.special:null;
  const power=chosen?'ability':s.round%3===0&&e.power!=='ability'?e.power:'strike';
  if(chosen){
    e.essence-=chosen.cost;
    const amount=chosen.power, effect=chosen.effect; 
    if(['proteção','escudo','provocação'].includes(effect)){e.guard=true;note(e.move+': proteção ativada.');}
    else if(effect==='cura'){const before=e.hp;e.hp=Math.min(e.max,e.hp+amount);note(e.move+': recuperou '+(e.hp-before)+' PV.');}
    else{const a=hit(h,e.attack-(e.weaken?2:0),6);if(a.ok){const n=dmg(h,amount+(a.r===20?Math.ceil(amount/2):0));note(e.move+': '+n+' de dano ('+effect+').');if(['dano e fraqueza','controle','atordoamento','medo'].includes(effect)){h.weaken=2;if(effect==='controle'||effect==='atordoamento')h.mana=Math.max(0,h.mana-2);}if(effect==='dreno')e.hp=Math.min(e.max,e.hp+n);if(['sangramento','veneno'].includes(effect)){h.dot=Math.max(1,Math.ceil(amount/4));h.dotTurns=2;}}else note(e.move+': esquiva.');}
  }
  else if(power==='ward'){e.guard=true;note(e.move+': o inimigo ergue uma proteção.');}
  else{const a=hit(h,e.attack-(e.weaken?2:0),6);if(a.ok){const n=dmg(h,a.damage+e.attack);note((power==='strike'?'Ataque':e.move)+': '+n+' dano recebido.');if(power==='hex')h.weaken=2;if(power==='drain')e.hp=Math.min(e.max,e.hp+n);if(power==='snare'){h.mana=Math.max(0,h.mana-2);h.weaken=2;}}else note('Ataque inimigo: esquiva.');}
 }
 if(h.dotTurns>0){h.hp=Math.max(0,h.hp-h.dot);note('Efeito persistente: '+h.dot+' de dano.');h.dotTurns--;}
 h.guard=false;h.weaken=Math.max(0,h.weaken-1);e.weaken=Math.max(0,e.weaken-1);
 if(h.hp===0){s.result='derrota';note('Derrota no laboratório.');}
 s.round++;s.log=s.log.slice(0,30);return s;
}
export const intention=s=>s.result?'Duelo encerrado':(s.foe.special?(s.round%s.foe.special.period===0&&Math.min(10,s.foe.essence+1)>=s.foe.special.cost?s.foe.move:'Ataque direto'):(s.round%3===0?s.foe.move:'Ataque direto'));
