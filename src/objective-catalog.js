import {professions} from './professions.js?v=0.8.4';
// Stable, authored achievement families. Pure factory to avoid circular content imports.
export const chronicleCategories=[
 ['combat','⚔','Combate'],['bestiary','📖','Bestiário'],['legion','☠','Legião'],
 ['missions','📜','Expedições'],['explore','🧭','Exploração'],['territory','🏰','Assentamentos'],
 ['alchemy','⚗','Alquimia'],['crypt','🔨','Cripta e domínios'],['avatar','✦','Avatar'],['professions','⚒','Profissões'],['industry','⚙','Oficinas'],['logistics','🚚','Logística']
].map(([id,icon,name])=>({id,icon,name}));
const legacyCategory=metric=>({wins:'combat',bosses:'combat',species:'bestiary',discovered:'bestiary',raisedSpecies:'bestiary',raised:'legion',trained:'legion',missions:'missions',games:'explore',gameTypes:'explore',domains:'crypt',developed:'crypt',domainOrders:'crypt',upgrades:'crypt'})[metric]||'crypt';
export function expandObjectives(old,{regions,creatures,missions,upgrades,attrs}){
 const out=old.map(q=>({...q,category:legacyCategory(q.metric),bones:0}));
 const used=new Set(out.map(q=>q.metric+'|'+q.target));
 const add=(id,category,name,desc,metric,target,gold,xp,diamonds=0,bones=0,region=null)=>{
  const key=metric+'|'+target;if(used.has(key))return;
  used.add(key);out.push({id:'chronicle:'+id,category,name,desc,metric,target,gold,diamonds,xp,bones,region});
 };
 const ladder=(id,category,name,metric,targets,describe,base=15,{diamond=false,bone=0}={})=>{
  targets.forEach((target,i)=>{const gold=Math.round(base*(1+Math.log2(i+1)*.65)),xp=Math.ceil(gold*.32);
   add(id+':'+target,category,name+' · '+target.toLocaleString('pt-BR'),describe(target),metric,target,gold,xp,diamond&&i===targets.length-1?1:0,Math.floor(bone*(1+i*.4)));
  });
 };
 const l=ladder;
 l('personal-pacts','territory','Aliado de confiança','personalPacts',[1,3,5,10,20],n=>'Firme acordos pessoais em '+n+' localidades.',25);
 l('personal-invites','territory','Histórias da Carcaça','personalInvites',[1,3,5,10,20],n=>'Receba convites pessoais em '+n+' localidades.',15);
 l('civic-completed','territory','Aliado dos moradores','civicCompleted',[1,5,15,40,100],n=>'Atenda '+n+' pedidos comunitários com sucesso.',15);
 l('civic-helped','territory','Rede de confiança','civicHelped',[1,3,5,10,20],n=>'Atenda pedidos de '+n+' comunidades diferentes.',18);
 l('warehouses','logistics','Celeiros da legião','warehouseLevels',[1,5,10,25,100],n=>'Construa '+n+' níveis de armazéns.',20);
 l('auto-convoys','logistics','Rotas permanentes','autoConvoys',[1,10,50,250,1000],n=>'Despache '+n+' caravanas automáticas.',18);
 l('supply-contracts','logistics','Pactos locais','supplyContracts',[1,5,25,100,500],n=>'Entregue '+n+' contratos comerciais.',18);
 l('queued-orders','industry','Cadência de produção','queueOrders',[1,10,50,250,1000],n=>'Inicie '+n+' ordens da fila.',18);
 l('rescue-cargo','logistics','A carga não se perde','cargoRescues',[1,5,25,100,500],n=>'Resolva '+n+' incidentes de carga.',18);

 l('convoys','logistics','Caminhos da legião','convoysArrived',[1,5,25,100,500],n=>'Receba '+n+' caravanas.',15);
 l('cargo','logistics','Rede abastecida','cargoDelivered',[10,100,500,2000,10000],n=>'Entregue '+n+' unidades de carga.',18);
 l('trade','logistics','Mercador de ossos','tradeVolume',[10,100,500,2000,10000],n=>'Negocie '+n+' unidades de materiais.',16);
 l('automation','logistics','Oficinas autônomas','autoOrders',[1,5,25,100,500],n=>'Inicie '+n+' ordens automáticas.',20);

 l('industry-workshops','industry','Rede das forjas','industryWorkshops',[1,3,5,10,25,50],n=>'Instale '+n+' oficinas territoriais.',24);
 l('industry-refine','industry','Matéria transformada','industryRefined',[1,10,50,100,500,1000],n=>'Recolha '+n+' unidades de materiais refinados.',18);
 l('industry-craft','industry','Arsenal da legião','industryCrafted',[1,5,25,100,500],n=>'Fabrique '+n+' equipamentos em oficinas.',22);
 l('industry-specialty','industry','Mestre de oficina','industrySpecialty',[1,3,5,10],n=>'Eleve uma especialidade industrial ao nível '+n+'.',22);

 for(const p of professions)l('career:'+p.id,'professions',p.name,'profession:'+p.id,[1,3,5,10,20],n=>'Tenha um servo com profissão '+p.name+' no nível '+n+'.',18,{bone:1});
 l('career-specialists','professions','Mestres do ofício','careerSpecialists',[1,5,10,25,50,100],n=>'Tenha '+n+' servos com pelo menos uma profissão no nível 1.',22);
 l('career-versatile','professions','Múltiplos ofícios','careerVersatile',[1,5,10,25],n=>'Tenha '+n+' servos com duas ou mais profissões no nível 1.',22);
 l('career-variety','professions','Guilda dos mortos','careerVariety',[2,4,7],n=>'Tenha especialistas em '+n+' profissões diferentes.',25);
 l('career-xp','professions','Experiência de serviço','careerXP',[50,500,2500,10000,50000],n=>'Some '+n.toLocaleString('pt-BR')+' XP profissional na horda.',24);
 l('career-level','professions','Mestria profissional','careerLevel',[2,5,10,20],n=>'Alcance nível '+n+' em qualquer profissão.',25,{bone:1});
 l('wins','combat','Ecos da batalha','wins',[2,5,10,30,50,100,250,500,1000],n=>'Vença '+n+' combates.',18,{diamond:true});
 l('bosses','combat','Coroas quebradas','bosses',[2,3,4,8,10,15,20],n=>'Derrote '+n+' guardiões regionais distintos.',35,{diamond:true,bone:1});
 l('species','bestiary','Caçada enciclopédica','species',[1,10,30,50,75,100,125,creatures.length],n=>'Derrote '+n+' espécies diferentes.',20,{diamond:true});
 l('seen','bestiary','Olhar do cartógrafo','discovered',[1,5,15,25,40,60,80,100,125,creatures.length],n=>'Registre '+n+' espécies no bestiário.',12,{diamond:true});
 l('raised-species','bestiary','Arquivo de almas','raisedSpecies',[1,2,10,15,25,40,60,80,100,125,creatures.length],n=>'Reanime '+n+' espécies diferentes.',24,{diamond:true});
 const simple=creatures.filter(c=>c.simple).length;
 l('humanoid','bestiary','Povo do ossuário','humanoidRaised',[1,5,10,20,40,simple].filter((n,i,a)=>n<=simple&&a.indexOf(n)===i),n=>'Reanime '+n+' espécies humanoides comuns.',18,{diamond:true});
 l('raised','legion','Horda crescente','raised',[2,5,15,20,30,50,75,100,150,250,500,1000],n=>'Reanime '+n+' servos ao longo da campanha.',16,{diamond:true});
 l('roster','legion','A multidão dos mortos','legionSize',[5,20,50,100,200,500,1000],n=>'Tenha '+n+' servos simultaneamente na legião.',25,{diamond:true});
 l('level','legion','Ascensão de um servo','servantLevel',[2,3,5,8,10,15,20,30,50,100],n=>'Eleve qualquer servo ao nível '+n+'.',20,{diamond:true,bone:1});
 l('trained','legion','Forja de veteranos','trained',[3,5,15,20,50,100,250],n=>'Conclua '+n+' treinamentos.',15,{diamond:true});
 l('veterans','legion','Companhia veterana','servants5',[1,3,5,10,20,50],n=>'Mantenha '+n+' servos de nível 5 ou mais simultaneamente.',25);
 l('elite','legion','Guarda de elite','servants10',[2,5,10,25,50],n=>'Mantenha '+n+' servos de nível 10 ou mais simultaneamente.',35,{diamond:true});
 l('missions','missions','Cadência da legião','missions',[2,3,10,15,30,50,75,100,150,250,500,1000],n=>'Conclua '+n+' expedições.',12,{diamond:true});
 l('success','missions','Regresso triunfal','count:missionSuccess',[1,5,10,25,50,100,250,500],n=>'Conclua '+n+' expedições com sucesso ou resultado excepcional.',18,{diamond:true});
 l('exceptional','missions','Além do esperado','count:missionExceptional',[1,5,10,25,50,100],n=>'Obtenha '+n+' resultados excepcionais em expedições.',22);
 l('simultaneous','missions','Intendente da horda','activeMissions',[2,5,10,20,50,100],n=>'Mantenha '+n+' expedições simultâneas.',20);
 l('long','missions','Além do horizonte','count:missionLong',[1,5,15,50],n=>'Conclua '+n+' expedições bem-sucedidas de pelo menos 2 horas.',25);
 for(const kind of [...new Set(missions.map(m=>m.kind))].filter(Boolean)){
  l('kind:'+kind,'missions',kind+' da legião','count:missionKind:'+kind,[1,5,20],n=>'Conclua '+n+' expedições de '+kind+' com sucesso.',15);
 }
 const contractMax=missions.filter(m=>m.chain).length;
 l('contracts','missions','Pactos honrados','contracts',[1,3,5,10,20,40,contractMax].filter((n,i,a)=>n<=contractMax&&a.indexOf(n)===i),n=>'Conclua '+n+' etapas de contratos de campo.',25,{diamond:true});
 l('locations','explore','Passos pela Carcaça','locations',[1,3,5,10,20,30,40,50],n=>'Explore '+n+' localidades diferentes.',12,{diamond:true});
 l('visits','explore','Viajante incansável','visits',[5,10,25,50,100,250,500,1000],n=>'Realize '+n+' explorações de campo.',10);
 l('stories','explore','Memórias da Carcaça','events',[1,2,5,10,15,25,40,60,80,100],n=>'Registre o desfecho de '+n+' eventos distintos.',16,{diamond:true});
 l('event-wins','explore','Provas superadas','count:fieldWins',[1,3,5,10,20,35,50,75,100,200],n=>'Vença '+n+' desafios de campo, incluindo reencontros.',20,{diamond:true});
 l('game-variety','explore','Versatilidade de campo','gameTypes',[2,3,8,10,12],n=>'Vença '+n+' tipos diferentes de desafios.',24,{diamond:true});
 l('trust','explore','Confiança conquistada','trust',[1,5,15,30],n=>'Acumule '+n+' pontos de confiança local.',18);
 l('settlements','territory','Estandartes da legião','settlements',[1,2,3,5,10,15,25,40,50],n=>'Conquiste '+n+' assentamentos.',25,{diamond:true,bone:1});
 l('workers','territory','Mãos que não descansam','workers',[1,3,5,10,25,50,100],n=>'Lote '+n+' trabalhadores simultaneamente.',16);
 l('guards','territory','Vigília imortal','guards',[1,3,5,10,20,50,100],n=>'Lote '+n+' guardiões simultaneamente.',16);
 l('productive','territory','Rede de produção','productiveSites',[1,3,5,10,20,40,50],n=>'Mantenha '+n+' assentamentos com trabalhadores simultaneamente.',20);
 l('defense','territory','Muralhas da noite','defenseLevels',[1,3,5,10,20,50,100,250,500],n=>'Some '+n+' níveis de defesa nos assentamentos.',24,{bone:1});
 l('forts','territory','Cidades fortificadas','fortifiedSites',[1,3,5,10,20,50],n=>'Construa defesas em '+n+' assentamentos.',22);
 l('raids','territory','Última linha','count:raidsWon',[1,3,5,10,25,50,100,250],n=>'Repila '+n+' incursões contra seus assentamentos.',25,{diamond:true});
 l('vaults','territory','Cofres recolhidos','count:vaultCollections',[1,5,10,25,50,100],n=>'Recolha '+n+' cofres de assentamentos.',10);
 l('vaultGold','territory','Tesouro territorial','count:vaultGold',[100,500,2000,10000,50000],n=>'Recolha '+n.toLocaleString('pt-BR')+' ouro dos cofres territoriais.',20);
 l('vaultMaterials','territory','Tributo material','count:vaultMaterials',[25,100,500,2000,10000],n=>'Recolha '+n.toLocaleString('pt-BR')+' materiais dos cofres territoriais.',20);
 for(const [id,name,desc,base] of [['fusion','Uma carcaça superior','Realize','20'],['sacrifice','Tutano dos mortos','Realize','12'],['boil','Caldeirão de mutações','Realize','15'],['restore','Osso reconstituído','Realize','12'],['distill','Fulgor destilado','Realize','10']]){
  const ritualName={fusion:'fusão',sacrifice:'sacrifício',boil:'ebulição',restore:'reconstituição',distill:'destilação'}[id];
  l('ritual:'+id,'alchemy',name,'count:ritual:'+id,[1,3,5,10,25,50,100],n=>desc+' '+n+' ritual(is) de '+ritualName+'.',Number(base),{bone:id==='fusion'?1:0});
 }
 l('ritual-total','alchemy','Grão-mestre da carcaça','rituals',[1,5,15,30,75,150,300,1000],n=>'Realize '+n+' rituais de alquimia.',18,{diamond:true});
 l('boil-max','alchemy','Especialização extrema','alchemyMax',[1,3,5,10,20],n=>'Alcance +'+n+' de bônus alquímico em um atributo de qualquer servo.',20,{bone:1});
 l('sacrifice-bones','alchemy','Reserva de tutano','count:sacrificeBones',[10,50,100,250,500,1000],n=>'Extraia '+n+' ossos de cadáveres por sacrifício.',15);
 l('upgrades','crypt','Cripta ascendente','upgrades',[2,3,5,8,12,16,upgrades.reduce((n,u)=>n+u.max,0)],n=>'Some '+n+' níveis de construções da cripta.',25,{bone:1});
 for(const u of upgrades){
  add('building:'+u.id+':1','crypt','Erguer '+u.name,'Melhore '+u.name+' para o nível 1.','upgrade:'+u.id,1,18,6,0,1);
  add('building:'+u.id+':max','crypt',u.name+' completa','Eleve '+u.name+' ao seu nível máximo.','upgrade:'+u.id,u.max,50,18,0,3);
 }
 l('domains','crypt','Soberania crescente','domains',[1,3,6,8,12,15,18],n=>'Conquiste '+n+' regiões.',35,{diamond:true});
 l('developed','crypt','Infraestrutura regional','developed',[2,3,10,15,20],n=>'Desenvolva '+n+' domínios regionais.',28,{bone:1});
 l('max-domains','crypt','Domínios aperfeiçoados','maxDomains',[1,3,5,10,20],n=>'Eleve '+n+' domínios ao nível máximo.',38,{diamond:true,bone:2});
 l('domain-orders','crypt','Administração do submundo','domainOrders',[1,3,5,20,50,100],n=>'Conclua '+n+' ordens de domínio com sucesso.',18);
 l('gear','crypt','Arsenal da horda','gearKinds',[1,3,5,10,15],n=>'Possua '+n+' tipos de equipamento diferentes simultaneamente.',20);
 l('equipped','crypt','Servos armados','equippedServants',[1,3,5,10,20,50,100],n=>'Equipe '+n+' servos simultaneamente com pelo menos um item.',20);
 l('full-gear','crypt','Prontos para a guerra','fullGearServants',[1,3,5,10,20],n=>'Equipe '+n+' servos simultaneamente com arma, armadura e talismã.',32);
 l('hero-gear','crypt','Regalia necromântica','heroGear',[1,2,3],n=>'Equipe '+n+' espaços do necromante simultaneamente.',18);
 l('hero-level','avatar','Poder do necromante','heroLevel',[2,5,10,15,20,30,50,100],n=>'Alcance o nível necromântico '+n+'.',18);
 const attrName={FOR:'Força',DES:'Destreza',CON:'Constituição',INT:'Inteligência',SAB:'Sabedoria',CAR:'Carisma'};
 for(const k of attrs)l('avatar:'+k,'avatar',attrName[k]+' cultivada','avatar:'+k,[2,5,10,20,40,80,150],n=>'Alcance '+n+' de '+attrName[k]+' base no Avatar Upgrade (sem equipamento).',22,{diamond:true});
 l('avatar-all','avatar','Desenvolvimento integral','avatarMin',[2,5,10,20,40,80],n=>'Alcance '+n+' em todos os seis atributos base do Avatar Upgrade.',35,{diamond:true});
 // A short campaign checklist for every region; no arbitrary access requirements.
 for(const r of regions){
  const coins=12+Math.min(24,r.rank*3),key=r.id;
  add(key+':survey','explore','Primeiros passos · '+r.name,'Explore uma localidade em '+r.name+'.','regionVisit:'+key,1,coins,5,0,0,key);
  add(key+':mapped','explore','Mapa completo · '+r.name,'Explore todas as localidades de '+r.name+'.','regionMapped:'+key,1,coins+6,7,0,0,key);
  add(key+':stories','explore','Crônicas de '+r.name,'Registre todos os eventos distintos de '+r.name+'.','regionStories:'+key,1,coins+12,10,0,1,key);
  add(key+':guardian','combat','Guardião de '+r.name,'Derrote o guardião regional de '+r.name+'.','regionBoss:'+key,1,coins+15,12,0,1,key);
  add(key+':conquest','crypt','Soberania · '+r.name,'Conquiste a região de '+r.name+'.','region:'+key,1,coins+15,12,0,1,key);
  add(key+':settlement','territory','Bandeira em '+r.name,'Conquiste um assentamento em '+r.name+'.','regionSettlement:'+key,1,coins+10,8,0,0,key);
  add(key+':all-settlements','territory','Rede local · '+r.name,'Conquiste todos os assentamentos de '+r.name+'.','regionSettlementsAll:'+key,1,coins+20,12,0,2,key);
  add(key+':bestiary','bestiary','Fauna de '+r.name,'Registre todas as espécies de '+r.name+' no bestiário.','regionBestiary:'+key,1,coins+10,8,0,0,key);
 }
 return out;
}
