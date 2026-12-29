import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
import {createHash,randomUUID} from 'node:crypto';
import {fresh} from '../src/engine.js';
const code=fs.readFileSync(new URL('../backend/Code.gs',import.meta.url),'utf8');
function harness(){
 const props={MC_TOKEN:'a'.repeat(64),MC_SPREADSHEET_ID:'main',MC_EMAIL_PEDRO:'pedro@example.com',MC_EMAIL_CACAU:'cacau@example.com',AVATAR_SPREADSHEET_ID:'av',AVATAR_CHARACTER_PEDRO:'abc',AVATAR_CHARACTER_CACAU:'def'};
 const payload=xp=>JSON.stringify({xp:[{type:'attribute',id:'FOR',xp}]});
 const tables={main:{Saves:[['player_id','revision','request_id','updated_at',...Array.from({length:10},(_,i)=>'snapshot_'+(i+1))]],Avatar:[['player_id','FOR','DES','CON','INT','SAB','CAR','xp_per_level']]},av:{Personagens:[['id','email'],['abc','pedro@example.com'],['def','cacau@example.com']],Eventos:[['personagem_id','payload_json'],['abc',payload(240)],['def',payload(150)],['other',payload(1000)]],Config:[['chave','valor'],['xp_nivel',100]]}};
 const getSheet=(arr)=>({getLastRow:()=>arr.length,getDataRange:()=>({getValues:()=>arr}),getRange:(row,col,rc,cc)=>({getValues:()=>arr.slice(row-1,row-1+rc).map(r=>r.slice(col-1,col-1+cc)),setValues:v=>{v.forEach((r,i)=>arr[row-1+i]=r);}})});
 let active='',effective='',consentRequired=false;
 const ctx=vm.createContext({PropertiesService:{getScriptProperties:()=>({getProperty:k=>props[k]??null,setProperty:(k,v)=>props[k]=v,deleteProperty:k=>delete props[k],getProperties:()=>({...props})})},SpreadsheetApp:{openById:id=>({getSheetByName:n=>getSheet(tables[id][n])}),flush(){}},LockService:{getScriptLock:()=>({waitLock(){},hasLock:()=>true,releaseLock(){}})},ContentService:{MimeType:{JSON:'JSON'},createTextOutput:t=>({setMimeType:()=>t})},HtmlService:{createHtmlOutput:t=>({setTitle:()=>t})},ScriptApp:{AuthMode:{FULL:'FULL'},AuthorizationStatus:{REQUIRED:'REQUIRED'},getAuthorizationInfo:()=>({getAuthorizationStatus:()=>consentRequired?'REQUIRED':'NOT_REQUIRED',getAuthorizationUrl:()=> 'https://accounts.google.com/o/oauth2/auth?x=1&y=2'})},Session:{getActiveUser:()=>({getEmail:()=>active}),getEffectiveUser:()=>({getEmail:()=>effective})},Utilities:{getUuid:randomUUID,DigestAlgorithm:{SHA_256:'SHA_256'},computeDigest:(_,v)=>createHash('sha256').update(v).digest(),base64EncodeWebSafe:v=>Buffer.from(v).toString('base64url')},console});
 vm.runInContext(code,ctx);const req=(body)=>JSON.parse(ctx.doPost({postData:{contents:JSON.stringify(body)}}));
 const loginResponse=(email,as=email,invalid=false)=>{active=email;effective=as;const verifier='v'.repeat(64),state='f'.repeat(64),challenge=createHash('sha256').update(verifier).digest('base64url');const page=ctx.doGet({parameter:{action:'login',state:invalid?'bad':state,challenge}});return {page,state,verifier};};
 const begin=(email,as=email)=>{const {page,state,verifier}=loginResponse(email,as);const match=page.match(/mc_code=([a-f0-9]+)&mc_state=/);return match?{code:match[1],state,verifier}:null;};
 const login=email=>{const handoff=begin(email);return handoff?req({action:'authExchange',...handoff}):{ok:false};};
 return {req,begin,login,loginResponse,props,tables,setConsentRequired:value=>{consentRequired=value;}};
}
test('Google Session allowlist, effective identity, one-time verifier, no legacy token',()=>{
 const {req,begin,login}=harness();
 assert.equal(begin('outsider@example.com'),null);
 assert.equal(begin('', 'pedro@example.com'),null);
 assert.equal(begin('cacau@example.com','pedro@example.com'),null);
 assert.equal(req({action:'pull',playerId:'pedro',token:'a'.repeat(64)}).ok,false);
 const h=begin('pedro@example.com');assert.ok(h);
 assert.equal(req({action:'authExchange',...h,verifier:'x'.repeat(64)}).ok,false);
 const p=req({action:'authExchange',...h});assert.equal(p.profile.id,'pedro');
 assert.equal(req({action:'authExchange',...h}).ok,false);
 assert.equal(login('cacau@example.com').profile.id,'cacau');
});
test('separate saves, idempotency, conflict, scoped XP and revocation',()=>{
 const {req,login,props}=harness(),p=login('pedro@example.com'),c=login('cacau@example.com'),g=fresh(1000);g.log=[{msg:'x'.repeat(50000)+'🦴'}];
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

test('login diagnostics distinguish missing Google identity, wrong execution and denied account without leaking email',()=>{
 const {loginResponse,begin}=harness();
 for(const [email,as,invalid,code] of [
 ['','pedro@example.com',false,'IDENTITY'],
 ['cacau@example.com','pedro@example.com',false,'CONTEXT'],
 ['outsider@example.com','outsider@example.com',false,'DENIED'],
 ['pedro@example.com','pedro@example.com',true,'REQUEST']
 ]){
 const {page}=loginResponse(email,as,invalid);
 assert.match(page,new RegExp('MC_LOGIN_'+code));
 assert.doesNotMatch(page,/@example\.com|mc_code=/);
 }
 assert.ok(begin(' PEDRO@example.com ','pedro@example.com'));
});

test('login asks for missing Google email consent and never creates a session before approval',()=>{
 const {loginResponse,props,setConsentRequired,begin}=harness();
 setConsentRequired(true);
 const {page}=loginResponse('pedro@example.com');
 assert.match(page,/Autorizar acesso ao e-mail/);
 assert.match(page,/https:\/\/accounts\.google\.com\/o\/oauth2\/auth\?x=1&amp;y=2/);
 assert.ok(!Object.keys(props).some(k=>k.startsWith('MC_HANDOFF_')));
 setConsentRequired(false);
 assert.ok(begin('pedro@example.com'));
});
