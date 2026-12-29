// Desenvolvimento regional: um investimento permanente por região, com teto fixo.
// O ganho só existe nas regiões conquistadas e não altera atributos do Avatar.
import {regions} from './data.js?v=0.2.10';
export const DOMAIN_MAX=3;
export const domainPaths=[
 {id:'coffer',icon:'🪙',name:'Cofre tributário',description:'Aumenta o ouro recebido no tributo diário.',effect:n=>'+'+(n*20)+'% ouro de tributo'},
 {id:'ossuary',icon:'🦴',name:'Ossuário regional',description:'Expande a recuperação de matéria óssea no tributo.',effect:n=>'+'+(n*2)+' ossos por tributo'},
 {id:'watch',icon:'⚑',name:'Posto de vigília',description:'Melhora a chance das expedições desta região.',effect:n=>'+'+(n*4)+' p.p. de chance regional'}
];
const region=id=>regions.find(r=>r.id===id);
export const isDomain=(s,id)=>!!region(id)&&(s.wins?.[id]||0)>=region(id).threshold;
export function domainState(s,id){
 const d=s.domains?.[id];
 if(!isDomain(s,id)||!d||!domainPaths.some(p=>p.id===d.path)||!Number.isInteger(d.level)||d.level<1||d.level>DOMAIN_MAX)return {path:null,level:0};
 return {path:d.path,level:d.level};
}
export function domainCost(s,id){
 const r=region(id);if(!r)return null;const n=domainState(s,id).level+1;
 if(n>DOMAIN_MAX)return null;
 return {gold:(180+40*r.rank)*n,bones:(6+2*r.rank)*n};
}
export function tributeYield(s,id){
 const r=region(id);if(!r)return {gold:0,bones:0};
 const d=domainState(s,id),base=30+r.rank*15;
 return {gold:Math.round(base*(1+(d.path==='coffer'?.20*d.level:0))),bones:2+r.rank+(d.path==='ossuary'?2*d.level:0)};
}
export function domainChanceBonus(s,id){const d=domainState(s,id);return d.path==='watch'?d.level*.04:0;}
export const domainDeveloped=s=>regions.filter(r=>domainState(s,r.id).level>0).length;
