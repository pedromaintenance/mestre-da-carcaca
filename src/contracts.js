// Adaptações jogáveis de encontros propostos em Monstros Carcaça, não novos fatos canônicos.
// Referências: BESTIARIO_COSTELAS_GOLZDOV_CICLO139, BESTIARIO_MONSTROS_TRABALHAM_RUINAS_CICLO140,
// BESTIARIO_MARGENS_DEVOLVEM_MORTOS_CICLO141 (docs/ no repositório autoral).
export const contractChains=[
 {id:'costelas',name:'O silêncio das costelas',icon:'🦴',source:'BESTIARIO_COSTELAS_GOLZDOV_CICLO139.md',rows:[
  ['ossos','Marcas no marfim','Descubra se a perda do material solto decorre de cascudos, deterioração anterior ou furto.','SAB','INT',180,17,48,21],
  ['ossos','Vigília das lajes','Investigue as vibrações junto às lagartixas; preserve as frestas e identifique uma passagem segura.','DES','SAB',600,20,88,31],
  ['ossos','A pausa do Ouvinte','Negocie um período de silêncio com o Ouvinte do Osso sem Eco sem interromper o abastecimento da galeria.','CAR','SAB',1200,24,140,47],
  ['ossos','As placas do Falso Esterno','Proteja os separados pelo constructo e atravesse a câmara quando as placas se retraírem.','CON','DES',2400,30,235,72]
 ]},
 {id:'turnos',name:'Os turnos das ruínas',icon:'⚙',source:'BESTIARIO_MONSTROS_TRABALHAM_RUINAS_CICLO140.md',rows:[
  ['oficinas','Rebites desaparecidos','Recupere peças abandonadas pela gralha e proteja o estoque antes de culpar os aprendizes.','DES','SAB',180,20,58,24],
  ['oficinas','Fichas sem dono','Investigue a rotina da Guarda das Etiquetas Vazias e recupere ferramentas essenciais sem destruir o depósito.','INT','SAB',600,24,100,36],
  ['oficinas','A pausa do improviso','Negocie com o Contramestre dos Turnos Partidos uma pausa e uma alternativa de trabalho para a equipe.','CAR','INT',1200,28,165,52],
  ['oficinas','A janela dos trilhos cegos','Organize o resgate em uma janela que evite a trajetória anunciada do Pórtico.','CON','FOR',2400,34,265,82]
 ]},
 {id:'margens',name:'O que as águas devolvem',icon:'🌊',source:'BESTIARIO_MARGENS_DEVOLVEM_MORTOS_CICLO141.md',rows:[
  ['rio','Lampejos sob as raízes','Recupere um objeto perdido evitando a enguia e procurando uma margem alternativa.','DES','SAB',180,20,58,24],
  ['rio','O nome na neblina','Confirme a identidade de um fugitivo por sinais e testemunhos; não confunda o chamado do Vaza-Nomes com prova.','SAB','CAR',600,24,100,36],
  ['foz','O pertence na espuma','Ajude uma família a recuperar um pertence guardado pelo Fossário por negociação ou troca.','CAR','SAB',1200,28,165,52],
  ['foz','As últimas boias','Liberte os viajantes enlaçados pelo Ceifador e organize a retirada sem entregar corpos ou sacrifícios.','CON','FOR',2400,34,265,82]
 ]}
];
export const contractMissions=contractChains.flatMap(chain=>chain.rows.map(([region,name,description,attr,secondary,duration,difficulty,gold,xp],i)=>({
 id:'contract:'+chain.id+':'+(i+1),kind:'Contrato',chain:chain.id,chainName:chain.name,chainIcon:chain.icon,step:i+1,steps:chain.rows.length,
 prerequisite:i?'contract:'+chain.id+':'+i:null,source:chain.source,region,name,description,attr,secondary,duration,difficulty,gold,xp
})));
