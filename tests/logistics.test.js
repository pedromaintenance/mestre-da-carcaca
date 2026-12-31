import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,act,busy,validate,migrate,regionOpen} from '../src/engine.js';
import {CENTRAL,stock,convoyQuote,marketQuote,availableBudget,automationDue} from '../src/logistics.js';
import {recipeById,orderEnd,recipeBudget} from '../src/industry.js';
import {localities} from '../src/exploration-data.js';
import {siteResource,settlement} from '../src/territory.js';
import {rewardSummary} from '../src/rewards.js';
import {chronicleMetrics} from '../src/chronicle.js';
const at=Date.UTC(2026,11,30,12),site=localities.find(x=>x.region==='vandar').id,site2=localities.find(x=>x.region==='grama').id;
const unit=id=>({id,species:'humano-salteador',xp:0});
function game(){const s=fresh(at);s.units=[unit('a'),unit('b'),unit('c')];s.gold=5000;s.legacyAccess.push('vandar');s.resources.wood=100;s.resources.stone=100;s.resources.herbs=100;for(const id of [site,site2]){const d=settlement(s,id);d.owned=true;d.nextRaid=at+12*3600000;s.settlements[id]=d;}return s;}
test('old snapshots migrate without stock, convoy, rule or gold invention',()=>{const s=game();delete s.logistics;assert.ok(validate(s));const gold=s.gold;migrate(s);assert.equal(s.gold,gold);assert.equal(stock(s,site,'r:stone'),0);assert.equal(s.logistics.budget,0);assert.ok(validate(s));});
test('dispatch reserves physical stock, prevents double use, delivers exactly once to local depot and survives offline',()=>{
 let s=game(),a={type:'logisticsSend',from:CENTRAL,to:site,key:'wood',count:20,ids:['a']};const q=convoyQuote(s,a.from,a.to,a.key,a.count,a.ids),old=stock(s,site,'wood'),g=s.gold;
 s=act(s,a,at,()=>.99);const [id,c]=Object.entries(s.logistics.convoys)[0];assert.equal(s.gold,g-q.cost);assert.equal(s.resources.wood,80);assert.equal(stock(s,site,'wood'),old);assert.ok(busy(s,'a'));assert.ok(validate(s));assert.throws(()=>act(s,a,at));assert.throws(()=>act(s,{type:'logisticsClaim',id},at));const before=s;
 s=act(s,{type:'logisticsClaim',id},c.end);assert.equal(stock(s,site,'wood'),old+20);assert.equal(s.logistics.arrived,1);assert.equal(s.logistics.delivered,20);assert.ok(!busy(s,'a'));assert.ok(validate(s));assert.throws(()=>act(s,{type:'logisticsClaim',id},c.end));assert.ok(rewardSummary(before,s,{type:'logisticsClaim',id}).items.some(x=>x.key==='cargo:wood'&&x.amount===20));assert.equal(chronicleMetrics(s).cargoDelivered,20);
});
test('convoy loss fixed on dispatch; more escorts reduce risk; batch delivery collects all without double credits',()=>{
 let s=game(),quote=ids=>convoyQuote(s,CENTRAL,site,'wood',20,ids);assert.ok(quote(['a','b']).risk<quote([]).risk);const a={type:'logisticsSend',from:CENTRAL,to:site,key:'wood',count:20,ids:['a']};s=act(s,a,at,()=>0);s=act(s,{...a,ids:['b']},at,()=>1);let before=stock(s,site,'wood');const end=Math.max(...Object.values(s.logistics.convoys).map(c=>c.end));s=act(s,{type:'logisticsClaimAll'},end,()=>1);assert.equal(stock(s,site,'wood'),before+35);assert.equal(s.logistics.ambushes,1);assert.equal(s.logistics.arrived,2);assert.ok(s.units[0].wounds>0);assert.ok(validate(s));
});
test('trade is local, daily limited, bid below ask across all sites, reload cannot replenish quota',()=>{
 let s=game(),a={type:'logisticsTrade',id:site,key:'stone',count:30,side:'buy'},q=marketQuote(s,site,'stone',at),old=stock(s,site,'stone'),g=s.gold;s=act(s,a,at);assert.equal(stock(s,site,'stone'),old+30);assert.equal(s.gold,g-30*q.buy);assert.equal(marketQuote(s,site,'stone',at).left,10);assert.throws(()=>act(s,a,at));s=act(s,{...a,count:10,side:'sell'},at);assert.equal(marketQuote(s,site,'stone',at).left,0);assert.equal(s.logistics.traded,40);assert.ok(marketQuote(s,site2,'stone',at).sell<q.buy);assert.ok(validate(s));assert.equal(marketQuote(s,site,'stone',at+86400000).left,40);
});
test('local refinery uses its own vault and stores its output locally; caravan transfers refined material',()=>{
 let s=game();s.settlements[site].stock.stone=30;s=act(s,{type:'industryBuild',id:site},at);const r=recipeById('refine:stone');assert.equal(recipeBudget(s,r,site),10);const old=s.resources.stone;
 s=act(s,{type:'industryStart',id:site,recipe:r.id,actor:'a',count:4,auto:false,local:true},at);assert.equal(s.resources.stone,old);assert.equal(stock(s,site,'stone'),18);const end=orderEnd(s.industry.orders[site]),before=s;
 s=act(s,{type:'industryClaim',id:site},end);assert.equal(stock(s,site,'r:stone'),4);assert.equal(s.industry.refined.stone,0);assert.ok(rewardSummary(before,s,{type:'industryClaim',id:site}).items.some(x=>x.key==='refined:stone'&&x.amount===4));
 s=act(s,{type:'logisticsSend',from:site,to:CENTRAL,key:'r:stone',count:4,ids:['a']},end,()=>1);const [id,c]=Object.entries(s.logistics.convoys)[0];assert.equal(stock(s,site,'r:stone'),0);s=act(s,{type:'logisticsClaim',id},c.end);assert.equal(s.industry.refined.stone,4);assert.ok(validate(s));
});
test('recurring orders respect shared daily limit and minimum balance; offline catch-up never backdates orders',()=>{
 let s=game();s=act(s,{type:'industryBuild',id:site},at);s=act(s,{type:'logisticsBudget',budget:6,reserve:100},at);
 s=act(s,{type:'industryStart',id:site,recipe:'refine:stone',actor:'a',count:2,auto:true,repeat:true},at);const end=orderEnd(s.industry.orders[site]),g=s.gold;
 s=act(s,{type:'worldTick'},end);assert.equal(s.gold,g-6);assert.equal(s.logistics.spent,6);assert.equal(s.logistics.autoOrders,1);assert.equal(s.industry.refined.stone,2);
 s=act(s,{type:'worldTick'},orderEnd(s.industry.orders[site]));assert.equal(s.logistics.autoOrders,1);assert.equal(s.industry.refined.stone,4);assert.equal(availableBudget(s,s.lastNow),0);assert.equal(Object.keys(s.industry.orders).length,0);
 const next=at+10*86400000;s=act(s,{type:'worldTick'},next);assert.equal(s.logistics.autoOrders,2);assert.equal(s.industry.orders[site].start,next);assert.equal(s.logistics.spent,6);assert.ok(validate(s));
 s=act(s,{type:'logisticsBudget',budget:100,reserve:s.gold},next);s=act(s,{type:'worldTick'},orderEnd(s.industry.orders[site]));assert.equal(s.logistics.autoOrders,2);assert.ok(!automationDue(s,s.lastNow,{busy:id=>busy(s,id),regionOpen}));
 s=act(s,{type:'logisticsStop',id:site},s.lastNow);assert.equal(Object.keys(s.logistics.rules).length,0);
});
test('invalid endpoints, quantities and overlapping escorts are rejected atomically',()=>{
 const s=game(),a={type:'logisticsSend',from:CENTRAL,to:site,key:'wood',count:1,ids:['a']};
 for(const b of [{to:'unknown'},{to:CENTRAL},{count:0},{count:101},{key:'gold'},{ids:['hero']},{ids:['a','a']}])assert.throws(()=>act(s,{...a,...b},at));
 assert.equal(s.resources.wood,100);assert.equal(Object.keys(s.logistics.convoys).length,0);
 let t=act(s,a,at,()=>1);t.logistics.convoys.c999={...Object.values(t.logistics.convoys)[0]};assert.ok(!validate(t));
});
