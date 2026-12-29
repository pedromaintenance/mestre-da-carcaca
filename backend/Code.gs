// Mestre da Carcaça v0.1.1. Backend pessoal: não é servidor anti-cheat.
const MC_HEADERS=['player_id','revision','request_id','updated_at','snapshot_1','snapshot_2','snapshot_3','snapshot_4','snapshot_5','snapshot_6','snapshot_7','snapshot_8','snapshot_9','snapshot_10'];
const MC_ATTR=['FOR','DES','CON','INT','SAB','CAR'];
function setupMestre(){
 const ss=SpreadsheetApp.getActiveSpreadsheet();if(!ss)throw Error('Execute no Apps Script vinculado à planilha.');
 const p=PropertiesService.getScriptProperties();
 p.setProperty('MC_SPREADSHEET_ID',ss.getId());
 if(!p.getProperty('MC_OAUTH_REDIRECT_URI'))p.setProperty('MC_OAUTH_REDIRECT_URI','https://pedromaintenance.github.io/mestre-da-carcaca/');
 ['MC_EMAIL_PEDRO','MC_EMAIL_CACAU','MC_OAUTH_CLIENT_ID','MC_OAUTH_CLIENT_SECRET','AVATAR_SPREADSHEET_ID','AVATAR_CHARACTER_PEDRO','AVATAR_CHARACTER_CACAU'].forEach(k=>{if(p.getProperty(k)===null)p.setProperty(k,'');});
 let s=ss.getSheetByName('Saves');if(!s)s=ss.insertSheet('Saves');
 if(s.getLastRow()===0)s.getRange(1,1,1,MC_HEADERS.length).setValues([MC_HEADERS]);
 else if(s.getRange(1,1,1,MC_HEADERS.length).getValues()[0].join('|')!==MC_HEADERS.join('|'))throw Error('Cabeçalho Saves incompatível. Não alterado.');
 s.setFrozenRows(1);console.log('Banco pronto. Configure MC_EMAIL_PEDRO, MC_EMAIL_CACAU, MC_OAUTH_CLIENT_ID e MC_OAUTH_CLIENT_SECRET nas propriedades privadas.');
}
function out_(o){return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);}
function doGet(){return out_({ok:true,service:'Mestre da Carcaça',version:'0.1.0',serverNow:Date.now()});}
function doPost(e){
 let lock;
 try{
 const p=PropertiesService.getScriptProperties(),raw=e&&e.postData&&e.postData.contents;
 if(!raw||raw.length>450000)return out_({ok:false,error:'Requisição inválida ou grande demais.'});
 const b=JSON.parse(raw);
 if(b.action==='authConfig'){let cfg;try{cfg=oauthConfig_(p);}catch(e){return out_({ok:false,error:'Configure os dois e-mails e as credenciais OAuth nas propriedades do Apps Script.'});}return out_({ok:true,clientId:cfg.clientId,redirectUri:cfg.redirectUri});}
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

// Only Google-verified email identities can mint a session. All secrets stay in Script Properties.
function allowedEmail_(p,id){return String(p.getProperty('MC_EMAIL_'+id.toUpperCase())||'').trim().toLowerCase();}
function profile_(p,email){const e=String(email||'').trim().toLowerCase(),pedro=allowedEmail_(p,'pedro'),cacau=allowedEmail_(p,'cacau');if(!e||pedro===cacau)return null;return e===pedro?{id:'pedro',name:'Mr. Love',email:e}:e===cacau?{id:'cacau',name:'Cacau',email:e}:null;}
function oauthConfig_(p){const clientId=p.getProperty('MC_OAUTH_CLIENT_ID'),secret=p.getProperty('MC_OAUTH_CLIENT_SECRET'),redirectUri=p.getProperty('MC_OAUTH_REDIRECT_URI');if(!clientId||!secret||!redirectUri||!allowedEmail_(p,'pedro')||!allowedEmail_(p,'cacau')||allowedEmail_(p,'pedro')===allowedEmail_(p,'cacau'))throw Error('OAuth não configurado.');return {clientId,secret,redirectUri};}
function sessionKey_(token){return 'MC_SESSION_'+Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,token)).replace(/=+$/,'');}
function session_(p,token){if(typeof token!=='string'||! /^[a-f0-9]{64}$/i.test(token))return null;const key=sessionKey_(token),raw=p.getProperty(key);if(!raw)return null;try{const row=JSON.parse(raw),a=profile_(p,row.email);if(!a||a.id!==row.id||row.expires<=Date.now()||p.getProperty('MC_SUB_'+row.id.toUpperCase())!==row.sub){p.deleteProperty(key);return null;}return a;}catch(e){return null;}}
function exchange_(p,b){
 if(typeof b.code!=='string'||b.code.length>2048||typeof b.verifier!=='string'||! /^[A-Za-z0-9_-]{43,128}$/.test(b.verifier))return {ok:false,error:'Código de autenticação inválido.'};
 const cfg=oauthConfig_(p);
 const tokenRes=UrlFetchApp.fetch('https://oauth2.googleapis.com/token',{method:'post',payload:{code:b.code,code_verifier:b.verifier,client_id:cfg.clientId,client_secret:cfg.secret,redirect_uri:cfg.redirectUri,grant_type:'authorization_code'},muteHttpExceptions:true});
 if(tokenRes.getResponseCode()!==200)return {ok:false,error:'Google recusou o código de autenticação.'};
 const access=JSON.parse(tokenRes.getContentText()).access_token;if(!access)return {ok:false,error:'Google não retornou credencial.'};
 // The code exchange is tied to our OAuth client and redirect URI; userinfo is read directly from Google over TLS.
 const userRes=UrlFetchApp.fetch('https://openidconnect.googleapis.com/v1/userinfo',{headers:{Authorization:'Bearer '+access},muteHttpExceptions:true});
 if(userRes.getResponseCode()!==200)return {ok:false,error:'Não foi possível verificar a conta Google.'};
 const user=JSON.parse(userRes.getContentText()),profile=profile_(p,user.email);
 if(!profile||user.email_verified!==true||typeof user.sub!=='string'||!user.sub)return {ok:false,code:'FORBIDDEN',error:'Esta conta Google não está autorizada.'};
 const l=LockService.getScriptLock();l.waitLock(8000);
 try{
 const subKey='MC_SUB_'+profile.id.toUpperCase(),bound=p.getProperty(subKey);if(bound&&bound!==user.sub)return {ok:false,code:'FORBIDDEN',error:'Identidade não corresponde à conta vinculada.'};
 p.setProperty(subKey,user.sub);
 const now=Date.now();Object.entries(p.getProperties()).forEach(([k,v])=>{if(k.startsWith('MC_SESSION_')){try{if(JSON.parse(v).expires<=now)p.deleteProperty(k);}catch(e){p.deleteProperty(k);}}});
 const token=Utilities.getUuid().replace(/-/g,'')+Utilities.getUuid().replace(/-/g,''),expires=now+30*24*60*60*1000;
 p.setProperty(sessionKey_(token),JSON.stringify({id:profile.id,email:profile.email,sub:user.sub,expires}));
 return {ok:true,profile,token,expires,serverNow:now};
 }finally{l.releaseLock();}
}
