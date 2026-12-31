const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{let failures=0;const browser=await chromium.launch({executablePath:process.env.MC_CHROME||undefined,headless:true,args:['--no-sandbox']});
for(const [w,h] of [[360,640],[390,844],[412,915],[768,1024],[1366,768],[1920,1080],[844,390]]){
 const ctx=await browser.newContext({viewport:{width:w,height:h},isMobile:w<621,hasTouch:w<621,deviceScaleFactor:1});const p=await ctx.newPage();let errors=[];
 p.on('pageerror', e=>errors.push(e.message));await p.goto('http://127.0.0.1:8080/oficina/jogar.html?teste=1');await p.locator('[data-nav="world"]').waitFor();
 // Reproduce the user's 37-servant collection in this isolated browser context.
 await p.evaluate(async()=>{
  const {loadProfile,save}=await import('/src/storage.js?v=0.8.4');
  const rec=await loadProfile('sandbox');
  const originals=[...rec.game.units];
  while(rec.game.units.length<37){const u=originals[rec.game.units.length%originals.length];rec.game.units.push({...u,id:'scroll-test-'+rec.game.units.length});}
  rec.game.progress.raised=rec.game.units.length;
  rec.game.units[0].professions={gather:200,producer:50};Object.keys(rec.game.resources).forEach(k=>rec.game.resources[k]=50);rec.game.units[0].wounds=6;rec.game.hero.wounds=5;
  rec.game.upgrades.cripta=4;
  await save(rec);
 });
 await p.reload();await p.locator('[data-nav="world"]').waitFor();
 const out={};
 const nav=async(id)=>{await p.locator('[data-nav="'+id+'"]').click()};
 const action=async(a,id)=>{let l=p.locator('[data-action="'+a+'"]'+(id===undefined?'':'[data-id="'+id+'"]')+':enabled').first();await l.click({timeout:2500});};
 const measure=async(name)=>{out[name]=await p.evaluate(()=>{const v=document.querySelector('#view'),grid=v.querySelector('.place-grid,.encounter-grid,.region-grid,.domain-grid,.collection-grid,.career-roster,.mission-board,.quest-list,.history-grid,.mission-active');return [Math.max(0,v.scrollHeight-v.clientHeight),Math.max(0,v.scrollWidth-v.clientWidth),grid?.children.length||0,grid?getComputedStyle(grid).gridTemplateColumns.split(' ').length:0]});};
 const measureWeakest=async()=>{
  const d=p.locator('.weakest-review[open]');await d.waitFor();
  const result=await d.evaluate(el=>{
   const r=el.getBoundingClientRect(),roster=el.querySelector('.weakest-roster'),rr=roster.getBoundingClientRect();
   const footer=el.querySelector('.weakest-footer').getBoundingClientRect(),head=el.querySelector('.choice-head').getBoundingClientRect();
   const cards=[...roster.querySelectorAll('.weakest-card')].map(c=>{
    const cr=c.getBoundingClientRect(),sprite=c.querySelector('canvas,img').getBoundingClientRect(),info=c.querySelector('.weakest-info').getBoundingClientRect();
    return {w:sprite.width,h:sprite.height,separate:sprite.right<=info.left+1,inside:sprite.left>=cr.left-1&&sprite.bottom<=cr.bottom+1,visible:cr.top>=rr.top-1&&cr.bottom<=rr.bottom+1};
   });
   return {cards,overflow:roster.scrollHeight-roster.clientHeight,vertical:el.scrollHeight-el.clientHeight,horizontal:el.scrollWidth-el.clientWidth,controls:head.top>=r.top&&footer.bottom<=r.bottom&&r.top>=0&&r.bottom<=innerHeight+1};
  });
  assert.equal(result.cards.length,5,'five-member team');
  assert.ok(result.overflow<=2&&result.vertical<=2&&result.horizontal<=2&&result.controls,JSON.stringify(result));
  assert.ok(result.cards.every(c=>c.w<=36.5&&c.h<=36.5&&c.separate&&c.inside&&c.visible),JSON.stringify(result));
 };
 try{
 await measure('atlas');
 assert.equal(out.atlas[2],20,'all regions');
 const assertScroll=async(selector)=>{
  const results=await p.evaluate(sel=>{
   const v=document.querySelector('#view'),cards=v.querySelectorAll(sel),last=cards[cards.length-1];
   const nav=document.querySelector('#nav').getBoundingClientRect().top,header=document.querySelector('header').getBoundingClientRect().top;
   v.scrollTop=v.scrollHeight;
   const bottom=last.getBoundingClientRect().bottom,viewBottom=v.getBoundingClientRect().bottom;
   const result={count:cards.length,scroll:v.scrollTop,overflow:v.scrollHeight-v.clientHeight,visible:bottom<=viewBottom+2,navFixed:nav===document.querySelector('#nav').getBoundingClientRect().top,headerFixed:header===document.querySelector('header').getBoundingClientRect().top};
   return result;
  },selector);
  assert.ok(results.visible&&results.navFixed&&results.headerFixed,JSON.stringify(results));
  if(results.overflow>2)assert.ok(results.scroll>0);
  assert.equal(await p.locator('.pager').count(),0);
  return results;
 };
 await action('saveNow');await p.locator('#notice').filter({hasText:'salvo neste dispositivo'}).waitFor();out.header=await p.locator('header').evaluate(el=>[0,Math.max(0,el.scrollWidth-el.clientWidth),0,0]);await action('worldMode','domains');await measure('domains');await action('domainDetail');await measure('domain-detail');await action('domainBack');await action('worldMode','encounters');await measure('encounters');
 await action('partySlot');const chosen=await p.locator('dialog[open] [data-action="chooseActor"]').first().getAttribute('data-id');await action('chooseActor',chosen);
 await p.locator('.team-slot.filled[data-id="'+chosen+'"]').waitFor();await measure('saved-party');
 await nav('army');await action('bulkHeal');await p.locator('.bulk-dialog[open]').waitFor();assert.equal(await p.locator('.bulk-row').count(),2);await action('bulkHealWhat','hp');await action('bulkBudget','budget');const hd=await p.locator('.bulk-dialog').evaluate(el=>({width:el.scrollWidth-el.clientWidth,footer:el.querySelector('.bulk-footer').getBoundingClientRect().bottom,screen:innerHeight}));assert.ok(hd.width<=2&&hd.footer<=hd.screen+2,JSON.stringify(hd));await action('bulkConfirm');await p.locator('.reward-dialog[open]').filter({hasText:'Legião recuperada'}).waitFor();await p.locator('.reward-continue').click();await measure('servants');assert.equal(out.servants[2],37);await assertScroll('.collection-card');await action('armyMode','careers');await measure('careers');assert.equal(await p.locator('.career-card').count(),37);await assertScroll('.career-card');await action('careerFilter','gather');assert.equal(await p.locator('.career-card').count(),1);await action('unitDetail');assert.equal(await p.locator('.career-progress').count(),12);assert.match(await p.locator('.career-progress').first().textContent(),/Nv. 2/);await action('closeInspect');await action('armyMode','collection');await measure('bestiary');assert.equal(out.bestiary[2],154);await assertScroll('.collection-card');await action('armyMode','corpses');await measure('corpses');
 await nav('missions');await measure('missions');
 const expected=Number((await p.locator('.mission-toolbar small').first().textContent()).match(/\d+/)[0]);
 assert.equal(out.missions[2],20);assert.equal(expected,20);
 await action('missionMode','world');await action('missionSource','scout');await measure('permanent-missions');assert.equal(await p.locator('.mission-card').count(),50);await assertScroll('.mission-card');await action('regionPicker');await action('chooseRegion','vandar');assert.ok(await p.locator('.mission-card').count()>0&&await p.locator('.mission-card').count()<50);
 await action('selectMission');assert.equal(await p.locator('.team-slot').count(),5);assert.match(await p.locator('.mission-detail').textContent(),/Permanente/);await action('missionMode','world');await action('regionPicker');await action('chooseRegion','all');await action('missionSource','all');await action('missionMode','board');
 await action('missionTier','5');assert.equal(await p.locator('.mission-card').count(),4);await action('missionTier','all');await assertScroll('.mission-card');
 // Return from mission detail to the previous scroll position.
 await p.locator('#view').evaluate(el=>el.scrollTop=Math.floor(el.scrollHeight/3));
 const target=p.locator('.mission-card:enabled').filter({hasText:/./}).first();
 await target.scrollIntoViewIfNeeded();const before=await p.locator('#view').evaluate(el=>el.scrollTop);
 await target.click();await action('missionMode','board');
 assert.ok(Math.abs(await p.locator('#view').evaluate(el=>el.scrollTop)-before)<=2);
 await action('selectMission');await measure('mission-detail');await action('partySlot');const dlg=p.locator('dialog[open]');out.choice=await dlg.evaluate(el=>[el.scrollHeight-el.clientHeight,el.scrollWidth-el.clientWidth,el.querySelectorAll('.candidate').length]);assert.equal(await dlg.locator('.candidate').count(),38,'all 37 servants plus the necromancer');
 const choiceScroll=await dlg.locator('.choice-grid').evaluate(el=>{el.scrollTop=el.scrollHeight;return {top:el.scrollTop,overflow:el.scrollHeight-el.clientHeight,within:el.lastElementChild.getBoundingClientRect().bottom<=el.getBoundingClientRect().bottom+2};});
 assert.ok(choiceScroll.within&&choiceScroll.top>0,JSON.stringify(choiceScroll));
 await action('chooseActor','hero');await measure('party-selected');await action('weakestReview','mission');await measureWeakest();if(w===360){await p.setViewportSize({width:320,height:480});await measureWeakest();await p.setViewportSize({width:w,height:h});}assert.ok(!(JSON.parse(await p.locator('.weakest-review').getAttribute('data-ids'))).includes('hero'));await action('closeInspect');await p.locator('.team-slot.filled[data-id="hero"]').waitFor();await action('missionMode','active');await measure('active');
 await nav('games');await measure('rituals');await action('ritualOpen','boil');await action('ritualPick','target');await p.locator('.ritual-pick-card').first().click();await measure('alchemy-workbench');await action('ritualAttr','FOR');await action('ritualConfirm');await p.locator('.reward-dialog[open]').waitFor();await p.locator('.reward-continue').click();

 await nav('base');await measure('crypt');await action('baseMode','market');await measure('market');await action('baseMode','build');await measure('build');
 await action('baseMode','train');await measure('training');await p.clock.install({time:new Date()});
 await action('trainPick');await action('chooseActor');await action('trainStart');await p.locator('.training-order').waitFor();await measure('training-active');
 await p.clock.fastForward(15*60*1000+1000);await action('trainClaim');await p.locator('.reward-dialog[open]').waitFor();await p.locator('.reward-continue').click();await measure('training-claimed');
 await action('baseMode','hub');await action('baseMode','treasury');await measure('treasury');await action('baseMode','hub');await action('baseMode','library');await measure('library');
 await nav('log');await measure('quests');assert.equal(await p.locator('.quest-list .quest').count(),779);await assertScroll('.quest-list .quest');
 await action('questCategory','alchemy');await p.locator('#questSearch').fill('ebulição');await p.waitForFunction(()=>document.querySelectorAll('.quest-list .quest').length===7);await measure('quest-search');
 await action('questStatus','ready');await p.locator('.quest-ready').first().waitFor();await action('quest');await p.locator('.reward-dialog[open]').waitFor();await p.locator('.reward-continue').click();
 await p.locator('#questSearch').fill('');await p.waitForFunction(()=>document.querySelector('#questSearch').value==='');await action('questCategory','all');await action('questStatus','ready');await action('questBatch');await p.locator('.reward-dialog[open]').waitFor();await p.locator('.reward-continue').click();
 await action('questStatus','done');await p.locator('.quest-done').first().waitFor();await measure('quest-done');await action('logMode','history');await measure('history');await action('logMode','avatar');await measure('avatar');await nav('settings');await measure('settings');
 await p.reload();await p.locator('[data-nav="world"]').waitFor();await action('worldMode','encounters');await p.locator('.team-slot.filled[data-id="'+chosen+'"]').waitFor();
 await action('visitSite','vandar-criptas');await p.locator('.place-card.current[data-id="vandar-criptas"]').waitFor();
 await action('npcDetail','vandar-criptas');await p.locator('dialog[open]').filter({hasText:'Maro Véu-de-Cal'}).waitFor();await action('closeInspect');
 await p.evaluate(()=>{Math.random=()=>0;});await action('explore','vandar-criptas');await p.locator('.event-option').first().waitFor();await measure('micro-event');
 const eventTitle=await p.locator('.field-event h3').textContent();await p.reload();await p.locator('[data-nav="world"]').waitFor();await action('worldMode','encounters');
 await p.locator('.field-event h3').filter({hasText:eventTitle}).waitFor();await p.evaluate(()=>{Math.random=()=>0;});await action('exploreChoice','1');await p.locator('.field-challenge').waitFor();await measure('field-challenge');await p.reload();await p.locator('.field-challenge').waitFor();await action('gameAbandon');await p.locator('.reward-dialog[open]').waitFor();await p.locator('.reward-continue').click();
 await p.locator('.place-card.current[data-id="vandar-criptas"]').waitFor();await p.locator('.place-card.current .place-count').filter({hasText:'1/2'}).waitFor();
 await nav('log');await action('logMode','field');await measure('exploration-journal');await action('fieldRegion','vandar');await p.locator('.field-record').filter({hasText:eventTitle}).waitFor();await nav('world');
 await p.evaluate(()=>{Math.random=()=>.7;});await action('explore','vandar-criptas');await p.locator('.monster-encounter').waitFor();await measure('wild-encounter');
 await action('battle');await p.locator('.battle-stage').waitFor();await p.locator('.support').waitFor();await action('retreat');await p.locator('.team-slot.filled[data-id="'+chosen+'"]').waitFor();
 await action('explore','vandar-criptas');await p.locator('.monster-encounter').waitFor();await action('battle');await p.locator('.battle-stage').waitFor();await p.locator('.support').waitFor();await measure('battle');
 if(w===390||w===1366){await p.screenshot({path:'/tmp/mc-battle-'+w+'.png'});}
 const last=await p.locator('.combat-last').textContent();await action('strike','attack');
 await p.waitForFunction(old=>!document.querySelector('.battle-stage')||document.querySelector('.combat-last')?.textContent!==old,last);
 await p.waitForTimeout(200);
 if(await p.locator('.reward-continue').count())await p.locator('.reward-continue').click();
 if(await p.locator('.battle-stage').count()){await action('retreat');await p.locator('.battle-stage').waitFor({state:'detached'});}
 await nav('world');await action('worldMode','settlements');await measure('settlements');await action('settlementDetail','vandar-criptas');await measure('settlement-detail');await action('assaultPick');await p.locator('dialog[open] [data-action="weakestReview"][data-id="assault"]').click();await measureWeakest();const assaultIds=JSON.parse(await p.locator('.weakest-review').getAttribute('data-ids'));assert.equal(assaultIds.length,5);assert.ok(!assaultIds.includes('hero'));await p.evaluate(()=>{Math.random=()=>0;});await action('weakestConfirm');await p.locator('[data-action="settlementClaim"]').waitFor();const actualAssault=await p.evaluate(async()=>{const {loadProfile}=await import('/src/storage.js?v=0.8.4');return (await loadProfile('sandbox')).game.settlements['vandar-criptas'].assault.ids});assert.deepEqual(actualAssault,assaultIds);await p.clock.fastForward(12*60*1000);await action('settlementClaim');await p.locator('.reward-dialog[open]').waitFor();await p.locator('.reward-continue').click();await measure('community');await action('societyPolitics','vandar-criptas');await p.locator('dialog[open] .politics-grid article').nth(4).waitFor();await action('closeInspect');await action('societyHistory','vandar-criptas');await p.locator('dialog[open]').getByText('Últimas ocorrências').waitFor();await action('closeInspect');await action('societyResidents');await p.locator('.resident-card').first().waitFor();await action('residentDetail');await p.locator('dialog[open]').getByText('Núcleo de moradia').waitFor();await p.locator('dialog[open] [data-action="societyTalk"]:enabled').first().click();await p.locator('dialog[open]').getByText('Núcleo de moradia').waitFor();await p.locator('dialog[open] [data-action="residentDetail"]').first().click();await p.locator('dialog[open]').getByText('Núcleo de moradia').waitFor();await action('closeInspect');await action('societyPause','vandar-criptas');await action('settlementAdvanced');await action('guardPick');await action('chooseActor');await p.locator('.territory-member').first().waitFor();await measure('settlement-owned');await action('workerPick');await action('chooseActor');await p.locator('.territory-member').nth(1).waitFor();await action('bulkWorker');await action('bulkAuto','5');await p.locator('.bulk-row.primary').nth(4).waitFor();await action('bulkConfirm');await p.locator('.territory-member').nth(6).waitFor();await action('bulkReleaseWorker');await action('bulkConfirm');await p.waitForFunction(()=>document.querySelectorAll('.territory-member').length===1);await action('settlementBack');await action('settlementFilter','owned');await action('settlementCollectAll');await p.locator('.reward-dialog[open]').filter({hasText:'Cofres recolhidos'}).waitFor();await p.locator('.reward-continue').click();await action('settlementDetail','vandar-criptas');await action('settlementAdvanced');await action('industryOpen','vandar-criptas');await action('industryBuild','vandar-criptas');await p.locator('.reward-dialog[open]').filter({hasText:'Oficina instalada'}).waitFor();await p.locator('.reward-continue').click();await measure('industry-workshop');await action('industryPrepare','refine:stone');await p.locator('.industry-dialog[open]').waitFor();const idim=await p.locator('.industry-dialog').evaluate(el=>({width:el.scrollWidth-el.clientWidth,footer:el.querySelector('.bulk-footer').getBoundingClientRect().bottom,screen:innerHeight}));assert.ok(idim.width<=2&&idim.footer<=idim.screen+2,JSON.stringify(idim));await action('industryConfirm');await p.locator('.industry-order').waitFor();await p.clock.fastForward(20*60*1000);await action('industryClaim','vandar-criptas');await p.locator('.reward-dialog[open]').filter({hasText:'Produção recolhida'}).waitFor();await p.locator('.reward-continue').click();await action('industryBack');await measure('industry-network');assert.equal(await p.locator('.industry-site').count(),1);
 await action('baseMode','logistics');await measure('living-world');await action('logisticsMode','depots');await measure('logistics-depots');assert.equal(await p.locator('.logistics-stock').count(),2);
 await action('logisticsMode','routes');await action('logisticsCargo','wood');await action('logisticsCount','5');await action('logisticsEscort');await measure('logistics-routes');await action('logisticsSend');await p.locator('.logistics-convoy').waitFor();await p.clock.fastForward(60*60*1000);await action('logisticsClaimAll');await p.locator('.reward-dialog[open]').filter({hasText:'Caravana'}).waitFor();await p.locator('.reward-continue').click();assert.equal(await p.locator('.logistics-convoy').count(),0);
 await action('logisticsMode','market');await action('logisticsTradeCount','10');await action('logisticsBuy','stone');await p.locator('.reward-dialog[open]').filter({hasText:'Negociação concluída'}).waitFor();await p.locator('.reward-continue').click();await measure('logistics-market');
 await action('logisticsMode','budget');await action('logisticsBudget','50');await measure('logistics-budget');await action('baseMode','industry');await action('industryOpen','vandar-criptas');await action('industryPrepare','refine:stone');await action('industryStock','local');await action('industryRepeat');await action('industryConfirm');await p.locator('.industry-order').waitFor();await p.clock.fastForward(20*60*1000);await p.waitForFunction(async()=>{const {loadProfile}=await import('/src/storage.js?v=0.8.4');return (await loadProfile('sandbox')).game.logistics.autoOrders>=1;});await action('baseMode','logistics');await action('logisticsMode','depots');await action('logisticsMode','budget');await action('logisticsStop','vandar-criptas');
 await nav('base');if(!await p.locator('[data-action="baseMode"][data-id="arsenal"]').count())await action('baseMode','hub');await action('baseMode','arsenal');await measure('arsenal');await action('bulkGear','knife');await action('bulkGearCount','1');await action('bulkConfirm');await p.locator('.reward-dialog[open]').filter({hasText:'Lote de equipamentos'}).waitFor();await p.locator('.reward-continue').click();await action('buyGear','knife');await p.locator('#notice').filter({hasText:'Equipamento guardado'}).waitFor();await action('heroDetail');await p.locator('dialog[open] .equipment-slots').waitFor();await action('equipGear','knife');await p.locator('dialog[open] .equipment-slots').filter({hasText:'Faca de ferro'}).waitFor();await action('closeInspect');
 await nav('missions');await action('missionMode','civic');await measure('civic-missions');await action('missionMode','board');await action('selectMission');await action('weakestReview','mission');await measureWeakest();const missionIds=JSON.parse(await p.locator('.weakest-review').getAttribute('data-ids'));await action('weakestConfirm');await p.locator('.active-mission').waitFor();const actualMission=await p.evaluate(async()=>{const {loadProfile}=await import('/src/storage.js?v=0.8.4');return (await loadProfile('sandbox')).game.missions.at(-1).unitIds});assert.deepEqual(actualMission,missionIds);
 await nav('world');await action('worldMode','encounters');await action('weakestReview','battle');await measureWeakest();const combatIds=JSON.parse(await p.locator('.weakest-review').getAttribute('data-ids'));await action('weakestConfirm');await p.locator('.team-slot.filled[data-id="'+combatIds[0]+'"]').waitFor();await nav('missions');await p.clock.fastForward(24*60*60*1000);await p.waitForFunction(()=>!document.querySelector('[data-action="claimBatch"]').disabled);await action('claimBatch');await p.locator('.reward-dialog[open]').filter({hasText:'expedições recolhidas'}).waitFor();await p.locator('.reward-continue').click();

 // Isolated fixture: genuine conversation actions create a personal invitation, then the UI selects a branch.
 await p.evaluate(async()=>{const {loadProfile,save}=await import('/src/storage.js?v=0.8.4'),{act}=await import('/src/engine.js?v=0.8.4'),{personality,storySite}=await import('/src/society.js?v=0.8.4');const rec=await loadProfile('sandbox'),site='vandar-criptas',index=storySite(rec.game,site)?.issuer??0;for(let j=0;j<4;j++)rec.game=act(rec.game,{type:'societyTalk',id:site,index,topic:personality(site,index).group},rec.game.lastNow+86400000);await save(rec);});
 await p.reload();await p.locator('[data-nav="world"]').waitFor();await nav('world');await action('worldMode','settlements');await action('settlementDetail','vandar-criptas');await action('societyPolitics','vandar-criptas');const story=p.locator('dialog[open] [data-action="societyStory"]');assert.equal(await story.count(),3);assert.ok(await p.locator('dialog[open]').evaluate(el=>el.scrollWidth-el.clientWidth<=2));await story.first().click();await p.locator('dialog[open] [data-action="civicMissionOpen"][data-id*="personalSupply"]').first().click();await p.locator('.mission-detail').filter({hasText:'Firmar acordo de abastecimento'}).waitFor();await measure('personal-contract');
 }catch(e){errors.push(String(e).slice(0,500));}
 for(const [name,metric] of Object.entries(out))if(metric[1]>2)errors.push(name+': horizontal overflow '+metric[1]);if(errors.length)failures++;console.log(JSON.stringify({w,h,out,errors}));await ctx.close();
}
await browser.close();if(failures)process.exitCode=1;})().catch(e=>{console.error(e);process.exit(1)});
