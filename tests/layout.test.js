import test from 'node:test';
import assert from 'node:assert/strict';
import {gridLayout} from '../src/layout.js';
const keys=['map','domains','army:units','army:collection','missionBoard','activeMissions','encounters:crypt','games','quests','history','build'];
test('compact scroll grids increase density on wide screens',()=>{
 for(const key of keys){
  const mobile=gridLayout(key,344),wide=gridLayout(key,1340);
  for(const l of [mobile,wide,gridLayout(key,280)])assert.ok(l.cols>=1);
  assert.ok(wide.cols>mobile.cols,key);
 }
});
test('portrait cards stay readable; timers and history use full width on phones',()=>{
 assert.equal(gridLayout('missionBoard',360).cols,2);
 assert.equal(gridLayout('activeMissions',360).cols,1);
 assert.equal(gridLayout('history',360).cols,1);
 assert.equal(gridLayout('army:units',1200).cols,7);
});
test('viewport height does not truncate or change the catalog grid',()=>{
 for(const key of keys)assert.deepEqual(gridLayout(key,360,240),gridLayout(key,360,800));
});
