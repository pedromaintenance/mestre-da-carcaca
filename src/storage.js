const DB='mestre-da-carcaca-v01';
let db;
export async function openStore(){if(db)return db;db=await new Promise((ok,no)=>{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>r.result.createObjectStore('state');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);});return db;}
export async function load(){const d=await openStore();return new Promise((ok,no)=>{const r=d.transaction('state').objectStore('state').get('save');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);});}
export async function save(o){const d=await openStore();return new Promise((ok,no)=>{const tx=d.transaction('state','readwrite');tx.objectStore('state').put(o,'save');tx.oncomplete=ok;tx.onerror=()=>no(tx.error);tx.onabort=()=>no(tx.error);});}
