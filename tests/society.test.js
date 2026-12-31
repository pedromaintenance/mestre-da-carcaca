import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,act,validate,migrate} from '../src/engine.js';
import {population,worldPopulation,resident} from '../src/society.js';
import {localities} from '../src/exploration-data.js';
import {settlement,siteResource} from '../src/territory.js';
import {stock} from '../src/logistics.js';
const at=Date.UTC(2026,11,30,12),H=3600000,site=localities.find(x=>x.region==='grama').id,mat=siteResource(site);
function game(){const s=fresh(at);s.gold=5000;s.resources.wood=100;s.resources.stone=100;const d=settlement(s,site);d.owned=true;d.nextRaid=at+100*H;d.stock.gold=250;d.stock[mat]=95;s.settlements[site]=d;return s;}
test('thousands of residents have stable identities, varied symmetric encounters and shared locations',()=>{
 assert.ok(worldPopulation()>5000);
 const ids=new Set();
 for(const loc of localities)for(let i=0;i<population(loc.id);i++){const r=resident(loc.id,i,123),p=resident(loc.id,r.partner,123);assert.equal(p.partner,i);assert.equal(p.activity,r.activity);assert.equal(p.anchor,r.anchor);assert.notEqual(p.id,r.id);assert.equal(resident(loc.id,i,124).id,r.id);ids.add(r.id);}
 assert.equal(ids.size,worldPopulation());assert.equal(new Set(Array.from({length:12},(_,i)=>resident(site,0,i).partner)).size,12);
});
test('world ticks count encounters once, cap offline history and migrate older saves',()=>{
 let s=game();delete s.society;assert.ok(validate(s));migrate(s);assert.equal(s.society.interactions,0);s=act(s,{type:'worldTick'},at+H);assert.equal(s.society.interactions,worldPopulation()/2);s=act(s,{type:'worldTick'},at+H);assert.equal(s.society.hours,1);s=act(s,{type:'worldTick'},at+200*H);assert.equal(s.society.hours,73);assert.ok(validate(s));
});
test('investment runs settlement production, local market and autonomous workshop without spending central gold',()=>{
 let s=game();for(const building of ['labor','market','outpost','watch'])s=act(s,{type:'societyBuild',id:site,building},at);s=act(s,{type:'industryBuild',id:site},at);const g=s.gold;
 s=act(s,{type:'worldTick'},at+H,()=>.99);assert.equal(s.gold,g);assert.ok(s.industry.orders[site]?.autonomous);assert.ok(s.society.sites[site].last.some(x=>x.includes('Feira vendeu')));assert.ok(Object.values(s.logistics.convoys).some(c=>c.route==='society:'+site));assert.ok(validate(s));
 s=act(s,{type:'societyPause',id:site},at+H);s=act(s,{type:'worldTick'},at+2*H,()=>.99);assert.equal(s.gold,g);assert.ok(!s.industry.orders[site]);assert.ok(stock(s,site,'r:'+mat)>0);assert.ok(s.society.sites[site].paused);assert.ok(validate(s));assert.throws(()=>act(s,{type:'societyBuild',id:site,building:'labor'},at+2*H));
});
