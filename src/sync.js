// Public deployment addresses; no credentials are stored in the repository.
export const DEFAULT_ENDPOINTS=Object.freeze({
 url:'https://script.google.com/macros/s/AKfycbwa-tlvmcTj7nBozQCPsaKhSpTxFNM-5Irb0A6FvuX-AS4eoG3GkAd7NF95oEb0ER3RSw/exec',
 loginUrl:'https://script.google.com/macros/s/AKfycbyepJDeQAtg68lAE7C0wI0I4s9jPGl1VkAs_eoGOSRcL610ppZMYNziDPnoX-LFUNIV0g/exec'
});
export function fillEndpoints(settings={}){
 return {...settings,url:settings.url||DEFAULT_ENDPOINTS.url,loginUrl:settings.loginUrl||DEFAULT_ENDPOINTS.loginUrl};
}
export function validEndpoint(url){return /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url);}
export async function api(settings,payload){
 if(!validEndpoint(settings.url))throw Error('Informe o URL /exec do backend.');
 if(payload.action!=='authExchange'&&(!settings.token||settings.token.length<32))throw Error('Vincule sua conta Google.');
 const response=await fetch(settings.url,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({...payload,token:settings.token||undefined}),redirect:'follow',credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(25000)});
 if(!response.ok)throw Error('HTTP '+response.status);
 const result=await response.json();if(!result.ok){const e=Error(result.error||'Erro de sincronização.');e.code=result.code;throw e;}return result;
}
const hex=bytes=>Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
const b64url=bytes=>btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/g,'');
export async function startLogin(settings){
 if(!validEndpoint(settings.url)||!validEndpoint(settings.loginUrl))throw Error('Informe as duas URLs /exec: sincronização e login.');
 const state=hex(crypto.getRandomValues(new Uint8Array(32)));
 const verifier=b64url(crypto.getRandomValues(new Uint8Array(48)));
 const challenge=b64url(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier))));
 sessionStorage.setItem('mc-login',JSON.stringify({url:settings.url,loginUrl:settings.loginUrl,state,verifier,created:Date.now()}));
 location.assign(settings.loginUrl+'?'+new URLSearchParams({action:'login',state,challenge}));
}
export async function finishLogin(){
 const params=new URLSearchParams(location.hash.slice(1));
 if(!params.has('mc_code'))return null;
 const raw=sessionStorage.getItem('mc-login');sessionStorage.removeItem('mc-login');history.replaceState(null,'',location.pathname+location.search);
 if(!raw)throw Error('Autorização expirada. Inicie novamente pelo jogo.');
 const pending=JSON.parse(raw);
 if(Date.now()-pending.created>15*60*1000||params.get('mc_state')!==pending.state)throw Error('Solicitação de login inválida ou expirada.');
 const result=await api({url:pending.url},{action:'authExchange',code:params.get('mc_code'),state:pending.state,verifier:pending.verifier});
 return {...result,url:pending.url,loginUrl:pending.loginUrl};
}
