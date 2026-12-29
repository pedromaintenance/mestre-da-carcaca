import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,validate,act,uid} from '../src/engine.js';
import {cloudDirty,cloudConfirmed,syncPresentation,syncProfile} from '../src/cloud-save.js';
const time=1798530000000;
const game=()=>fresh(time);
const record=(g=game())=>({game:g,rev:0,syncedSeq:-1,lastSync:0,pending:null});
function server(){
 let saved=null,rev=0,lastId=null,loseResponse=false,calls=[];
 return {calls,lose(){loseResponse=true;},get game(){return saved;},get rev(){return rev;},async request(p){
  calls.push(structuredClone(p));
  if(p.action==='pull')return {rev,game:structuredClone(saved),serverNow:time};
  if(p.requestId===lastId)return {rev,serverNow:time,duplicate:true};
  if(p.baseRev!==rev)throw Error('Conflito de revisão');
  saved=structuredClone(p.game);lastId=p.requestId;rev++;
  if(loseResponse){loseResponse=false;throw Error('Timeout');}
  return {rev,serverNow:time};
 }};
}
const sync=(r,s,extra={})=>syncProfile(r,{request:p=>s.request(p),persist:async()=>{},validate,makeId:uid,now:()=>time,...extra});
test('save now confirms only a durable snapshot, and a clean second device pulls newer progress',async()=>{
 const s=server(),pc=record();await sync(pc,s);
 assert.ok(cloudConfirmed(pc));assert.equal(s.rev,1);
 const phone=structuredClone(pc);pc.game=act(pc.game,{type:'travel',id:'vandar'},time+1);
 assert.ok(cloudDirty(pc));assert.equal(syncPresentation(pc).confirmed,false);
 await sync(pc,s);assert.equal(s.rev,2);
 assert.equal((await sync(phone,s)).kind,'pulled');assert.deepEqual(phone.game,pc.game);
 assert.ok(cloudConfirmed(phone));
});
test('timeout followed by play: retry original request, then send every newer change before confirming',async()=>{
 const s=server(),r=record();s.lose();
 await assert.rejects(sync(r,s),/Timeout/);
 const old=r.pending.requestId;assert.ok(!cloudConfirmed(r));assert.equal(s.rev,1);
 r.game=act(r.game,{type:'travel',id:'vandar'},time+1);
 await sync(r,s);assert.equal(s.calls[1].requestId,old);assert.notEqual(s.calls[2].requestId,old);
 assert.equal(s.rev,2);assert.equal(s.game.seq,r.game.seq);assert.ok(cloudConfirmed(r));assert.equal(r.pending,null);
});
test('dirty stale device never automatically overwrites or discards its progress',async()=>{
 const s=server(),pc=record();await sync(pc,s);
 const phone=structuredClone(pc);
 pc.game=act(pc.game,{type:'travel',id:'vandar'},time+1);await sync(pc,s);
 phone.game=act(phone.game,{type:'travel',id:'vandar'},time+2);
 const local=structuredClone(phone.game);
 await assert.rejects(sync(phone,s),/Conflito/);assert.deepEqual(phone.game,local);assert.ok(phone.pending);assert.ok(!cloudConfirmed(phone));assert.deepEqual(s.game,pc.game);
 await sync(phone,s,{restore:true});assert.deepEqual(phone.game,pc.game);assert.equal(phone.pending,null);
});
test('if storing a server acknowledgement fails, retry same id; never show confirmed prematurely',async()=>{
 const s=server(),r=record();let writes=0;
 await assert.rejects(sync(r,s,{persist:async()=>{if(++writes===2)throw Error('disco');}}),/disco/);
 assert.equal(s.rev,1);assert.equal(r.rev,0);assert.ok(r.pending);assert.equal(r.lastSync,0);
 await sync(r,s);assert.equal(s.rev,1);assert.equal(s.calls[0].requestId,s.calls[1].requestId);assert.ok(cloudConfirmed(r));
});
test('manual and offline indicators never mislabel local, dirty, failed or unconfirmed as cloud-safe',()=>{
 const r=record();assert.equal(syncPresentation(r).confirmed,false);
 r.rev=1;r.syncedSeq=r.game.seq;r.lastSync=time;
 assert.equal(syncPresentation(r).kind,'confirmed');assert.match(syncPresentation(r).label,/Nuvem ✓/);
 assert.equal(syncPresentation(r,{online:false}).confirmed,false);assert.equal(syncPresentation(r,{error:'falhou'}).kind,'error');assert.equal(syncPresentation(r,{busy:true}).kind,'pending');
 r.game.playerId='sandbox';assert.equal(syncPresentation(r,{sandbox:true}).kind,'local');
});
test('a malformed or missing cloud save is not applied',async()=>{
 const r=record();r.rev=1;r.syncedSeq=r.game.seq;r.lastSync=time;
 const before=structuredClone(r);
 await assert.rejects(syncProfile(r,{request:async()=>({rev:2,game:null,serverNow:time}),persist:async()=>{},validate,makeId:uid}),/Nenhum save válido/);
 assert.deepEqual(r,before);
});
