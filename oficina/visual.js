// Adaptador do Pixel Sprite Generator MIT. As máscaras, paletas e camadas são próprias.
export const families=['humanoide','fera','inseto','espectro','abissal','vegetal'];
export const palettes={osso:['#292531','#a09378','#e9dfb8'],sangue:['#2c1423','#782b3b','#f18460'],musgo:['#162827','#477450','#a4ce78'],abismo:['#171e38','#3a6882','#89dbe7'],sepulcro:['#211c30','#786c99','#ded1ed']};
export function randomSeed(seed){let n=2166136261;for(const ch of String(seed)){n^=ch.charCodeAt(0);n=Math.imul(n,16777619);}return()=>{n=(n+0x6D2B79F5)>>>0;let t=n;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296;};}
export function makeMask(family,horns){
 const w=12,h=24,arr=[];
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  let d=11-x,body=false,edge=false;
  if(family==='humanoide'){body=(y>=3&&y<=9&&d<=4)||(y>=10&&y<=17&&d<=6)||(y>=18&&y<=22&&d>=2&&d<=4);edge=y>=10&&y<=16&&d<=9;}
  if(family==='fera'){body=(y>=5&&y<=11&&d<=5)||(y>=11&&y<=18&&d<=9)||(y>=19&&y<=22&&d>=4&&d<=7);edge=y>12&&y<21&&d<=10;}
  if(family==='inseto'){body=(y>=3&&y<=6&&d<=3)||(y>=7&&y<=19&&d<=5);edge=y>=7&&y<=20&&d>=5&&d<=11&&y%4<=1;}
  if(family==='espectro'){body=y>=3&&y<=22&&d<=Math.max(2,9-Math.abs(y-13)*.52);edge=y>=15&&y<=23&&d<=8;}
  if(family==='abissal'){body=(y>=2&&y<=13&&d<=7)||(y>=14&&y<=19&&d<=4);edge=y>=14&&y<=23&&d<=11&&((d+y)%4<=1);}
  if(family==='vegetal'){body=(y>=5&&y<=19&&d<=5)||(y>=20&&y<=23&&d<=7);edge=y>=1&&y<=17&&d<=11&&((d+y)%3===0||y<8);}
  if(horns&&y<=6&&d>=3&&d<=7&&Math.abs(d-(6-y*.5))<1.2)body=true;
  arr.push(body?2:edge?1:0);
 }
 return arr;
}
export function renderMonster(canvas,opts){
 const ctx=canvas.getContext('2d'),rng=randomSeed(opts.seed),palette=palettes[opts.palette]||opts.colors||palettes.osso;
 canvas.width=24;canvas.height=24;ctx.imageSmoothingEnabled=false;
 const m=new window.psg.Mask(makeMask(opts.family,opts.horns),12,24,true,false);
 const s=new window.psg.Sprite(m,{colored:true,random:rng,edgeBrightness:.24,brightnessNoise:.3});ctx.drawImage(s.canvas,0,0);
 const image=ctx.getImageData(0,0,24,24),data=image.data;
 const colors=palette.map(c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5),16)]);
 for(let i=0;i<data.length;i+=4){if(!data[i+3])continue;const v=(data[i]+data[i+1]+data[i+2])/765;const col=colors[v<.27?0:v<.63?1:2];data.set([...col,data[i+3]],i);}
 ctx.putImageData(image,0,0);
 if(opts.eyes){ctx.fillStyle=palette[2];ctx.fillRect(8,8,2,1);ctx.fillRect(14,8,2,1);}
}
