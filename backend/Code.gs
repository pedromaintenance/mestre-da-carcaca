// Mestre da Carcaça v0.1.5. Backend pessoal: não é servidor anti-cheat.
const MC_HEADERS=['player_id','revision','request_id','updated_at','snapshot_1','snapshot_2','snapshot_3','snapshot_4','snapshot_5','snapshot_6','snapshot_7','snapshot_8','snapshot_9','snapshot_10'];
const MC_ATTR=['FOR','DES','CON','INT','SAB','CAR'];
function setupMestre(){
 const ss=SpreadsheetApp.getActiveSpreadsheet();if(!ss)throw Error('Execute no Apps Script vinculado à planilha.');
 const p=PropertiesService.getScriptProperties();
 p.setProperty('MC_SPREADSHEET_ID',ss.getId());
 ['MC_EMAIL_PEDRO','MC_EMAIL_CACAU','AVATAR_SPREADSHEET_ID','AVATAR_CHARACTER_PEDRO','AVATAR_CHARACTER_CACAU'].forEach(k=>{if(p.getProperty(k)===null)p.setProperty(k,'');});
 let s=ss.getSheetByName('Saves');if(!s)s=ss.insertSheet('Saves');
 if(s.getLastRow()===0)s.getRange(1,1,1,MC_HEADERS.length).setValues([MC_HEADERS]);
 else if(s.getRange(1,1,1,MC_HEADERS.length).getValues()[0].join('|')!==MC_HEADERS.join('|'))throw Error('Cabeçalho Saves incompatível. Não alterado.');
 s.setFrozenRows(1);console.log('Banco pronto. Configure os e-mails autorizados e os vínculos Avatar nas propriedades privadas.');
}
function out_(o){return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);}
const MC_PAGES='https://pedromaintenance.github.io/mestre-da-carcaca/';
function doGet(e){
 if(e&&e.parameter&&e.parameter.action==='login'){
 try{return loginPage_(e.parameter);}catch(err){return loginErrorPage_(err);}
 }
 return out_({ok:true,service:'Mestre da Carcaça',version:'0.1.5',serverNow:Date.now()});
}
function doPost(e){
 let lock;
 try{
 const p=PropertiesService.getScriptProperties(),raw=e&&e.postData&&e.postData.contents;
 if(!raw||raw.length>450000)return out_({ok:false,error:'Requisição inválida ou grande demais.'});
 const b=JSON.parse(raw);
 if(b.action==='authExchange')return out_(exchange_(p,b));
 const auth=session_(p,b.token);
 if(!auth)return out_({ok:false,code:'AUTH_REQUIRED',error:'Sessão inválida ou expirada. Entre novamente com Google.'});
 if(b.action==='logout'){p.deleteProperty(sessionKey_(b.token));return out_({ok:true});}
 if(b.playerId!==auth.id)return out_({ok:false,code:'FORBIDDEN',error:'Este save pertence a outro jogador.'});
 if(!['pull','push'].includes(b.action))return out_({ok:false,error:'Operação inválida.'});
 lock=LockService.getScriptLock();lock.waitLock(8000);
 const ss=SpreadsheetApp.openById(p.getProperty('MC_SPREADSHEET_ID')),sheet=ss.getSheetByName('Saves');
 const rows=sheet.getLastRow()>1?sheet.getRange(2,1,sheet.getLastRow()-1,MC_HEADERS.length).getValues():[];
 const i=rows.findIndex(r=>r[0]===b.playerId),row=i<0?null:rows[i],rev=row?Number(row[1]):0;
 let avatar=null,avatarWarning=null;try{avatar=avatar_(p,ss,b.playerId);}catch(err){avatarWarning='Avatar Upgrade não pôde ser lido. Últimos atributos locais preservados.';}
 if(b.action==='pull')return out_({ok:true,rev,game:row?JSON.parse(row.slice(4).map(x=>String(x).replace(/^j:/,'')).join('')):null,avatar,avatarWarning,serverNow:Date.now()});
 if(typeof b.requestId!=='string'||! /^[A-Za-z0-9-]{10,80}$/.test(b.requestId)||!Number.isInteger(b.baseRev)||!valid_(b.game,b.playerId))return out_({ok:false,error:'Save inválido.'});
 if(row&&row[2]===b.requestId)return out_({ok:true,rev,avatar,avatarWarning,serverNow:Date.now(),duplicate:true});
 if(b.baseRev!==rev)return out_({ok:false,error:'Conflito de revisão. Exporte o local e restaure da nuvem antes de continuar.'});
 const snapshot=JSON.stringify(b.game);if(snapshot.length>390000)return out_({ok:false,error:'Save excede capacidade da versão 0.1. Exporte uma cópia local.'});
 const chunks=[];for(let pos=0;pos<snapshot.length;){let end=Math.min(snapshot.length,pos+39000);if(end<snapshot.length&&/[\uD800-\uDBFF]/.test(snapshot.charAt(end-1)))end--;chunks.push(snapshot.slice(pos,end));pos=end;}
 while(chunks.length<10)chunks.push('');
 if(chunks.length>10)return out_({ok:false,error:'Save grande demais.'});
 // Prefix each chunk to avoid formula interpretation in Sheets (all chunks are stored verbatim).
 // JSON first character is {; later chunks can contain arbitrary characters.
 const vals=[b.playerId,rev+1,b.requestId,new Date().toISOString(),...chunks.map(x=>x?'j:'+x:'')];
 sheet.getRange(i<0?sheet.getLastRow()+1:i+2,1,1,MC_HEADERS.length).setValues([vals]);
 SpreadsheetApp.flush();
 return out_({ok:true,rev:rev+1,avatar,avatarWarning,serverNow:Date.now()});
 }catch(err){return out_({ok:false,error:'Falha de backend. Confira as propriedades e permissões no Apps Script.'});}
 finally{if(lock&&lock.hasLock())lock.releaseLock();}
}
function valid_(g,id){return !!(g&&g.schema===1&&g.playerId===id&&['gold','diamonds','xp','lastNow','seq'].every(k=>typeof g[k]==='number'&&Number.isFinite(g[k])&&g[k]>=0)&&['units','corpses','missions','log'].every(k=>Array.isArray(g[k])));}
function avatar_(p,ss,id){
 const sourceId=p.getProperty('AVATAR_SPREADSHEET_ID'),characterId=p.getProperty('AVATAR_CHARACTER_'+id.toUpperCase())||(id==='pedro'?p.getProperty('AVATAR_CHARACTER_ID'):null);
 const xp=Object.fromEntries(MC_ATTR.map(k=>[k,0]));
 if(sourceId&&characterId){
 const av=SpreadsheetApp.openById(sourceId);
 const event=av.getSheetByName('Eventos').getDataRange().getValues();
 const char=av.getSheetByName('Personagens').getDataRange().getValues();
 const ci=char[0].indexOf('id'),oi=char[0].indexOf('email'),ei=event[0].indexOf('personagem_id'),pi=event[0].indexOf('payload_json');
 if(ci<0||oi<0||ei<0||pi<0||!char.slice(1).some(r=>String(r[ci])===characterId&&String(r[oi]).trim().toLowerCase()===allowedEmail_(p,id)))throw Error('ID do personagem não encontrado.');
 event.slice(1).filter(r=>String(r[ei])===characterId).forEach(r=>{const payload=JSON.parse(r[pi]||'{}');(payload.xp||[]).forEach(x=>{if(x.type==='attribute'&&MC_ATTR.includes(x.id)&&Number.isFinite(Number(x.xp)))xp[x.id]+=Number(x.xp);});});
 const cfg=av.getSheetByName('Config').getDataRange().getValues(),line=cfg.find(r=>r[0]==='xp_nivel');
 return {xp:Object.fromEntries(MC_ATTR.map(k=>[k,Math.max(0,xp[k])])),xpPerLevel:Math.max(1,Number(line&&line[1])||100),updatedAt:Date.now(),source:'avatar-upgrade'};
 }
 // Fallback for offline/manual configuration, never edits Avatar Upgrade.
 const tab=ss.getSheetByName('Avatar');if(!tab)return null;
 const rows=tab.getDataRange().getValues();const r=rows.slice(1).find(r=>r[0]===id);if(!r)return null;
 const h=rows[0];MC_ATTR.forEach(k=>{xp[k]=Math.max(0,Number(r[h.indexOf(k)])||0);});
 return {xp,xpPerLevel:Math.max(1,Number(r[h.indexOf('xp_per_level')])||100),updatedAt:Date.now(),source:'manual'};
}

