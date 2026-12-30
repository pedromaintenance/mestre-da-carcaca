// Experiência profissional independente dos atributos e do nível de combate.
// Este módulo não depende do motor nem do catálogo, evitando ciclos de importação.
export const professions=[
 {id:'gather',icon:'⛏',name:'Coletor',activity:'Coleta',desc:'Recuperação de materiais em expedições.'},
 {id:'scout',icon:'🧭',name:'Batedor',activity:'Reconhecimento',desc:'Mapeamento de localidades e escolta de rotas.'},
 {id:'scholar',icon:'📚',name:'Investigador',activity:'Investigação',desc:'Pesquisas, pistas e relíquias.'},
 {id:'producer',icon:'⚒',name:'Artífice',activity:'Produção',desc:'Produção nos assentamentos e trabalhos de manutenção.'},
 {id:'steward',icon:'📜',name:'Intendente',activity:'Administração',desc:'Logística, apoio, negociação e contratos.'},
 {id:'guard',icon:'🛡',name:'Sentinela',activity:'Defesa',desc:'Patrulhas, defesa de assentamentos e guarnições.'},
 {id:'raider',icon:'⚔',name:'Caçador',activity:'Incursões',desc:'Caçadas, incursões e assaltos temporizados.'}
];
export const professionById=id=>professions.find(p=>p.id===id);
const natural=n=>Number.isSafeInteger(n)&&n>=0;
const object=o=>o&&typeof o==='object'&&!Array.isArray(o);
export const professionXP=(u,id)=>natural(u?.professions?.[id])?u.professions[id]:0;
// Rank 0 = inexperiente; primeiro nível em 50 XP, sem limite artificial de experiência.
export const professionLevel=(u,id)=>Math.floor(Math.sqrt(professionXP(u,id)/50));
export function professionProgress(u,id){
 const xp=professionXP(u,id),level=professionLevel(u,id),start=50*level**2,next=50*(level+1)**2,bonus=.35*level/(level+4);
 return {xp,level,start,next,earned:xp-start,needed:next-start,bonus};
}
export const professionMultiplier=(u,id)=>1+(id?professionProgress(u,id).bonus:0);
export const professionPercent=(u,id)=>Math.round(professionProgress(u,id).bonus*1000)/10;
export function careerRankings(u){
 return professions.map(p=>({...p,...professionProgress(u,p.id)})).sort((a,b)=>b.xp-a.xp||a.id.localeCompare(b.id));
}
export const mainProfession=u=>careerRankings(u).find(p=>p.xp>0)||null;
export function awardProfession(u,id,xp){
 if(!u||!professionById(id)||!natural(xp)||xp<=0)return 0;
 const old=professionXP(u,id);u.professions??={};
 u.professions[id]=Math.min(Number.MAX_SAFE_INTEGER,old+xp);
 return u.professions[id]-old;
}
export function mergeProfessions(target,donor){for(const p of professions)awardProfession(target,p.id,professionXP(donor,p.id));}
const overrides={
 'Organizar turnos de produção':'producer','Reforçar as barricadas':'producer','Preparar sinos de alarme':'producer','Inspecionar as comportas':'producer',
 'Limpar passagens soterradas':'producer','Preparar o posto de cura':'producer','Transportar urnas lacradas':'steward',
 'Inspecionar a guarnição':'guard','Impedir saqueadores':'guard','Proteger a rota de tributos':'guard','Fiscalizar o domínio':'steward',
 'Ronda do ossuário':'guard','Vigiar a passagem':'guard','Repor estoque de construção':'gather',
 'ronda':'guard','ossos':'gather','rastro':'scout','ruinas':'scholar','posto':'raider','rio':'scout','carregar':'producer','horta':'gather','lenha':'gather','pedras':'gather'
};
export function missionProfession(m){
 if(!m)return null;
 if(m.quarry)return 'raider';
 if(overrides[m.job||m.name])return overrides[m.job||m.name];
 if(!m.generated&&overrides[m.id])return overrides[m.id];
 return ({'Coleta':'gather','Reconhecimento':'scout','Investigação':'scholar','Apoio':'steward','Contrato':'steward','Caçada':'raider','Incursão':'raider','Domínio':m.domain?'steward':'guard','Geral':m.attr==='INT'?'scholar':m.attr==='CAR'?'steward':m.material?'gather':'producer'})[m.kind]||'steward';
}
// Tempo nominal da tarefa, não tempo até recolher: atrasar a coleta não cria experiência.
// Fracassos ainda ensinam pouco; resultados excepcionais rendem mais.
export function missionCareerXP(m,result){
 const factor=({excepcional:1.25,sucesso:1,parcial:.45,fracasso:.2})[result]||0;
 if(!m||!factor||!Number.isFinite(m.duration)||m.duration<=0)return 0;
 return Math.max(1,Math.round((m.duration/60)*.20*(1+.12*((m.tier||1)-1))*factor));
}
export function creditMissionCareers(s,order,m){
 const id=professionById(order.profession)?.id||missionProfession(m),xp=missionCareerXP(m,order.result);
 if(!id||!xp)return;
 const participants=new Set(order.unitIds||[]);
 for(const u of s.units)if(participants.has(u.id))awardProfession(u,id,xp);
}
export function migrateProfessions(s,missionDefinitions){
 for(const u of s.units)if(u.professions!==undefined){
  u.professions=Object.fromEntries(professions.filter(p=>professionXP(u,p.id)>0).map(p=>[p.id,professionXP(u,p.id)]));
  if(!Object.keys(u.professions).length)delete u.professions;
 }
 if(s.progress.professionVersion===1)return;
 const defs=new Map(missionDefinitions.map(m=>[m.id,m]));
 // Só recupera missões efetivamente recolhidas que ainda constam no histórico limitado.
 // Não inventa serviço anterior, duração de lotações ou XP de servos já consumidos.
 for(const x of s.missions)if(x.claimed)creditMissionCareers(s,x,x.offer||defs.get(x.template));
 s.progress.professionVersion=1;
}
export function validProfessions(s){
 return (s.progress?.professionVersion===undefined||s.progress.professionVersion===1)&&s.units.every(u=>u.professions===undefined||object(u.professions)&&Object.entries(u.professions).every(([id,xp])=>!!professionById(id)&&natural(xp)))&&s.missions.every(x=>x.profession===undefined||!!professionById(x.profession));
}
export function careerMetrics(s){
 const values=Object.fromEntries(professions.map(p=>['profession:'+p.id,0]));
 let specialists=0,versatile=0,totalXP=0,maximum=0;
 for(const u of s.units){
  let learned=0;
  for(const p of professions){
   const xp=professionXP(u,p.id),level=professionLevel(u,p.id);
   if(level>0)learned++;values['profession:'+p.id]=Math.max(values['profession:'+p.id],level);maximum=Math.max(maximum,level);
   totalXP=Math.min(Number.MAX_SAFE_INTEGER,totalXP+xp);
  }
  if(learned>0)specialists++;if(learned>=2)versatile++;
 }
 return {...values,careerSpecialists:specialists,careerVersatile:versatile,careerVariety:professions.filter(p=>values['profession:'+p.id]>0).length,careerXP:totalXP,careerLevel:maximum};
}
