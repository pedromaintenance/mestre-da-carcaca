// Jogos de raciocínio, memória e manejo. Todas as sessões são operações do motor persistidas no save.
export const games=[
{id:'runes',name:'Círculo de Runas',icon:'✦',attr:'INT',desc:'Memorize a sequência e refaça o ritual.',reward:38},
{id:'alchemy',name:'Caldeirão de Essência',icon:'⚗',attr:'SAB',desc:'Combine reagentes para alcançar a potência exata.',reward:40},
{id:'maze',name:'Labirinto de Ossos',icon:'⌘',attr:'DES',desc:'Encontre a saída evitando os escombros.',reward:42},
{id:'seals',name:'Selos da Penumbra',icon:'◈',attr:'INT',desc:'Apague todas as runas; cada toque afeta os vizinhos.',reward:40},
{id:'dig',name:'Escavação Sepulcral',icon:'⛏',attr:'FOR',desc:'Busque relíquias sem romper os selos amaldiçoados.',reward:42},
{id:'cipher',name:'Cifra do Ossuário',icon:'🔑',attr:'INT',desc:'Descubra uma combinação de três glifos com pistas.',reward:45},
{id:'duel',name:'Treino de Esgrima',icon:'⚔',attr:'DES',desc:'Leia a intenção do boneco e utilize o contra-ataque correto.',reward:34},
{id:'fish',name:'Pesca dos Afogados',icon:'🎣',attr:'CON',desc:'Recolha a linha mantendo a tensão sob controle.',reward:42}
];
export const glyphs=['☾','✦','♆','◈','☷','⚚'];
const rnd=(n,r)=>Math.floor(r()*n),shuffle=(a,r)=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=rnd(i+1,r);[b[i],b[j]]=[b[j],b[i]];}return b;};
export const dayKey=t=>new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(t));
export function toggleSeal(board,i){const b=[...board];for(const p of [i,i-3,i+3,...(i%3?[i-1]:[]),...(i%3<2?[i+1]:[])])if(p>=0&&p<9)b[p]=!b[p];return b;}
function neighbors(i,size){const a=[];for(const d of [-size,size,-1,1]){const p=i+d;if(p<0||p>=size*size||Math.abs(d)===1&&Math.floor(p/size)!==Math.floor(i/size))continue;a.push(p);}return a;}
export function newGame(kind,actor,power,rng=Math.random){
 const def=games.find(g=>g.id===kind);if(!def)throw Error('Minigame inexistente.');
 const bonus=Math.min(3,Math.max(0,Math.floor((power-8)/7)));const g={kind,actor,power,bonus,status:'playing',message:'',moves:0,max:0};
 switch(kind){
 case 'runes':g.sequence=Array.from({length:5+(power>=25?1:0)},()=>rnd(6,rng));g.reveal=true;g.input=[];g.errors=0;g.max=2+bonus;break;
 case 'alchemy':g.values=shuffle([1,2,3,4,5,-2,-3],rng).slice(0,5);if(!g.values.some(x=>x>0))g.values[0]=3;g.target=Array.from({length:3},()=>g.values[rnd(g.values.length,rng)]).reduce((a,b)=>a+b,0);if(!g.target)g.target=g.values.find(x=>x>0)*2;g.total=0;g.max=6+bonus;break;
 case 'maze':{g.size=5;g.pos=0;g.goal=24;let path=[0],p=0;while(p!==24){let dirs=[];if(p%5!==4)dirs.push(1);if(p<20)dirs.push(5);p+=dirs[rnd(dirs.length,rng)];path.push(p);}g.walls=shuffle(Array.from({length:25},(_,i)=>i).filter(i=>!path.includes(i)),rng).slice(0,7);g.seen=[0];g.max=13+bonus;break;}
 case 'seals':g.board=Array(9).fill(false);for(const i of shuffle([...Array(9).keys()],rng).slice(0,4))g.board=toggleSeal(g.board,i);if(g.board.every(v=>!v))g.board=toggleSeal(g.board,4);g.max=8+bonus;break;
 case 'dig':{let a=shuffle([...Array(16).keys()],rng);g.traps=a.slice(0,4);g.treasures=a.slice(4,10);g.open=[];g.found=0;g.damage=0;g.max=11+bonus;break;}
 case 'cipher':g.code=shuffle([...Array(6).keys()],rng).slice(0,3);g.guess=[];g.history=[];g.max=7+bonus;break;
 case 'duel':g.pattern=Array.from({length:6},()=>rnd(3,rng));g.correct=0;g.max=6;break;
 case 'fish':g.tension=3;g.distance=8;g.pattern=Array.from({length:15},()=>rnd(3,rng)-1);g.max=11+bonus;break;
 }return g;
}
const finish=(g,win,msg)=>{g.status=win?'won':'lost';g.message=msg;return g;};
const requireInt=(n,max)=>{if(!Number.isInteger(n)||n<0||n>=max)throw Error('Escolha inválida.');};
export function playGame(game,input){
 const g=structuredClone(game);if(g.status!=='playing')throw Error('Partida encerrada.');
 const a=input.action,i=input.index;g.message='';
 switch(g.kind){
 case 'runes':
  if(a==='hide'&&g.reveal){g.reveal=false;g.message='Reproduza a sequência.';return g;}
  if(a!=='glyph'||g.reveal)throw Error('Oculte a sequência antes de jogar.');requireInt(i,6);
  if(i===g.sequence[g.input.length]){g.input.push(i);if(g.input.length===g.sequence.length)return finish(g,true,'Ritual perfeito.');}
  else{g.errors++;g.message='A runa não corresponde. Continue do ponto atual.';if(g.errors>=g.max)return finish(g,false,'O círculo se desfez.');}break;
 case 'alchemy':
  if(a!=='ingredient')throw Error('Escolha um reagente.');requireInt(i,g.values.length);g.total+=g.values[i];g.moves++;if(g.total===g.target&&g.moves>=2)return finish(g,true,'A mistura alcançou a potência exata.');if(g.moves>=g.max)return finish(g,false,'Os reagentes acabaram.');break;
 case 'maze':
  if(a!=='step')throw Error('Escolha uma passagem.');requireInt(i,25);if(!neighbors(g.pos,5).includes(i)||g.walls.includes(i))throw Error('Passagem bloqueada ou fora de alcance.');g.pos=i;if(!g.seen.includes(i))g.seen.push(i);g.moves++;if(i===g.goal)return finish(g,true,'Você encontrou a saída.');if(g.moves>=g.max)return finish(g,false,'Sua tocha se apagou.');break;
 case 'seals':
  if(a!=='seal')throw Error('Escolha um selo.');requireInt(i,9);g.board=toggleSeal(g.board,i);g.moves++;if(g.board.every(v=>!v))return finish(g,true,'Os nove selos foram apagados.');if(g.moves>=g.max)return finish(g,false,'A janela ritual terminou.');break;
 case 'dig':
  if(a!=='dig')throw Error('Escolha uma casa.');requireInt(i,16);if(g.open.includes(i))throw Error('Já escavado.');g.open.push(i);g.moves++;if(g.traps.includes(i)){g.damage++;g.message='Selo rompido!';}else if(g.treasures.includes(i)){g.found++;g.message='Relíquia recuperada.';}else g.message='Apenas pó antigo.';
  if(g.found>=4)return finish(g,true,'Quatro relíquias recuperadas.');if(g.damage>=2+Math.min(1,g.bonus)||g.moves>=g.max)return finish(g,false,'A escavação terminou.');break;
 case 'cipher':
  if(a==='erase'){g.guess.pop();return g;}
  if(a!=='glyph')throw Error('Escolha um glifo.');requireInt(i,6);if(g.guess.includes(i))throw Error('Cada glifo ocorre uma única vez.');g.guess.push(i);
  if(g.guess.length===3){const exact=g.guess.filter((x,j)=>g.code[j]===x).length,near=g.guess.filter(x=>g.code.includes(x)).length-exact;g.history.push({guess:[...g.guess],exact,near});g.guess=[];g.moves++;if(exact===3)return finish(g,true,'O ossuário abriu.');if(g.moves>=g.max)return finish(g,false,'A cifra permaneceu fechada.');}break;
 case 'duel':
  if(a!=='counter')throw Error('Escolha uma defesa.');requireInt(i,3);if(i===g.pattern[g.moves]){g.correct++;g.message='Contra-ataque certo.';}else g.message='O boneco encontrou uma abertura.';g.moves++;if(g.moves>=6)return finish(g,g.correct>=4,'Acertos: '+g.correct+'/6.');break;
 case 'fish':{
  if(!['reel','release','wait'].includes(a))throw Error('Escolha como manipular a linha.');const wave=g.pattern[g.moves];g.tension=Math.max(0,g.tension+wave+(a==='reel'?3:a==='release'?-3:-1));if(a==='reel')g.distance-=2;else if(a==='release')g.distance+=1;g.moves++;
  if(g.tension>=9+Math.min(2,g.bonus))return finish(g,false,'A linha rompeu.');if(g.distance<=0)return finish(g,true,'Você recolheu a captura.');if(g.moves>=g.max)return finish(g,false,'O peixe escapou.');g.message='Tensão '+g.tension+'; distância '+g.distance+'.';break;}
 default:throw Error('Partida inválida.');
 }return g;
}
export function adjacentTraps(g,i){let n=0;for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++){if(!x&&!y)continue;const a=i%4+x,b=Math.floor(i/4)+y;if(a>=0&&a<4&&b>=0&&b<4&&g.traps.includes(b*4+a))n++;}return n;}
