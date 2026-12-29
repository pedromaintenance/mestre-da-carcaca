import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
import {createHash,randomUUID} from 'node:crypto';
import {fresh} from '../src/engine.js';
const code=fs.readFileSync(new URL('../backend/Code.gs',import.meta.url),'utf8');
function harness(){
 const props={MC_TOKEN:'a'.repeat(64),MC_PLAYER_ID:'pedro',MC_SPREADSHEET_ID:'main',MC_EMAIL_PEDRO:'pedro@example.com',MC_EMAIL_CACAU:'cacau@example.com',MC_OAUTH_CLIENT_ID:'client',MC_OAUTH_CLIENT_SECRET:'secret',MC_OAUTH_REDIRECT_URI:'https://example.com/',AVATAR_SPREADSHEET_ID:'av',AVATAR_CHARACTER_PEDRO:'abc',AVATAR_CHARACTER_CACAU:'def'};
 const payload=xp=>JSON.stringify({xp:[{type:'attribute',id:'FOR',xp}]});
 const tables={main:{Saves:[['player_id','revision','request_id','updated_at',...Array.from({length:10},(_,i)=>'snapshot_'+(i+1))]],Avatar:[['player_id','FOR','DES','CON','INT','SAB','CAR','xp_per_level']]},av:{Personagens:[['id','email'],['abc','pedro@example.com'],['def','cacau@example.com']],Eventos:[['personagem_id','payload_json'],['abc',payload(240)],['def',payload(150)],['other',payload(1000)]],Config:[['chave','valor'],['xp_nivel',100]]}};
 const getSheet=(arr)=>({getLastRow:()=>arr.length,getDataRange:()=>({getValues:()=>arr}),getRange:(row,col,rc,cc)=>({getValues:()=>arr.slice(row-1,row-1+rc).map(r=>r.slice(col-1,col-1+cc)),setValues:v=>{v.forEach((r,i)=>arr[row-1+i]=r);}})});
 const users={pedro:{email:'pedro@example.com',email_verified:true,sub:'google-pedro'},cacau:{email:'cacau@example.com',email_verified:true,sub:'google-cacau'},outsider:{email:'other@example.com',email_verified:true,sub:'google-other'},unverified:{email:'pedro@example.com',email_verified:false,sub:'google-pedro'}};
 const response=(status,data)=>({getResponseCode:()=>status,getContentText:()=>JSON.stringify(data)});
 const ctx=vm.createContext({PropertiesService:{getScriptProperties:()=>({getProperty:k=>props[k]??null,setProperty:(k,v)=>props[k]=v,deleteProperty:k=>delete props[k],getProperties:()=>({...props})})},SpreadsheetApp:{openById:id=>({getSheetByName:n=>getSheet(tables[id][n])}),flush(){}},LockService:{getScriptLock:()=>({waitLock(){},hasLock:()=>true,releaseLock(){}})},ContentService:{MimeType:{JSON:'JSON'},createTextOutput:t=>({setMimeType:()=>t})},Utilities:{getUuid:randomUUID,DigestAlgorithm:{SHA_256:'SHA_256'},computeDigest:(_,v)=>createHash('sha256').update(v).digest(),base64EncodeWebSafe:v=>Buffer.from(v).toString('base64url')},UrlFetchApp:{fetch:(url,o)=>{if(url.includes('/token')){assert.equal(o.payload.client_secret,'secret');assert.equal(o.payload.redirect_uri,'https://example.com/');return users[o.payload.code]?response(200,{access_token:o.payload.code}):response(400,{});}return response(200,users[o.headers.Authorization.replace('Bearer ','')]);}},console});
 vm.runInContext(code,ctx);const req=(body)=>JSON.parse(ctx.doPost({postData:{contents:JSON.stringify(body)}}));const login=code=>req({action:'authExchange',code,verifier:'x'.repeat(64)});return {req,login,props,tables};
}
test('OAuth allowlist, verified emails, distinct profiles, old token rejected',()=>{
 const {req,login}=harness();assert.equal(req({action:'authConfig'}).clientId,'client');
 assert.equal(login('outsider').ok,false);assert.equal(login('unverified').ok,false);
 assert.equal(req({action:'pull',playerId:'pedro',token:'a'.repeat(64)}).ok,false);
 assert.equal(login('pedro').profile.id,'pedro');assert.equal(login('cacau').profile.id,'cacau');
});
test('separate saves, idempotency, conflict, scoped XP and revocation',()=>{
 const {req,login,props}=harness(),p=login('pedro'),c=login('cacau'),g=fresh(1000);g.log=[{msg:'x'.repeat(50000)+'🦴'}];
 const push={action:'push',playerId:'pedro',token:p.token,baseRev:0,requestId:'request-123456',game:g};let result=req(push);
 assert.equal(result.ok,true);assert.equal(result.rev,1);assert.equal(result.avatar.xp.FOR,240);
 assert.equal(req(push).duplicate,true);
 assert.deepEqual(req({action:'pull',playerId:'pedro',token:p.token}).game,g);
 assert.equal(req({...push,requestId:'request-987654'}).ok,false);
 assert.equal(req({action:'pull',playerId:'pedro',token:c.token}).code,'FORBIDDEN');
 const other={...fresh(1000),playerId:'cacau',name:'Cacau'};result=req({...push,playerId:'cacau',token:c.token,game:other});assert.equal(result.rev,1);assert.equal(result.avatar.xp.FOR,150);
 assert.deepEqual(req({action:'pull',playerId:'cacau',token:c.token}).game,other);
 props.MC_EMAIL_CACAU='changed@example.com';assert.equal(req({action:'pull',playerId:'cacau',token:c.token}).code,'AUTH_REQUIRED');
 assert.equal(req({action:'logout',token:p.token}).ok,true);assert.equal(req({action:'pull',playerId:'pedro',token:p.token}).code,'AUTH_REQUIRED');
});
