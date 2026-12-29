// Silhuetas e camadas originais da Oficina da Carcaça. Renderização raster em 48x48.
import {randomSeed} from './visual.js';
export const anatomy={
 humanoide:'Humanoide',esqueleto:'Esqueleto',zumbi:'Zumbi',liche:'Liche',demonio:'Demônio',ogro:'Ogro',
 lobo:'Lobo / cão',felino:'Felino',urso:'Urso',javali:'Javali',rato:'Roedor',cervo:'Cervo',
 ave:'Ave',morcego:'Morcego',draco:'Draco',serpente:'Serpente',enguia:'Enguia',peixe:'Peixe',tubarao:'Tubarão',
 aranha:'Aranha',escorpiao:'Escorpião',caranguejo:'Caranguejo',besouro:'Besouro',polvo:'Polvo',
 slime:'Limo',golem:'Golem',fungo:'Fungo',arvore:'Ent',planta:'Planta carnívora',espectro:'Espectro',olho:'Olho flutuante',abissal:'Horror abissal',
 abstrato:'Procedural abstrato (legado)'
};
export const colors={
 osso:['#27232c','#827967','#c2b49a','#f1e6c4'],sangue:['#291722','#743249','#bf5266','#f79b80'],musgo:['#182926','#435e43','#83a957','#cbdc84'],
 abismo:['#152439','#2c5877','#4e9db1','#a8e9ed'],sepulcro:['#231e33','#51476b','#937caf','#dbc6e7'],
 cobre:['#302026','#7c4937','#ba8654','#f2bf77'],cinza:['#242831','#555c6d','#9298a3','#d0d4d5'],
 gelo:['#203542','#486a91','#9ad3e6','#edfaff'],veneno:['#1c2b24','#486c39','#a3c54d','#e8f794'],
 noite:['#181c2b','#333c56','#677aa1','#c4cde7'],areia:['#332721','#89603c','#d2a56b','#f9ddb4'],
 fogo:['#371e26','#933e32','#db783e','#ffde85'],jade:['#182d2e','#316b65','#69ac90','#c1e8ac'],
 ocre:['#38252b','#89533c','#d79745','#f7d880'],fantasma:['#232d3a','#4d647d','#86b2c3','#d4efed'],
 rosa:['#332238','#734765','#bd79a0','#f1c7d6'],obsidiana:['#15161c','#363346','#685875','#bba6ca'],
 marfim:['#342a26','#8d6a4e','#d9c6a3','#fff1d7'],metal:['#212a2d','#456267','#88aeb1','#d1e3dc'],
 custom:['#27232c','#827967','#c2b49a','#f1e6c4']
};
export const parts={
 crest:{none:'Nenhum',horns:'Chifres',antlers:'Galhada',spines:'Espinhos',crown:'Coroa',ears:'Orelhas longas',antennae:'Antenas',fin:'Crista'},
 wings:{none:'Nenhuma',bat:'Membrana',feather:'Penas',insect:'Inseto',spectral:'Etérea'},
 tail:{none:'Nenhuma',long:'Longa',barbed:'Farpada',fish:'Nadadeira',bone:'Óssea',flame:'Chama'},
 armor:{none:'Nenhuma',plates:'Placas',bone:'Ossos',runes:'Runas',cloth:'Manto',shell:'Carapaça'},
 eyes:{none:'Sem olhos',pair:'Dois',single:'Único',triple:'Três',many:'Múltiplos',glow:'Fosforescentes'},
 pattern:{none:'Nenhuma',stripes:'Listras',spots:'Manchas',scars:'Cicatrizes',runes:'Runas',cracks:'Rachaduras'}
};
const partDefaults={crest:'none',wings:'none',tail:'none',armor:'none',eyes:'pair',pattern:'none'};
export function guessAnatomy(record){
 const s=(record.name+' '+record.type+' '+(record.appearance||'')).toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 for(const [rx,id] of [[/enguia/,'enguia'],[/tubarao/,'tubarao'],[/aracne|aranha/,'aranha'],[/escorpiao/,'escorpiao'],[/caranguejo|crustaceo/,'caranguejo'],[/lula|polvo|tentacul/,'polvo'],[/besouro|inseto/,'besouro'],[/morcego/,'morcego'],[/coruja|ave |corvo|urubu/,'ave'],[/cervo|galhada/,'cervo'],[/cao |lobo|canino/,'lobo'],[/gato|felino|onca/,'felino'],[/urso/,'urso'],[/javali|porco/,'javali'],[/rato |roedor/,'rato'],[/draco|dragao/,'draco'],[/serpente|cobra/,'serpente'],[/peixe/,'peixe'],[/micelio|fungo|cogumelo/,'fungo'],[/arvore|tronco|ent /,'arvore'],[/cardo|vegetal|flora|planta/,'planta'],[/esqueleto|ossada/,'esqueleto'],[/zumbi|cadaver|morto.vivo/,'zumbi'],[/liche|lich/,'liche'],[/golem|constructo|pedra/,'golem'],[/limo|gelatina|slime/,'slime'],[/demonio/,'demonio'],[/espirito|fantasma|espectro|vulto/,'espectro'],[/abissal|horror/,'abissal']])if(rx.test(s))return id;
 return record.type==='yokai'||/humanoide|pessoa|human|escrivao/i.test(s)?'humanoide':'abissal';
}
export function anatomyDefaults(id){
 const v={anatomy:id,palette:'sepulcro',...partDefaults,scale:100,flip:false,custom:[...colors.custom]};
 if(['esqueleto','liche'].includes(id))v.palette='osso';
 if(['planta','fungo','arvore','slime'].includes(id))v.palette='musgo';
 if(['enguia','peixe','tubarao','polvo','caranguejo','abissal'].includes(id))v.palette='abismo';
 if(['demonio','draco'].includes(id))v.palette='sangue';
 if(id==='cervo')v.crest='antlers';
 if(id==='demonio')v.crest='horns';
 if(id==='draco'){v.crest='spines';v.wings='bat';v.tail='barbed';}
 if(id==='morcego')v.wings='bat';
 if(id==='ave')v.wings='feather';
 if(id==='besouro')v.crest='antennae';
 if(id==='esqueleto')v.armor='bone';
 if(id==='liche')v.armor='cloth';
 if(id==='caranguejo')v.armor='shell';
 if(id==='olho')v.eyes='single';
 return v;
}
const validHex=x=>typeof x==='string'&&/^#[\da-f]{6}$/i.test(x);
export function visualConfig(v={}){
 const id=Object.hasOwn(anatomy,v.anatomy)?v.anatomy:'abstrato',d=anatomyDefaults(id);
 for(const [k,options] of Object.entries(parts))if(Object.hasOwn(options,v[k]))d[k]=v[k];
 return {...d,legacyFamily:['humanoide','fera','inseto','espectro','abissal','vegetal'].includes(v.legacyFamily)?v.legacyFamily:'abissal',palette:Object.hasOwn(colors,v.palette)?v.palette:d.palette,seed:String(v.seed||'carcaca').slice(0,100),scale:Math.max(75,Math.min(115,Number(v.scale)||100)),flip:!!v.flip,custom:Array.isArray(v.custom)&&v.custom.length===4&&v.custom.every(validHex)?v.custom:d.custom};
}
export function generateVariants(config,count=8){const a=visualConfig(config),r=randomSeed(a.seed+'-variants');return Array.from({length:count},(_,i)=>({...a,seed:a.seed+'-'+i,palette: i===0?a.palette:Object.keys(colors).filter(k=>k!=='custom')[Math.floor(r()*(Object.keys(colors).length-1))],pattern:Object.keys(parts.pattern)[Math.floor(r()*Object.keys(parts.pattern).length)],crest:i%3===0?a.crest:Object.keys(parts.crest)[Math.floor(r()*Object.keys(parts.crest).length)],scale:80+Math.floor(r()*36)}))}
export function renderAnatomy(canvas,raw){
 const v=visualConfig(raw),palette=v.palette==='custom'?v.custom:colors[v.palette],r=randomSeed(v.seed),[o,s,m,h]=palette;
 canvas.width=48;canvas.height=48;const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=false;
 // Draw on a 48px grid. Geometry is integer raster, including filled ellipses and polygons.
 const pixel=(x,y,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),1,1)};
 const rect=(x,y,w,hh,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(hh))};
 function ellipse(x,y,rx,ry,c){for(let yy=Math.ceil(y-ry);yy<=y+ry;yy++)for(let xx=Math.ceil(x-rx);xx<=x+rx;xx++)if(((xx-x)/rx)**2+((yy-y)/ry)**2<=1)pixel(xx,yy,c)}
 function poly(points,c){const xs=points.map(x=>x[0]),ys=points.map(x=>x[1]);for(let y=Math.floor(Math.min(...ys));y<=Math.max(...ys);y++)for(let x=Math.floor(Math.min(...xs));x<=Math.max(...xs);x++){let inside=false;for(let i=0,j=points.length-1;i<points.length;j=i++){const [a,b]=points[i],[d,e]=points[j];if((b>y+.5)!==(e>y+.5)&&x+.5<(d-a)*(y+.5-b)/(e-b)+a)inside=!inside;}if(inside)pixel(x,y,c)}}
 function shape(x,y,rx,ry){ellipse(x,y,rx+1,ry+1,o);ellipse(x,y,rx,ry,s);ellipse(x-1,y-2,Math.max(1,rx-2),Math.max(1,ry-2),m);ellipse(x-Math.floor(rx/3),y-Math.floor(ry/2),Math.max(1,rx/3),Math.max(1,ry/4),h)}
 function line(x,y,X,Y,c,w=1){const n=Math.max(Math.abs(X-x),Math.abs(Y-y),1);for(let i=0;i<=n;i++)rect(x+(X-x)*i/n-w/2,y+(Y-y)*i/n-w/2,w,w,c)}
 function limb(points,w){for(let i=1;i<points.length;i++)line(...points[i-1],...points[i],o,w+2);for(let i=1;i<points.length;i++)line(...points[i-1],...points[i],s,w);for(let i=1;i<points.length;i++)line(points[i-1][0]-1,points[i-1][1]-1,points[i][0]-1,points[i][1]-1,m,1)}
 let face=[24,15],body=[24,28],headR=5;
 const id=v.anatomy;
 // Behind-body attachments, attached to the creature's central mass.
 if(v.wings!=='none')for(const side of [-1,1]){
 const X=x=>24+side*x;
 const wing=[[X(2),24],[X(10),12],[X(20),6],[X(22),20],[X(18),29],[X(12),24],[X(5),31]];
 poly(wing,o);poly([[X(3),23],[X(11),15],[X(19),9],[X(19),21],[X(17),26],[X(12),21],[X(5),28]],v.wings==='spectral'?h:s);
 if(v.wings==='feather'||v.wings==='insect')for(let i=0;i<4;i++)line(X(8+i*3),15+i,X(7+i*4),25-(i%2)*4,m,2);
 else{line(X(5),24,X(19),10,m);line(X(12),17,X(17),26,m);}
 }
 if(v.tail!=='none'){limb([[28,31],[36,35],[42,30],[44,23]],3);if(v.tail==='barbed')poly([[43,20],[47,24],[40,25]],h);if(v.tail==='fish')poly([[43,23],[47,16],[47,29]],m);if(v.tail==='bone')for(let i=0;i<3;i++)rect(34+i*3,32-i,2,2,h);if(v.tail==='flame')poly([[42,28],[40,21],[45,16],[47,23]],h);}
 const hum=['humanoide','esqueleto','zumbi','liche','demonio','ogro','golem'].includes(id);
 const quad=['lobo','felino','urso','javali','rato','cervo','draco'].includes(id);
 if(hum){
 const big=id==='ogro'||id==='golem',w=big?10:7;face=[24,12];body=[24,25];headR=big?7:5;
 limb([[20,29],[18,35],[17,42]],big?6:4);limb([[28,29],[30,35],[31,42]],big?6:4);
 limb([[18,20],[13,28],[12,33]],big?6:4);limb([[30,20],[35,28],[36,33]],big?6:4);
 shape(24,25,w,10);shape(24,12,headR,6);rect(20,17,8,2,s);rect(17,41,7,3,o);rect(27,41,7,3,o);
 if(id==='esqueleto'){rect(22,21,4,13,h);for(let n=0;n<3;n++){rect(18,21+n*3,12,1,h);rect(20,22+n*3,8,1,o);}rect(20,15,8,3,h);for(let n=0;n<3;n++)rect(21+n*2,15,1,3,o)}
 if(id==='zumbi'){rect(19,10,6,2,s);rect(28,20,3,6,o);rect(12,29,4,2,h)}
 if(id==='liche')poly([[14,17],[34,17],[40,44],[8,44]],s);
 if(id==='demonio'){poly([[17,30],[20,36],[15,42]],o);poly([[30,30],[28,36],[33,42]],o);}
 if(id==='golem'){for(const [x,y] of [[16,23],[24,21],[29,27],[20,31]]){rect(x,y,6,4,o);rect(x,y,5,2,m);}}
 }else if(quad){
 const huge=id==='urso',small=id==='rato',long=id==='cervo',dragon=id==='draco';body=[26,28];face=[13,long?13:20];headR=huge?7:small?4:5;
 limb([[17,29],[15,36],[15,long?44:40]],small?2:4);limb([[31,30],[33,36],[34,long?44:40]],small?2:4);
 limb([[22,31],[20,38],[20,42]],small?2:3);limb([[35,29],[37,37],[37,42]],small?2:3);
 shape(27,28,huge?13:small?10:12,huge?10:7);
 if(long||dragon)limb([[18,27],[15,20],[13,14]],long?5:7);
 shape(13,face[1],headR,huge?6:5);shape(8,face[1]+2,id==='javali'?5:4,3);
 if(['lobo','felino','rato'].includes(id)){poly([[10,face[1]-3],[9,face[1]-9],[14,face[1]-5]],o);poly([[15,face[1]-4],[18,face[1]-9],[19,face[1]-2]],m)}
 if(id==='javali'){poly([[7,face[1]+3],[4,face[1]+5],[7,face[1]-1]],h);for(let i=0;i<4;i++)poly([[22+i*4,21],[24+i*4,16],[26+i*4,22]],o);}
 if(id==='urso')ellipse(9,face[1]-5,3,3,s);if(id==='rato')limb([[37,28],[44,33],[46,39]],2);if(id==='felino')limb([[37,27],[43,19],[45,15]],2);
 if(id==='draco'){poly([[9,17],[4,19],[10,22]],m);for(let i=0;i<5;i++)poly([[18+i*4,22],[20+i*4,17],[22+i*4,22]],h);}
 }else if(['serpente','enguia'].includes(id)){
 face=[11,17];body=[25,30];headR=5;
 limb([[36,37],[14,38],[11,32],[31,27],[36,20],[27,15],[14,17]],id==='enguia'?6:7);
 shape(12,17,7,4);if(id==='enguia')for(let i=0;i<6;i++)rect(16+i*3,29-(i%3)*2,2,2,h);
 else{line(7,19,3,22,h,1);line(3,22,1,20,h,1)}
 }else if(['peixe','tubarao'].includes(id)){
 face=[12,24];body=[24,24];headR=5;poly([[31,24],[45,12],[43,24],[45,36]],o);poly([[32,24],[43,16],[41,24],[43,32]],m);
 shape(22,24,id==='tubarao'?16:12,id==='tubarao'?7:10);poly([[19,18],[25,7],[30,18]],o);poly([[21,18],[25,10],[28,18]],s);poly([[24,27],[34,35],[27,25]],s);line(13,29,7,27,o,1);if(id==='tubarao')for(let i=0;i<4;i++)rect(7+i*2,28,1,2,h);
 }else if(['aranha','escorpiao','caranguejo','besouro'].includes(id)){
 face=[24,19];body=[24,28];headR=4;
 for(const side of [-1,1])for(let i=0;i<(id==='besouro'?3:4);i++){let y=19+i*5,X=24+side*7;limb([[X,y],[24+side*(13+i%2),y-5],[24+side*20,y+4]],2);}
 if(id==='caranguejo'||id==='escorpiao')for(const side of [-1,1]){limb([[24+side*6,23],[24+side*14,17],[24+side*17,10]],3);shape(24+side*17,10,5,5);poly([[24+side*17,5],[24+side*11,1],[24+side*15,9]],h);}
 shape(24,28,id==='caranguejo'?12:9,10);shape(24,18,5,5);
 if(id==='escorpiao'){limb([[26,34],[35,37],[43,30],[42,17],[34,9]],4);poly([[34,9],[29,10],[33,14]],h);}
 if(id==='besouro')line(24,25,24,38,o,2);
 }else if(id==='polvo'||id==='abissal'){
 face=[24,15];body=[24,23];headR=9;
 for(let i=0;i<8;i++){const x=8+i*4;limb([[22+(i-3)*2,27],[x,34],[x+(i%2?3:-3),41]],3);rect(x,36,2,2,h);}
 shape(24,19,id==='abissal'?12:10,14);
 }else if(id==='ave'||id==='morcego'){
 face=[24,16];body=[24,28];headR=5;
 if(id==='ave'){limb([[21,33],[17,42]],2);limb([[27,33],[31,42]],2);shape(24,29,10,12);poly([[20,37],[24,45],[28,37]],o);shape(24,15,7,7);poly([[21,18],[27,18],[24,24]],h);}
 else{shape(24,27,6,8);shape(24,15,5,5);poly([[19,13],[18,5],[23,12]],m);poly([[25,12],[30,5],[29,14]],m);}
 }else if(id==='slime'){
 face=[24,24];body=[24,30];headR=6;ellipse(24,33,18,10,o);ellipse(24,32,17,9,s);shape(24,27,14,12);ellipse(18,23,5,2,h);for(let i=0;i<4;i++)ellipse(11+i*8,39,4,2,m);
 }else if(id==='fungo'||id==='arvore'||id==='planta'){
 face=[24,23];body=[24,30];headR=5;
 if(id==='fungo'){limb([[20,32],[16,42]],4);limb([[28,32],[32,42]],4);shape(24,30,7,10);ellipse(24,15,19,10,o);ellipse(24,14,17,9,s);ellipse(23,12,15,7,m);for(let i=0;i<5;i++)ellipse(12+i*6,10+(i%2)*5,2,2,h);}
 if(id==='arvore'){limb([[23,33],[15,42],[9,44]],6);limb([[26,33],[33,41],[39,43]],6);limb([[19,24],[9,16],[4,7]],5);limb([[29,24],[39,15],[44,7]],5);shape(24,27,8,14);for(let i=0;i<5;i++)shape(9+i*7,10+(i%2)*3,7,5);}
 if(id==='planta'){limb([[24,34],[24,42]],5);poly([[24,37],[4,25],[12,38],[22,41]],m);poly([[25,37],[44,25],[36,39],[27,41]],m);shape(24,17,13,12);ellipse(24,20,10,6,o);for(let i=0;i<5;i++)poly([[15+i*4,17],[18+i*4,21],[16+i*4,23]],h);}
 }else if(id==='olho'){face=[24,22];body=[24,22];headR=8;shape(24,23,15,14);ellipse(24,23,10,9,h);ellipse(24,23,6,7,m);ellipse(24,23,2,5,o);for(let i=0;i<6;i++)limb([[15+i*4,33],[12+i*5,42]],2);}
 else {face=[24,16];body=[24,28];headR=7;poly([[12,23],[16,7],[32,7],[37,24],[38,42],[30,37],[24,45],[18,37],[9,42]],o);poly([[14,23],[18,9],[30,9],[35,24],[36,39],[30,34],[24,41],[18,34],[11,39]],s);shape(24,17,8,8);poly([[20,22],[29,22],[34,36],[15,36]],m);}
 // Foreground equipment and detail layers.
 if(v.armor!=='none'){
  const [x,y]=body;
  if(v.armor==='cloth')poly([[x-10,y-7],[x+10,y-7],[x+13,y+14],[x-13,y+14]],s);
  if(v.armor==='plates'||v.armor==='shell')for(let i=0;i<3;i++){rect(x-6,y-5+i*5,12,4,o);rect(x-5,y-5+i*5,10,2,h);}
  if(v.armor==='bone')for(let i=0;i<3;i++){rect(x-5,y-5+i*5,10,2,h);rect(x-1,y-5+i*5,2,4,o);}
  if(v.armor==='runes'){rect(x-4,y-5,8,9,o);line(x-3,y+1,x+3,y-4,h);line(x-3,y-4,x+3,y+1,h);}
 }
 for(let i=0;i<(v.pattern==='none'?0:5);i++){const x=body[0]-5+Math.floor(r()*11),y=body[1]-4+Math.floor(r()*9);
 if(v.pattern==='spots')ellipse(x,y,1,1,h);if(v.pattern==='stripes')line(x-2,y,x+2,y+2,s,2);if(v.pattern==='scars'||v.pattern==='cracks')line(x-2,y-2,x+1,y+2,o);if(v.pattern==='runes'){pixel(x,y,h);pixel(x+1,y+1,h);pixel(x,y+2,h);}}
 const [fx,fy]=face;const Y=fy-headR;
 if(v.crest!=='none'){
 for(const side of [-1,1]){const a=fx+side*4;switch(v.crest){
 case 'horns':poly([[a-2,Y+3],[a+2,Y+3],[a+side*4,Y-6]],o);poly([[a-1,Y+2],[a+1,Y+1],[a+side*4,Y-5]],h);break;
 case 'antlers':limb([[a,Y+2],[a+side*3,Y-5],[a+side*5,Y-9]],2);line(a+side*3,Y-5,a+side*7,Y-4,h,2);line(a+side*4,Y-7,a+side*1,Y-10,h,1);break;
 case 'ears':poly([[a-2,Y+2],[a+side*5,Y-6],[a+2,Y+4]],m);break;
 case 'antennae':line(a,Y+2,a+side*5,Y-6,h,1);ellipse(a+side*5,Y-6,2,2,m);break;
 case 'spines':poly([[a-3,Y+2],[a,Y-4],[a+3,Y+2]],h);break;
 case 'fin':poly([[a-3,Y+2],[a,Y-5],[a+4,Y+3]],m);break;
 case 'crown':poly([[fx-6,Y+2],[fx-6,Y-4],[fx-2,Y],[fx,Y-6],[fx+3,Y],[fx+6,Y-4],[fx+6,Y+3]],h);break;
 }}}
 if(v.eyes!=='none'&&id!=='olho'){
 const c=v.eyes==='glow'?'#ffef9e':h,pos=v.eyes==='single'?[[fx,fy]]:v.eyes==='triple'?[[fx-3,fy],[fx+3,fy],[fx,fy-3]]:v.eyes==='many'?[[fx-4,fy],[fx,fy],[fx+4,fy],[fx-2,fy-3],[fx+2,fy-3]]:quad||['peixe','tubarao','enguia','serpente'].includes(id)?[[fx-2,fy-1]]:[[fx-3,fy],[fx+3,fy]];
 for(const [x,y] of pos){rect(x-1,y-1,3,3,o);rect(x,y,1,1,c);if(v.eyes==='glow')pixel(x+1,y,c);}
 }
 // Scale and mirror while retaining nearest-neighbour pixels.
 if(v.scale!==100||v.flip){const temp=document.createElement('canvas');temp.width=48;temp.height=48;temp.getContext('2d').drawImage(canvas,0,0);ctx.clearRect(0,0,48,48);ctx.save();ctx.translate(v.flip?48:0,0);if(v.flip)ctx.scale(-1,1);const n=Math.round(48*v.scale/100);ctx.drawImage(temp,Math.round((48-n)/2),48-n,n,n);ctx.restore();}
}
