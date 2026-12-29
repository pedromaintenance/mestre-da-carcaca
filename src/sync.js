export async function api(settings,payload){
 if(!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(settings.url))throw Error('Informe o URL /exec do Apps Script.');
 if(!settings.token||settings.token.length<32)throw Error('Token de sincronização ausente ou inválido.');
 const response=await fetch(settings.url,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({...payload,token:settings.token}),redirect:'follow',credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(25000)});
 if(!response.ok)throw Error('HTTP '+response.status);
 const result=await response.json();if(!result.ok)throw Error(result.error||'Erro de sincronização.');return result;
}
