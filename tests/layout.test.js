import test from 'node:test';
import assert from 'node:assert/strict';
import {gridLayout,fitPage} from '../src/layout.js';
const keys=['map','domains','army:units','army:collection','missionBoard','activeMissions','encounters:crypt','games','quests','history','build'];
test('compact layout always preserves complete rows and increases density on wide screens',()=>{
 for(const key of keys){
  const mobile=gridLayout(key,344,484),wide=gridLayout(key,1340,620);
  for(const l of [mobile,wide,gridLayout(key,280,180)]){assert.ok(l.rows>=1);assert.ok(l.cols>=1);assert.equal(l.size,l.rows*l.cols);}
  assert.ok(wide.cols>mobile.cols,key);
 }
});
test('portrait cards stay readable; timers and history use full width on phones',()=>{
 assert.equal(gridLayout('missionBoard',360,680).cols,2);
 assert.equal(gridLayout('activeMissions',360,680).cols,1);
 assert.equal(gridLayout('history',360,680).cols,1);
 assert.equal(gridLayout('army:units',1200,600).cols,7);
});
test('overflow repaginates one full row, never removes the only row or alters a fitting list',()=>{
 assert.equal(fitPage(12,4,30),8);
 assert.equal(fitPage(4,4,40),4);
 assert.equal(fitPage(8,4,0),8);
 assert.equal(fitPage(8,4,2),8);
});
