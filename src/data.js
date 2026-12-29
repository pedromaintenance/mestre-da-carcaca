export const ATTR=['FOR','DES','CON','INT','SAB','CAR'];
export const creatures=[
['lobo','Lobo de Eldroth','🐺',25,7,40,1,[7,12,7,2,8,2]],
['corvo','Corvo de Ossos','🐦‍⬛',20,5,32,1,[3,14,4,4,10,3]],
['rato','Rato de Cripta','🐀',16,4,25,1,[4,11,5,2,7,1]],
['esqueleto','Sentinela Óssea','💀',34,8,55,2,[11,6,12,2,3,2]],
['aranha','Aranha Cadavérica','🕷️',39,9,65,2,[8,15,9,3,8,2]],
['javali','Javali Corrompido','🐗',45,10,75,2,[15,7,13,2,5,2]],
['cultista','Cultista Errante','🕯️',48,11,90,3,[7,9,9,14,11,10]],
['sapo','Sapo do Sangue','🐸',52,12,100,3,[11,9,15,4,8,3]],
['caranguejo','Caranguejo Abissal','🦀',64,13,120,3,[17,7,19,3,5,2]],
['ogro','Ogro de Vandar','👹',80,16,155,4,[25,5,21,3,5,4]],
['espectro','Espectro do Rio','👻',70,18,170,4,[6,15,13,20,17,8]],
['serpente','Serpente de Osso','🐍',90,20,210,5,[20,20,18,9,12,5]],
['golem','Golem de Vértebra','🗿',125,24,300,6,[32,3,35,10,8,2]],
['abissal','Arauto do Mar de Sangue','🦑',145,27,360,7,[23,17,28,25,20,12]],
['draco','Draco Sepulcral','🐉',190,32,500,9,[38,24,34,22,24,16]]
].map(([id,name,icon,hp,attack,gold,cost,stats])=>({id,name,icon,hp,attack,gold,cost,stats:Object.fromEntries(ATTR.map((k,i)=>[k,stats[i]]))}));
export const regions=[
{id:'vandar',name:'Ruínas de Vandar',desc:'Criptas quebradas e sentinelas sem senhor.',enemies:['rato','corvo','esqueleto','ogro','golem'],threshold:3},
{id:'eldroth',name:'Eldroth',desc:'A floresta observa os passos do necromante.',enemies:['lobo','aranha','javali','cultista','serpente'],threshold:5},
{id:'rio',name:'Rio Ancestral',desc:'Margens onde os afogados ainda sussurram.',enemies:['sapo','espectro','caranguejo','abissal','draco'],threshold:7}
];
export const missions=[
{id:'ronda',name:'Ronda das criptas',duration:60,attr:'SAB',secondary:'DES',difficulty:12,gold:25,xp:12},
{id:'ossos',name:'Escavar ossos de Golzdov',duration:900,attr:'FOR',secondary:'CON',difficulty:17,gold:80,xp:25},
{id:'rastro',name:'Rastrear criatura',duration:1800,attr:'DES',secondary:'SAB',difficulty:20,gold:130,xp:35},
{id:'ruinas',name:'Investigar ruínas',duration:7200,attr:'INT',secondary:'SAB',difficulty:25,gold:260,xp:65},
{id:'posto',name:'Sabotar posto feérico',duration:14400,attr:'CAR',secondary:'DES',difficulty:32,gold:420,xp:100},
{id:'rio',name:'Expedição ao Rio Ancestral',duration:28800,attr:'CON',secondary:'FOR',difficulty:40,gold:700,xp:150}
];
export const CONFIG={diamondPrice:100,syncMinutes:60,missionSlots:2,partyLimit:3};
