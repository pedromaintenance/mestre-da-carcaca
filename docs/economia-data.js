import {gear,gearSlots,resourceDefs} from '../src/balance.js?v=0.8.4';
import {upgrades} from '../src/data.js?v=0.8.4';
import {industries,recipes,workshopCost,maxLot} from '../src/industry.js?v=0.8.4';
import {improvements} from '../src/society.js?v=0.8.4';
import {defenseCost,warehouseCost} from '../src/territory.js?v=0.8.4';
import {domainPaths,DOMAIN_MAX} from '../src/domains.js?v=0.8.4';
import {programs} from '../src/training.js?v=0.8.4';
import {professions} from '../src/professions.js?v=0.8.4';
import {rituals} from '../src/rituals.js?v=0.8.4';
import {upgradeCost} from '../src/engine.js?v=0.8.4';
import {normalize} from './atlas-data.js';
export {maxLot};
export const materialNames=Object.fromEntries(resourceDefs.map(r=>[r.id,r.name]));
export const refinedNames=Object.fromEntries(industries.map(r=>[r.id,r.refined]));
export function scaleCost(cost,n){if(!Number.isInteger(n)||n<1||n>maxLot)throw Error('Quantidade inválida');return Object.fromEntries(Object.entries(cost).map(([k,v])=>[k,v*n]));}
export function economy(level=0){
 if(!Number.isInteger(level)||level<0||level>9)throw Error('Nível territorial inválido');
 const row=(category,x,extra={})=>({...x,...extra,category,id:category+':'+x.id});
 return [
 ...gear.map(x=>row('Arsenal',x,{description:gearSlots[x.slot]+' · tier '+x.tier,cost:{gold:x.gold,...x.materials},batch:true})),
 ...recipes.map(x=>row('Receitas',x,{description:industries.find(f=>f.id===x.family).name+' · '+x.minutes+' min/unidade (nominal)',cost:{gold:x.gold,...x.raw,...Object.fromEntries(Object.entries(x.refined).map(([k,v])=>['r:'+k,v]))},batch:true})),
 ...resourceDefs.map(x=>row('Recursos',x,{description:'Material bruto · '+refinedNames[x.id]})),
 ...industries.map(x=>row('Recursos',{...x,id:'refined:'+x.id,name:x.refined,icon:x.refinedIcon},{description:'Material refinado · '+x.name})),
 ...upgrades.map(x=>row('Cripta',x,{cost:upgradeCost({upgrades:{}},x),levels:Array.from({length:x.max},(_,i)=>upgradeCost({upgrades:{[x.id]:i}},x))})),
 ...improvements.map(x=>row('Assentamentos',x,{description:x.desc})),
 row('Assentamentos',{id:'workshop',name:'Oficina territorial',icon:'⚙',cost:workshopCost,description:'Especialidade definida pelo recurso local.'}),
 row('Assentamentos',{id:'defense',name:'Defesas',icon:'🛡',cost:defenseCost({defense:level}),description:'Próximo nível: '+(level+1)+' de 10.'}),
 row('Assentamentos',{id:'warehouse',name:'Armazém',icon:'▤',cost:warehouseCost({warehouse:level}),description:'Próximo nível: '+(level+1)+' de 10.'}),
 ...domainPaths.map(x=>row('Domínios',x,{description:x.description+' '+x.effect(DOMAIN_MAX)+' no nível máximo.'})),
 ...programs.map(x=>row('Treinamento',x,{cost:{gold:x.gold,bones:x.bones},description:x.description+' '+x.duration/60+' min · '+x.xp+' XP base · '+x.attr+'/'+x.secondary})),
 ...professions.map(x=>row('Profissões',x,{description:x.desc})),
 ...rituals.map(x=>row('Rituais',x,{description:x.desc+' Custo depende do participante e do estado.'}))
 ];
}
export function costLabel(k){return k.startsWith('r:')?refinedNames[k.slice(2)]||k:({gold:'Ouro',bone:'Ossos',bones:'Ossos'}[k]||materialNames[k]||k);}
export function filterEconomy(rows,{query='',category=''}={}){const q=normalize(query).trim();return rows.filter(x=>(!category||x.category===category)&&(!q||normalize([x.name,x.id,x.description,...Object.keys(x.cost||{}).map(costLabel),...Object.keys(x.bonus||{})].join(' ')).includes(q)));}
