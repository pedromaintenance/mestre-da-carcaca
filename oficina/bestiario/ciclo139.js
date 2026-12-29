export default [
 {
  "id": "bestiario:cxxxix:cascudo-do-marfim-morto",
  "name": "Cascudo do Marfim Morto",
  "type": "fauna fantástica detritívora",
  "status": "proposta — não canônica",
  "region": "Cavidades e superfícies ósseas da Carcaça (sem localização fixada)",
  "appearance": "Inseto do tamanho de um coelho, seis pernas cobertas de cerdas negras e élitros brancos que parecem marfim envelhecido. As mandíbulas deixam no substrato minúsculas meias-luas.",
  "ecology": "Consome detritos orgânicos e restos de organismos aderidos a fragmentos ósseos. Raspa a camada superficial de material friável e ingere minerais para o revestimento; não obtém energia necessariamente do osso mineralizado. Não escava osso ancestral íntegro nem prova decomposição acelerada do cadáver primordial.",
  "role": "decompositor defensivo",
  "instinct": "Reciclar detritos e proteger o abrigo.",
  "moves": [
   {
    "name": "Raspar restos orgânicos de fragmentos soltos.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Enterrar-se no refugo quando percebe vibração.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Morder quem o prende e escapar entre detritos.",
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
     "nome": "Mandíbulas raspadoras",
     "opcoes": []
    }
   },
   "instinto": "Reciclar detritos e proteger o abrigo.",
   "movimentos": [
    "Raspar restos orgânicos de fragmentos soltos.",
    "Enterrar-se no refugo quando percebe vibração.",
    "Morder quem o prende e escapar entre detritos."
   ],
   "qualidades": [
    "Carapaça mineralizada",
    "Detritívoro",
    "Defensivo"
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
   "deslocamento": "6 m, escalada 3 m",
   "atributos": {
    "FOR": 12,
    "DES": 10,
    "CON": 14,
    "INT": 2,
    "SAB": 10,
    "CAR": 4
   },
   "proficiencia": 2,
   "nd_provisorio": 0.25,
   "xp": 50,
   "pericias": "—",
   "sentidos": "visão no escuro 9 m; Percepção passiva 10",
   "idiomas": "—",
   "tracos": [
    "Raspador. Pode remover detritos e raspar matéria friável; não escava osso íntegro nem estruturas sustentadas.",
    "Fuga pelo refugo. Tem vantagem em Furtividade para esconder-se entre fragmentos soltos de osso ou pedra."
   ],
   "acoes": [
    "Mandíbulas. Ataque corpo a corpo com arma: +3 para atingir, alcance 1,5 m, um alvo. Acerto: 4 (1d6 + 1) cortante."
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
    "limite": "DPR de uma mordida; camuflagem situacional não quantificada."
   },
   "nd": 0.25
  },
  "source": "data/propostas/bestiario-costelas-golzdov-ciclo139.json"
 },
 {
  "id": "bestiario:cxxxix:lagartixa-lajes-ouvintes",
  "name": "Lagartixa das Lajes Ouvintes",
  "type": "fauna fantástica",
  "status": "proposta — não canônica",
  "region": "Cavidades e superfícies ósseas da Carcaça (sem localização fixada)",
  "appearance": "Réptil de pele cinzenta com pequenas placas translúcidas nas patas e na mandíbula. Repousa encostado nas lajes, imóvel como uma inscrição erodida; as placas vibram quando alguém se aproxima.",
  "ecology": "Caça pequenos insetos e usa fissuras como abrigo. Pode participar de uma associação ecológica com a fauna das superfícies ósseas, reduzindo insetos que ocupam as frestas, mas o benefício para o próprio osso não está demonstrado. Não lê pensamentos nem atesta estabilidade estrutural.",
  "role": "simbionte ambiental candidato / insetívoro defensivo",
  "instinct": "Caçar insetos e buscar frestas seguras.",
  "moves": [
   {
    "name": "Permanecer imóvel para captar vibrações.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Capturar insetos junto a fissuras.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Fugir por uma fresta e morder se encurralada.",
    "description": "Movimento DW de referência"
   }
  ],
  "dw": {
   "modo": "estatizado",
   "pv": 6,
   "armadura": 1,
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
    "defesa": "couro",
    "destaques": [
     "adaptacao"
    ],
    "tracos": [],
    "ataque": {
     "nome": "Mordida defensiva",
     "opcoes": []
    }
   },
   "instinto": "Caçar insetos e buscar frestas seguras.",
   "movimentos": [
    "Permanecer imóvel para captar vibrações.",
    "Capturar insetos junto a fissuras.",
    "Fugir por uma fresta e morder se encurralada."
   ],
   "qualidades": [
    "Percepção de vibrações",
    "Aderência",
    "Defensiva"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Pequeno",
   "tipo": "besta",
   "alinhamento": "sem alinhamento",
   "ca": 13,
   "pv": 16,
   "dados_vida": "3d6+6",
   "deslocamento": "9 m, escalada 6 m",
   "atributos": {
    "FOR": 8,
    "DES": 14,
    "CON": 14,
    "INT": 2,
    "SAB": 12,
    "CAR": 5
   },
   "proficiencia": 2,
   "nd_provisorio": 0.25,
   "xp": 50,
   "pericias": "Percepção +3",
   "sentidos": "percepção sísmica 3 m em contato com superfície sólida; Percepção passiva 13",
   "idiomas": "—",
   "tracos": [
    "Escalada aderente. Pode escalar superfícies difíceis, inclusive tetos, sem teste.",
    "Escamas sensíveis. A percepção sísmica exige contato com a mesma superfície sólida; não lê pensamentos nem detecta automaticamente falhas estruturais."
   ],
   "acoes": [
    "Mordida. Ataque corpo a corpo com arma: +4 para atingir, alcance 1,5 m, um alvo. Acerto: 5 (1d6 + 2) perfurante."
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
    "limite": "DPR de uma mordida; sentidos e fuga não quantificados."
   },
   "nd": 0.25
  },
  "source": "data/propostas/bestiario-costelas-golzdov-ciclo139.json"
 },
 {
  "id": "bestiario:cxxxix:lombardo-do-canal-estreito",
  "name": "Lombardo do Canal Estreito",
  "type": "monstruosidade subterrânea",
  "status": "proposta — não canônica",
  "region": "Cavidades e superfícies ósseas da Carcaça (sem localização fixada)",
  "appearance": "Corpo comprido de seis patas, dorso curvado como uma vértebra e cabeça achatada com olhos laterais. Possui ombros que se dobram junto ao corpo e garras curvas que riscam paredes durante a caça.",
  "ecology": "Preda pequenos animais em galerias, usando curvas e passagens estreitas para reduzir a fuga. Não escava rocha maciça nem osso ancestral íntegro. A forma lembra a anatomia dracônica por convergência fantástica, não por descendência demonstrada.",
  "role": "predador especializado",
  "instinct": "Isolar e capturar presas nas curvas.",
  "moves": [
   {
    "name": "Aguardar atrás de uma curva fora da linha de visão.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Encolher os ombros e atravessar passagem estreita.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Morder quem se separa e recuar para sua galeria.",
    "description": "Movimento DW de referência"
   }
  ],
  "dw": {
   "modo": "estatizado",
   "pv": 16,
   "armadura": 2,
   "dano": "d10+3",
   "minimo_dano": 1,
   "alcances": [
    "corpo_a_corpo",
    "alcance"
   ],
   "tags": [
    "solitario",
    "grande",
    "impetuoso",
    "furtivo",
    "corpo_a_corpo",
    "alcance"
   ],
   "decisoes": {
    "organizacao": "solitario",
    "porte": "grande",
    "defesa": "escamas",
    "destaques": [
     "forca",
     "trapaça",
     "adaptacao"
    ],
    "tracos": [],
    "ataque": {
     "nome": "Mandíbula e garra",
     "opcoes": []
    }
   },
   "instinto": "Isolar e capturar presas nas curvas.",
   "movimentos": [
    "Aguardar atrás de uma curva fora da linha de visão.",
    "Encolher os ombros e atravessar passagem estreita.",
    "Morder quem se separa e recuar para sua galeria."
   ],
   "qualidades": [
    "Corpo compressível",
    "Camuflagem óssea",
    "Caçador de galerias"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Grande",
   "tipo": "monstruosidade",
   "alinhamento": "sem alinhamento",
   "ca": 15,
   "pv": 102,
   "dados_vida": "12d10+36",
   "deslocamento": "9 m, escalada 6 m",
   "atributos": {
    "FOR": 18,
    "DES": 14,
    "CON": 16,
    "INT": 3,
    "SAB": 12,
    "CAR": 5
   },
   "proficiencia": 2,
   "nd_provisorio": 4,
   "xp": 1100,
   "pericias": "Percepção +3, Furtividade +4",
   "sentidos": "visão no escuro 18 m; Percepção passiva 13",
   "idiomas": "—",
   "tracos": [
    "Corpo dobrável. Pode atravessar abertura de pelo menos 1,5 m de largura e 1 m de altura sem se espremer; não atravessa matéria sólida.",
    "Emboscador de curvas. Vantagem em Destreza (Furtividade) para esconder-se em galerias de osso ou pedra com cobertura."
   ],
   "acoes": [
    "Ataques múltiplos. Um ataque de Mandíbula e um de Garra.",
    "Mandíbula. Ataque corpo a corpo com arma: +6 para atingir, alcance 1,5 m, um alvo. Acerto: 13 (2d8 + 4) perfurante.",
    "Garra. Ataque corpo a corpo com arma: +6 para atingir, alcance 1,5 m, um alvo. Acerto: 13 (2d8 + 4) cortante."
   ],
   "acoes_lendarias": [],
   "estimativa_nd": {
    "metodo": "PV/CA e DPR/ataque",
    "defensivo_base": 3,
    "defensivo_ajustado": 4,
    "ofensivo_base": 3,
    "ofensivo_ajustado": 4,
    "dpr": 26,
    "bonus_ataque": 6,
    "media": 4,
    "nd_estimado": 4,
    "limite": "DPR de dois ataques; emboscada e compressão situacionais não quantificadas."
   },
   "nd": 4
  },
  "source": "data/propostas/bestiario-costelas-golzdov-ciclo139.json"
 },
 {
  "id": "bestiario:cxxxix:liquen-osso-adormecido",
  "name": "Líquen do Osso Adormecido",
  "type": "colônia liquênica fantástica",
  "status": "proposta — não canônica",
  "region": "Cavidades e superfícies ósseas da Carcaça (sem localização fixada)",
  "appearance": "Película de placas esverdeadas e cinza-pérola, formando desenhos de anéis incompletos sobre osso. Quando úmida, apresenta pequenas pontuações luminosas; ao secar, encolhe sem desaparecer.",
  "ecology": "Colônia de associação entre organismos fotossintéticos e fungos, candidata a crescimento superficial sobre osso exposto. Precisa de luz ou outra fonte de energia explicitada pelo mestre; nenhuma seiva de Golzdov é presumida. Retém umidade e pode contribuir para alteração superficial lenta, sem decomposição instantânea do substrato nem benefício obrigatório ao cadáver.",
  "role": "organismo colonial não combatente / bioalterador superficial",
  "instinct": "Persistir na superfície enquanto houver condições favoráveis.",
  "moves": [
   {
    "name": "Contrair a película quando perde umidade.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Reter água junto à superfície.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Brilhar em pontos irregulares sem produzir mensagem.",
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
   "instinto": "Persistir na superfície enquanto houver condições favoráveis.",
   "movimentos": [
    "Contrair a película quando perde umidade.",
    "Reter água junto à superfície.",
    "Brilhar em pontos irregulares sem produzir mensagem."
   ],
   "qualidades": [
    "Colônia imóvel",
    "Luminosidade fraca",
    "Sem ataque próprio"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Pequeno (mancha de até 1,5 m)",
   "tipo": "planta",
   "alinhamento": "sem alinhamento",
   "ca": 5,
   "pv": 7,
   "dados_vida": "2d6",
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
   "sentidos": "sem visão; Percepção passiva 6",
   "idiomas": "—",
   "tracos": [
    "Colônia imóvel. Não pode mover-se, atacar ou realizar reações; imune à condição caído.",
    "Luminosidade. Quando úmida e luminosa, emite luz fraca num raio de 1,5 m; não revela magia ou atividade vital do cadáver.",
    "Película úmida. A superfície coberta pode ser terreno difícil se estiver molhada; condição definida pelo mestre, não armadilha automática."
   ],
   "acoes": [
    "Nenhuma ação ofensiva."
   ],
   "acoes_lendarias": [],
   "estimativa_nd": {
    "metodo": "ND 0 não combatente, escolha editorial",
    "defensivo_base": 0.125,
    "defensivo_ajustado": 0,
    "ofensivo_base": 0,
    "ofensivo_ajustado": 0,
    "dpr": 0,
    "bonus_ataque": 0,
    "media": 0,
    "nd_estimado": 0,
    "limite": "ND 0 editorial; PV representam uma mancha. Tipo planta é aproximação mecânica de D&D, não classificação taxonômica."
   },
   "nd": 0
  },
  "source": "data/propostas/bestiario-costelas-golzdov-ciclo139.json"
 },
 {
  "id": "bestiario:cxxxix:ouvinte-do-osso-sem-eco",
  "name": "Ouvinte do Osso sem Eco",
  "type": "espírito elemental sapiente",
  "status": "proposta — não canônica",
  "region": "Cavidades e superfícies ósseas da Carcaça (sem localização fixada)",
  "appearance": "Figura estreita e alongada, formada por poeira suspensa em torno de uma máscara de osso sem mandíbula. O rosto muda de forma quando fala. Seus braços terminam em filamentos que tocam paredes como dedos de músico.",
  "ecology": "Busca padrões acústicos nas cavidades e troca observações sobre espaços que visitou. Sua manifestação não é a mente de Kindau, memória infalível ou consciência de Golzdov. Pode preferir silêncio a obras ruidosas, mas negocia interesses em vez de representar a vontade do continente.",
  "role": "entidade sobrenatural independente / encontro social",
  "instinct": "Escutar padrões e preservar autonomia.",
  "moves": [
   {
    "name": "Pedir silêncio e oferecer uma informação observada.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Reproduzir um som que realmente ouviu na câmara.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Amortecer a fala ou os passos para abrir retirada.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Expulsar uma intrusão com pulso de ressonância.",
    "description": "Movimento DW de referência"
   }
  ],
  "dw": {
   "modo": "estatizado",
   "pv": 16,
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
     "nao_biologico",
     "inteligente",
     "ardiloso"
    ],
    "ataque": {
     "nome": "Pulso de ressonância",
     "opcoes": [
      "distancia"
     ]
    }
   },
   "instinto": "Escutar padrões e preservar autonomia.",
   "movimentos": [
    "Pedir silêncio e oferecer uma informação observada.",
    "Reproduzir um som que realmente ouviu na câmara.",
    "Amortecer a fala ou os passos para abrir retirada.",
    "Expulsar uma intrusão com pulso de ressonância."
   ],
   "qualidades": [
    "Sapiente",
    "Corpo mineral não biológico",
    "Ressonância localizada"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Médio",
   "tipo": "elemental",
   "alinhamento": "neutro",
   "ca": 15,
   "pv": 78,
   "dados_vida": "12d8+24",
   "deslocamento": "6 m, voo 6 m (pairar)",
   "atributos": {
    "FOR": 10,
    "DES": 16,
    "CON": 14,
    "INT": 14,
    "SAB": 14,
    "CAR": 12
   },
   "proficiencia": 2,
   "nd_provisorio": 3,
   "xp": 700,
   "pericias": "Percepção +4, Intuição +4",
   "sentidos": "percepção às cegas 6 m; Percepção passiva 14",
   "idiomas": "Terran (opção mecânica provisória)",
   "tracos": [
    "Natureza elemental. Não precisa respirar, comer, beber ou dormir; imune à condição envenenado.",
    "Escuta local. Não pode usar sua percepção às cegas enquanto surdo. Pode reproduzir sons previamente ouvidos, mas não extrai memórias do osso.",
    "Forma suspensa. Pode pairar; não atravessa superfícies sólidas."
   ],
   "acoes": [
    "Ataques múltiplos. Dois ataques de Pulso.",
    "Pulso. Ataque à distância com magia: +4 para atingir, alcance 9 m, um alvo. Acerto: 11 (2d8 + 2) trovejante. Usa Sabedoria para o ataque.",
    "Amortecer (recarga 5–6). Escolhe ponto visível a até 9 m. Em raio de 3 m, sons não são audíveis fora da área até o início do próximo turno do Ouvinte. Sons internos continuam audíveis dentro da área; não impede componentes verbais, dano trovejante ou comunicação telepática. Substitui o multiataque."
   ],
   "acoes_lendarias": [],
   "estimativa_nd": {
    "metodo": "PV/CA e DPR/ataque",
    "defensivo_base": 1,
    "defensivo_ajustado": 2,
    "ofensivo_base": 3,
    "ofensivo_ajustado": 3,
    "dpr": 22,
    "bonus_ataque": 4,
    "media": 2.5,
    "nd_estimado": 3,
    "limite": "DPR de dois pulsos; efeito acústico não quantificado. Ataque de magia baseado em Sabedoria."
   },
   "nd": 3
  },
  "source": "data/propostas/bestiario-costelas-golzdov-ciclo139.json"
 },
 {
  "id": "bestiario:cxxxix:falso-esterno",
  "name": "Falso Esterno",
  "type": "constructo sobrenatural anatômico",
  "status": "proposta — não canônica",
  "region": "Cavidades e superfícies ósseas da Carcaça (sem localização fixada)",
  "appearance": "Uma massa achatada de placas pálidas e seis arcos articulados, semelhantes a costelas de uma criatura impossível. Quando imóvel, parece parte de uma parede óssea; quando se ergue, duas placas se desdobram como portões ao redor de um núcleo escuro.",
  "ecology": "Constructo de origem desconhecida que incorpora fragmentos soltos e se desloca entre câmaras. Seus arcos pertencem ao seu próprio corpo; não retira costelas estruturais de Golzdov nem anima a ossatura continental. Busca espaço compatível e reage quando impedido de atravessar. Nenhuma criatura sapiente é matéria-prima presumida.",
  "role": "boss ambiental / controlador de cobertura",
  "instinct": "Abrir passagem e recompor sua forma sem ser desmontado.",
  "moves": [
   {
    "name": "Anunciar onde as placas vão se erguer com sombras e estalos.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Desdobrar arcos entre aliados, criando abrigo ou bloqueio.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Golpear quem impede sua passagem.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Recolher placas, expondo um caminho antes oculto.",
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
     "nome": "Arcos articulados",
     "opcoes": []
    }
   },
   "instinto": "Abrir passagem e recompor sua forma sem ser desmontado.",
   "movimentos": [
    "Anunciar onde as placas vão se erguer com sombras e estalos.",
    "Desdobrar arcos entre aliados, criando abrigo ou bloqueio.",
    "Golpear quem impede sua passagem.",
    "Recolher placas, expondo um caminho antes oculto."
   ],
   "qualidades": [
    "Corpo não biológico",
    "Arcos e placas próprios",
    "Controle de cobertura local"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Enorme",
   "tipo": "constructo",
   "alinhamento": "sem alinhamento",
   "ca": 18,
   "pv": 230,
   "dados_vida": "20d12+100",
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
   "nd_provisorio": 11,
   "xp": 7200,
   "pericias": "Percepção +6",
   "sentidos": "percepção sísmica 9 m em contato com o chão; Percepção passiva 16",
   "idiomas": "—",
   "tracos": [
    "Natureza de constructo. Não precisa respirar, comer, beber ou dormir; imune à condição envenenado.",
    "Placas anunciadas. Ao fim de seu turno, pode marcar até dois quadrados distintos de 1,5 m, apoiados no chão, desocupados e visíveis a até 3 m. No início de seu turno seguinte, ergue uma placa própria em cada quadrado que continuar desocupado e ao alcance. Cada placa ocupa o quadrado, tem 3 m de altura, CA 15, 15 PV, imunidade a veneno e psíquico e bloqueia movimento; concede cobertura conforme a linha de efeito real. Não é parte dos PV do constructo; sua destruição não causa dano adicional. As placas desaparecem mecanicamente ao início do turno seguinte do constructo (retração ou fragmentação) ou quando ele fica incapacitado, antes de novas placas surgirem. Máximo de duas simultâneas. Não sustentam estruturas nem surgem sobre criaturas.",
    "Aparência anatômica. Enquanto imóvel, pode ser confundido com um conjunto de fragmentos ósseos; juntas e placas anunciadas podem denunciá-lo."
   ],
   "acoes": [
    "Ataques múltiplos. Dois ataques de Arco.",
    "Arco. Ataque corpo a corpo com arma: +10 para atingir, alcance 3 m, um alvo. Acerto: 19 (2d12 + 6) contundente.",
    "Fechamento de arcos (recarga 5–6). Cone de 4,5 m. Criaturas fazem resistência de Destreza CD 17 (CON). Falha: 21 (6d6) contundente e caído; sucesso: metade e não cai. As placas próprias e demais coberturas aplicam-se normalmente. Não produz desabamento automático."
   ],
   "acoes_lendarias": [
    "Possui 2 ações lendárias por rodada, recuperadas no início do próprio turno; uma opção por vez ao fim do turno de outra criatura; não pode usá-las incapacitado.",
    "Recolher placa (1 ação). Retrai uma placa própria ativa; o quadrado fica livre.",
    "Passo articulado (1 ação). Move-se até 3 m, sujeito a ataques de oportunidade.",
    "Arco (2 ações). Realiza um ataque de Arco."
   ],
   "estimativa_nd": {
    "metodo": "PV/CA e DPR/ataque",
    "defensivo_base": 11,
    "defensivo_ajustado": 11,
    "ofensivo_base": 9,
    "ofensivo_ajustado": 10,
    "dpr": 58,
    "bonus_ataque": 10,
    "media": 10.5,
    "nd_estimado": 11,
    "limite": "DPR nominal: (57 + 61 + 57)/3 = 58,33 arredondado para 58; uma área contra dois alvos (2 × 21) e um Arco lendário (19). Alvo único: três arcos = 57. CD 17 = 8 + 4 + 5. Cobertura, bloqueios e mobilidade não quantificados; sem resistência lendária."
   },
   "nd": 11
  },
  "source": "data/propostas/bestiario-costelas-golzdov-ciclo139.json"
 }
];
