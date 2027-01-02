import {ATTR,regions,missions,quests} from '../src/data.js?v=0.8.4';
import {localities,microEvents,eventRewardLabels} from '../src/exploration-data.js?v=0.8.4';
import {eventChallenge,eventPayout} from '../src/exploration.js?v=0.8.4';
import {games} from '../src/minigames.js?v=0.8.4';
import {chronicleCategories} from '../src/objective-catalog.js?v=0.8.4';
import {missionProfession,professionById} from '../src/professions.js?v=0.8.4';
import {normalize} from './atlas-data.js';
export {ATTR,regions};
export function almanac(){
 const sites=new Map(localities.map(s=>[s.id,s])),categories=new Map(chronicleCategories.map(c=>[c.id,c.name]));
 return {
 events:microEvents.map(e=>({...e,name:e.title,description:e.scene,category:'Microevento',siteName:sites.get(e.site)?.name,attrs:[...new Set(e.options.flatMap(o=>o.attrs))],options:e.options.map(o=>({...o,rewardName:eventRewardLabels[o.reward]||o.reward,challenge:eventChallenge({},e,o,Object.fromEntries(ATTR.map(k=>[k,10]))).game.name,payout:eventPayout(e,o,true),revisitPayout:eventPayout(e,o,true,true)}))})),
 missions:missions.map(m=>({...m,category:m.kind,attrs:[m.attr,m.secondary].filter(Boolean),profession:professionById(missionProfession(m))?.name})),
 games:games.map(g=>({...g,description:g.desc,category:'Minigame',attrs:[g.attr]})),
 quests:quests.map(q=>({...q,description:q.desc,category:categories.get(q.category)||q.category,attrs:[]}))
 };
}
export function filterAlmanac(rows,{query='',region='',attr='',category=''}={}){
 const q=normalize(query).trim();return rows.filter(r=>(!region||(region==='global'?!r.region:r.region===region))&&(!attr||r.attrs.includes(attr))&&(!category||r.category===category)&&(!q||normalize([r.id,r.name,r.description,r.category,r.siteName,r.profession,r.metric,...r.attrs,...(r.options||[]).flatMap(o=>[o.label,o.success,o.rewardName])].join(' ')).includes(q)));
}
export function coverage(rows){return {regions:regions.map(r=>({name:r.name,count:rows.filter(x=>x.region===r.id).length})),global:rows.filter(x=>!x.region).length,attrs:ATTR.map(k=>({name:k,count:rows.filter(x=>x.attrs.includes(k)).length}))};}
