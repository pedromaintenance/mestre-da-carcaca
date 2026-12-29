// Transação de sincronização offline-first. A rede só é considerada confirmada
// após o snapshot atual e a revisão retornada terem sido persistidos localmente.
export const cloudDirty=r=>!!r.pending||r.syncedSeq!==r.game.seq;
export const cloudConfirmed=r=>!!r&&r.rev>0&&r.lastSync>0&&!cloudDirty(r);
const validRemote=(response,record,validate)=>response.game&&validate(response.game)&&response.game.playerId===record.game.playerId;
export function syncPresentation(r,{online=true,busy=false,error='',sandbox=false}={}){
 if(!r)return {label:'Carregando',kind:'local',confirmed:false};
 if(busy)return {label:'Sincronizando…',kind:'pending',confirmed:false};
 if(sandbox||['local','sandbox'].includes(r.game.playerId))return {label:sandbox?'Teste · local':'Somente local',kind:'local',confirmed:false};
 const confirmed=cloudConfirmed(r),last=r.lastSync?new Date(r.lastSync).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit',timeZone:'America/Sao_Paulo'}):'';
 if(error)return {label:last?'Pendente · '+last:'Nuvem pendente',kind:'error',confirmed:false};
 if(!online)return {label:confirmed?'Offline · '+last:'Offline · pendente',kind:confirmed?'local':'pending',confirmed:false};
 if(confirmed)return {label:'Nuvem ✓ '+last,kind:'confirmed',confirmed:true};
 return {label:last?'Pendente · '+last:'Nuvem pendente',kind:'pending',confirmed:false};
}
export async function syncProfile(record,{request,persist,makeId,validate,restore=false,now=Date.now}){
 // Copy on acknowledgement: on IndexedDB failure the previous durable request
 // remains available, even if the server has already committed it.
 const commit=async patch=>{const next={...record,...patch};await persist(next);Object.assign(record,next);};
 const checked=response=>{if(!response||!Number.isInteger(response.rev)||response.rev<0||!Number.isFinite(response.serverNow))throw Error('Confirmação da nuvem inválida. Save local preservado.');return response;};
 const avatar=(game,response)=>response.avatar&&validate({...game,avatar:response.avatar})?{...game,avatar:response.avatar}:game;
 const clockPatch=response=>({clockOffset:response.serverNow-now()});
 const pull=async()=>checked(await request({action:'pull',playerId:record.game.playerId}));
 if(restore||!cloudDirty(record)){
  const response=await pull();
  if(!validRemote(response,record,validate))throw Error('Nenhum save válido na nuvem. O save local foi preservado.');
  if(!restore&&response.rev<record.rev)throw Error('A revisão remota é anterior à local. O save local foi preservado.');
  const changed=restore||response.rev!==record.rev;
  const game=avatar(changed?response.game:record.game,response);
  await commit({game,rev:response.rev,syncedSeq:game.seq,pending:null,lastSync:now(),...clockPatch(response)});
  return {kind:restore?'restored':changed?'pulled':'confirmed',rev:record.rev};
 }
 // Um pedido antigo pode ter sido confirmado no servidor após um timeout.
 // Confirma o lote antigo e depois envia o snapshot mais recente; nunca exibe
 // confirmação de nuvem enquanto houver alterações locais por enviar.
 for(let i=0;i<3&&cloudDirty(record);i++){
  if(!record.pending)await commit({pending:{requestId:makeId(),baseRev:record.rev,game:structuredClone(record.game)}});
  const sent=record.pending;
  const response=checked(await request({action:'push',playerId:record.game.playerId,...sent}));
  if(response.rev!==sent.baseRev+1)throw Error('Revisão inesperada da nuvem. Save local preservado.');
  const complete=sent.game.seq===record.game.seq;
  await commit({game:avatar(record.game,response),rev:response.rev,syncedSeq:sent.game.seq,pending:null,...clockPatch(response),...(complete?{lastSync:now()}:{})});
 }
 if(cloudDirty(record))throw Error('Ainda há alterações locais por enviar. Salve novamente.');
 return {kind:'confirmed',rev:record.rev};
}
