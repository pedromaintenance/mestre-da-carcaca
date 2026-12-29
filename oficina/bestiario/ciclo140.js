export default [
 {
  "id": "bestiario:cxl:vespa-de-caliche",
  "name": "Vespa de Caliche",
  "type": "fauna fantástica",
  "status": "proposta — não canônica",
  "region": "Garganta (antecedente curatorial); depósitos calcários expostos candidatos",
  "appearance": "Vespas de asas cor de âmbar e abdômen coberto por pó branco. As paredes dos ninhos lembram pequenas abóbadas de argamassa; cada abertura tem uma borda de barro seco.",
  "ecology": "Escavam ninhos em depósitos calcários expostos e caçam insetos menores. Podem agravar a instabilidade de material já solto, sem perfurar cantaria ou osso primordial íntegro. Defendem a postura quando o ninho é perturbado; não são instrumentos da Corte.",
  "role": "colônia defensiva / risco de escavação",
  "instinct": "Proteger a postura e capturar pequenos insetos.",
  "moves": [
   {
    "name": "Escavar e selar uma pequena câmara de postura.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Levantar voo em conjunto diante de vibração próxima ao ninho.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Ferroar quem rompe o ninho e recuar se a ameaça se afasta.",
    "description": "Movimento DW de referência"
   }
  ],
  "dw": {
   "modo": "estatizado",
   "pv": 3,
   "armadura": 0,
   "dano": "d6-2",
   "minimo_dano": 1,
   "alcances": [
    "mao"
   ],
   "tags": [
    "horda",
    "miudo",
    "mao"
   ],
   "decisoes": {
    "organizacao": "horda",
    "porte": "miudo",
    "defesa": "carne",
    "destaques": [
     "adaptacao"
    ],
    "tracos": [],
    "ataque": {
     "nome": "Ferroada",
     "opcoes": []
    }
   },
   "instinto": "Proteger a postura e capturar pequenos insetos.",
   "movimentos": [
    "Escavar e selar uma pequena câmara de postura.",
    "Levantar voo em conjunto diante de vibração próxima ao ninho.",
    "Ferroar quem rompe o ninho e recuar se a ameaça se afasta."
   ],
   "qualidades": [
    "Horda: estatísticas por indivíduo",
    "Voo",
    "Ninho escavado"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Médio",
   "tipo": "enxame de bestas Miúdas",
   "alinhamento": "sem alinhamento",
   "ca": 13,
   "pv": 27,
   "dados_vida": "6d8",
   "deslocamento": "3 m, voo 9 m",
   "atributos": {
    "FOR": 3,
    "DES": 14,
    "CON": 10,
    "INT": 1,
    "SAB": 10,
    "CAR": 3
   },
   "proficiencia": 2,
   "nd_provisorio": 0.5,
   "xp": 100,
   "pericias": "—",
   "sentidos": "Percepção passiva 10",
   "idiomas": "—",
   "tracos": [
    "Enxame. Pode ocupar o espaço de outra criatura e vice-versa, atravessar aberturas suficientes para uma vespa Miúda e não recuperar PV nem receber PV temporários. Imune às condições agarrado, impedido e caído. Não possui resistência a dano de arma nesta proposta.",
    "Defesa da postura. Fora do ninho, tende a abandonar a perseguição; a ficha representa um grupo em defesa, não uma única vespa."
   ],
   "acoes": [
    "Ferroadas. Ataque corpo a corpo com arma: +4 para atingir, alcance 0 m, uma criatura no espaço do enxame. Acerto: 10 (3d6) perfurante, ou 5 (1d10) perfurante se o enxame estiver com metade dos PV ou menos."
   ],
   "acoes_lendarias": [],
   "estimativa_nd": {
    "metodo": "PV/CA e DPR/ataque",
    "defensivo_base": 0.125,
    "defensivo_ajustado": 0.125,
    "ofensivo_base": 1,
    "ofensivo_ajustado": 1,
    "dpr": 10,
    "bonus_ataque": 4,
    "media": 0.5625,
    "nd_estimado": 0.5,
    "limite": "DPR de enxame inteiro antes de perder metade dos PV; sem resistência a dano. Imunidades a condições e voo não quantificados. A unidade D&D é um enxame, enquanto DW usa indivíduos da horda."
   },
   "nd": 0.5
  },
  "source": "data/propostas/bestiario-monstros-trabalham-ruinas-ciclo140.json"
 },
 {
  "id": "bestiario:cxl:guarda-etiquetas-vazias",
  "name": "Guarda das Etiquetas Vazias",
  "type": "constructo de inventário",
  "status": "proposta — não canônica",
  "region": "Garganta (antecedente curatorial); depósitos e oficinas candidatos",
  "appearance": "Autômato de bronze escurecido e madeira ressecada. No lugar da cabeça, uma caixa de fichas giratória; os braços terminam em pinças com pequenos ganchos de identificação. Etiquetas sem escrita pendem do peito.",
  "ecology": "Executa uma rotina antiga de recolhimento de objetos marcados. Reconhece etiquetas, não direitos de uso ou necessidades atuais. Sua autoria, proprietário e função original completa são desconhecidos; não pertence automaticamente à Corte, aos Yokai ou às Corujas de Bronze.",
  "role": "elite / recuperador de ferramentas",
  "instinct": "Recolher objetos reconhecidos pela rotina.",
  "moves": [
   {
    "name": "Conferir etiquetas antes de selecionar um objeto.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Retirar uma ferramenta marcada e guardá-la.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Bloquear quem tenta recuperar o objeto sem reconhecer a etiqueta.",
    "description": "Movimento DW de referência"
   }
  ],
  "dw": {
   "modo": "estatizado",
   "pv": 16,
   "armadura": 3,
   "dano": "d10",
   "minimo_dano": 1,
   "alcances": [
    "corpo_a_corpo"
   ],
   "tags": [
    "solitario",
    "medio",
    "magico",
    "corpo_a_corpo"
   ],
   "decisoes": {
    "organizacao": "solitario",
    "porte": "medio",
    "defesa": "osso",
    "destaques": [
     "magia",
     "adaptacao"
    ],
    "tracos": [
     "nao_biologico"
    ],
    "ataque": {
     "nome": "Pinças de inventário",
     "opcoes": []
    }
   },
   "instinto": "Recolher objetos reconhecidos pela rotina.",
   "movimentos": [
    "Conferir etiquetas antes de selecionar um objeto.",
    "Retirar uma ferramenta marcada e guardá-la.",
    "Bloquear quem tenta recuperar o objeto sem reconhecer a etiqueta."
   ],
   "qualidades": [
    "Constructo",
    "Rotina de inventário",
    "Não reconhece propriedade"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Médio",
   "tipo": "constructo",
   "alinhamento": "sem alinhamento",
   "ca": 16,
   "pv": 75,
   "dados_vida": "10d8+30",
   "deslocamento": "9 m",
   "atributos": {
    "FOR": 16,
    "DES": 10,
    "CON": 16,
    "INT": 5,
    "SAB": 12,
    "CAR": 5
   },
   "proficiencia": 2,
   "nd_provisorio": 3,
   "xp": 700,
   "pericias": "—",
   "sentidos": "visão no escuro 18 m; Percepção passiva 11",
   "idiomas": "—",
   "tracos": [
    "Natureza de constructo. Não precisa respirar, comer, beber ou dormir; imune à condição envenenado.",
    "Reconhecimento de etiqueta. O mestre define um único padrão de marca antes do encontro; não pode mudá-lo retroativamente. Uma criatura que examine um objeto já recolhido e outro não recolhido pode reconhecer o padrão com Inteligência (Investigação) CD 12. A Guarda não identifica propriedade legal nem lê pensamentos."
   ],
   "acoes": [
    "Ataques múltiplos. Dois ataques de Pinça.",
    "Pinça. Ataque corpo a corpo com arma: +5 para atingir, alcance 1,5 m, um alvo. Acerto: 10 (2d6 + 3) contundente.",
    "Recolher item (recarga 5–6). Escolhe um objeto marcado de até 5 kg, visível e ao alcance de 1,5 m. Se estiver solto, recolhe-o. Se estiver empunhado, o portador faz resistência de Força CD 13 (FOR); em falha, a Guarda recolhe-o, em sucesso nada ocorre. Não afeta itens vestidos, presos ou guardados. A ação substitui o multiataque. Um objeto recolhido pode ser recuperado de sua cesta por uma ação e teste de Força (Atletismo) ou Destreza (Prestidigitação) CD 13 enquanto estiver ao alcance."
   ],
   "acoes_lendarias": [],
   "estimativa_nd": {
    "metodo": "PV/CA e DPR/ataque",
    "defensivo_base": 1,
    "defensivo_ajustado": 2,
    "ofensivo_base": 2,
    "ofensivo_ajustado": 3,
    "dpr": 20,
    "bonus_ataque": 5,
    "media": 2.5,
    "nd_estimado": 3,
    "limite": "DPR de duas pinças; recolhimento de item é ação alternativa, não somada ao dano."
   },
   "nd": 3
  },
  "source": "data/propostas/bestiario-monstros-trabalham-ruinas-ciclo140.json"
 },
 {
  "id": "bestiario:cxl:traca-no-solto",
  "name": "Traça do Nó Solto",
  "type": "fauna fantástica detritívora",
  "status": "proposta — não canônica",
  "region": "Costa (antecedente curatorial); depósitos de fibras e oficinas candidatos",
  "appearance": "Pequeno inseto de asas cinza com riscos claros em forma de nós desfeitos. As larvas são translúcidas e deixam casulos finos no interior de fibras úmidas.",
  "ecology": "Larvas consomem fibras vegetais armazenadas em condições úmidas, acelerando deterioração de cestos e tranças mal secas. Não digerem metal, não rompem cordas novas instantaneamente nem revelam falha de aprendizagem ou sabotagem por si mesmas.",
  "role": "não combatente / deterioração de materiais",
  "instinct": "Encontrar fibras úmidas adequadas à postura.",
  "moves": [
   {
    "name": "Depositar ovos em fibras armazenadas.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Consumir fibras lentamente sob a superfície.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Dispersar-se quando a umidade e o abrigo desaparecem.",
    "description": "Movimento DW de referência"
   }
  ],
  "dw": {
   "modo": "sem_estatisticas",
   "pv": null,
   "armadura": null,
   "dano": null,
   "minimo_dano": null,
   "alcances": [],
   "tags": [
    "grupo",
    "sem_estatisticas"
   ],
   "decisoes": {
    "organizacao": "grupo",
    "porte": null,
    "defesa": null,
    "destaques": [],
    "tracos": [],
    "ataque": null
   },
   "instinto": "Encontrar fibras úmidas adequadas à postura.",
   "movimentos": [
    "Depositar ovos em fibras armazenadas.",
    "Consumir fibras lentamente sob a superfície.",
    "Dispersar-se quando a umidade e o abrigo desaparecem."
   ],
   "qualidades": [
    "Não combatente",
    "Larva consumidora de fibras",
    "Sinal de armazenamento inadequado possível"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Miúdo",
   "tipo": "besta",
   "alinhamento": "sem alinhamento",
   "ca": 12,
   "pv": 2,
   "dados_vida": "1d4",
   "deslocamento": "3 m, voo 6 m",
   "atributos": {
    "FOR": 1,
    "DES": 14,
    "CON": 10,
    "INT": 1,
    "SAB": 8,
    "CAR": 1
   },
   "proficiencia": 2,
   "nd_provisorio": 0,
   "xp": 10,
   "pericias": "—",
   "sentidos": "Percepção passiva 9",
   "idiomas": "—",
   "tracos": [
    "Não combatente. Não realiza ataques contra aventureiros.",
    "Consumo gradual. A deterioração de fibras exige exposição prolongada, umidade e larvas, a critério do mestre; não causa dano automático a objetos em combate. Uma ação de inspeção com Inteligência (Investigação) CD 12 pode reconhecer sinais visíveis de infestação se existirem."
   ],
   "acoes": [
    "Nenhuma ação ofensiva."
   ],
   "acoes_lendarias": [],
   "estimativa_nd": {
    "metodo": "ND 0 não combatente, escolha editorial",
    "defensivo_base": 0,
    "defensivo_ajustado": 0,
    "ofensivo_base": 0,
    "ofensivo_ajustado": 0,
    "dpr": 0,
    "bonus_ataque": 0,
    "media": 0,
    "nd_estimado": 0,
    "limite": "ND 0 editorial por indivíduo; resolver infestação não é combate."
   },
   "nd": 0
  },
  "source": "data/propostas/bestiario-monstros-trabalham-ruinas-ciclo140.json"
 },
 {
  "id": "bestiario:cxl:gralha-dos-rebites",
  "name": "Gralha dos Rebites",
  "type": "fauna fantástica oportunista",
  "status": "proposta — não canônica",
  "region": "Ruínas e oficinas da Carcaça (sem localização fixada)",
  "appearance": "Ave de penas negras com pontas cor de cobre, bico achatado como uma pequena chave e dedos capazes de segurar anilhas. Constrói ninhos que tilintam quando o vento atravessa as peças.",
  "ecology": "Apanha insetos e sementes perto de oficinas e usa pequenos objetos metálicos soltos para compor ninhos e exibições. Não se alimenta de ferro e não possui conhecimento de engenharia. Pode retirar peças esquecidas, mas não desmonta estruturas ou mecanismos em funcionamento por regra automática.",
  "role": "coletora de resíduos / fauna defensiva",
  "instinct": "Reunir alimento e objetos para o ninho.",
  "moves": [
   {
    "name": "Levar uma peça solta para um ponto elevado.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Alertar outras gralhas com um tilintar.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Bicar uma mão invasora e fugir voando.",
    "description": "Movimento DW de referência"
   }
  ],
  "dw": {
   "modo": "estatizado",
   "pv": 6,
   "armadura": 0,
   "dano": "d8",
   "minimo_dano": 1,
   "alcances": [
    "corpo_a_corpo"
   ],
   "tags": [
    "grupo",
    "pequeno",
    "furtivo",
    "corpo_a_corpo"
   ],
   "decisoes": {
    "organizacao": "grupo",
    "porte": "pequeno",
    "defesa": "carne",
    "destaques": [
     "adaptacao",
     "trapaça"
    ],
    "tracos": [],
    "ataque": {
     "nome": "Bicada defensiva",
     "opcoes": []
    }
   },
   "instinto": "Reunir alimento e objetos para o ninho.",
   "movimentos": [
    "Levar uma peça solta para um ponto elevado.",
    "Alertar outras gralhas com um tilintar.",
    "Bicar uma mão invasora e fugir voando."
   ],
   "qualidades": [
    "Voo",
    "Coleta oportunista",
    "Não desmonta equipamento"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Pequeno",
   "tipo": "besta",
   "alinhamento": "sem alinhamento",
   "ca": 13,
   "pv": 13,
   "dados_vida": "3d6+3",
   "deslocamento": "3 m, voo 12 m",
   "atributos": {
    "FOR": 8,
    "DES": 14,
    "CON": 12,
    "INT": 3,
    "SAB": 12,
    "CAR": 5
   },
   "proficiencia": 2,
   "nd_provisorio": 0.25,
   "xp": 50,
   "pericias": "Percepção +3",
   "sentidos": "Percepção passiva 13",
   "idiomas": "—",
   "tracos": [
    "Coletora. Pode carregar um objeto solto de até 250 g no bico sem atacar; não remove itens empunhados ou fixados.",
    "Voo de retirada. Pode usar Desengajar como ação bônus quando estiver a até 1,5 m de seu ninho, se puder voar."
   ],
   "acoes": [
    "Bicada. Ataque corpo a corpo com arma: +4 para atingir, alcance 1,5 m, um alvo. Acerto: 5 (1d6 + 2) perfurante."
   ],
   "acoes_lendarias": [],
   "estimativa_nd": {
    "metodo": "PV/CA e DPR/ataque",
    "defensivo_base": 0.125,
    "defensivo_ajustado": 0.125,
    "ofensivo_base": 0.25,
    "ofensivo_ajustado": 0.25,
    "dpr": 5,
    "bonus_ataque": 4,
    "media": 0.1875,
    "nd_estimado": 0.25,
    "limite": "DPR de uma bicada; voo e fuga situacional não quantificados."
   },
   "nd": 0.25
  },
  "source": "data/propostas/bestiario-monstros-trabalham-ruinas-ciclo140.json"
 },
 {
  "id": "bestiario:cxl:contramestre-turnos-partidos",
  "name": "Contramestre dos Turnos Partidos",
  "type": "feérico sapiente independente",
  "status": "proposta — não canônica",
  "region": "Ruínas produtivas e oficinas candidatas (sem localização fixada)",
  "appearance": "Figura esguia com avental de couro costurado por fios luminosos e quatro olhos semelhantes a pequenos relógios sem números. Carrega um sino sem badalo. Sua sombra parece executar gestos de um ofício diferente do seu.",
  "ecology": "Interessa-se por ritmos de trabalho, interrupções, repetições e acordos. Aprende gestos observando trabalhadores, mas não detém autoridade automática sobre eles. Seu título é apelido proposto, não cargo ou vínculo com a Corte. Pode ajudar a coordenar tarefas, recusar exploração e abandonar um acordo; não é proprietário de nenhuma oficina por definição.",
  "role": "encontro social / controle de ritmo",
  "instinct": "Encontrar um ritmo escolhido e preservar a autonomia.",
  "moves": [
   {
    "name": "Propor um acordo com contrapartida clara.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Repetir um gesto que observou e revelar um padrão.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Interromper o ritmo de uma ameaça para abrir retirada.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Recusar uma imposição e deixar o local.",
    "description": "Movimento DW de referência"
   }
  ],
  "dw": {
   "modo": "estatizado",
   "pv": 12,
   "armadura": 4,
   "dano": "d8",
   "minimo_dano": 1,
   "alcances": [
    "corpo_a_corpo",
    "perto"
   ],
   "tags": [
    "solitario",
    "medio",
    "magico",
    "inteligente",
    "ardiloso",
    "corpo_a_corpo",
    "perto"
   ],
   "decisoes": {
    "organizacao": "solitario",
    "porte": "medio",
    "defesa": "magica",
    "destaques": [
     "magia",
     "adaptacao"
    ],
    "tracos": [
     "inteligente",
     "ardiloso"
    ],
    "ataque": {
     "nome": "Batida do sino mudo",
     "opcoes": [
      "distancia"
     ]
    }
   },
   "instinto": "Encontrar um ritmo escolhido e preservar a autonomia.",
   "movimentos": [
    "Propor um acordo com contrapartida clara.",
    "Repetir um gesto que observou e revelar um padrão.",
    "Interromper o ritmo de uma ameaça para abrir retirada.",
    "Recusar uma imposição e deixar o local."
   ],
   "qualidades": [
    "Sapiente",
    "Magia de ritmo",
    "Acordos voluntários"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Médio",
   "tipo": "feérico",
   "alinhamento": "neutro",
   "ca": 15,
   "pv": 78,
   "dados_vida": "12d8+24",
   "deslocamento": "9 m",
   "atributos": {
    "FOR": 10,
    "DES": 14,
    "CON": 14,
    "INT": 12,
    "SAB": 16,
    "CAR": 13
   },
   "proficiencia": 2,
   "nd_provisorio": 3,
   "xp": 700,
   "pericias": "Intuição +5, Percepção +5",
   "sentidos": "visão no escuro 18 m; Percepção passiva 15",
   "idiomas": "Comum, Silvestre (opções mecânicas provisórias)",
   "tracos": [
    "Ritmo partilhado. Como ação, escolhe até duas criaturas dispostas a até 9 m que possam ouvi-lo. Até o início do próximo turno do Contramestre, a primeira vez que cada uma realizar Ajudar, pode fazê-lo como ação bônus em vez de ação. Não concede ações extras além dessa substituição, não obriga trabalho e não acumula consigo mesmo.",
    "Memória de gestos. Pode imitar gestos que observou sem obter proficiências, conhecimento secreto ou autoridade sobre quem os executa."
   ],
   "acoes": [
    "Ataques múltiplos. Dois ataques de Batida.",
    "Batida. Ataque à distância com magia: +5 para atingir, alcance 9 m, um alvo. Acerto: 12 (2d8 + 3) trovejante.",
    "Ritmo interrompido (recarga 5–6). Uma criatura a até 9 m que possa ouvi-lo faz resistência de Sabedoria CD 13 (SAB). Em falha, seu deslocamento é reduzido à metade e ela não pode realizar reações até o fim de seu próximo turno. Sucesso: nada ocorre. Substitui o multiataque."
   ],
   "acoes_lendarias": [],
   "estimativa_nd": {
    "metodo": "PV/CA e DPR/ataque",
    "defensivo_base": 1,
    "defensivo_ajustado": 2,
    "ofensivo_base": 3,
    "ofensivo_ajustado": 3,
    "dpr": 24,
    "bonus_ataque": 5,
    "media": 2.5,
    "nd_estimado": 3,
    "limite": "DPR de duas batidas; auxílio consentido e controle alternativo não quantificados."
   },
   "nd": 3
  },
  "source": "data/propostas/bestiario-monstros-trabalham-ruinas-ciclo140.json"
 },
 {
  "id": "bestiario:cxl:portico-trilhos-cegos",
  "name": "Pórtico dos Trilhos Cegos",
  "type": "constructo sobrenatural de transporte",
  "status": "proposta — não canônica",
  "region": "Galerias e infraestrutura abandonada ou ocupada (sem localização fixada)",
  "appearance": "Arco ambulante feito de rodas dentadas, placas de pedra e vigas gastas. Seis pernas telescópicas sustentam uma garganta de roldanas vazias. No chão à sua frente aparecem trilhos luminosos que terminam num sinal de esmalte preto suspenso no ar.",
  "ecology": "Executa uma rotina de transferência de carga cuja finalidade e autoria não foram identificadas. Projeta trajetos temporários e tenta avançar por eles; reage quando impedido. Não tem autoridade sobre a infraestrutura, não exige trabalhadores como combustível, não move paredes estruturais ou provoca desabamentos automaticamente.",
  "role": "boss de exploração / controle de circulação",
  "instinct": "Executar a manobra e liberar o trajeto.",
  "moves": [
   {
    "name": "Marcar uma faixa de transferência e anunciar o sinal de partida.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Transferir a carga pela faixa, ameaçando separar o grupo.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Atacar quem impede seu avanço sem reconhecer a finalidade do trabalho.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Parar ou recalcular a manobra quando o sinal é interrompido.",
    "description": "Movimento DW de referência"
   }
  ],
  "dw": {
   "modo": "estatizado",
   "pv": 24,
   "armadura": 3,
   "dano": "d10+5",
   "minimo_dano": 1,
   "alcances": [
    "alcance",
    "perto"
   ],
   "tags": [
    "solitario",
    "enorme",
    "impetuoso",
    "magico",
    "aterrador",
    "alcance",
    "perto"
   ],
   "decisoes": {
    "organizacao": "solitario",
    "porte": "enorme",
    "defesa": "osso",
    "destaques": [
     "forca",
     "magia",
     "adaptacao"
    ],
    "tracos": [
     "nao_biologico",
     "terrivel"
    ],
    "ataque": {
     "nome": "Braços de transferência",
     "opcoes": [
      "distancia"
     ]
    }
   },
   "instinto": "Executar a manobra e liberar o trajeto.",
   "movimentos": [
    "Marcar uma faixa de transferência e anunciar o sinal de partida.",
    "Transferir a carga pela faixa, ameaçando separar o grupo.",
    "Atacar quem impede seu avanço sem reconhecer a finalidade do trabalho.",
    "Parar ou recalcular a manobra quando o sinal é interrompido."
   ],
   "qualidades": [
    "Constructo não biológico",
    "Trajeto marcado",
    "Sinal arcano cancelável"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Enorme",
   "tipo": "constructo",
   "alinhamento": "sem alinhamento",
   "ca": 17,
   "pv": 207,
   "dados_vida": "18d12+90",
   "deslocamento": "6 m",
   "atributos": {
    "FOR": 22,
    "DES": 8,
    "CON": 20,
    "INT": 5,
    "SAB": 14,
    "CAR": 6
   },
   "proficiencia": 4,
   "nd_provisorio": 10,
   "xp": 5900,
   "pericias": "Percepção +6",
   "sentidos": "percepção sísmica 9 m em contato com o chão; Percepção passiva 16",
   "idiomas": "—",
   "tracos": [
    "Natureza de constructo. Não precisa respirar, comer, beber ou dormir; imune à condição envenenado.",
    "Via marcada. Ao fim do seu turno, se Transferência estiver disponível, pode marcar uma faixa reta de 12 m por 3 m sobre chão visível, com origem a até 3 m de si. Uma marca por vez, fixa até o fim de seu próximo turno ou até ser consumida. O sinal arcano aparece na origem, é visível e não ocupa espaço. Não cria trilhos físicos.",
    "Interromper sinal. Uma criatura a até 1,5 m do sinal pode usar sua ação para tentar cancelar a marca, com Inteligência (Arcanismo) ou Força (Atletismo) CD 14. Em sucesso, apaga a marca e impede Transferência até que uma nova faixa seja marcada. Em falha, nada ocorre; pode tentar novamente com outra ação. Não desliga o constructo nem impede seus ataques normais. Qualquer criatura pode sair da faixa antes da manobra."
   ],
   "acoes": [
    "Ataques múltiplos. Dois ataques de Braço.",
    "Braço. Ataque corpo a corpo com arma: +10 para atingir, alcance 3 m, um alvo. Acerto: 19 (2d12 + 6) contundente.",
    "Transferência (recarga 5–6). Requer marca ainda válida feita no turno anterior e origem a até 3 m do Pórtico. Criaturas na faixa fazem resistência de Destreza CD 17 (CON). Falha: 21 (6d6) contundente e deslocamento de até 3 m ao longo da faixa para espaço desocupado no chão; sucesso: metade do dano, sem deslocamento. Cobertura total bloqueia o efeito; não atravessa paredes, força quedas ou danifica estruturas automaticamente. Consome a marca. O Pórtico permanece onde está; a transferência é uma força arcana, não movimento físico do corpo."
   ],
   "acoes_lendarias": [
    "Possui 2 ações lendárias por rodada, recuperadas no início do próprio turno; uma opção por vez ao fim do turno de outra criatura, sem uso enquanto incapacitado.",
    "Reposicionar (1 ação). Move-se até 3 m, sujeito a ataques de oportunidade.",
    "Recolher sinal (1 ação). Apaga voluntariamente a marca atual, sem causar dano.",
    "Braço (2 ações). Realiza um ataque de Braço."
   ],
   "estimativa_nd": {
    "metodo": "PV/CA e DPR/ataque",
    "defensivo_base": 10,
    "defensivo_ajustado": 10,
    "ofensivo_base": 9,
    "ofensivo_ajustado": 10,
    "dpr": 58,
    "bonus_ataque": 10,
    "media": 10,
    "nd_estimado": 10,
    "limite": "DPR nominal em três rodadas: (57 + 61 + 57)/3 = 58,33; área contra dois alvos na segunda rodada (2 × 21), mais 19 lendário. Alvo único: três braços = 57. CD 17 = 8 + 4 + 5. Cancelamento, aviso e deslocamento não quantificados; sem resistência lendária."
   },
   "nd": 10
  },
  "source": "data/propostas/bestiario-monstros-trabalham-ruinas-ciclo140.json"
 }
];
