// Catalogs scroll vertically. Only the available width determines the number of columns.
const rules={
 encounters:{min:188,max:6}, map:{min:210,max:5},
 domains:{min:200,max:5}, army:{min:160,max:7},
 missionBoard:{min:215,max:5}, activeMissions:{min:264,max:4},
 games:{min:196,max:6}, quests:{min:190,max:5},
 history:{min:240,max:4}, build:{min:195,max:5}
};
export function gridLayout(key,width){
 const r=rules[key.split(':')[0]]||rules.encounters;
 const mobile=width<600;
 const cols=mobile?(width<290||key==='activeMissions'||key==='history'?1:2):Math.min(r.max,Math.max(2,Math.floor((width+6)/(r.min+6))));
 return {cols};
}