// Login is a top-level Apps Script page deployed as the accessing Google user.
// The public sync deployment accepts only its own short-lived handoff or session.
function allowedEmail_(p,id){return String(p.getProperty('MC_EMAIL_'+id.toUpperCase())||'').trim().toLowerCase();}
function profile_(p,email){const e=String(email||'').trim().toLowerCase(),pedro=allowedEmail_(p,'pedro'),cacau=allowedEmail_(p,'cacau');if(!e||pedro===cacau)return null;return e===pedro?{id:'pedro',name:'Mr. Love',email:e}:e===cacau?{id:'cacau',name:'Cacau',email:e}:null;}
function digest_(value){return Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,value)).replace(/=+$/,'');}
function sessionKey_(token){return 'MC_SESSION_'+digest_(token);}
function handoffKey_(code){return 'MC_HANDOFF_'+digest_(code);}
function randomToken_(){return Utilities.getUuid().replace(/-/g,'')+Utilities.getUuid().replace(/-/g,'');}
function session_(p,token){if(typeof token!=='string'||! /^[a-f0-9]{64}$/i.test(token))return null;const key=sessionKey_(token),raw=p.getProperty(key);if(!raw)return null;try{const row=JSON.parse(raw),a=profile_(p,row.email);if(!a||a.id!==row.id||row.method!=='apps-script-session'||row.expires<=Date.now()){p.deleteProperty(key);return null;}return a;}catch(e){return null;}}
function cleanExpired_(p,now){Object.entries(p.getProperties()).forEach(([k,v])=>{if(k.startsWith('MC_SESSION_')||k.startsWith('MC_HANDOFF_')){try{if(JSON.parse(v).expires<=now)p.deleteProperty(k);}catch(e){p.deleteProperty(k);}}});}
// Public diagnostics expose only fixed error codes, never e-mails, properties or tokens.
const MC_LOGIN_ERRORS={
 REQUEST:'O pedido de autenticação chegou incompleto. Inicie novamente pelo jogo.',
 CONSENT:'O acesso ao e-mail da sua conta Google ainda não foi autorizado.',
 IDENTITY:'O Google não forneceu a identidade necessária. Confira se a sessão Google está ativa e se a autorização de acesso ao e-mail foi concedida.',
 CONTEXT:'A identidade ativa e a identidade de execução não coincidem. O Login deve executar como o usuário que acessa o app.',
 DENIED:'A conta retornada pelo Google não está autorizada para este jogo.',
 SESSION:'O Google não conseguiu criar a sessão do jogo. Tente novamente.',
 INTERNAL:'Falha interna na autenticação. Informe o código ao suporte.'
};
function loginFail_(code){const e=new Error(code);e.mcLoginCode=code;throw e;}
function loginErrorPage_(err){
 const code=err&&Object.prototype.hasOwnProperty.call(MC_LOGIN_ERRORS,err.mcLoginCode)?err.mcLoginCode:'INTERNAL';
 console.warn('Mestre da Carcaça login: MC_LOGIN_'+code);
 return HtmlService.createHtmlOutput('<!doctype html><html lang="pt-BR"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font:18px system-ui;background:#171d16;color:#efe9d8;padding:24px"><h1>Não foi possível entrar</h1><p>'+MC_LOGIN_ERRORS[code]+'</p><p>Código: MC_LOGIN_'+code+'</p><a target="_top" href="'+MC_PAGES+'">Voltar ao Mestre da Carcaça</a></body></html>').setTitle('Mestre da Carcaça — acesso');
}
const MC_EMAIL_SCOPE='https://www.googleapis.com/auth/userinfo.email';
function htmlEscape_(value){return String(value).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function emailConsentPage_(){
 const auth=ScriptApp.getAuthorizationInfo(ScriptApp.AuthMode.FULL,[MC_EMAIL_SCOPE]);
 if(auth.getAuthorizationStatus()!==ScriptApp.AuthorizationStatus.REQUIRED)return null;
 const url=String(auth.getAuthorizationUrl()||'');
 if(!/^https:\/\/(accounts|script)\.google\.com\//i.test(url))loginFail_('CONSENT');
 return HtmlService.createHtmlOutput('<!doctype html><html lang="pt-BR"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font:18px system-ui;background:#171d16;color:#efe9d8;padding:24px"><h1>Autorize sua identidade Google</h1><p>Precisamos apenas confirmar o e-mail da sua conta para verificar a lista de acesso. Depois de autorizar, volte ao jogo e inicie a conexão novamente.</p><a style="display:inline-block;padding:14px;color:#171d16;background:#c9be8b" target="_blank" rel="noopener noreferrer" href="'+htmlEscape_(url)+'">Autorizar acesso ao e-mail</a><p><a target="_top" href="'+MC_PAGES+'">Voltar ao Mestre da Carcaça</a></p></body></html>').setTitle('Mestre da Carcaça — autorização');
}
function loginPage_(q){
 if(!/^[a-f0-9]{64}$/i.test(q.state||'')||! /^[A-Za-z0-9_-]{43}$/.test(q.challenge||''))loginFail_('REQUEST');
 const consent=emailConsentPage_();if(consent)return consent;
 const p=PropertiesService.getScriptProperties();
 let active,effective;
 try{active=String(Session.getActiveUser().getEmail()||'').trim().toLowerCase();effective=String(Session.getEffectiveUser().getEmail()||'').trim().toLowerCase();}
 catch(err){loginFail_('IDENTITY');}
 if(!active||!effective)loginFail_('IDENTITY');
 // Never substitute the deploying owner's identity for the visitor's identity.
 if(active!==effective)loginFail_('CONTEXT');
 const a=profile_(p,active);
 if(!a)loginFail_('DENIED');
 let lock,code,locked=false;
 try{lock=LockService.getScriptLock();lock.waitLock(8000);locked=true;
 const now=Date.now();cleanExpired_(p,now);code=randomToken_();p.setProperty(handoffKey_(code),JSON.stringify({id:a.id,email:a.email,state:q.state,challenge:q.challenge,expires:now+5*60*1000}));}
 catch(err){loginFail_('SESSION');}
 finally{if(locked)lock.releaseLock();}
 // Code is in the hash, not HTTP query; the verifier remains in the initiating browser.
 const link=MC_PAGES+'#mc_code='+encodeURIComponent(code)+'&mc_state='+encodeURIComponent(q.state);
 return HtmlService.createHtmlOutput('<!doctype html><html lang="pt-BR"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font:18px system-ui;background:#171d16;color:#efe9d8;padding:24px"><h1>Mestre da Carcaça</h1><p>Conta autorizada. Volte ao jogo para sincronizar seu próprio progresso.</p><a style="display:inline-block;padding:14px;color:#171d16;background:#c9be8b" target="_top" rel="noreferrer" href="'+link+'">Voltar ao Mestre da Carcaça</a><p>Este acesso expira em cinco minutos.</p></body></html>').setTitle('Mestre da Carcaça — acesso');
}
function exchange_(p,b){
 if(typeof b.code!=='string'||! /^[a-f0-9]{64}$/i.test(b.code)||typeof b.verifier!=='string'||! /^[A-Za-z0-9_-]{43,128}$/.test(b.verifier)||! /^[a-f0-9]{64}$/i.test(b.state||''))return {ok:false,error:'Código de sessão inválido.'};
 const lock=LockService.getScriptLock();lock.waitLock(8000);
 try{
 const key=handoffKey_(b.code),raw=p.getProperty(key);if(!raw)return {ok:false,error:'Autorização ausente ou já utilizada.'};
 const row=JSON.parse(raw),now=Date.now();
 if(row.expires<=now){p.deleteProperty(key);return {ok:false,error:'Autorização expirada.'};}
 if(row.state!==b.state||row.challenge!==digest_(b.verifier))return {ok:false,error:'Autorização não corresponde ao dispositivo.'};
 const profile=profile_(p,row.email);if(!profile||profile.id!==row.id)return {ok:false,code:'FORBIDDEN',error:'Conta não autorizada.'};
 p.deleteProperty(key);cleanExpired_(p,now);
 const token=randomToken_(),expires=now+30*24*60*60*1000;
 p.setProperty(sessionKey_(token),JSON.stringify({id:profile.id,email:profile.email,method:'apps-script-session',expires}));
 return {ok:true,profile,token,expires,serverNow:now};
 }finally{lock.releaseLock();}
}
