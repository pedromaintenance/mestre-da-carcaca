import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,act,validate,stats,level,capacity,busy,regionOpen} from '../src/engine.js';
const zero=()=>0;
function beat(s,id='rato'){s=act(s,{type:'startBattle',id,ids:[]},1000,zero);while(s.battle)s=act(s,{type:'strike',move:'spell'},1000,zero);return s;}
test('fresh valid; first victory, reanimation 1 diamond, no repeated corpse',()=>{let s=beat(fresh(1000));assert.ok(validate(s));assert.equal(s.wins.vandar,1);assert.equal(s.gold,105);assert.equal(s.corpses.length,1);let id=s.corpses[0].id;s=act(s,{type:'raise',id},1000,zero);assert.equal(s.diamonds,0);assert.equal(s.units.length,1);assert.throws(()=>act(s,{type:'raise',id}));});
test('mission progresses offline; claim only once; unit busy',()=>{let s=beat(fresh(1000));s=act(s,{type:'raise',id:s.corpses[0].id},1000,zero);let id=s.units[0].id;s=act(s,{type:'mission',id:'ronda',ids:[id]},1000,zero);let mid=s.missions[0].id;assert.ok(busy(s,id));assert.throws(()=>act(s,{type:'claim',id:mid},59999));assert.throws(()=>act(s,{type:'startBattle',id:'rato',ids:[id]},1000));s=act(s,{type:'claim',id:mid},61000,zero);assert.ok(!busy(s,id));assert.throws(()=>act(s,{type:'claim',id:mid},62000));});
test('unlock region after 3 victories',()=>{let s=fresh(1000);assert.equal(regionOpen(s,'eldroth'),false);for(let i=0;i<3;i++)s=beat(s);assert.equal(regionOpen(s,'eldroth'),true);s=act(s,{type:'travel',id:'eldroth'},1000);assert.equal(s.region,'eldroth');});
test('economy and avatar growth',()=>{let s=fresh(1000);assert.throws(()=>act(s,{type:'buyDiamond'}));s=beat(s);s=act(s,{type:'buyDiamond'},1000);assert.equal(s.gold,5);const base=stats(s).FOR;s.avatar.xp.FOR=10000;assert.ok(stats(s).FOR>base);assert.ok(capacity(s)>0);});
test('hero cannot play simultaneously in mission and combat',()=>{let s=fresh(1000);s=act(s,{type:'mission',id:'ronda',ids:['hero']},1000,zero);assert.throws(()=>act(s,{type:'startBattle',id:'rato',ids:[]},1000));});
