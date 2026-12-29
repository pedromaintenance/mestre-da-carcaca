const DB='mestre-da-carcaca-v01';
let db;
export async function openStore(){if(db)return db;db=await new Promise((ok,no)=>{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>r.result.createObjectStore('state');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);});return db;}
async function get(key){const d=await openStore();return new Promise((ok,no)=>{const r=d.transaction('state').objectStore('state').get(key);r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);});}
async function put(key,value){const d=await openStore();return new Promise((ok,no)=>{const tx=d.transaction('state','readwrite');tx.objectStore('state').put(value,key);tx.oncomplete=ok;tx.onerror=()=>no(tx.error);tx.onabort=()=>no(tx.error);});}
export const load=async()=>{const id=await get('active');return id?get('profile:'+id):null;};
export const loadProfile=id=>get('profile:'+id);
export const loadLegacy=()=>get('save');
export const loadEndpoint=()=>get('endpoint');
export const setEndpoint=url=>put('endpoint',url);
export const save=o=>put('profile:'+o.game.playerId,o);
export const setActive=id=>put('active',id);
