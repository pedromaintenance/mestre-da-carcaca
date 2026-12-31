// Progresso permanente, sem expor a ficha de uma espécie ainda desconhecida.
// A migração recupera apenas fatos comprovados pelo save, não inventa encontros.
import {creatures,regions} from './data.js?v=0.8.1';
export const collectionStates=['unknown','seen','defeated','raised'];
export const collectionLabels={unknown:'Desconhecida',seen:'Avistada',defeated:'Derrotada',raised:'Reanimada'};
export function migrateCollection(s){
 const p=s.progress;p.seenSpecies??={};p.raisedSpecies??={};
 for(const id of Object.keys(p.defeated||{}))if(p.defeated[id]>0)p.seenSpecies[id]=true;
 if(s.battle?.species)p.seenSpecies[s.battle.species]=true;
 for(const c of s.corpses||[])p.seenSpecies[c.species]=true;
 const known={};for(const u of s.units||[]){p.seenSpecies[u.species]=true;known[u.species]=(known[u.species]||0)+1;if(typeof u.favorite!=='boolean')u.favorite=false;}
 for(const [id,n] of Object.entries(known))p.raisedSpecies[id]=Math.max(p.raisedSpecies[id]||0,n);
 for(const id of Object.keys(p.raisedSpecies))if(p.raisedSpecies[id]>0)p.seenSpecies[id]=true;
}
export function speciesState(s,id){
 const p=s.progress||{};
 if((p.raisedSpecies?.[id]||0)>0||s.units.some(u=>u.species===id))return 'raised';
 if((p.defeated?.[id]||0)>0||s.corpses.some(c=>c.species===id))return 'defeated';
 if(p.seenSpecies?.[id]||s.battle?.species===id)return 'seen';
 return 'unknown';
}
export function collectionStats(s){
 const total={unknown:0,seen:0,defeated:0,raised:0};
 for(const c of creatures)total[speciesState(s,c.id)]++;
 return {...total,discovered:creatures.length-total.unknown,conquered:total.defeated+total.raised,total:creatures.length};
}
export const habitatOf=id=>regions.find(r=>r.enemies.includes(id));
export const servantLevel=u=>1+Math.floor(Math.sqrt(u.xp/180));
export function servantProgress(u){const lv=servantLevel(u),min=(lv-1)**2*180,max=lv**2*180;return {level:lv,earned:u.xp-min,needed:max-min,next:max};}
