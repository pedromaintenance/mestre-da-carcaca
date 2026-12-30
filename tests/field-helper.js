// Test-only solver: exercises each actual puzzle action, never writes a result directly.
import {neighbors,toggleSeal,rotatePipe,playGame} from '../src/minigames.js';
function path(start,goal,next,key=JSON.stringify,max=100000){
 const q=[[start,[]]],seen=new Set([key(start)]);
 for(let i=0;i<q.length&&i<max;i++){const [s,p]=q[i];if(goal(s))return p;for(const [n,a] of next(s)){const k=key(n);if(!seen.has(k)){seen.add(k);q.push([n,[...p,a]]);}}}
 throw Error('No solution');
}
export function solveMoves(g){
 const m=(action,index)=>({action,index});
 switch(g.kind){
 case 'runes':return [...(g.reveal?[m('hide')]:[]),...g.sequence.slice(g.input.length).map(i=>m('glyph',i))];
 case 'alchemy':return path({sum:g.total,n:g.moves},x=>x.sum===g.target&&x.n>=2,x=>x.n<g.max?g.values.map((v,i)=>[{sum:x.sum+v,n:x.n+1},m('ingredient',i)]):[]);
 case 'maze':return path(g.pos,x=>x===24,x=>neighbors(x,5).filter(i=>!g.walls.includes(i)).map(i=>[i,m('step',i)]));
 case 'seals':for(let mask=0;mask<512;mask++){let b=g.board,p=[];for(let i=0;i<9;i++)if(mask&(1<<i)){b=toggleSeal(b,i);p.push(m('seal',i));}if(b.every(x=>!x)&&p.length<=g.max)return p;}break;
 case 'dig':return g.treasures.filter(i=>!g.open.includes(i)).slice(0,4-g.found).map(i=>m('dig',i));
 case 'cipher':return g.code.map(i=>m('glyph',i));
 case 'duel':return g.pattern.slice(g.moves).map(i=>m('counter',i));
 case 'fish':return path(g,x=>x.status==='won',x=>x.status==='playing'?['reel','release','wait'].map(action=>{const a=m(action);return [playGame(x,a),a]}):[],x=>[x.moves,x.distance,x.tension,x.status].join(','));
 case 'pairs':return Array.from({length:6},(_,n)=>g.cards.map((v,i)=>v===n&&!g.matched.includes(i)?i:-1).filter(i=>i>=0)).flat().map(i=>m('card',i));
 case 'mosaic':return path(g.board,b=>b.join('')==='123456780',b=>neighbors(b.indexOf(0),3).map(i=>{const n=[...b],z=b.indexOf(0);[n[z],n[i]]=[n[i],n[z]];return [n,m('slide',i)]}),b=>b.join(''));
 case 'guards':return [[1,7,8,14],[2,4,11,13]].find(p=>p.every(i=>!g.blocked?.includes(i))).map(i=>m('place',i));
 case 'pipes':{const p=[];for(let i=0;i<9;i++){let n=g.board[i];for(let j=0;j<4&&n!==g.solution[i];j++){p.push(m('rotate',i));n=rotatePipe(n);}}return p;}
 }
 throw Error('No solution for '+g.kind);
}
export function winField(s,act,at,rng=()=>0){
 let before,action,rounds=0;while(s.arcade.active?.status==='playing'){
  if(rounds++>=3)throw Error('Too many rounds');
  const g=s.arcade.active;
  for(const input of solveMoves(g)){before=s;action={type:'gamePlay',id:g.id,input};s=act(s,action,at,rng);if(s.arcade.active.id!==g.id||s.arcade.active.status!=='playing')break;}
  if(s.arcade.active.id===g.id&&s.arcade.active.status==='playing')throw Error('Puzzle not finished '+g.kind);
 }
 if(s.arcade.active.status!=='won')throw Error('Puzzle lost');
 return {s,before,action};
}
