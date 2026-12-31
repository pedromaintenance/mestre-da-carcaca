import {expandObjectives} from './objective-catalog.js?v=0.8.4';
import {contractMissions} from './contracts.js?v=0.8.4';
import {expandedCatalog} from '../oficina/expanded-catalog.js';
export const ATTR=['FOR','DES','CON','INT','SAB','CAR'];
const legacyCreatures=[
['lobo','Lobo de Eldroth','🐺',25,7,40,1,[7,12,7,2,8,2]],
['corvo','Corvo de Ossos','🐦‍⬛',20,5,32,1,[3,14,4,4,10,3]],
['rato','Rato de Cripta','🐀',16,4,25,1,[4,11,5,2,7,1]],
['esqueleto','Sentinela Óssea','💀',34,8,55,2,[11,6,12,2,3,2]],
['aranha','Aranha Cadavérica','🕷️',39,9,65,2,[8,15,9,3,8,2]],
['javali','Javali Corrompido','🐗',45,10,75,2,[15,7,13,2,5,2]],
['cultista','Cultista Errante','🕯️',48,11,90,3,[7,9,9,14,11,10]],
['sapo','Sapo do Sangue','🐸',52,12,100,3,[11,9,15,4,8,3]],
['caranguejo','Caranguejo Abissal','🦀',64,13,120,3,[17,7,19,3,5,2]],
['ogro','Ogro de Vandar','👹',80,16,155,4,[25,5,21,3,5,4]],
['espectro','Espectro do Rio','👻',70,18,170,4,[6,15,13,20,17,8]],
['serpente','Serpente de Osso','🐍',90,20,210,5,[20,20,18,9,12,5]],
['golem','Golem de Vértebra','🗿',125,24,300,6,[32,3,35,10,8,2]],
['abissal','Arauto do Mar de Sangue','🦑',145,27,360,7,[23,17,28,25,20,12]],
['draco','Draco Sepulcral','🐉',190,32,500,9,[38,24,34,22,24,16]]
].map(([id,name,icon,hp,attack,gold,cost,stats])=>({id,name,icon,hp,attack,gold,cost,stats:Object.fromEntries(ATTR.map((k,i)=>[k,stats[i]]))}));
// A geografia é inspirada na ambientação original. Encontros e missões novos são adaptações de jogo, não cânone.
const regionRows=[
 ['vandar','Ruínas de Vandar','Fortificações quebradas na asa direita de Golzdov. Os mortos de outro necromante ainda patrulham as criptas.','☠','osso',null,3,['rato','corvo','esqueleto','ogro','golem'],['Inspecionar o ossuário','Recuperar relíquias da muralha','Interceptar uma patrulha cadavérica','Resgatar um mapa sepulcral','Romper o cerco das criptas']],
 ['eldroth','Floresta Sombria de Eldroth','A floresta ocupada de Sylara Nightwhisper vigia cada passo.','🌲','musgo','vandar',5,['lobo','aranha','javali','cultista','serpente'],['Seguir pegadas na névoa','Coletar ervas negras','Escoltar insurgentes pela mata','Mapear trilhas encantadas','Desarticular vigias de Sylara']],
 ['rio','Rio Ancestral','Corrente que move víveres, tributos e a resistência. Os afogados ainda sussurram.','🌊','abismo','eldroth',7,['sapo','espectro','caranguejo','abissal','draco'],['Sondar as margens','Recuperar carga naufragada','Transportar mensagens entre barcas','Decifrar os marcos fluviais','Proteger uma rota de abastecimento']],
 ['ossos','Galerias de Golzdov','Cavidades ósseas do dragão ancestral; antigas passagens se abrem entre as vértebras.','🦴','osso','vandar',5,[],['Examinar fissuras','Extrair fragmentos de marfim','Levar suprimentos aos escavadores','Estudar a anatomia ancestral','Desobstruir o canal vertebral']],
 ['ironwood','Ironwood','Refúgio de rangers e druídas em meio à floresta disputada.','🏹','jade','eldroth',6,[],['Reconhecer o bosque','Recolher resina medicinal','Apoiar os batedores de Elara','Estudar o verniz vivo','Defender o caminho dos refugiados']],
 ['caatinga','Caatinga do Além Sul','Pedra quente, galhos retorcidos e comunidades que sobrevivem à estiagem.','🌵','areia','eldroth',6,[],['Localizar um poço','Coletar fibras resistentes','Escoltar uma caravana','Ler os ventos de areia','Proteger o oásis comunitário']],
 ['foz','Foz do Rio Ancestral','A corrente cai em direção ao Abismo. Há boias perdidas e vozes entre as espumas.','🌫','fantasma','rio',6,[],['Observar as correntes','Recolher boias à deriva','Escoltar canoeiros','Investigar as vozes de espuma','Estabelecer passagem na queda']],
 ['drakport','Drakport','Cidade de opressão e contrabando, onde as rotas clandestinas alimentam a resistência.','⚓','cinza','rio',7,[],['Mapear becos seguros','Encontrar um esconderijo','Retirar prisioneiros do porto','Decifrar registros de tributos','Interromper uma remessa da Corte']],
 ['lua','Templo da Lua','Ilha do Rio Ancestral controlada pelos rituais de Severina Shadowbloom.','🌙','sepulcro','drakport',7,[],['Observar as luas nas águas','Recuperar lascas lunares','Escoltar mensageiros noturnos','Quebrar o código dos selos','Desfazer a influência de um altar']],
 ['thargrid','Montanhas de Thargrid','O Reino Sob a Montanha acolhe refugiados; as cavernas guardam vida mineral.','⛰','gelo','ironwood',7,[],['Patrulhar trilhas de gelo','Minerar quartzo serrado','Escoltar provisões dos clãs','Examinar organismos minerais','Abrir rota pelo desfiladeiro']],
 ['costa','Costa Sul · Portomonte','Penhascos, campos protegidos por Deméter e um mar cheio de presságios.','⚓','cobre','caatinga',7,[],['Inspecionar as falésias','Recolher algas e sal','Defender pescadores','Investigar a rebentação','Proteger os armazéns de Portomonte']],
 ['ilhas','Ilhas da Costa Sul','Rotas entre ilhas de tradições monásticas e viajantes.','🏝','jade','costa',6,[],['Reconhecer recifes','Recolher conchas raras','Escoltar uma embarcação','Decifrar cordas votivas','Socorrer uma ilha sitiada']],
 ['aguas','Águas Azuis','Correntes abertas, recifes e criaturas que não respeitam os mapas.','🐚','abismo','ilhas',8,[],['Cartografar recifes','Recuperar nácar','Escoltar navegadores','Estudar as correntes errantes','Abrir uma rota oceânica']],
 ['shadar','Shadar-Riverie','Erguida sobre a Gualápolis destruída; os vestígios da capital continuam sob a cidade.','🏰','cinza','foz',8,[],['Investigar arcos soterrados','Recuperar peças de caliça','Escoltar testemunhas','Estudar vestígios de Gualápolis','Selar uma cripta instável']],
 ['oficinas','Oficinas Abandonadas','Infraestrutura de Golzdov, depósitos e trilhos hoje reclamados por criaturas estranhas.','⚙','metal','ossos',7,[],['Reconhecer os trilhos','Recuperar engrenagens','Resgatar ferramentas','Decifrar etiquetas antigas','Restabelecer uma passagem produtiva']],
 ['garganta','Garganta','Fortaleza sobre o crânio de Golzdov; escavações disputadas e vigilância de Varys Duskveil.','🦷','ocre','oficinas',9,[],['Sondar depósitos calcários','Recuperar inscrições antigas','Escoltar testemunhas das escavações','Investigar a chama pálida','Sabotar uma frente de ocupação']],
 ['mar','Mar de Sangue','Águas rubras, predação sobrenatural e liturgias que ameaçam as costas.','🩸','sangue','aguas',9,[],['Sondar a maré rubra','Recolher ferragens do fundo','Socorrer náufragos','Desvendar o canto da maré','Enfrentar a pressão abissal']],
 ['grama','Grama-Cortada','Campos, despensas familiares e comunidades agrícolas; a exploração ocorre em locais candidatos do Condado.','🌾','jade','eldroth',5,[],['Reconhecer os campos','Recuperar sementes','Auxiliar uma despensa','Investigar marcas das cercas','Proteger a colheita']],
 ['cauda','Cauda e Templo do Crepúsculo','A Cauda reúne espaços de trabalho e jardins sob a influência da Corte; a localização exata dos núcleos permanece aberta.','🌘','sepulcro','shadar',7,[],['Vigiar os cortinados','Recolher fragmentos de vidro','Acompanhar servos da Corte','Estudar sombras errantes','Conter um guardião residual']],
 ['abismo','Boca do Abismo','O véu entre os mundos se rompe sob a cachoeira; demônios rondam a fronteira.','👁','obsidiana','shadar',10,[],['Rastrear fendas','Recuperar selos rompidos','Escoltar guardiões da fronteira','Investigar o Coro Oco','Conter uma irrupção demoníaca']]
];
const originalRows=[
 // id, nome, região, anatomia, ameaça, comportamento, descrição
 ['morcego','Morcego do Ossuário','vandar','morcego',1,'agil','Roça as costelas das criptas procurando insetos.'],
 ['guardiao','Guardião da Urna Vazia','vandar','esqueleto',3,'tanque','Um cavaleiro sem senhor vela uma urna vazia.'],
 ['viuva','Viúva de Folha Negra','eldroth','aranha',3,'veneno','Tece redes entre os troncos atingidos pela maldição.'],
 ['limo','Limo de Tutano','ossos','slime',1,'dreno','Dissolve resíduos entre os ossos fósseis.'],
 ['escorpiao','Escorpião de Calcário','ossos','escorpiao',2,'veneno','A carapaça se confunde com as paredes brancas.'],
 ['urso','Urso da Casca Rúnica','ironwood','urso',4,'bruto','Musgo e runas crescem em sua pelagem.'],
 ['ent','Vigia do Galho Partido','ironwood','arvore',5,'tanque','Raízes móveis defendem um bosque ferido.'],
 ['orvalho','Escorpião da Sede','caatinga','escorpiao',3,'veneno','Guarda reservas de umidade no próprio casco.'],
 ['duna','Verme da Duna Oca','caatinga','serpente',4,'bruto','Expele uma nuvem de areia antes de atacar.'],
 ['ostra','Ostra de Cobre','costa','slime',1,'tanque','Fecha o casco para repelir predadores.'],
 ['cangulo','Cangulo de Ferro','ilhas','peixe',2,'tanque','Peixe territorial que habita as pedras.'],
 ['garca','Garça da Água Escura','rio','ave',2,'agil','Uma ave de pescoço fino ronda bancos de areia.'],
 ['guarda-porto','Sentinela Espectral do Cais','drakport','espectro',3,'arcano','Uma antiga patrulha afogada ainda protege o cais.'],
 ['rato-porto','Rato dos Armazéns','drakport','rato',1,'agil','Roe os sacos abandonados na zona portuária.'],
 ['carcaca-porto','Autômato dos Grilhões','drakport','golem',5,'tanque','Constructo de ferro abandonado pelos capatazes.'],
 ['sombra-lua','Sombra de Prata','lua','espectro',3,'arcano','Um reflexo sem corpo escapa dos altares lunares.'],
 ['mariposa-lua','Mariposa Lunar','lua','morcego',2,'agil','Suas asas repetem o brilho da água.'],
 ['guardiao-lua','Guardião do Eclipse','lua','liche',6,'arcano','Vela inscrições ao redor de um altar corrompido.'],
 ['raposa-gelo','Raposa do Quartzo','thargrid','lobo',2,'agil','O pelo branco reflete fragmentos de cristal.'],
 ['golem-gelo','Colosso de Geada','thargrid','golem',6,'tanque','Mantém gelo congelado sobre o núcleo mineral.'],
 ['gaivota','Gaivota das Boias','foz','ave',1,'agil','Segue a espuma e procura pequenos peixes.'],
 ['vigia-shadar','Vigia de Pedra de Gualápolis','shadar','golem',5,'tanque','Um guardião antigo desperta entre fragmentos de muralha.'],
 ['cobralajes','Serpente das Lajes','shadar','serpente',2,'veneno','Aninha-se entre pedras deslocadas.'],
 ['eco-guala','Eco da Cidade Soterrada','shadar','espectro',4,'arcano','Seus sussurros ecoam pelas galerias vazias.'],
 ['besouro-oficina','Besouro da Ferrugem','oficinas','besouro',1,'tanque','Alimenta-se de óxido entre trilhos quebrados.'],
 ['ariete','Ariete de Osso e Latão','oficinas','golem',5,'bruto','Um mecanismo sem mestre ainda percorre a oficina.'],
 ['verme-garganta','Verme do Crânio','garganta','serpente',2,'dreno','Desliza por dutos de antigas escavações.'],
 ['sentinela-palido','Sentinela da Chama Pálida','garganta','liche',6,'arcano','Uma forma residual de magia solar corrompida.'],
 ['sol-calcario','Ídolo de Calcário','garganta','golem',7,'tanque','Um constructo ritual sustentado pelas galerias.'],
 ['manta-azul','Manta de Vidro Azul','aguas','peixe',3,'agil','Cruza recifes com uma pele translúcida.'],
 ['siri-rubro','Siri de Hematita','mar','caranguejo',2,'tanque','A carapaça apresenta um tom vermelho mineral.'],
 ['abocanhador','Abocanhador da Fenda','abismo','demonio',3,'bruto','Uma criatura menor que atravessou o véu.'],
 ['orbe','Olho Sem Pálpebra','abismo','olho',5,'arcano','Observa a fronteira entre os mundos.'],
 ['rato-graos','Rato dos Grãos Gêmeos','grama','rato',2,'agil','Duplica a própria imagem por instantes, não os alimentos. Adaptação do Ciclo LV.'],
 ['corca-pasto','Corça do Pasto Regressado','grama','cervo',3,'agil','Repete trajetos em círculos e cruza cercas. Adaptação do Ciclo LV.'],
 ['guardiao-celeiro','Guardião do Celeiro Esquecido','grama','golem',4,'tanque','Constructo abandonado que protege uma despensa vazia. Proposta de jogo.'],
 ['mariposa-vidro','Mariposa do Vidro Fosco','cauda','besouro',3,'agil','Enxames atraídos por reflexos encobrem luminárias. Adaptação do Ciclo LV.'],
 ['rastejante-cortina','Rastejante dos Cortinados','cauda','espectro',5,'dreno','Tecido animado procura sombra e calor. Adaptação do Ciclo LV.'],
 ['sentinela-crepusculo','Sentinela da Luz Morta','cauda','golem',7,'arcano','Constructo residual de vidros escurecidos. Proposta de jogo.'],
 ['quimera','Quimera da Ruptura','abismo','abissal',8,'veneno','Uma forma instável de membros entrelaçados.']
];
const strip=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const icons={humanoide:'🧙',esqueleto:'💀',zumbi:'🧟',liche:'☠',demonio:'👹',ogro:'👹',lobo:'🐺',felino:'🐈',urso:'🐻',javali:'🐗',rato:'🐀',cervo:'🦌',ave:'🦅',morcego:'🦇',draco:'🐉',serpente:'🐍',enguia:'🐟',peixe:'🐟',tubarao:'🦈',aranha:'🕷',escorpiao:'🦂',caranguejo:'🦀',besouro:'🪲',polvo:'🐙',slime:'🫧',golem:'🗿',fungo:'🍄',arvore:'🌳',planta:'🌿',espectro:'👻',olho:'👁',abissal:'🦑'};
const regionOf=x=>{const a=strip(x.region);if(a.includes('cavidades'))return 'ossos';if(a.includes('oficina')||a.includes('infraestrutura'))return a.includes('garganta')?'garganta':'oficinas';if(a.includes('garganta'))return 'garganta';if(a.includes('abismo'))return 'abismo';if(a.includes('foz'))return 'foz';if(a.includes('rio ancestral'))return 'rio';if(a.includes('transicao entre aguas'))return 'mar';if(a.includes('mar de sangue')&&!a.includes('costa'))return 'mar';if(a.includes('ilhas'))return 'ilhas';if(a.includes('aguas azuis'))return 'aguas';if(a.includes('costa'))return 'costa';for(const id of ['eldroth','ironwood','caatinga','shadar','thargrid'])if(a.includes(id))return id;return 'ossos';};
const anatomyOf=x=>{const n=strip(x.name+' '+x.type+' '+x.appearance);for(const [re,id] of [[/enguia|lampreia|verme|centopeia|lagarta/,'enguia'],[/tubarao/,'tubarao'],[/polvo|medusa|cefalopode/,'polvo'],[/serra de recife|peixe|bagre|tainha|manta|remora|baleia/,'peixe'],[/caranguejo|crustaceo/,'caranguejo'],[/escorpiao/,'escorpiao'],[/aranha/,'aranha'],[/besouro|vespa|traca|mariposa|inseto/,'besouro'],[/onca|felino/,'felino'],[/carcara|albatroz|andorinha|gralha|urubu|ave /,'ave'],[/moco|fur[aã]o|rato/,'rato'],[/lagartixa/,'serpente'],[/fungo|liquen|musgo/,'fungo'],[/raizes|arvore/,'arvore'],[/mandacaru|vegetal/,'planta'],[/coral|ostra|caramujo/,'slime'],[/gargula|constructo|mineral|macico/,'golem'],[/morto.vivo|vertebra|fossario/,'esqueleto'],[/demonio/,'demonio'],[/olho/,'olho'],[/espirito|elemental|eco /,'espectro'],[/sapiente|cartografo|fe[eé]rico/,'humanoide']])if(re.test(n))return id;return 'abissal';};
const profileOf=x=>['golem','caranguejo','esqueleto','slime'].includes(x)?'tanque':['ave','morcego','rato','lobo','felino'].includes(x)?'agil':['espectro','liche','olho','abissal'].includes(x)?'arcano':['aranha','escorpiao','serpente','fungo'].includes(x)?'veneno':['polvo','enguia'].includes(x)?'dreno':'bruto';
export const profiles={
 bruto:{name:'Brutamontes',intent:'Investida esmagadora',weak:'arcane',resist:'',description:'Carrega golpes devastadores. Guarde-se na hora certa.'},
 agil:{name:'Evasivo',intent:'Ataque veloz',weak:'physical',resist:'',description:'Ataca em sequência e explora aberturas.'},
 tanque:{name:'Blindado',intent:'Postura de carapaça',weak:'arcane',resist:'physical',description:'Protege o corpo. A magia atravessa a blindagem.'},
 arcano:{name:'Místico',intent:'Canalização sombria',weak:'physical',resist:'arcane',description:'Drena essência e usa magia. Pressione fisicamente.'},
 veneno:{name:'Tóxico',intent:'Inoculação',weak:'arcane',resist:'',description:'Aplica veneno que persiste por turnos.'},
 dreno:{name:'Parasita',intent:'Drenagem de vida',weak:'physical',resist:'',description:'Recupera PV ao atacar; interrompa seu ritmo.'}
};
const legacyAnatomy={lobo:'lobo',corvo:'ave',rato:'rato',esqueleto:'esqueleto',aranha:'aranha',javali:'javali',cultista:'humanoide',sapo:'slime',caranguejo:'caranguejo',ogro:'ogro',espectro:'espectro',serpente:'serpente',golem:'golem',abissal:'abissal',draco:'draco'};
export const servantPowers={
 bruto:{name:'Impacto Brutal',attr:'FOR',effect:'Dano físico adicional',cost:1},
 agil:{name:'Ataque de Flanco',attr:'DES',effect:'Dano físico e evasão parcial',cost:1},
 tanque:{name:'Escudo de Ossos',attr:'CON',effect:'Protege o necromante do próximo ataque',cost:1},
 arcano:{name:'Ruína Arcana',attr:'INT',effect:'Dano arcano e enfraquecimento',cost:2},
 veneno:{name:'Peçonha Fúnebre',attr:'DES',effect:'Dano e veneno por 3 turnos',cost:1},
 dreno:{name:'Vínculo Vampírico',attr:'SAB',effect:'Dano arcano e cura do necromante',cost:2}
};
const signatureByAnatomy={rato:'Mordida furtiva',ave:'Rasante',lobo:'Mordida de flanco',aranha:'Ferroada de peçonha',javali:'Investida de presas',esqueleto:'Guarda de ossos',humanoide:'Golpe ritual',slime:'Envolver a presa',caranguejo:'Pinças de pressão',ogro:'Esmagamento',espectro:'Toque espectral',serpente:'Bote sinuoso',golem:'Carapaça mineral',abissal:'Chamado do fundo',draco:'Sopro sepulcral',morcego:'Rasante noturno',liche:'Maldição ancestral',demonio:'Garras da fenda',felino:'Salto predatório',urso:'Golpe de patas',cervo:'Golpe de galhada',enguia:'Enlace sinuoso',peixe:'Investida da corrente',tubarao:'Mordida de profundidade',escorpiao:'Ferroada',besouro:'Carapaça cerrada',polvo:'Abraço tentacular',fungo:'Nuvem de esporos',arvore:'Raízes defensivas',planta:'Armadilha vegetal',olho:'Olhar do vazio'};
const legacy=legacyCreatures.map(c=>({...c,signature:signatureByAnatomy[legacyAnatomy[c.id]],anatomy:legacyAnatomy[c.id],profile:profileOf(legacyAnatomy[c.id]),threat:Math.min(9,c.cost),description:'Habitante das regiões iniciais da Carcaça.',source:'Catálogo original do Mestre da Carcaça'}));
// Curva de campanha. Cada patamar aumenta PV, ataque e dificuldade; não há escala pelo nível do jogador.
const campaign=[
 ['grama',0,null],['vandar',1,'grama'],['ossos',1,'grama'],['eldroth',2,'vandar'],['ironwood',2,'ossos'],['caatinga',2,'vandar'],
 ['rio',3,'eldroth'],['oficinas',3,'ossos'],['costa',3,'caatinga'],['foz',3,'rio'],['drakport',4,'rio'],['ilhas',4,'costa'],['shadar',4,'foz'],
 ['lua',5,'drakport'],['garganta',5,'oficinas'],['aguas',5,'ilhas'],['thargrid',6,'ironwood'],['mar',7,'aguas'],['cauda',8,'shadar'],['abismo',9,'cauda']
];
// Pré-requisitos de regiões de fim de jogo atravessam os patamares intermediários.
const prerequisites={thargrid:['ironwood','garganta'],mar:['aguas','thargrid'],cauda:['shadar','lua','mar'],abismo:['cauda']};
const regionRank=Object.fromEntries(campaign.map(([id,rank])=>[id,rank]));
const adapt=(id,name,r,anatomy,threat,profile,description,dnd,source)=>{const t=Math.max(1,Math.min(10,threat));const raw=dnd?.atributos;const stats=Object.fromEntries(ATTR.map((k,i)=>[k,Math.max(1,Math.min(42,Number(raw?.[k])||Math.round((i===0||i===2?6:4)+t*1.7)))]));return {id,name,region:r,anatomy,profile,threat:t,icon:icons[anatomy]||'☠',hp:Math.round(10+t*13+Math.sqrt(Number(dnd?.pv)||t*10)*2),attack:Math.round(3+t*2.6),gold:Math.round(15+t*20+t*t*2),cost:Math.max(1,Math.ceil(t*.8)),stats,description,source,signature:signatureByAnatomy[anatomy]||profiles[profile].intent,dndND:dnd?.nd_provisorio??null};};
const names=new Set();
const imported=expandedCatalog.filter(x=>{const key=strip(x.name);if(names.has(key))return false;names.add(key);return true;}).map(x=>{const a=anatomyOf(x),r=regionOf(x);const nd=Number(x.dnd?.nd_provisorio??x.dnd?.nd??1);const c=adapt(x.id,x.name,r,a,Math.min(10,Math.max(1,Math.ceil(nd*.8)+Math.floor(regionRank[r]/3))),profileOf(a),x.appearance+' '+x.ecology,x.dnd,'Monstros Carcaça · '+x.status);return {...c,signature:x.dw?.decisoes?.ataque?.nome||c.signature,loreMoves:(x.moves||[]).slice(0,3).map(m=>m.name).filter(Boolean)};});
const originals=originalRows.map(([id,name,r,a,t,p,desc])=>adapt(id,name,r,a,t,p,desc,null,'Proposta original de jogo'));
// Habitantes sapientes, antagonistas de campo e patrulhas (adaptações originais, não etnias hostis por natureza).
const humanoidRows=[
 ['humano-salteador','Salteador humano','grama',1,'bruto','Humano',[5,4,5,2,2,3]],
 ['hobbit-batedor','Batedor hobbit renegado','grama',1,'agil','Hobbit',[2,6,3,3,4,4]],
 ['hobbit-saqueador','Saqueador hobbit','grama',2,'agil','Hobbit',[3,7,4,3,4,5]],
 ['humano-guarda','Guarda humano mercenário','vandar',2,'tanque','Humano',[6,4,7,3,3,4]],
 ['goblin-catador','Catador goblin rival','ossos',1,'agil','Goblin',[3,6,4,4,3,2]],
 ['goblin-lanceiro','Lanceiro goblin da pilhagem','ossos',2,'bruto','Goblin',[6,5,5,3,3,2]],
 ['elfo-arqueiro','Arqueiro élfico mercenário','eldroth',3,'agil','Elfo',[5,9,5,5,6,4]],
 ['elfo-vigia','Vigia élfico da Corte','ironwood',3,'arcano','Elfo',[4,7,5,8,7,5]],
 ['orc-batedor','Batedor orc saqueador','caatinga',2,'bruto','Orc',[8,4,7,2,4,3]],
 ['orc-guerreiro','Guerreiro orc mercenário','caatinga',4,'tanque','Orc',[10,5,9,3,4,4]],
 ['humano-bandoleiro','Bandoleiro humano do rio','rio',3,'agil','Humano',[7,8,6,4,4,5]],
 ['goblin-artifice','Artífice goblin da milícia','oficinas',3,'arcano','Goblin',[5,7,6,9,5,4]],
 ['humano-pirata','Corsário humano','costa',3,'bruto','Humano',[8,7,7,4,5,6]],
 ['anao-guarda','Guarda anão mercenário','thargrid',4,'tanque','Anão',[10,5,12,5,7,4]],
 ['elfo-feiticeiro','Feiticeiro élfico da Corte','cauda',5,'arcano','Elfo',[5,8,6,13,10,9]],
 ['hobbit-ladrao','Ladrão hobbit de celeiro','grama',1,'agil','Hobbit',[3,5,4,3,3,4]],
 ['humano-lanceiro','Lanceiro humano da patrulha','vandar',2,'bruto','Humano',[7,4,6,2,3,3]],
 ['anao-cavador','Escavador anão renegado','ossos',2,'tanque','Anão',[6,3,8,3,4,3]],
 ['elfo-cacador','Caçador élfico rival','eldroth',2,'agil','Elfo',[5,8,5,4,6,4]],
 ['humano-batedor','Batedor humano de Ironwood','ironwood',2,'agil','Humano',[5,7,5,4,5,3]],
 ['goblin-rastreador','Rastreador goblin mercenário','caatinga',2,'agil','Goblin',[4,7,4,4,6,3]],
 ['elfo-remador','Remador élfico corsário','rio',3,'bruto','Elfo',[8,7,6,4,5,4]],
 ['anao-ferreiro','Ferreiro anão da milícia','oficinas',3,'tanque','Anão',[9,4,9,5,4,3]],
 ['orc-estivador','Estivador orc corsário','costa',3,'bruto','Orc',[10,5,8,3,4,3]],
 ['humano-barqueiro','Barqueiro humano contrabandista','foz',3,'agil','Humano',[7,8,6,4,5,4]],
 ['goblin-contrabandista','Contrabandista goblin de Drakport','drakport',3,'agil','Goblin',[6,9,5,6,5,5]],
 ['orc-navegante','Navegante orc corsário','ilhas',3,'bruto','Orc',[9,7,8,3,5,4]],
 ['elfo-sentinela','Sentinela élfica renegada','shadar',4,'tanque','Elfo',[7,8,8,5,6,5]],
 ['humano-acolito','Acólito humano dissidente','lua',4,'arcano','Humano',[5,6,6,10,9,7]],
 ['anao-vigia','Vigia anão da garganta','garganta',4,'tanque','Anão',[10,5,11,5,6,4]],
 ['humano-mergulhador','Mergulhador humano corsário','aguas',4,'agil','Humano',[7,9,9,5,6,4]],
 ['orc-escudeiro','Escudeiro orc de Thargrid','thargrid',4,'tanque','Orc',[11,6,11,4,5,4]],
 ['humano-marujorubro','Marujo humano da frota rubra','mar',4,'bruto','Humano',[10,7,10,4,6,5]],
 ['elfo-vigia-crepuscular','Vigia élfico crepuscular','cauda',5,'arcano','Elfo',[7,9,8,11,9,7]],
 ['goblin-errante','Errante goblin do abismo','abismo',5,'agil','Goblin',[8,11,8,6,7,5]]
];
const humanoids=humanoidRows.map(([id,name,region,threat,profile,race,a])=>({...adapt(id,name,region,'humanoide',threat,profile,'Patrulha ou adversário de campo; a espécie não determina sua lealdade.',null,'Proposta original de jogo'),race,stats:Object.fromEntries(ATTR.map((k,i)=>[k,a[i]])),simple:true}));
const rawCreatures=[...legacy,...imported,...originals,...humanoids];
const habitat=id=>regionRows.find(row=>row[7].includes(id))?.[0];
const bosses=Object.fromEntries(regionRows.map(row=>[row[0],rawCreatures.filter(c=>row[7].includes(c.id)||c.region===row[0]&&!c.simple).sort((a,b)=>a.threat-b.threat).at(-1).id]));
export const creatures=rawCreatures.map(c=>{
 const region=c.region||habitat(c.id),rank=regionRank[region],boss=bosses[region]===c.id,t=c.threat;
 return {...c,region,rank,boss,
 hp:Math.round((boss?34+2.35*t:8+t*6)*1.48**rank),
 attack:Math.max(2,Math.round((boss?5+t*.25:1+t*.9)*1.39**rank)),
 gold:Math.round((12+t*9)*1.30**rank*(boss?1.4:1)),
 stats:Object.fromEntries(ATTR.map(k=>[k,c.simple?c.stats[k]:Math.max(1,Math.round(c.stats[k]*.45*(1+rank*.07)))]))
 };
});
export const regions=campaign.map(([rid,rank,requires],index)=>{
 const [id,name,desc,icon,palette,legacyRequires,threshold,enemies,orders]=regionRows.find(r=>r[0]===rid);
 const local=creatures.filter(c=>c.region===id).sort((a,b)=>a.threat-b.threat).map(c=>c.id);
 return {id,name,desc,icon,palette,requires,requirements:prerequisites[id]||[requires].filter(Boolean),legacyRequires,threshold,enemies:local,boss:bosses[id],orders,rank,index};
});
const basicMissions=[
{id:'ronda',name:'Ronda das criptas',duration:60,attr:'SAB',secondary:'DES',difficulty:3,gold:9,xp:4},
{id:'ossos',name:'Escavar ossos de Golzdov',duration:900,attr:'FOR',secondary:'CON',difficulty:6,gold:48,xp:18},
{id:'rastro',name:'Rastrear criatura',duration:1800,attr:'DES',secondary:'SAB',difficulty:9,gold:85,xp:28},
{id:'ruinas',name:'Investigar ruínas',duration:7200,attr:'INT',secondary:'SAB',difficulty:14,gold:140,xp:42},
{id:'posto',name:'Sabotar posto feérico',duration:14400,attr:'CAR',secondary:'DES',difficulty:22,gold:250,xp:70},
{id:'rio',name:'Expedição ao Rio Ancestral',duration:28800,attr:'CON',secondary:'FOR',difficulty:32,gold:390,xp:100},
{id:'carregar',name:'Carregar caixas',duration:300,attr:'FOR',secondary:'CON',difficulty:3,gold:22,xp:5},
{id:'horta',name:'Colher ervas',duration:600,attr:'SAB',secondary:'DES',difficulty:4,gold:32,xp:8,material:'herbs'},
{id:'lenha',name:'Separar lenha',duration:600,attr:'FOR',secondary:'CON',difficulty:4,gold:32,xp:8,material:'wood'},
{id:'pedras',name:'Recolher pedregulho',duration:900,attr:'CON',secondary:'FOR',difficulty:5,gold:42,xp:10,material:'stone'}
].map(m=>({...m,region:null,kind:'Geral',description:'Expedição geral da necrópole.'}));
const missionKinds=[['Reconhecimento','DES','SAB',120,11,28,12],['Coleta','FOR','CON',600,15,60,24],['Apoio','CAR','DES',1800,19,115,38],['Investigação','INT','SAB',3600,23,180,55],['Incursão','CON','FOR',14400,31,360,95]];
const regional=regions.flatMap(r=>r.orders.map((name,i)=>{const [kind,attr,secondary,duration,difficulty,gold,xp]=missionKinds[i];return {id:r.id+'-ordem-'+i,name,region:r.id,kind,attr,secondary,duration:duration*(i===0?1:1+Math.floor(r.rank/3)),difficulty:Math.round(difficulty*.55*1.46**r.rank),gold:Math.round(gold*.7*1.27**r.rank),xp:Math.round(xp*.7*1.2**r.rank),description:r.desc};}));
export const huntMissions=regions.flatMap(r=>r.enemies.map(id=>{const c=creatures.find(x=>x.id===id);return {id:'hunt:'+r.id+':'+id,name:'Caçar: '+c.name,region:r.id,kind:'Caçada',attr:'FOR',secondary:'DES',duration:(c.threat<=2?300:c.threat<=4?900:c.threat<=6?3600:7200),difficulty:Math.round((5+c.threat*2.8)*1.48**r.rank),gold:Math.round(c.gold*.5),xp:8+c.threat*5,quarry:c.id,description:'Uma expedição de caça. Sucesso ou êxito excepcional recupera um cadáver para reanimação.'};}));
// Ordens de manutenção pós-conquista. São propostas de gameplay, não novos fatos da lore.
const domainRows={
 vandar:['Vigiar as criptas libertadas','SAB','DES','Mapear os sepulcros instáveis e sinalizar passagens seguras.'],
 eldroth:['Vigília dos caminhos de Eldroth','DES','SAB','Reconhecer trilhas e proteger as rotas usadas pelos mensageiros.'],
 rio:['Desimpedir as amarras fluviais','CON','FOR','Inspecionar margens e amarras; evite aproximar-se de lampejos sob raízes.'],
 ossos:['Separar o refugo de marfim','INT','SAB','Isolar fragmentos soltos e conservar os nichos dos detritívoros. Não escave osso primordial íntegro.'],
 ironwood:['Vigiar os abrigos do bosque','SAB','DES','Auxiliar na inspeção dos caminhos e identificar ameaças ao refúgio.'],
 caatinga:['Ronda dos poços','CON','SAB','Verificar a segurança das passagens e conservar os pontos de água.'],
 foz:['Conferir as boias de passagem','DES','SAB','Observar correntes e recolher amarras abandonadas sem perseguir a fauna local.'],
 drakport:['Patrulhar a rota de suprimentos','DES','CAR','Garantir a passagem das cargas e identificar obstáculos no porto.'],
 lua:['Vigília dos selos lunares','INT','SAB','Observar os selos e proteger as rotas de acesso à ilha.'],
 thargrid:['Inspecionar o desfiladeiro','CON','FOR','Reconhecer fendas e caminhos de transporte entre as galerias.'],
 costa:['Ronda dos pescadores','SAB','CON','Inspecionar falésias e sinalizar passagens perigosas.'],
 ilhas:['Conferir os marcos de travessia','SAB','DES','Examinar marcos e recifes usados pelos navegadores.'],
 aguas:['Cartografar correntes seguras','INT','SAB','Atualizar mapas provisórios de travessia e riscos.'],
 shadar:['Vigília das ruínas antigas','INT','CON','Isolar estruturas instáveis antes de recuperar vestígios.'],
 oficinas:['Inspecionar os depósitos','INT','DES','Organizar ferramentas e separar risco estrutural de atividade da fauna.'],
 garganta:['Vistoriar os depósitos calcários','SAB','INT','Identificar ninhos e ajustar a circulação nos depósitos soltos.'],
 mar:['Vigiar a maré rubra','CON','SAB','Reconhecer sinais costeiros e orientar uma patrulha de salvaguarda.'],
 grama:['Apoiar o armazenamento coletivo','SAB','CAR','Ajudar a comunidade a conservar sementes e reparar despensas.'],
 cauda:['Vigiar as luminárias','INT','DES','Acompanhar os trabalhadores e identificar reflexos perigosos.'],
 abismo:['Inspecionar a fronteira do véu','INT','CAR','Examinar selos e identificar zonas de instabilidade sem atravessar a fronteira.']
};
export const domainMissions=regions.map(r=>{
 const [name,attr,secondary,description]=domainRows[r.id];
 return {id:'domain:'+r.id,name,region:r.id,kind:'Domínio',domain:true,attr,secondary,description,duration:1800+r.rank*600,difficulty:Math.round(9*1.46**r.rank),gold:Math.round(65*1.27**r.rank),xp:Math.round(20*1.2**r.rank)};
});
export const missions=[...basicMissions,...regional,...huntMissions,...contractMissions.map(m=>({...m,difficulty:Math.round(m.difficulty*.55*1.35**regionRank[m.region])})),...domainMissions];
export const upgrades=[
{id:'altar',name:'Altar de Vínculo',icon:'🔮',description:'Fortalece o vínculo dos servos no combate, +3% por nível.',max:5,gold:200,bone:8},
{id:'torre',name:'Torre de Vigília',icon:'🏰',description:'Aumenta a capacidade dos cofres territoriais e a resistência das guarnições.',max:3,gold:300,bone:12},
{id:'cripta',name:'Cripta de Servos',icon:'⚰',description:'+1 membro por esquadrão a cada 2 níveis.',max:4,gold:250,bone:10},
{id:'biblioteca',name:'Arquivo de Grimórios',icon:'📚',description:'+1 essência máxima de combate por nível.',max:3,gold:280,bone:10},
{id:'forja',name:'Forja de Vértebras',icon:'⚒',description:'+1 ataque de servos por nível.',max:4,gold:220,bone:10}
];
const legacyQuests=[
 ['first','A primeira morte','Vença seu primeiro confronto.','wins',1,40,0,15],
 ['raise','Uma voz no ossuário','Reanime seu primeiro servo.','raised',1,75,0,20],
 ['patrol','O trabalho dos mortos','Conclua 1 expedição.','missions',1,50,0,20],
 ['mini','A prova do círculo','Vença 1 minigame.','games',1,30,0,15],
 ['vandar','Senhor de Vandar','Conquiste Vandar.','region:vandar',1,100,1,45],
 ['army3','Três sob a mesma vontade','Reanime 3 servos.','raised',3,120,1,40],
 ['hunter','Caçador de almas','Derrote 5 espécies diferentes.','species',5,120,1,45],
 ['dom2','Asas de Golzdov','Domine 2 regiões.','domains',2,200,1,80],
 ['mission5','Expedições incessantes','Conclua 5 expedições.','missions',5,180,1,70],
 ['boss','Quebra de Soberania','Derrote 1 guardião regional.','bosses',1,150,1,65],
 ['upgrade','Pedra sobre pedra','Melhore 1 construção.','upgrades',1,80,0,35],
 ['games5','Artes da necrópole','Vença 5 tipos de desafios nos eventos.','gameTypes',5,180,1,55],
 ['wins20','Crônica sangrenta','Vença 20 combates.','wins',20,300,2,100],
 ['army10','Legião','Reanime 10 servos.','raised',10,450,2,120],
 ['spec20','Colecionador de formas','Derrote 20 espécies diferentes.','species',20,500,2,140],
 ['dom5','Domínio em expansão','Domine 5 regiões.','domains',5,650,3,180],
 ['mission20','Grande intendente','Conclua 20 expedições.','missions',20,700,3,200],
 ['boss6','Ruína dos guardiões','Derrote 6 guardiões.','bosses',6,900,3,250],
 ['dom10','Mestre da Carcaça','Domine 10 regiões.','domains',10,1500,5,400],
 ['discover10','Olhos da necromancia','Registre 10 espécies no bestiário.','discovered',10,130,1,50],
 ['raiseSpecies5','Coleção de almas','Reanime 5 espécies distintas.','raisedSpecies',5,200,1,75],
 ['develop1','Primeira fortificação','Desenvolva um domínio regional.','developed',1,80,0,40],
 ['develop5','Rede de fortalezas','Desenvolva cinco regiões.','developed',5,450,2,150],
 ['domainOrders10','Intendência dos mortos','Conclua 10 ordens de domínio com sucesso.','domainOrders',10,350,2,120],
 ['train1','A disciplina dos mortos','Conclua 1 treinamento de servo.','trained',1,25,0,15],
 ['train10','Legião disciplinada','Conclua 10 treinamentos de servos.','trained',10,150,1,60],
 ['train30','Mestre de armas dos mortos','Conclua 30 treinamentos de servos.','trained',30,350,2,120],
 ['all','A Carcaça se inclina','Domine todas as regiões.','domains',regions.length,3000,8,800]
].map(([id,name,desc,metric,target,gold,diamonds,xp])=>({id,name,desc,metric,target,gold,diamonds,xp}));
export const quests=expandObjectives(legacyQuests,{regions,creatures,missions,upgrades,attrs:ATTR});
export const CONFIG={diamondPrice:100,syncMinutes:60,partyLimit:3,maxUnits:1000,maxCorpses:200};
