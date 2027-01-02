export const catalogLink=(page,params={})=>page+'.html'+(Object.keys(params).length?'?'+new URLSearchParams(params):'');
export const siteLink=id=>'atlas.html#site-'+encodeURIComponent(id);
export const creatureLink=id=>catalogLink('bestiario',{q:id});
export const regionEvents=id=>catalogLink('almanaque',{type:'events',region:id});
export function related(parent,items){const p=document.createElement('p');p.className='related';for(const [label,url] of items){const a=document.createElement('a');a.textContent=label;a.href=url;if(p.childNodes.length)p.append(document.createTextNode(' · '));p.append(a);}parent.append(p);}
