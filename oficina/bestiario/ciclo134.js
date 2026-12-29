export default [
 {
  "id": "bestiario:cxxxiv:tatu-escoria",
  "name": "Tatu-de-Escória",
  "type": "fauna mineralizada",
  "status": "proposta — não canônica",
  "region": "Thargrid",
  "appearance": "Carapaça de placas cinza-azuladas que incorporam grãos de escória fria; focinho curto e garras largas, com ventre macio cor de cobre.",
  "ecology": "Escava refugo já frio em busca de larvas. As placas mineralizadas protegem contra atrito; não se alimenta de metal fundido nem trabalha para as forjas. Sua escavação revolve o substrato e pode desestabilizar pilhas.",
  "role": "fauna defensiva",
  "instinct": "Encontrar alimento e proteger a toca.",
  "moves": [
   {
    "name": "Escavar entre detritos e desaparecer.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Enrolar-se em placas minerais quando ameaçado.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Deslocar cascalho e abrir espaço para fugir.",
    "description": "Movimento DW de referência"
   }
  ],
  "dw": {
   "modo": "estatizado",
   "pv": 6,
   "armadura": 2,
   "dano": "d8",
   "minimo_dano": 1,
   "alcances": [
    "corpo_a_corpo"
   ],
   "tags": [
    "grupo",
    "pequeno",
    "corpo_a_corpo"
   ],
   "decisoes": {
    "organizacao": "grupo",
    "porte": "pequeno",
    "defesa": "escamas",
    "destaques": [
     "adaptacao"
    ],
    "tracos": [],
    "ataque": {
     "nome": "Garras de escavação",
     "opcoes": []
    }
   },
   "instinto": "Encontrar alimento e proteger a toca.",
   "movimentos": [
    "Escavar entre detritos e desaparecer.",
    "Enrolar-se em placas minerais quando ameaçado.",
    "Deslocar cascalho e abrir espaço para fugir."
   ],
   "qualidades": [
    "Carapaça mineralizada",
    "Escavador de entulho frio",
    "Não agressivo fora de defesa"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Pequeno",
   "tipo": "besta",
   "alinhamento": "sem alinhamento",
   "ca": 14,
   "pv": 22,
   "dados_vida": "4d6+8",
   "deslocamento": "6 m, escavação 3 m em material solto",
   "atributos": {
    "FOR": 12,
    "DES": 10,
    "CON": 14,
    "INT": 2,
    "SAB": 12,
    "CAR": 5
   },
   "proficiencia": 2,
   "nd_provisorio": 0.25,
   "xp": 50,
   "pericias": "Percepção +3",
   "sentidos": "visão no escuro 9 m, Percepção passiva 13",
   "idiomas": "—",
   "tracos": [
    "Escavador de refugo. Pode escavar cascalho e terra solta, mas não rocha maciça nem estruturas sustentadas.",
    "Carapaça recolhida. Como ação, recolhe-se; até o início de seu próximo turno tem CA 16, deslocamento 0 e não pode realizar reações."
   ],
   "acoes": [
    "Garra. Ataque corpo a corpo com arma: +3 para atingir, alcance 1,5 m, um alvo. Acerto: 4 (1d6 + 1) de dano cortante."
   ],
   "acoes_lendarias": [],
   "estimativa_nd": {
    "metodo": "PV/CA e DPR/ataque",
    "defensivo_base": 0.125,
    "defensivo_ajustado": 0.125,
    "ofensivo_base": 0.25,
    "ofensivo_ajustado": 0.25,
    "dpr": 4,
    "bonus_ataque": 3,
    "media": 0.1875,
    "nd_estimado": 0.25,
    "limite": "Recolhimento é ação alternativa e não se soma ao cenário nominal de ataque contínuo."
   },
   "nd": 0.25
  },
  "source": "data/propostas/bestiario-monstros-sob-thargrid-ciclo134.json"
 },
 {
  "id": "bestiario:cxxxiv:musgo-folego-mineral",
  "name": "Musgo do Fôlego Mineral",
  "type": "colônia vegetal sobrenatural",
  "status": "proposta — não canônica",
  "region": "Thargrid",
  "appearance": "Película verde-petróleo com bolhas diminutas que parecem respirar através da pedra. Ao secar, contrai-se em um tecido fosco aderido às fissuras.",
  "ecology": "Colônia dependente de umidade, recolhe-se em condições secas. A retenção superficial de água pode mascarar infiltrações; não gera oxigênio suficiente para sustentar aventureiros nem indica presença de um elemental.",
  "role": "flora não hostil / obstáculo",
  "instinct": "Conservar umidade nas fissuras.",
  "moves": [
   {
    "name": "Ocultar a extensão de uma superfície molhada.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Contrair-se quando a umidade desaparece.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Tornar escorregadia a passagem de quem se apressa.",
    "description": "Movimento DW de referência"
   }
  ],
  "dw": {
   "modo": "sem_estatisticas",
   "pv": null,
   "armadura": null,
   "dano": null,
   "alcances": [],
   "tags": [
    "horda",
    "sem_estatisticas"
   ],
   "decisoes": {
    "organizacao": "horda",
    "porte": null,
    "defesa": null,
    "destaques": [],
    "tracos": [],
    "ataque": null
   },
   "resolucao_ficcional": "Examinar a rocha sem arrancar a colônia; contornar a superfície ou atravessar devagar quando houver apoio firme.",
   "instinto": "Conservar umidade nas fissuras.",
   "movimentos": [
    "Ocultar a extensão de uma superfície molhada.",
    "Contrair-se quando a umidade desaparece.",
    "Tornar escorregadia a passagem de quem se apressa."
   ],
   "qualidades": [
    "Colônia imóvel",
    "Película úmida",
    "Sem ataque próprio"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Miúdo (mancha de até 1,5 m)",
   "tipo": "planta",
   "alinhamento": "sem alinhamento",
   "ca": 5,
   "pv": 5,
   "dados_vida": "2d4",
   "deslocamento": "0 m",
   "atributos": {
    "FOR": 1,
    "DES": 1,
    "CON": 10,
    "INT": 1,
    "SAB": 3,
    "CAR": 1
   },
   "proficiencia": 2,
   "nd_provisorio": 0,
   "xp": 10,
   "pericias": "—",
   "sentidos": "Percepção passiva 6; sem percepção visual",
   "idiomas": "—",
   "tracos": [
    "Imóvel. A mancha não pode mover-se, atacar ou realizar reações. É imune à condição caído.",
    "Superfície escorregadia. O espaço coberto é terreno difícil. Uma criatura que entre nele usando Disparada ou termine uma queda sobre ele deve passar em resistência de Destreza CD 10 ou cair no chão. Uma criatura que se mova normalmente não faz esse teste.",
    "Colônia dependente de umidade. Quando a superfície seca, a película se retrai; o mestre determina se deixou de constituir terreno difícil."
   ],
   "acoes": [
    "Nenhuma ação ofensiva. A mancha pode ser examinada ou removida conforme a ficção; 0 PV representa destruição da mancha, não de toda a colônia."
   ],
   "acoes_lendarias": [],
   "estimativa_nd": {
    "metodo": "ND 0 não combatente, escolha editorial",
    "dpr": 0,
    "nd_estimado": 0,
    "limite": "ND 0 descreve a mancha não combatente (0 XP por apenas contornar o obstáculo); o perigo do terreno é situacional."
   },
   "nd": 0
  },
  "source": "data/propostas/bestiario-monstros-sob-thargrid-ciclo134.json"
 },
 {
  "id": "bestiario:cxxxiv:mariposa-degelo-cego",
  "name": "Mariposa do Degelo Cego",
  "type": "fauna polinizadora",
  "status": "proposta — não canônica",
  "region": "Thargrid",
  "appearance": "Asas translúcidas de nervuras brancas e abdômen coberto por penugem azulada. Voa em ondas que refletem a luz, como pequenos fragmentos de gelo suspenso.",
  "ecology": "Polinizadora sazonal candidata de flores de altitude. Abriga-se junto a pedras aquecidas; concentrações de indivíduos podem atrapalhar a visão, sem que cada mariposa seja um predador. A época exata de reprodução permanece aberta.",
  "role": "fauna não hostil",
  "instinct": "Encontrar flores e calor suficiente para repousar.",
  "moves": [
   {
    "name": "Seguir uma fonte luminosa e concentrar-se ao redor dela.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Dispersar-se em uma onda de reflexos.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Pousar junto a uma superfície aquecida.",
    "description": "Movimento DW de referência"
   }
  ],
  "dw": {
   "modo": "sem_estatisticas",
   "pv": null,
   "armadura": null,
   "dano": null,
   "alcances": [],
   "tags": [
    "horda",
    "sem_estatisticas"
   ],
   "decisoes": {
    "organizacao": "horda",
    "porte": null,
    "defesa": null,
    "destaques": [],
    "tracos": [],
    "ataque": null
   },
   "resolucao_ficcional": "Reduzir luz artificial, evitar capturas em massa e aguardar dispersão quando a visibilidade estiver comprometida.",
   "instinto": "Encontrar flores e calor suficiente para repousar.",
   "movimentos": [
    "Seguir uma fonte luminosa e concentrar-se ao redor dela.",
    "Dispersar-se em uma onda de reflexos.",
    "Pousar junto a uma superfície aquecida."
   ],
   "qualidades": [
    "Asas translúcidas",
    "Polinização candidata",
    "Sem ataque próprio"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Miúdo",
   "tipo": "besta",
   "alinhamento": "sem alinhamento",
   "ca": 11,
   "pv": 2,
   "dados_vida": "1d4",
   "deslocamento": "1,5 m, voo 9 m",
   "atributos": {
    "FOR": 1,
    "DES": 12,
    "CON": 10,
    "INT": 1,
    "SAB": 10,
    "CAR": 2
   },
   "proficiencia": 2,
   "nd_provisorio": 0,
   "xp": 10,
   "pericias": "—",
   "sentidos": "Percepção passiva 10",
   "idiomas": "—",
   "tracos": [
    "Atração luminosa. Pode seguir luzes próximas; não fica enfeitiçada nem obrigada a entrar em perigo.",
    "Não combatente. Não realiza ataques. Várias mariposas podem obscurecer levemente uma área, somente enquanto houver concentração suficiente, a critério do mestre; a ficha não é de enxame."
   ],
   "acoes": [
    "Nenhuma ação ofensiva."
   ],
   "acoes_lendarias": [],
   "estimativa_nd": {
    "metodo": "ND 0 não combatente, escolha editorial",
    "dpr": 0,
    "nd_estimado": 0,
    "limite": "ND 0 por indivíduo; obscurecimento coletivo é condição ambiental, não dano ou cegueira automática."
   },
   "nd": 0
  },
  "source": "data/propostas/bestiario-monstros-sob-thargrid-ciclo134.json"
 },
 {
  "id": "bestiario:cxxxiv:centopeia-quartzo-serrado",
  "name": "Centopeia de Quartzo Serrado",
  "type": "predador litófago parcial",
  "status": "proposta — não canônica",
  "region": "Thargrid",
  "appearance": "Artrópode comprido com vinte pares de pernas escuras; suas placas dorsais têm cristas de quartzo leitoso que se entrechocam quando rasteja. Mandíbulas em forma de pinças carregam lascas minerais.",
  "ecology": "Caça pequenos animais de cavernas e raspa minerais para renovar a carapaça. A litofagia candidata é suplementar, não uma fonte comprovada de energia. Pode ocupar cavidades vazias, mas não abre túneis em qualquer rocha.",
  "role": "predador subterrâneo",
  "instinct": "Capturar presas sem perder o abrigo mineral.",
  "moves": [
   {
    "name": "Desprender-se de uma fenda acima da presa.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Prender uma peça de equipamento entre as pinças.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Recuar entre fissuras e deixar a carapaça raspar as paredes.",
    "description": "Movimento DW de referência"
   }
  ],
  "dw": {
   "modo": "estatizado",
   "pv": 16,
   "armadura": 2,
   "dano": "d10+1",
   "minimo_dano": 1,
   "alcances": [
    "corpo_a_corpo",
    "alcance"
   ],
   "tags": [
    "solitario",
    "grande",
    "furtivo",
    "corpo_a_corpo",
    "alcance"
   ],
   "decisoes": {
    "organizacao": "solitario",
    "porte": "grande",
    "defesa": "escamas",
    "destaques": [
     "adaptacao",
     "trapaça"
    ],
    "tracos": [],
    "ataque": {
     "nome": "Pinças serrilhadas",
     "opcoes": []
    }
   },
   "instinto": "Capturar presas sem perder o abrigo mineral.",
   "movimentos": [
    "Desprender-se de uma fenda acima da presa.",
    "Prender uma peça de equipamento entre as pinças.",
    "Recuar entre fissuras e deixar a carapaça raspar as paredes."
   ],
   "qualidades": [
    "Escaladora cavernícola",
    "Placas cristalinas",
    "Camuflagem entre rochas"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Grande",
   "tipo": "monstruosidade",
   "alinhamento": "sem alinhamento",
   "ca": 15,
   "pv": 75,
   "dados_vida": "10d10+20",
   "deslocamento": "9 m, escalada 9 m",
   "atributos": {
    "FOR": 16,
    "DES": 14,
    "CON": 14,
    "INT": 2,
    "SAB": 12,
    "CAR": 4
   },
   "proficiencia": 2,
   "nd_provisorio": 3,
   "xp": 700,
   "pericias": "Furtividade +4, Percepção +3",
   "sentidos": "percepção às cegas 9 m, Percepção passiva 13",
   "idiomas": "—",
   "tracos": [
    "Escalada aracnídea. Pode escalar superfícies difíceis e tetos sem precisar fazer teste de habilidade.",
    "Camuflagem mineral. Vantagem em testes de Destreza (Furtividade) para esconder-se em terreno rochoso com cobertura ou obscurecimento suficiente."
   ],
   "acoes": [
    "Ataques múltiplos. Realiza dois ataques de Pinça.",
    "Pinça. Ataque corpo a corpo com arma: +5 para atingir, alcance 1,5 m, um alvo. Acerto: 10 (2d6 + 3) de dano cortante. Uma vez por turno, pode agarrar um alvo Médio ou menor (CD 13 para escapar). Enquanto mantiver o agarrão, pode atacar o alvo agarrado, mas não outras criaturas com a pinça que o retém; a outra pinça permanece livre."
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
    "limite": "Agarrão sem condição impedido; mobilidade vertical e emboscada não foram quantificadas."
   },
   "nd": 3
  },
  "source": "data/propostas/bestiario-monstros-sob-thargrid-ciclo134.json"
 },
 {
  "id": "bestiario:cxxxiv:fungo-carrapato-veio",
  "name": "Fungo Carrapato-de-Veio",
  "type": "fungo sobrenatural parasitário",
  "status": "proposta — não canônica",
  "region": "Thargrid",
  "appearance": "Colônia móvel parecida com um carrapato de porcelana, formada por tufos cinzentos sobre um nódulo mineral. Filamentos cor de ferrugem saem de seu ventre e procuram pequenas irregularidades.",
  "ecology": "Candidato a organismo fúngico que se alimenta de depósitos minerais associados a resíduos de energia elemental. Pode parasitar o exterior de seres minerais vivos, sem assumir que todos os elementais tenham a mesma fisiologia. Também coloniza fragmentos desprendidos. A ficha representa uma colônia móvel individual, não o hospedeiro.",
  "role": "parasita / ameaça de exploração",
  "instinct": "Fixar-se a um substrato mineral energético.",
  "moves": [
   {
    "name": "Fixar filamentos a uma superfície compatível.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Deslocar-se entre fragmentos e esconder-se sob um nódulo.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Enrijecer temporariamente a matéria superficial que toca.",
    "description": "Movimento DW de referência"
   }
  ],
  "dw": {
   "modo": "estatizado",
   "pv": 6,
   "armadura": 1,
   "dano": "d6",
   "minimo_dano": 1,
   "alcances": [
    "corpo_a_corpo"
   ],
   "tags": [
    "grupo",
    "medio",
    "magico",
    "ardiloso",
    "corpo_a_corpo"
   ],
   "decisoes": {
    "organizacao": "grupo",
    "porte": "medio",
    "defesa": "couro",
    "destaques": [
     "magia",
     "adaptacao"
    ],
    "tracos": [
     "ardiloso"
    ],
    "ataque": {
     "nome": "Filamentos mineralizantes",
     "opcoes": []
    }
   },
   "instinto": "Fixar-se a um substrato mineral energético.",
   "movimentos": [
    "Fixar filamentos a uma superfície compatível.",
    "Deslocar-se entre fragmentos e esconder-se sob um nódulo.",
    "Enrijecer temporariamente a matéria superficial que toca."
   ],
   "qualidades": [
    "Colônia móvel",
    "Parasitismo mineral candidato",
    "Filamentos endurecedores"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Médio",
   "tipo": "planta (fungo)",
   "alinhamento": "sem alinhamento",
   "ca": 13,
   "pv": 71,
   "dados_vida": "11d8+22",
   "deslocamento": "6 m, escalada 6 m",
   "atributos": {
    "FOR": 12,
    "DES": 14,
    "CON": 14,
    "INT": 2,
    "SAB": 12,
    "CAR": 4
   },
   "proficiencia": 2,
   "nd_provisorio": 1,
   "xp": 200,
   "pericias": "—",
   "sentidos": "percepção às cegas 9 m, Percepção passiva 11",
   "idiomas": "—",
   "tracos": [
    "Afinidade mineral. Pode permanecer aderido a uma superfície mineral compatível sem gastar movimento. Não pode aderir automaticamente a uma criatura nem drenar PV fora das ações."
   ],
   "acoes": [
    "Ataques múltiplos. Realiza dois ataques de Filamento.",
    "Filamento. Ataque corpo a corpo com arma: +4 para atingir, alcance 1,5 m, um alvo. Acerto: 7 (1d10 + 2) de dano contundente.",
    "Crosta transitória (recarga 5–6). Uma criatura a até 1,5 m faz resistência de Constituição CD 12. Em falha, seu deslocamento é reduzido à metade até o fim do próximo turno do fungo. Não causa dano nem petrificação; substitui ataques múltiplos."
   ],
   "acoes_lendarias": [],
   "estimativa_nd": {
    "metodo": "PV/CA e DPR/ataque",
    "defensivo_base": 1,
    "defensivo_ajustado": 1,
    "ofensivo_base": 1,
    "ofensivo_ajustado": 1,
    "dpr": 14,
    "bonus_ataque": 4,
    "media": 1,
    "nd_estimado": 1,
    "limite": "A redução de movimento é alternativa ao dano. Parasitismo persistente de hospedeiro é situação ficcional, não doença automática."
   },
   "nd": 1
  },
  "source": "data/propostas/bestiario-monstros-sob-thargrid-ciclo134.json"
 },
 {
  "id": "bestiario:cxxxiv:macico-sete-bocas",
  "name": "Maciço das Sete Bocas",
  "type": "organismo elemental mineral colossal",
  "status": "proposta — não canônica",
  "region": "Thargrid",
  "appearance": "Uma massa de rocha segmentada, sustentada por quatro pilares articulados. Sete fendas semelhantes a bocas se abrem ao redor do corpo, por onde a criatura tritura fragmentos minerais; veios dourados pulsam antes de cada movimento.",
  "ecology": "Hipótese de elemental não sapiente que incorpora matéria mineral solta e se desloca quando o substrato se torna inadequado. Seu movimento altera a circulação, sem pressupor que toda montanha seja viva ou que as sociedades de elementais sejam recursos exploráveis. Não é um habitante confirmado de qualquer mina.",
  "role": "boss ambiental",
  "instinct": "Encontrar matéria mineral compatível e abrir espaço para mover-se.",
  "moves": [
   {
    "name": "Abrir as sete fendas, anunciando uma mudança de direção.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Triturar material solto e lançar fragmentos próximos.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Arrastar o próprio peso através de um corredor, separando o grupo.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Fazer uma superfície instável ceder e abrir outra passagem ficcional.",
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
    "alcance"
   ],
   "tags": [
    "solitario",
    "enorme",
    "impetuoso",
    "magico",
    "aterrador",
    "alcance"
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
     "nome": "Mandíbulas de rocha",
     "opcoes": []
    }
   },
   "instinto": "Encontrar matéria mineral compatível e abrir espaço para mover-se.",
   "movimentos": [
    "Abrir as sete fendas, anunciando uma mudança de direção.",
    "Triturar material solto e lançar fragmentos próximos.",
    "Arrastar o próprio peso através de um corredor, separando o grupo.",
    "Fazer uma superfície instável ceder e abrir outra passagem ficcional."
   ],
   "qualidades": [
    "Corpo mineral não biológico",
    "Sete mandíbulas",
    "Vibrações anunciadas"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Enorme",
   "tipo": "elemental",
   "alinhamento": "sem alinhamento",
   "ca": 17,
   "pv": 218,
   "dados_vida": "19d12+95",
   "deslocamento": "6 m",
   "atributos": {
    "FOR": 22,
    "DES": 6,
    "CON": 20,
    "INT": 3,
    "SAB": 14,
    "CAR": 5
   },
   "proficiencia": 4,
   "nd_provisorio": 10,
   "xp": 5900,
   "pericias": "Percepção +6",
   "sentidos": "percepção sísmica 18 m, visão no escuro 18 m, Percepção passiva 16",
   "idiomas": "—",
   "tracos": [
    "Natureza elemental. Não precisa respirar, comer matéria orgânica, beber ou dormir.",
    "Corpo mineral. Imune à condição envenenado. A ficha representa um corpo móvel, não toda a montanha.",
    "Massa anunciada. Pode atravessar o espaço de criaturas Grandes ou menores como terreno difícil, sem terminar seu movimento nele; não causa dano automático. O mestre descreve sinais perceptíveis de sua passagem."
   ],
   "acoes": [
    "Ataques múltiplos. Realiza dois ataques de Mandíbula.",
    "Mandíbula. Ataque corpo a corpo com arma: +10 para atingir, alcance 3 m, um alvo. Acerto: 19 (2d12 + 6) de dano contundente.",
    "Onda de fragmentos (recarga 5–6). Em vez dos ataques múltiplos, escolhe um ponto visível até 6 m. Criaturas no chão em raio de 3 m fazem resistência de Destreza CD 18; em falha, sofrem 14 (4d6) de dano contundente e caem prostradas; em sucesso, metade do dano e não caem. O terreno nessa área é difícil até o fim do próximo turno do Maciço. Não provoca desabamento automático."
   ],
   "acoes_lendarias": [
    "Possui 2 ações lendárias por rodada, recuperadas no início do próprio turno. Uma opção por vez, no fim do turno de outra criatura; não pode usá-las incapacitado.",
    "Deslocar massa (1 ação). Move-se até metade do deslocamento, sujeito a ataques de oportunidade.",
    "Mandíbula (2 ações). Realiza um ataque de Mandíbula."
   ],
   "estimativa_nd": {
    "metodo": "PV/CA e DPR/ataque",
    "defensivo_base": 10,
    "defensivo_ajustado": 10,
    "ofensivo_base": 9,
    "ofensivo_ajustado": 10,
    "dpr": 57,
    "bonus_ataque": 10,
    "media": 10,
    "nd_estimado": 10,
    "limite": "DPR nominal de alvo único: três mandíbulas, incluindo a lendária. Em cenário de dois alvos, onda e mandíbula causam 47 de dano nominal; em grupos maiores, a área pode superar o DPR de referência. Sem resistência lendária. O terreno real pode alterar muito a dificuldade."
   },
   "nd": 10
  },
  "source": "data/propostas/bestiario-monstros-sob-thargrid-ciclo134.json"
 }
];
