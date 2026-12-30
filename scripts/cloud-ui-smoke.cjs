const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const base='http://127.0.0.1:8080/';
const endpoint='https://script.google.com/macros/s/mock/exec';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.MC_CHROME||undefined,headless:true,args:['--no-sandbox']});
 let serverGame=null,revision=1,lastId='',pushes=0,oldFixture;
 const make=async viewport=>{
  const ctx=await browser.newContext({viewport,hasTouch:viewport.width<621,isMobile:viewport.width<621,deviceScaleFactor:1,serviceWorkers:'block'});
  await ctx.route(endpoint,async route=>{
   const p=route.request().postDataJSON();
   let result={ok:true,rev:revision,serverNow:Date.now()};
   if(p.action==='pull')result.game=serverGame;
   else if(p.action==='push'){
    if(p.requestId===lastId)result.duplicate=true;
    else if(p.baseRev!==revision)result={ok:false,error:'Conflito de revisão'};
    else{serverGame=structuredClone(p.game);revision++;pushes++;lastId=p.requestId;result.rev=revision;}
   }
   await route.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify(result)});
  });
  const page=await ctx.newPage();page.on('pageerror',err=>console.error(err));
  await page.goto(base);await page.locator('[data-nav="world"]').waitFor();
  const fixture=await page.evaluate(async ({old,endpoint})=>{
   const {fresh}=await import('/src/engine.js?v=0.4.1');const {save,setActive}=await import('/src/storage.js?v=0.4.1');
   const game=old||fresh();game.playerId='pedro';game.gold=500;if(!old){game.region='vandar';game.legacyAccess=['vandar'];}if(!old)game.units=[{id:'rat',species:'rato',xp:0}];
   const record={game,profile:{id:'pedro',name:'Teste de nuvem'},settings:{url:endpoint,loginUrl:endpoint,token:'x'.repeat(64)},rev:1,syncedSeq:game.seq,lastSync:Date.now(),pending:null,clockOffset:0};
   await save(record);await setActive('pedro');return game;
  },{old:oldFixture,endpoint});
  if(!serverGame){serverGame=structuredClone(fixture);oldFixture=structuredClone(fixture);}
  await page.reload();await page.locator('#saveButton[data-kind="confirmed"]').waitFor();return {ctx,page};
 };
 const pc=await make({width:1366,height:768});
 await pc.page.locator('.team-slot.vacant').first().click();
 await pc.page.locator('dialog[open] [data-action="chooseActor"][data-id="rat"]').click();
 await pc.page.locator('.team-slot.filled[data-id="rat"]').waitFor();
 await pc.page.locator('[data-action="visitSite"][data-id="vandar-criptas"]').click();
 await pc.page.locator('.place-card.current[data-id="vandar-criptas"]').waitFor();
 await pc.page.evaluate(()=>{Math.random=()=>0;});await pc.page.locator('[data-action="explore"][data-id="vandar-criptas"]').click();
 await pc.page.locator('.event-option').first().waitFor();
 const eventTitle=await pc.page.locator('.field-event h3').textContent();
 await pc.page.locator('[data-nav="base"]').click();
 await pc.page.locator('[data-action="baseMode"][data-id="market"]').first().click();
 await pc.page.locator('[data-action="buy"]').click();
 await pc.page.locator('#saveButton[data-kind="pending"]').waitFor();
 // This save is against a test-only network fixture, never the genuine backend.
 await pc.page.locator('#saveButton').click();
 await pc.page.locator('#saveButton[data-kind="confirmed"]').waitFor();
 assert.equal(revision,2);assert.equal(pushes,1);assert.equal(serverGame.diamonds,oldFixture.diamonds+1);assert.equal(serverGame.gold,400);assert.deepEqual(serverGame.combatParty,['rat']);assert.equal(serverGame.exploration.active.site,'vandar-criptas');assert.equal(serverGame.exploration.active.kind,'event');
 const phone=await make({width:390,height:844});
 await phone.page.locator('#hud').getByText(String(serverGame.diamonds),{exact:true}).waitFor();
 await phone.page.locator('#hud').getByText('400',{exact:true}).waitFor();
 await phone.page.locator('.team-slot.filled[data-id="rat"]').waitFor();await phone.page.locator('.field-event h3').filter({hasText:eventTitle}).waitFor();
 assert.equal(await phone.page.locator('#saveButton').getAttribute('data-kind'),'confirmed');
 assert.equal(pushes,1,'opening second clean device must not overwrite the cloud');
 console.log('Save manual PC e recuperação automática da equipe e recursos em celular simulado: OK (backend simulado)');
 await pc.ctx.close();await phone.ctx.close();await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
