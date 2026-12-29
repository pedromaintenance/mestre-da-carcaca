// Treino é consumo de recursos e ocupa o servo; não gera ouro, diamantes
// nem XP do necromante. Os ganhos usam a mesma curva de XP dos servos.
export const programs=[
 {id:'exercise',icon:'⚔',name:'Exercício de combate',attr:'FOR',secondary:'CON',duration:15*60,gold:40,bones:1,xp:20,description:'Prática de ataque e resistência.'},
 {id:'discipline',icon:'◈',name:'Disciplina da legião',attr:'DES',secondary:'SAB',duration:60*60,gold:110,bones:3,xp:60,description:'Precisão, coordenação e vigilância.'},
 {id:'vigil',icon:'☾',name:'Vigília arcana',attr:'INT',secondary:'CAR',duration:4*60*60,gold:280,bones:8,xp:150,description:'Longa meditação e vínculo necromântico.'}
];
export const trainingSlots=s=>1+Math.floor((s.upgrades?.cripta||0)/2);
export const trainingFor=(s,id)=>(s.training||[]).find(x=>x.unitId===id);
export const trainingXP=(program,attrs)=>program.xp+Math.floor(program.xp*Math.max(0,Math.min(.25,(attrs[program.attr]*.7+attrs[program.secondary]*.3)/100)));
export function validTraining(s){
 if(s.training===undefined)return true; // schema 1 anterior
 if(!Array.isArray(s.training)||s.training.length>3)return false;
 const ids=new Set(),units=new Set();
 for(const t of s.training){
  const p=programs.find(x=>x.id===t?.program);
  if(!p||typeof t.id!=='string'||ids.has(t.id)||units.has(t.unitId)||!s.units.some(u=>u.id===t.unitId)||!Number.isFinite(t.start)||!Number.isFinite(t.end)||t.end!==t.start+p.duration*1000||!Number.isInteger(t.xp)||t.xp<p.xp||t.xp>Math.floor(p.xp*1.25))return false;
  ids.add(t.id);units.add(t.unitId);
 }
 return true;
}
