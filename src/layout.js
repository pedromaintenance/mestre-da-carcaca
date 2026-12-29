// Visual pagination only: no game state or save mutation.
const rules={
 encounters:{min:188,row:216,chrome:180,max:6}, map:{min:210,row:180,chrome:85,max:5},
 domains:{min:200,row:112,chrome:85,max:5}, army:{min:160,row:183,chrome:160,max:7},
 missionBoard:{min:215,row:106,chrome:142,max:5}, activeMissions:{min:264,row:145,chrome:75,max:4},
 games:{min:196,row:152,chrome:68,max:6}, quests:{min:190,row:110,chrome:75,max:5},
 history:{min:240,row:76,chrome:65,max:4}, build:{min:195,row:146,chrome:70,max:5}
};
export function gridLayout(key,width,height){
 const r=rules[key.split(':')[0]]||rules.encounters;
 // Portrait cards share the width, except active orders with a full timer and action.
 const mobile=width<600;
 const cols=mobile?(width<290||key==='activeMissions'||key==='history'?1:2):Math.min(r.max,Math.max(2,Math.floor((width+6)/(r.min+6))));
 const compact=mobile?.86:1;
 const rows=Math.max(1,Math.min(6,Math.floor(Math.max(0,height-r.chrome-46)/(r.row*compact+6))));
 return {cols,rows,size:cols*rows};
}
export function fitPage(size,cols,overflow){
 return overflow>2&&size>cols?Math.max(cols,size-cols):size;
}
