const {chromium}=require('playwright');
const assert=require('node:assert/strict'),fs=require('node:fs');
const base=process.env.CODEX_URL||'http://127.0.0.1:8080/docs/';
const pages=['index','atlas','bestiario','almanaque','economia','laboratorio','expedicoes','alquimia','produtividade','observatorio'];
const sizes=[[360,640],[390,844],[412,915],[844,390],[768,1024],[1366,768],[1920,1080]];
(async()=>{const browser=await chromium.launch({headless:true,args:['--no-sandbox'],executablePath:process.env.MC_CHROME||undefined});let failures=0;fs.mkdirSync('codex-report',{recursive:true});try{
for(const [width,height] of sizes){const ctx=await browser.newContext({viewport:{width,height},acceptDownloads:true});for(const name of pages){const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400&&r.url().startsWith(base))errors.push(r.status()+' '+r.url());});try{
await p.goto(base+name+'.html');const ready=name==='index'?'#reader h2':name==='observatorio'?'#stats .stat':pages.indexOf(name)<5?'#cards .card':'#results .stat';await p.locator(ready).first().waitFor({timeout:15000});
if(name==='index'){await p.locator('#search').fill('grama cortada');await p.locator('#results a').first().waitFor();await p.locator('#searchCategory').selectOption('Regiões');assert.match(await p.locator('#results a').first().textContent(),/Grama.Cortada/i);await p.locator('#search').fill('');}
if(name==='atlas'){const href=await p.locator('a[href*="observatorio.html?site="]').first().getAttribute('href');assert.ok(href.includes('site='));}
if(name==='bestiario'){const href=await p.locator('a[href*="alquimia.html?species="]').first().getAttribute('href');assert.ok(href.includes('species='));}
if(name==='observatorio'){await p.locator('#hours').fill('6');await p.locator('#run').click();assert.ok(await p.locator('#timeline tr').count()>=2);const download=p.waitForEvent('download');await p.locator('#export').click();assert.match((await download).suggestedFilename(),/population\.json$/);}
assert.equal(await p.locator('#error').count()?await p.locator('#error').textContent():'','');
const overflow=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);assert.ok(overflow<=2,'horizontal overflow '+overflow);
}catch(e){errors.push(String(e));}if(width===390||width===1366||errors.length)await p.screenshot({path:'codex-report/'+name+'-'+width+'.png'});if(errors.length)failures++;console.log(JSON.stringify({name,width,height,errors}));await p.close();}await ctx.close();}
}finally{await browser.close();}if(failures)process.exitCode=1;})().catch(e=>{console.error(e);process.exitCode=1;});
