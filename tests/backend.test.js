import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
import {fresh} from '../src/engine.js';
const code=fs.readFileSync(new URL('../backend/Code.gs',import.meta.url),'utf8');
function harness(){
 const token='a'.repeat(64),props={MC_TOKEN:token,MC_PLAYER_ID:'pedro',MC_SPREADSHEET_ID:'main',AVATAR_SPREADSHEET_ID:'av',AVATAR_CHARACTER_ID:'abc'};
 const tables={main:{Saves:[['player_id','revision','request_id','updated_at',...Array.from({length:10},(_,i)=>'snapshot_'+(i+1))]],Avatar:[['player_id','FOR','DES','CON','INT','SAB','CAR','xp_per_level'],['pedro',0,0,0,0,0,0,100]]},av:{Personagens:[['id'],['abc']],Eventos:[['personagem_id','payload_json'],['abc',JSON.stringify({xp:[{type:'attribute',id:'FOR',xp:240},{type:'skill',id:'FOR',xp:999}]})],['other',JSON.stringify({xp:[{type:'attribute',id:'FOR',xp:1000}]})]],Config:[['chave','valor'],['xp_nivel',100]]}};
 const getSheet=(arr)=>({getLastRow:()=>arr.length,getDataRange:()=>({getValues:()=>arr}),getRange:(row,col,rc,cc)=>({getValues:()=>arr.slice(row-1,row-1+rc).map(r=>r.slice(col-1,col-1+cc)),setValues:v=>{v.forEach((r,i)=>arr[row-1+i]=r);}})});
 const ctx=vm.createContext({PropertiesService:{getScriptProperties:()=>({getProperty:k=>props[k]})},SpreadsheetApp:{openById:id=>({getSheetByName:n=>getSheet(tables[id][n])}),flush(){}},LockService:{getScriptLock:()=>({waitLock(){},hasLock:()=>true,releaseLock(){}})},ContentService:{MimeType:{JSON:'JSON'},createTextOutput:t=>({setMimeType:()=>t})},console});
 vm.runInContext(code,ctx);const req=(body)=>JSON.parse(ctx.doPost({postData:{contents:JSON.stringify({playerId:'pedro',token,...body})}}));return {req,tables};
}
test('backend auth, snapshot integrity, idempotent retry, revision conflict and scoped avatar XP',()=>{
 const {req}=harness(),g=fresh(1000);g.log=[{msg:'x'.repeat(50000)+'🦴'}];
 assert.equal(req({action:'pull',token:'bad'}).ok,false);
 const push={action:'push',baseRev:0,requestId:'request-123456',game:g};let result=req(push);
 assert.equal(result.ok,true);assert.equal(result.rev,1);assert.equal(result.avatar.xp.FOR,240);
 result=req(push);assert.equal(result.rev,1);assert.equal(result.duplicate,true);
 result=req({action:'pull'});assert.deepEqual(result.game,g);
 assert.equal(req({...push,requestId:'request-987654'}).ok,false);
});
