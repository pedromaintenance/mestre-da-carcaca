export default [
 {
  "id": "bestiario:cxxxviii:medusa-ancoras-mudadas",
  "name": "Medusa das Âncoras Mudadas",
  "type": "fera sobrenatural cnidária",
  "status": "proposta — não canônica",
  "region": "Transição entre águas azuis e Mar de Sangue (sem localização fixada)",
  "appearance": "Campânula leitosa do tamanho de um barril, com veios rubros e filamentos azulados. Tentáculos quase transparentes terminam em ganchos gelatinosos e arrastam-se como cordames de um navio invisível.",
  "ecology": "Caça pequenas presas junto a superfícies submersas; fixa-se em ferragens ou pedras para resistir à corrente. Filamentos podem arrastar objetos leves, mas não âncoras pesadas por automatismo. A tolerância a águas contrastantes é hipótese.",
  "role": "predador de contato / obstáculo submerso",
  "instinct": "Fixar-se em ponto favorável e capturar presas.",
  "moves": [
   {
    "name": "Estender filamentos quase invisíveis entre obstáculos.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Enlaçar uma presa e aproximá-la da campânula.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Desprender-se do apoio e deixar a corrente transportá-la.",
    "description": "Movimento DW de referência"
   }
  ],
  "dw": {
   "modo": "estatizado",
   "pv": 16,
   "armadura": 0,
   "dano": "d10+1",
   "minimo_dano": 1,
   "alcances": [
    "corpo_a_corpo",
    "alcance"
   ],
   "tags": [
    "solitario",
    "grande",
    "magico",
    "corpo_a_corpo",
    "alcance"
   ],
   "decisoes": {
    "organizacao": "solitario",
    "porte": "grande",
    "defesa": "carne",
    "destaques": [
     "adaptacao",
     "magia"
    ],
    "tracos": [],
    "ataque": {
     "nome": "Tentáculos urticantes",
     "opcoes": []
    }
   },
   "instinto": "Fixar-se em ponto favorável e capturar presas.",
   "movimentos": [
    "Estender filamentos quase invisíveis entre obstáculos.",
    "Enlaçar uma presa e aproximá-la da campânula.",
    "Desprender-se do apoio e deixar a corrente transportá-la."
   ],
   "qualidades": [
    "Corpo gelatinoso",
    "Tentáculos aderentes e urticantes",
    "Respiração aquática"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Grande",
   "tipo": "monstruosidade",
   "alinhamento": "sem alinhamento",
   "ca": 13,
   "pv": 85,
   "dados_vida": "10d10+30",
   "deslocamento": "0 m, natação 6 m",
   "atributos": {
    "FOR": 10,
    "DES": 16,
    "CON": 16,
    "INT": 2,
    "SAB": 12,
    "CAR": 3
   },
   "proficiencia": 2,
   "nd_provisorio": 2,
   "xp": 450,
   "pericias": "Percepção +3",
   "sentidos": "Percepção passiva 13",
   "idiomas": "—",
   "tracos": [
    "Respiração aquática. Respira apenas debaixo d’água.",
    "Filamentos translúcidos. Vantagem em Destreza (Furtividade) para esconder tentáculos na água turva enquanto imóvel; a campânula não se torna invisível.",
    "Fixação. Ação bônus para fixar-se a superfície sólida a até 1,5 m ou desprender-se. Enquanto fixada, deslocamento 0 e vantagem em resistências contra deslocamento forçado."
   ],
   "acoes": [
    "Ataques múltiplos. Dois ataques de Tentáculo.",
    "Tentáculo. Ataque corpo a corpo com arma: +5 para atingir, alcance 4,5 m, um alvo. Acerto: 10 (2d6 + 3) contundente mais 3 (1d6) venenoso. Alvo Médio ou menor fica agarrado (CD 13 para escapar). Mantém até dois alvos agarrados; pode atacar novamente os que segura. Soltar é livre."
   ],
   "acoes_lendarias": [],
   "estimativa_nd": {
    "metodo": "PV/CA e DPR/ataque",
    "defensivo_base": 1,
    "defensivo_ajustado": 1,
    "ofensivo_base": 3,
    "ofensivo_ajustado": 3,
    "dpr": 26,
    "bonus_ataque": 5,
    "media": 2,
    "nd_estimado": 2,
    "limite": "DPR = 2 × (10 + 3) = 26. Agarrão e camuflagem não quantificados; dano venenoso não impõe condição envenenado."
   },
   "nd": 2
  },
  "source": "data/propostas/bestiario-habitantes-linha-vermelha-ciclo138.json"
 },
 {
  "id": "bestiario:cxxxviii:ostra-dos-tres-tons",
  "name": "Ostra dos Três Tons",
  "type": "fauna fantástica sensível ao ambiente",
  "status": "proposta — não canônica",
  "region": "Transição entre águas azuis e Mar de Sangue (sem localização fixada)",
  "appearance": "Molusco de concha escura com bordo interno azul-vítreo, cinza-pérola ou vermelho-escuro. A tonalidade muda lentamente, como tinta em tecido molhado.",
  "ecology": "Filtra partículas e responde à qualidade da água e à carga mágica local. Temperatura, sedimentos e estresse também podem alterar a cor; não identifica a origem da corrupção nem purifica água.",
  "role": "indicador ambiental não combatente",
  "instinct": "Filtrar partículas e proteger o interior da concha.",
  "moves": [
   {
    "name": "Fechar as valvas quando o ambiente se altera.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Mudar lentamente a tonalidade da borda.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Permanecer aderida ao substrato enquanto outras criaturas passam.",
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
   "instinto": "Filtrar partículas e proteger o interior da concha.",
   "movimentos": [
    "Fechar as valvas quando o ambiente se altera.",
    "Mudar lentamente a tonalidade da borda.",
    "Permanecer aderida ao substrato enquanto outras criaturas passam."
   ],
   "qualidades": [
    "Filtradora imóvel",
    "Resposta cromática ambígua",
    "Sem ataque próprio"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Miúdo",
   "tipo": "besta",
   "alinhamento": "sem alinhamento",
   "ca": 14,
   "pv": 7,
   "dados_vida": "2d4+2",
   "deslocamento": "0 m",
   "atributos": {
    "FOR": 1,
    "DES": 1,
    "CON": 12,
    "INT": 1,
    "SAB": 4,
    "CAR": 1
   },
   "proficiencia": 2,
   "nd_provisorio": 0,
   "xp": 10,
   "pericias": "—",
   "sentidos": "sem visão; Percepção passiva 7",
   "idiomas": "—",
   "tracos": [
    "Respiração aquática. Respira apenas debaixo d’água.",
    "Imóvel. Esta ficha representa um indivíduo; não pode mover-se, atacar ou realizar reações; imune à condição caído.",
    "Pigmentação reativa. O mestre determina a cor conforme condições locais. Observação comparativa de vários indivíduos com Inteligência (Natureza) CD 12 permite reconhecer um padrão, se existir, mas não identifica sua causa."
   ],
   "acoes": [
    "Nenhuma ação ofensiva."
   ],
   "acoes_lendarias": [],
   "estimativa_nd": {
    "metodo": "ND 0 não combatente, escolha editorial",
    "defensivo_base": 0.125,
    "defensivo_ajustado": 0.125,
    "ofensivo_base": 0,
    "ofensivo_ajustado": 0,
    "dpr": 0,
    "bonus_ataque": 0,
    "media": 0.0625,
    "nd_estimado": 0,
    "limite": "ND 0 editorial por indivíduo; investigar não concede XP de combate."
   },
   "nd": 0
  },
  "source": "data/propostas/bestiario-habitantes-linha-vermelha-ciclo138.json"
 },
 {
  "id": "bestiario:cxxxviii:bagre-sino-mudo",
  "name": "Bagre do Sino Mudo",
  "type": "monstruosidade pisciforme",
  "status": "proposta — não canônica",
  "region": "Transição entre águas azuis e Mar de Sangue (sem localização fixada)",
  "appearance": "Peixe negro de cabeça achatada, oito barbilhões brancos e um saco gular em forma de sino que vibra durante a caça, inaudível acima da superfície.",
  "ecology": "Localiza presas pelas vibrações de curta distância. Usa sedimento como cobertura; caça peixes e animais pequenos e evita perseguir presas longe de águas turvas.",
  "role": "predador de águas turvas",
  "instinct": "Encontrar presas pelo movimento da água.",
  "moves": [
   {
    "name": "Localizar presa pelas vibrações próximas.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Emergir da turvação e atacar de ângulo oculto.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Bater a cauda no fundo e recuar na nuvem de sedimentos.",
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
    "furtivo",
    "corpo_a_corpo",
    "alcance"
   ],
   "decisoes": {
    "organizacao": "solitario",
    "porte": "grande",
    "defesa": "couro",
    "destaques": [
     "forca",
     "trapaça",
     "adaptacao"
    ],
    "tracos": [],
    "ataque": {
     "nome": "Mordida e cauda",
     "opcoes": []
    }
   },
   "instinto": "Encontrar presas pelo movimento da água.",
   "movimentos": [
    "Localizar presa pelas vibrações próximas.",
    "Emergir da turvação e atacar de ângulo oculto.",
    "Bater a cauda no fundo e recuar na nuvem de sedimentos."
   ],
   "qualidades": [
    "Percepção vibratória",
    "Respiração aquática",
    "Emboscador"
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
   "deslocamento": "0 m, natação 12 m",
   "atributos": {
    "FOR": 18,
    "DES": 12,
    "CON": 16,
    "INT": 3,
    "SAB": 14,
    "CAR": 5
   },
   "proficiencia": 2,
   "nd_provisorio": 4,
   "xp": 1100,
   "pericias": "Percepção +4, Furtividade +3",
   "sentidos": "percepção às cegas 9 m na água; Percepção passiva 14",
   "idiomas": "—",
   "tracos": [
    "Respiração aquática. Respira apenas debaixo d’água.",
    "Percepção vibratória. Percepção às cegas 9 m enquanto submerso; não detecta alvos atrás de cobertura total sólida.",
    "Caçador de turvação. Vantagem em Destreza (Furtividade) para esconder-se em água fortemente obscurecida."
   ],
   "acoes": [
    "Ataques múltiplos. Um ataque de Mordida e um de Cauda.",
    "Mordida. Ataque corpo a corpo com arma: +6 para atingir, alcance 1,5 m, um alvo. Acerto: 13 (2d8 + 4) perfurante.",
    "Cauda. Ataque corpo a corpo com arma: +6 para atingir, alcance 3 m, um alvo. Acerto: 13 (2d8 + 4) contundente.",
    "Remexer fundo (recarga 5–6). Com sedimento solto, obscurece fortemente a água em raio de 3 m centrado em si até o início de seu próximo turno. Sem dano; substitui o multiataque."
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
    "limite": "DPR de mordida e cauda; ocultação e percepção situacionais não quantificadas."
   },
   "nd": 4
  },
  "source": "data/propostas/bestiario-habitantes-linha-vermelha-ciclo138.json"
 },
 {
  "id": "bestiario:cxxxviii:tainha-duas-peles",
  "name": "Tainha das Duas Peles",
  "type": "fauna fantástica migratória",
  "status": "proposta — não canônica",
  "region": "Transição entre águas azuis e Mar de Sangue (sem localização fixada)",
  "appearance": "Peixe prateado fusiforme com segunda camada de escamas opacas cor de cobre. Em cardumes, o brilho oscila como uma fita que vira do avesso.",
  "ecology": "Atravessa águas contrastantes quando encontra condições toleráveis. Troca gradual da camada externa reduz exposição a certos agentes ambientais fictícios, sem imunidade universal. Não estabelece calendário ou rota fixa.",
  "role": "migrador / fauna defensiva",
  "instinct": "Acompanhar o cardume em busca de condições toleráveis.",
  "moves": [
   {
    "name": "Mudar de direção junto ao cardume.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Abandonar uma camada de escamas opacas.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Investir contra obstáculo que bloqueia a fuga.",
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
    "medio",
    "corpo_a_corpo"
   ],
   "decisoes": {
    "organizacao": "grupo",
    "porte": "medio",
    "defesa": "escamas",
    "destaques": [
     "adaptacao"
    ],
    "tracos": [],
    "ataque": {
     "nome": "Investida defensiva",
     "opcoes": []
    }
   },
   "instinto": "Acompanhar o cardume em busca de condições toleráveis.",
   "movimentos": [
    "Mudar de direção junto ao cardume.",
    "Abandonar uma camada de escamas opacas.",
    "Investir contra obstáculo que bloqueia a fuga."
   ],
   "qualidades": [
    "Cardume migratório",
    "Revestimento adaptável",
    "Defensiva quando acuada"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Médio",
   "tipo": "besta",
   "alinhamento": "sem alinhamento",
   "ca": 13,
   "pv": 39,
   "dados_vida": "6d8+12",
   "deslocamento": "0 m, natação 12 m",
   "atributos": {
    "FOR": 14,
    "DES": 12,
    "CON": 14,
    "INT": 2,
    "SAB": 12,
    "CAR": 4
   },
   "proficiencia": 2,
   "nd_provisorio": 0.5,
   "xp": 100,
   "pericias": "Percepção +3",
   "sentidos": "Percepção passiva 13",
   "idiomas": "—",
   "tracos": [
    "Respiração aquática. Respira apenas debaixo d’água.",
    "Revestimento adaptável. Após pelo menos 24 horas em condições toleráveis, o mestre pode descrever mudança de cor e textura. Não concede resistência a dano, imunidade ou proteção contra corrupção.",
    "Fuga em cardume. Pode usar Desengajar como ação bônus se outra Tainha não incapacitada estiver a até 3 m."
   ],
   "acoes": [
    "Investida. Ataque corpo a corpo com arma: +4 para atingir, alcance 1,5 m, um alvo. Acerto: 7 (1d10 + 2) contundente."
   ],
   "acoes_lendarias": [],
   "estimativa_nd": {
    "metodo": "PV/CA e DPR/ataque",
    "defensivo_base": 0.25,
    "defensivo_ajustado": 0.25,
    "ofensivo_base": 0.5,
    "ofensivo_ajustado": 0.5,
    "dpr": 7,
    "bonus_ataque": 4,
    "media": 0.375,
    "nd_estimado": 0.5,
    "limite": "DPR de uma investida; ficha individual, não de enxame."
   },
   "nd": 0.5
  },
  "source": "data/propostas/bestiario-habitantes-linha-vermelha-ciclo138.json"
 },
 {
  "id": "bestiario:cxxxviii:cartografo-de-sal",
  "name": "Cartógrafo de Sal",
  "type": "aberração sapiente independente",
  "status": "proposta — não canônica",
  "region": "Transição entre águas azuis e Mar de Sangue (sem localização fixada)",
  "appearance": "Torso estreito, seis membros translúcidos, rosto de círculos concêntricos e cristais flutuantes ao redor da cabeça. Os dedos traçam mapas efêmeros com partículas de sal.",
  "ecology": "Interpreta variações locais e registra padrões em cristais que se dissolvem. Busca mudanças por curiosidade e para escolher abrigo. Seus mapas representam amostras e não revelam a verdade cosmológica; negocia observações sem pertencer a culto estabelecido.",
  "role": "encontro social / manipulador sensorial",
  "instinct": "Registrar mudanças e preservar a liberdade de observação.",
  "moves": [
   {
    "name": "Oferecer observação em troca de acesso.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Traçar imagem que revela padrão local, não sua causa.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Distorcer percepção de distância para abrir retirada.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Dispersar cristais e fugir quando coagido.",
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
    "furtivo",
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
     "trapaça"
    ],
    "tracos": [
     "inteligente",
     "ardiloso"
    ],
    "ataque": {
     "nome": "Agulhas de sal",
     "opcoes": [
      "distancia"
     ]
    }
   },
   "instinto": "Registrar mudanças e preservar a liberdade de observação.",
   "movimentos": [
    "Oferecer observação em troca de acesso.",
    "Traçar imagem que revela padrão local, não sua causa.",
    "Distorcer percepção de distância para abrir retirada.",
    "Dispersar cristais e fugir quando coagido."
   ],
   "qualidades": [
    "Sapiente",
    "Telepatia limitada",
    "Mapas efêmeros"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Médio",
   "tipo": "aberração",
   "alinhamento": "neutro",
   "ca": 15,
   "pv": 90,
   "dados_vida": "12d8+36",
   "deslocamento": "6 m, natação 9 m",
   "atributos": {
    "FOR": 10,
    "DES": 14,
    "CON": 16,
    "INT": 16,
    "SAB": 14,
    "CAR": 10
   },
   "proficiencia": 2,
   "nd_provisorio": 3,
   "xp": 700,
   "pericias": "Percepção +4, Investigação +5",
   "sentidos": "visão no escuro 18 m; Percepção passiva 14",
   "idiomas": "telepatia 18 m",
   "tracos": [
    "Anfíbio. Respira ar e água.",
    "Comunicação visual. Telepatia 18 m conforme regras de monstros; transmite imagens simples sem compelir obediência.",
    "Registro efêmero. Como ação, representa padrão local previamente observado em cristais que duram 1 minuto. Não concede visão verdadeira, detecção automática de corrupção ou conhecimento remoto."
   ],
   "acoes": [
    "Ataques múltiplos. Dois ataques de Agulha.",
    "Agulha. Ataque à distância com arma: +4 para atingir, alcance 9/18 m, um alvo. Acerto: 11 (2d8 + 2) perfurante.",
    "Perspectiva torcida (recarga 5–6). Uma criatura que veja os cristais a até 9 m faz resistência de Inteligência CD 13. Em falha, até o fim do próximo turno dela não pode realizar reações e tem desvantagem no próximo ataque contra o Cartógrafo. Sucesso: nada ocorre. Não desloca criaturas; substitui o multiataque."
   ],
   "acoes_lendarias": [],
   "estimativa_nd": {
    "metodo": "PV/CA e DPR/ataque",
    "defensivo_base": 2,
    "defensivo_ajustado": 3,
    "ofensivo_base": 3,
    "ofensivo_ajustado": 3,
    "dpr": 22,
    "bonus_ataque": 4,
    "media": 3,
    "nd_estimado": 3,
    "limite": "DPR de duas agulhas; controle da ação alternativa não quantificado."
   },
   "nd": 3
  },
  "source": "data/propostas/bestiario-habitantes-linha-vermelha-ciclo138.json"
 },
 {
  "id": "bestiario:cxxxviii:baleia-avesso-rubro",
  "name": "Baleia do Avesso Rubro",
  "type": "monstruosidade oceânica sobrenatural",
  "status": "proposta — não canônica",
  "region": "Transição entre águas azuis e Mar de Sangue (sem localização fixada)",
  "appearance": "Cetáceo colossal de dorso azul-negro e ventre vermelho translúcido. Cavidades laterais expelem plumas de partículas; as nadadeiras parecem lâminas de água. Ao rolar, a superfície parece trocar de cor, sem deslocar o horizonte.",
  "ecology": "Captura pequenas presas e defende espaço quando acuada. Concentra magicamente partículas presentes em plumas rubras e faixas de água clara; altera visibilidade local, não natureza cosmológica da água. Respira ar e precisa emergir. Não define a fronteira nem purifica o mar.",
  "role": "boss de fronteira / controle de visibilidade",
  "instinct": "Atravessar águas contrastantes e defender espaço para respirar.",
  "moves": [
   {
    "name": "Anunciar próxima descarga com círculos de bolhas.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Concentrar partículas em pluma que interrompe a visão.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Golpear quem bloqueia sua subida.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Abrir faixa clara para retirada ou resgate.",
    "description": "Movimento DW de referência"
   }
  ],
  "dw": {
   "modo": "estatizado",
   "pv": 20,
   "armadura": 2,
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
    "defesa": "escamas",
    "destaques": [
     "forca",
     "magia",
     "adaptacao"
    ],
    "tracos": [
     "terrivel"
    ],
    "ataque": {
     "nome": "Mandíbula e cauda",
     "opcoes": [
      "distancia"
     ]
    }
   },
   "instinto": "Atravessar águas contrastantes e defender espaço para respirar.",
   "movimentos": [
    "Anunciar próxima descarga com círculos de bolhas.",
    "Concentrar partículas em pluma que interrompe a visão.",
    "Golpear quem bloqueia sua subida.",
    "Abrir faixa clara para retirada ou resgate."
   ],
   "qualidades": [
    "Corpo colossal",
    "Respira ar",
    "Plumas mágicas locais",
    "Fronteira móvel apenas na escala do encontro"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Enorme",
   "tipo": "monstruosidade",
   "alinhamento": "sem alinhamento",
   "ca": 18,
   "pv": 230,
   "dados_vida": "20d12+100",
   "deslocamento": "0 m, natação 15 m",
   "atributos": {
    "FOR": 22,
    "DES": 12,
    "CON": 20,
    "INT": 4,
    "SAB": 14,
    "CAR": 8
   },
   "proficiencia": 4,
   "nd_provisorio": 11,
   "xp": 7200,
   "pericias": "Percepção +6",
   "sentidos": "percepção às cegas 9 m na água; Percepção passiva 16",
   "idiomas": "—",
   "tracos": [
    "Prender o fôlego. Pode prender a respiração por 60 minutos; precisa de ar.",
    "Percepção acústica. Percepção às cegas 9 m na água; não pode usá-la enquanto surda nem detectar alvos atrás de cobertura total sólida.",
    "Pluma anunciada. Se Descarga de Avesso estiver disponível, ao fim do turno marca um ponto visível na água a até 12 m com anel de bolhas de raio 4,5 m. Marca fixa até o fim do próximo turno ou até a descarga; nova marca substitui anterior. Visível a quem possa ver a área; não causa dano."
   ],
   "acoes": [
    "Ataques múltiplos. Um ataque de Mandíbula e um de Cauda.",
    "Mandíbula. Ataque corpo a corpo com arma: +10 para atingir, alcance 3 m, um alvo. Acerto: 19 (2d12 + 6) perfurante.",
    "Cauda. Ataque corpo a corpo com arma: +10 para atingir, alcance 4,5 m, um alvo. Acerto: 19 (2d12 + 6) contundente.",
    "Descarga de Avesso (recarga 5–6). Só pode usar com marca feita no turno anterior e cujo centro esteja a até 12 m. Criaturas na água no raio marcado de 4,5 m fazem resistência de Constituição CD 17. Falha: 27 (6d8) contundente; sucesso: metade. A água na área fica fortemente obscurecida até o fim do próximo turno da baleia. Consome a marca; não altera composição mágica da água nem danifica embarcações automaticamente."
   ],
   "acoes_lendarias": [
    "Possui 2 ações lendárias por rodada, recuperadas no início do próprio turno; uma opção por vez ao fim do turno de outra criatura; não usa enquanto incapacitada.",
    "Rolar (1 ação). Nada até metade do deslocamento, sujeito a ataques de oportunidade.",
    "Clareira (1 ação). Escolhe região de raio 1,5 m dentro da pluma a até 12 m. Essa região deixa de ser obscurecida pela pluma até o término dela; não dissipa outras fontes de obscurecimento.",
    "Cauda (2 ações). Realiza um ataque de Cauda."
   ],
   "estimativa_nd": {
    "metodo": "PV/CA e DPR/ataque",
    "defensivo_base": 11,
    "defensivo_ajustado": 11,
    "ofensivo_base": 9,
    "ofensivo_ajustado": 10,
    "dpr": 62,
    "bonus_ataque": 10,
    "media": 10.5,
    "nd_estimado": 11,
    "limite": "DPR nominal em três rodadas: (57 + 73 + 57)/3 = 62,33, arredondado para 62. Descarga marcada no primeiro turno atinge dois alvos no segundo (2 × 27), mais 19 lendário. Alvo único: 3 × 19 = 57. Ataque predomina para ajuste; CD 17 = 8 + 4 + 5. Obscurecimento e mobilidade não quantificados. Sem resistência lendária."
   },
   "nd": 11
  },
  "source": "data/propostas/bestiario-habitantes-linha-vermelha-ciclo138.json"
 }
];
