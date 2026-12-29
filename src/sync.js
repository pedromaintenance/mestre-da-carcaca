export function validEndpoint(url){return /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url);}
export async function api(settings,payload){
 if(!validEndpoint(settings.url))throw Error('Informe o URL /exec do Apps Script.');
 if(!['authConfig','authExchange'].includes(payload.action)&&(!settings.token||settings.token.length<32))throw Error('Entre com sua conta Google.');
 const response=await fetch(settings.url,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({...payload,token:settings.token||undefined}),redirect:'follow',credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(25000)});
 if(!response.ok)throw Error('HTTP '+response.status);
 const result=await response.json();if(!result.ok){const e=Error(result.error||'Erro de sincronização.');e.code=result.code;throw e;}return result;
}
const hex=bytes=>Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
const b64url=bytes=>btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/g,'');
export async function startLogin(url){
 const config=await api({url},{action:'authConfig'});
 const state=hex(crypto.getRandomValues(new Uint8Array(32)));
 const verifier=b64url(crypto.getRandomValues(new Uint8Array(48)));
 const challenge=b64url(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier))));
 const current=location.origin+location.pathname;
 if(current!==config.redirectUri)throw Error('Abra o jogo no endereço oficial configurado: '+config.redirectUri);
 sessionStorage.setItem('mc-oauth',JSON.stringify({url,state,verifier,created:Date.now()}));
 const qs=new URLSearchParams({client_id:config.clientId,redirect_uri:config.redirectUri,response_type:'code',scope:'openid email profile',state,code_challenge:challenge,code_challenge_method:'S256',prompt:'select_account'});
 location.assign('https://accounts.google.com/o/oauth2/v2/auth?'+qs);
}
export async function finishLogin(){
 const params=new URLSearchParams(location.search);
 if(!params.has('code')&&!params.has('error'))return null;
 const raw=sessionStorage.getItem('mc-oauth');
 sessionStorage.removeItem('mc-oauth');
 history.replaceState(null,'',location.pathname);
 if(!raw)throw Error('Login expirado. Inicie novamente.');
 const pending=JSON.parse(raw);
 if(Date.now()-pending.created>15*60*1000||params.get('state')!==pending.state)throw Error('Solicitação de login inválida ou expirada.');
 if(params.has('error'))throw Error('Login Google cancelado ou não autorizado.');
 const result=await api({url:pending.url},{action:'authExchange',code:params.get('code'),verifier:pending.verifier});
 return {...result,url:pending.url};
}
