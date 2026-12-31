import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,act,busy,validate,migrate,regionOpen} from '../src/engine.js';
import {recipeById,recipes,industryById,orderReady,orderEnd,recipeTime,recipeBudget,industryDue,craftXP,craftRank,artisanCandidates,workshopCost} from '../src/industry.js';
import {localities} from '../src/exploration-data.js';
import {siteResource,settlement} from '../src/territory.js';
import {professionXP} from '../src/professions.js';
import {rewardSummary} from '../src/rewards.js';
const at=Date.UTC(2026,11,30),unit=id=>({id,species:'humano-salteador',xp:0});
const siteFor=f=>localities.find(x=>siteResource(x.id)===f).id;
const own=(s,id)=>{const d=settlement(s,id);d.owned=true;d.nextRaid=at+12*3600000;s.settlements[id]=d;};
function game(){const s=fresh(at);s.units=[unit('a'),unit('b'),unit('c')];s.gold=5000;s.playerId='sandbox';Object.keys(s.resources).forEach(k=>s.resources[k]=100);return s;}
test('five refinery outputs and 15 equipment recipes; old saves migrate with no invented materials',()=>{
 assert.equal(recipes.length,20);const s=fresh(at);delete s.industry;assert.ok(validate(s));migrate(s);assert.deepEqual(Object.values(s.industry.refined),[0,0,0,0,0]);assert.ok(validate(s));
});
test('workshop consumes exact construction resources, reserves a finite lot with partial output, no duplicates or assignment overlap',()=>{
 let s=game(),id=siteFor('herbs');assert.throws(()=>act(s,{type:'industryBuild',id},at));own(s,id);const before=s;s=act(s,{type:'industryBuild',id},at);
 assert.equal(before.gold-s.gold,workshopCost.gold);assert.throws(()=>act(s,{type:'industryBuild',id},at));
 const r=recipeById('refine:herbs');const a={type:'industryStart',id,recipe:r.id,count:5,actor:'a',auto:false};assert.throws(()=>act(s,{...a,recipe:'refine:wood'},at));assert.throws(()=>act(s,{...a,count:1000},at));
 const g=s.gold,raw=s.resources.herbs;s=act(s,a,at);const o=s.industry.orders[id];assert.equal(s.gold,g-r.gold*5);assert.equal(s.resources.herbs,raw-15);assert.ok(busy(s,'a'));assert.throws(()=>act(s,{type:'mission',id:'carregar',ids:['a']},at));
 assert.throws(()=>act(s,{type:'industryClaim',id},at+o.unitMs-1));s=act(s,{type:'industryClaim',id},at+2*o.unitMs);assert.equal(s.industry.refined.herbs,2);assert.equal(orderReady(s.industry.orders[id],at+2*o.unitMs),0);assert.ok(busy(s,'a'));
 assert.throws(()=>act(s,{type:'industryClaim',id},at+2*o.unitMs));const prior=s;s=act(s,{type:'industryCollectAll'},orderEnd(o));assert.equal(s.industry.refined.herbs,5);assert.ok(!busy(s,'a'));assert.equal(s.industry.produced,5);assert.equal(craftXP(s.units[0],'herbs'),10);assert.equal(professionXP(s.units[0],'producer'),10);assert.ok(rewardSummary(prior,s,{type:'industryCollectAll'}).items.some(i=>i.key==='refined:herbs'&&i.amount===3));assert.ok(validate(s));
});
test('automatic finite lot resumes offline with no extra debit and supplies a different workshop through the central warehouse',()=>{
 let s=game(),herbs=siteFor('herbs'),wood=siteFor('wood');own(s,herbs);own(s,wood);s=act(s,{type:'industryBuild',id:herbs},at);s=act(s,{type:'industryBuild',id:wood},at);
 s=act(s,{type:'industryStart',id:herbs,recipe:'refine:herbs',actor:'a',count:4,auto:true},at);
 s=act(s,{type:'industryStart',id:wood,recipe:'refine:wood',actor:'b',count:4,auto:true},at);
 const end=Math.max(...Object.values(s.industry.orders).map(orderEnd)),gold=s.gold;assert.ok(industryDue(s,end));s=act(s,{type:'worldTick'},end);assert.equal(s.gold,gold);assert.equal(s.industry.refined.herbs,4);assert.equal(s.industry.refined.wood,4);assert.equal(Object.keys(s.industry.orders).length,0);
 s=act(s,{type:'worldTick'},end);assert.equal(s.industry.refined.herbs,4);const r=recipeById('craft:ward'),max=recipeBudget(s,r);assert.ok(max>=1);s=act(s,{type:'industryStart',id:herbs,recipe:r.id,actor:'a',count:1,auto:false},end);
 const o=s.industry.orders[herbs];assert.equal(s.industry.refined.wood,3);assert.equal(s.industry.refined.herbs,2);s=act(s,{type:'industryClaim',id:herbs},orderEnd(o));assert.equal(s.inventory.ward,1);assert.equal(s.industry.crafted,1);assert.ok(validate(s));
});
test('specialization improves duration only, fusion preserves experience; reserved orders cannot fuse or train',()=>{
 let s=game(),id=siteFor('herbs');own(s,id);s=act(s,{type:'industryBuild',id},at);const r=recipeById('refine:herbs'),initial=recipeTime(s,id,r,'a');s.units[1].craftXP={herbs:5000};s.units[1].professions={producer:1250};
 assert.ok(recipeTime(s,id,r,'b')<initial);assert.equal(artisanCandidates(s,id,r,i=>busy(s,i))[0].id,'b');
 s=act(s,{type:'industryStart',id,recipe:r.id,actor:'b',count:1,auto:false},at);s.bones=100;
 assert.throws(()=>act(s,{type:'ritual',ritual:'fusion',target:'a',donor:'b'},at));const o=s.industry.orders[id];s=act(s,{type:'industryClaim',id},orderEnd(o));s=act(s,{type:'ritual',ritual:'fusion',target:'a',donor:'b'},s.lastNow);assert.equal(craftXP(s.units[0],'herbs'),5002);assert.ok(validate(s));
});
