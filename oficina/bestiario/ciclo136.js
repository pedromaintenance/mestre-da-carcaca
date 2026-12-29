export default [
 {
  "id": "bestiario:cxxxvi:caranguejo-degraus-salgados",
  "name": "Caranguejo dos Degraus Salgados",
  "type": "fauna fantástica",
  "status": "proposta — não canônica",
  "region": "Costa Sul",
  "appearance": "Crustáceo do tamanho de um cão, com patas achatadas, carapaça cinzenta em camadas como degraus e pinças revestidas de depósitos brancos. Move-se lateralmente entre pedras.",
  "ecology": "Remove carniça e detritos; cava em material solto sob pedras. A toca pode agravar uma instabilidade preexistente, mas não corta cantaria íntegra. Não pressupõe terraços agrícolas no alcance das marés.",
  "role": "detritívoro defensivo",
  "instinct": "Reciclar matéria e proteger a toca.",
  "moves": [
   {
    "name": "Arrastar carniça para uma fenda.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Escavar sob uma pedra já solta.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Prender um invasor com a pinça e recuar.",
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
     "nome": "Pinça serrilhada",
     "opcoes": []
    }
   },
   "instinto": "Reciclar matéria e proteger a toca.",
   "movimentos": [
    "Arrastar carniça para uma fenda.",
    "Escavar sob uma pedra já solta.",
    "Prender um invasor com a pinça e recuar."
   ],
   "qualidades": [
    "Crustáceo anfíbio",
    "Carapaça segmentada",
    "Escava substrato solto"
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
   "deslocamento": "6 m, natação 6 m, escalada 3 m",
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
   "sentidos": "visão no escuro 9 m, Percepção passiva 10",
   "idiomas": "—",
   "tracos": [
    "Anfíbio. Respira ar e água.",
    "Escavador de detritos. Pode cavar areia e cascalho solto, sem deslocamento de escavação em rocha íntegra."
   ],
   "acoes": [
    "Pinça. Ataque corpo a corpo com arma: +3 para atingir, alcance 1,5 m, um alvo. Acerto: 4 (1d6 + 1) cortante."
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
    "limite": "DPR nominal de uma pinça; instabilidade estrutural é situacional, não dano automático."
   },
   "nd": 0.25
  },
  "source": "data/propostas/bestiario-dentes-costa-sul-ciclo136.json"
 },
 {
  "id": "bestiario:cxxxvi:albatroz-vela-rasgada",
  "name": "Albatroz da Vela Rasgada",
  "type": "fauna fantástica",
  "status": "proposta — não canônica",
  "region": "Ilhas da Costa Sul",
  "appearance": "Ave marinha de asas longas, dorso cinza e bico amarelo pálido. Os ninhos parecem velas desmontadas, entrelaçados com fibras vegetais e cordas descartadas.",
  "ecology": "Forra ninhos com fibras flutuantes; pesca e aproveita restos de alimento. Segue embarcações por oportunidade alimentar, não para guiá-las. Aves podem abandonar ninhos perturbados; fibras em ninhos indicam resíduos, não rotas seguras.",
  "role": "fauna não hostil / indicador ambiental",
  "instinct": "Encontrar alimento e preservar o ninho.",
  "moves": [
   {
    "name": "Seguir uma embarcação que descarte alimento.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Retirar fibras soltas e transportá-las ao ninho.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Levantar voo em conjunto quando a falésia é perturbada.",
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
   "instinto": "Encontrar alimento e preservar o ninho.",
   "movimentos": [
    "Seguir uma embarcação que descarte alimento.",
    "Retirar fibras soltas e transportá-las ao ninho.",
    "Levantar voo em conjunto quando a falésia é perturbada."
   ],
   "qualidades": [
    "Voo planado",
    "Indicador de resíduos",
    "Sem ataque relevante contra aventureiros"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Miúdo",
   "tipo": "besta",
   "alinhamento": "sem alinhamento",
   "ca": 13,
   "pv": 5,
   "dados_vida": "2d4",
   "deslocamento": "3 m, voo 18 m",
   "atributos": {
    "FOR": 4,
    "DES": 16,
    "CON": 10,
    "INT": 2,
    "SAB": 12,
    "CAR": 5
   },
   "proficiencia": 2,
   "nd_provisorio": 0,
   "xp": 10,
   "pericias": "Percepção +3",
   "sentidos": "Percepção passiva 13",
   "idiomas": "—",
   "tracos": [
    "Visão aguçada. Tem vantagem em testes de Sabedoria (Percepção) baseados em visão.",
    "Não combatente. A ficha representa um indivíduo que prefere fugir e não realiza ataques."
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
    "limite": "ND 0 editorial por indivíduo; a colônia não é enxame combatente."
   },
   "nd": 0
  },
  "source": "data/propostas/bestiario-dentes-costa-sul-ciclo136.json"
 },
 {
  "id": "bestiario:cxxxvi:manta-costuras-rubras",
  "name": "Manta das Costuras Rubras",
  "type": "fera sobrenatural",
  "status": "proposta — não canônica",
  "region": "Transição costeira com o Mar de Sangue",
  "appearance": "Raia de quatro metros de envergadura, com linhas carmesim sobre a pele escura que lembram pontos de sutura. As fendas filtradoras se iluminam quando partículas atravessam suas brânquias.",
  "ecology": "Filtra partículas orgânicas e captura presas oportunistas. Suporta água turva e parte da contaminação local, mas não remove automaticamente a corrupção mágica nem torna água potável. Pode deslocar equipamentos quando cercada.",
  "role": "filtradora defensiva",
  "instinct": "Alimentar-se e escapar do cerco.",
  "moves": [
   {
    "name": "Atravessar uma corrente carregada de partículas.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Turvar a água ao bater as nadadeiras.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Arrastar equipamento solto ou abrir espaço com o corpo.",
    "description": "Movimento DW de referência"
   }
  ],
  "dw": {
   "modo": "estatizado",
   "pv": 16,
   "armadura": 1,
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
    "corpo_a_corpo",
    "alcance"
   ],
   "decisoes": {
    "organizacao": "solitario",
    "porte": "grande",
    "defesa": "couro",
    "destaques": [
     "forca",
     "adaptacao"
    ],
    "tracos": [],
    "ataque": {
     "nome": "Investida de nadadeira",
     "opcoes": []
    }
   },
   "instinto": "Alimentar-se e escapar do cerco.",
   "movimentos": [
    "Atravessar uma corrente carregada de partículas.",
    "Turvar a água ao bater as nadadeiras.",
    "Arrastar equipamento solto ou abrir espaço com o corpo."
   ],
   "qualidades": [
    "Natação",
    "Filtração de partículas",
    "Defensiva quando acuada"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Grande",
   "tipo": "monstruosidade",
   "alinhamento": "sem alinhamento",
   "ca": 14,
   "pv": 90,
   "dados_vida": "12d10+24",
   "deslocamento": "0 m, natação 15 m",
   "atributos": {
    "FOR": 16,
    "DES": 14,
    "CON": 14,
    "INT": 3,
    "SAB": 12,
    "CAR": 5
   },
   "proficiencia": 2,
   "nd_provisorio": 3,
   "xp": 700,
   "pericias": "Percepção +3",
   "sentidos": "percepção às cegas 6 m, Percepção passiva 13",
   "idiomas": "—",
   "tracos": [
    "Respiração aquática. Respira apenas debaixo d’água.",
    "Filtração limitada. A filtragem de partículas não reduz automaticamente venenos, doenças ou corrupção sobrenatural.",
    "Corpo largo. Pode atravessar o espaço de criaturas Pequenas ou menores como terreno difícil sem terminar nele."
   ],
   "acoes": [
    "Ataques múltiplos. Realiza dois ataques de Nadadeira.",
    "Nadadeira. Ataque corpo a corpo com arma: +5 para atingir, alcance 3 m, um alvo. Acerto: 10 (2d6 + 3) contundente.",
    "Nuvem de sedimentos (recarga 5–6). Em água com sedimento solto, agita o fundo em raio de 3 m centrado em si; a área fica fortemente obscurecida até o início do seu próximo turno. Não causa dano."
   ],
   "acoes_lendarias": [],
   "estimativa_nd": {
    "metodo": "PV/CA e DPR/ataque",
    "defensivo_base": 2,
    "defensivo_ajustado": 2,
    "ofensivo_base": 2,
    "ofensivo_ajustado": 3,
    "dpr": 20,
    "bonus_ataque": 5,
    "media": 2.5,
    "nd_estimado": 3,
    "limite": "DPR de duas nadadeiras; defesa e controle por turvação não quantificados; a nuvem substitui o ataque múltiplo."
   },
   "nd": 3
  },
  "source": "data/propostas/bestiario-dentes-costa-sul-ciclo136.json"
 },
 {
  "id": "bestiario:cxxxvi:polvo-espelho-poças",
  "name": "Polvo dos Espelhos de Maré",
  "type": "monstruosidade cefalópode",
  "status": "proposta — não canônica",
  "region": "Costa Sul",
  "appearance": "Polvo de braços curtos e fortes, pele iridescente que reproduz padrões de pedra molhada. Pequenos olhos secundários ilusórios surgem no manto como reflexos de poças.",
  "ecology": "Aguarda marés favoráveis e embosca pequenos crustáceos. Uma ilusão simples esconde o contorno do corpo em água rasa; não cria passagens reais ou imita pessoas. Fica em cavidades úmidas na vazante.",
  "role": "predador de emboscada intertidal",
  "instinct": "Capturar presa e defender a cavidade.",
  "moves": [
   {
    "name": "Desaparecer contra o reflexo da superfície.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Enroscar dois braços ao redor de uma presa.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Soltar a presa e escapar por uma fenda estreita.",
    "description": "Movimento DW de referência"
   }
  ],
  "dw": {
   "modo": "estatizado",
   "pv": 12,
   "armadura": 1,
   "dano": "d8",
   "minimo_dano": 1,
   "alcances": [
    "corpo_a_corpo"
   ],
   "tags": [
    "solitario",
    "medio",
    "furtivo",
    "magico",
    "ardiloso",
    "corpo_a_corpo"
   ],
   "decisoes": {
    "organizacao": "solitario",
    "porte": "medio",
    "defesa": "couro",
    "destaques": [
     "trapaça",
     "magia",
     "adaptacao"
    ],
    "tracos": [
     "ardiloso"
    ],
    "ataque": {
     "nome": "Braços de ventosa",
     "opcoes": []
    }
   },
   "instinto": "Capturar presa e defender a cavidade.",
   "movimentos": [
    "Desaparecer contra o reflexo da superfície.",
    "Enroscar dois braços ao redor de uma presa.",
    "Soltar a presa e escapar por uma fenda estreita."
   ],
   "qualidades": [
    "Camuflagem ilusória",
    "Braços preênseis",
    "Respiração aquática"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Médio",
   "tipo": "monstruosidade",
   "alinhamento": "sem alinhamento",
   "ca": 15,
   "pv": 60,
   "dados_vida": "8d8+24",
   "deslocamento": "3 m, natação 9 m",
   "atributos": {
    "FOR": 14,
    "DES": 16,
    "CON": 16,
    "INT": 4,
    "SAB": 12,
    "CAR": 5
   },
   "proficiencia": 2,
   "nd_provisorio": 2,
   "xp": 450,
   "pericias": "Furtividade +5, Percepção +3",
   "sentidos": "visão no escuro 12 m, Percepção passiva 13",
   "idiomas": "—",
   "tracos": [
    "Respiração aquática. Respira apenas debaixo d’água.",
    "Prender o fôlego. Pode ficar fora d’água por 30 minutos antes de começar a sufocar.",
    "Compressão. Pode passar por abertura de 15 cm sem se espremer.",
    "Camuflagem de poça. Tem vantagem em Furtividade para se esconder quando parcialmente submerso entre pedras; interação física revela o corpo ilusório."
   ],
   "acoes": [
    "Ataques múltiplos. Dois ataques de Braço.",
    "Braço. Ataque corpo a corpo com arma: +5 para atingir, alcance 3 m, um alvo. Acerto: 10 (2d6 + 3) contundente. Um alvo Médio ou menor fica agarrado (CD 13 para escapar). O polvo mantém até dois alvos agarrados; pode atacar alvos já agarrados com os braços que os seguram e pode soltar um sem ação."
   ],
   "acoes_lendarias": [],
   "estimativa_nd": {
    "metodo": "PV/CA e DPR/ataque",
    "defensivo_base": 0.5,
    "defensivo_ajustado": 1,
    "ofensivo_base": 2,
    "ofensivo_ajustado": 3,
    "dpr": 20,
    "bonus_ataque": 5,
    "media": 2,
    "nd_estimado": 2,
    "limite": "DPR de dois braços; agarrões e camuflagem não quantificados; não é invisível."
   },
   "nd": 2
  },
  "source": "data/propostas/bestiario-dentes-costa-sul-ciclo136.json"
 },
 {
  "id": "bestiario:cxxxvi:mordente-falesias",
  "name": "Mordente das Falésias",
  "type": "monstruosidade anfíbia",
  "status": "proposta — não canônica",
  "region": "Costa Sul",
  "appearance": "Quadrúpede alongado, pele escamada de ardósia e patas com membranas e garras curvas. A cabeça lembra uma moréia, com uma segunda fileira de dentes visível quando abre a boca. A cauda achata-se em remo.",
  "ecology": "Caça peixes e animais que cruzam plataformas rochosas. Sobe por fendas firmes e transporta alimento para cavernas expostas à maré. Esta linhagem candidata é sensível a perturbação abissal, mas não é por natureza um servo de Daegon.",
  "role": "predador terrestre e marinho",
  "instinct": "Defender a presa e controlar a rota de caça.",
  "moves": [
   {
    "name": "Emergir da espuma sob uma plataforma.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Agarrar a vítima com as mandíbulas e tentar arrastá-la para a água.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Golpear com a cauda e bloquear uma passagem estreita.",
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
     "nome": "Mandíbula e cauda",
     "opcoes": []
    }
   },
   "instinto": "Defender a presa e controlar a rota de caça.",
   "movimentos": [
    "Emergir da espuma sob uma plataforma.",
    "Agarrar a vítima com as mandíbulas e tentar arrastá-la para a água.",
    "Golpear com a cauda e bloquear uma passagem estreita."
   ],
   "qualidades": [
    "Anfíbio",
    "Escalador",
    "Predador territorial"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Grande",
   "tipo": "monstruosidade",
   "alinhamento": "sem alinhamento",
   "ca": 15,
   "pv": 105,
   "dados_vida": "14d10+28",
   "deslocamento": "9 m, natação 12 m, escalada 6 m",
   "atributos": {
    "FOR": 18,
    "DES": 12,
    "CON": 14,
    "INT": 3,
    "SAB": 14,
    "CAR": 6
   },
   "proficiencia": 2,
   "nd_provisorio": 4,
   "xp": 1100,
   "pericias": "Furtividade +3, Percepção +4",
   "sentidos": "visão no escuro 18 m, Percepção passiva 14",
   "idiomas": "—",
   "tracos": [
    "Anfíbio. Respira ar e água.",
    "Escalada costeira. Tem vantagem em testes de Força (Atletismo) para escalar rocha firme e irregular.",
    "Arrasto de presa. Quando se move com uma criatura agarrada, aplica as regras normais de movimento com agarrão; não provoca submersão instantânea nem dano automático de sufocamento."
   ],
   "acoes": [
    "Ataques múltiplos. Um ataque de Mandíbula e um de Cauda.",
    "Mandíbula. Ataque corpo a corpo com arma: +6 para atingir, alcance 1,5 m, um alvo. Acerto: 13 (2d8 + 4) perfurante. Alvo Médio ou menor fica agarrado (CD 14 para escapar); só pode agarrar uma criatura por vez com a boca, e pode atacá-la novamente.",
    "Cauda. Ataque corpo a corpo com arma: +6 para atingir, alcance 3 m, um alvo. Acerto: 13 (2d8 + 4) contundente."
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
    "limite": "DPR de mandíbula e cauda; agarrão e risco de submersão dependem do cenário e não foram somados."
   },
   "nd": 4
  },
  "source": "data/propostas/bestiario-dentes-costa-sul-ciclo136.json"
 },
 {
  "id": "bestiario:cxxxvi:coroa-rebentacao-morta",
  "name": "Coroa da Rebentação Morta",
  "type": "elemental costeiro alterado por influência abissal",
  "status": "proposta — não canônica",
  "region": "Costa Sul / transição com o Mar de Sangue",
  "appearance": "Colosso de pedra porosa e conchas, com um anel de mandíbulas minerais ao redor de um núcleo de água rubra. A espuma que escorre de suas articulações deixa pequenos ecos luminosos na areia. O corpo ergue-se como uma falésia arrancada.",
  "ecology": "Hipótese de elemental local alterado por corrupção abissal, com impulso de reunir água e sedimentos em seu corpo e avançar por caminhos costeiros. Não é demônio, avatar de Daegon, causa do Mar de Sangue ou criatura confirmada em Portomonte. A alteração fantástica do terreno permanece localizada; não cria marés regionais.",
  "role": "boss ambiental",
  "instinct": "Reunir água e sedimentos e impor passagem.",
  "moves": [
   {
    "name": "Anunciar a arrebentação com espuma invertida.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Lançar água e conchas contra uma plataforma.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Arrastar-se pelo litoral e dividir a rota de retirada.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Remodelar o substrato solto, oferecendo uma saída antes de fechar outra.",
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
     "nome": "Mandíbulas minerais",
     "opcoes": []
    }
   },
   "instinto": "Reunir água e sedimentos e impor passagem.",
   "movimentos": [
    "Anunciar a arrebentação com espuma invertida.",
    "Lançar água e conchas contra uma plataforma.",
    "Arrastar-se pelo litoral e dividir a rota de retirada.",
    "Remodelar o substrato solto, oferecendo uma saída antes de fechar outra."
   ],
   "qualidades": [
    "Corpo elemental",
    "Influência abissal hipotética",
    "Maré localizada anunciada"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Enorme",
   "tipo": "elemental",
   "alinhamento": "sem alinhamento",
   "ca": 17,
   "pv": 230,
   "dados_vida": "20d12+100",
   "deslocamento": "6 m, natação 12 m",
   "atributos": {
    "FOR": 22,
    "DES": 8,
    "CON": 20,
    "INT": 3,
    "SAB": 14,
    "CAR": 8
   },
   "proficiencia": 4,
   "nd_provisorio": 11,
   "xp": 7200,
   "pericias": "Percepção +6",
   "sentidos": "visão no escuro 18 m, percepção sísmica 9 m em contato com o chão, Percepção passiva 16",
   "idiomas": "—",
   "tracos": [
    "Natureza elemental. Não precisa respirar, comer, beber ou dormir. Imune à condição envenenado.",
    "Corpo de rebentação. Pode atravessar o espaço de criaturas Grandes ou menores como terreno difícil, sem terminar nele. Não causa dano automático.",
    "Espuma acumulada. O mestre anuncia visualmente a recarga da Arrebentação; esse aviso não concede turno extra. As áreas de substrato solto afetadas pela arrebentação são terreno difícil até o fim do próximo turno da Coroa; não altera estruturas inteiras automaticamente."
   ],
   "acoes": [
    "Ataques múltiplos. Dois ataques de Mandíbula.",
    "Mandíbula. Ataque corpo a corpo com arma: +10 para atingir, alcance 3 m, um alvo. Acerto: 19 (2d12 + 6) contundente.",
    "Arrebentação (recarga 5–6). Cone de 9 m. Resistência de Destreza CD 17 (8 + 4 + 5 de CON). Falha: 21 (6d6) contundente, empurrado até 3 m para longe da Coroa e caído se terminar em chão firme. Sucesso: metade do dano, sem empurrão nem queda. A área de substrato solto torna-se terreno difícil até o fim do próximo turno da Coroa. A água não cria queda ou afogamento automáticos fora da ficção e das regras de terreno."
   ],
   "acoes_lendarias": [
    "Possui 2 ações lendárias por rodada, recuperadas no início do próprio turno; uma opção por vez ao fim do turno de outra criatura; não pode usá-las incapacitado.",
    "Marcha da espuma (1 ação). Move-se até metade do deslocamento, sujeito a ataques de oportunidade.",
    "Mandíbula (2 ações). Realiza um ataque de Mandíbula."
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
    "limite": "DPR de referência em três rodadas: (57 + 57 + 61)/3 = 58,33, usando uma arrebentação contra dois alvos e uma mandíbula lendária na rodada de área. Alvo único: três mandíbulas rendem 57; área contra mais alvos, deslocamento e terreno podem elevar o perigo. Sem resistência lendária."
   },
   "nd": 11
  },
  "source": "data/propostas/bestiario-dentes-costa-sul-ciclo136.json"
 }
];
