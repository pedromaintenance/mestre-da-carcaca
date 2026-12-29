export default [
 {
  "id": "bestiario:cxli:enguia-cobre",
  "name": "Enguia de Cobre",
  "type": "fauna sobrenatural fluvial",
  "status": "proposta — não canônica",
  "region": "Rio Ancestral",
  "appearance": "Enguia de quase três metros, com pele escura e fileiras de placas acobreadas nas laterais. Quando se agita, breves pontos azuis percorrem o corpo como luz sob uma superfície metálica.",
  "ecology": "Caça pequenos peixes perto de raízes e reage a movimentos bruscos e campos eletrossensoriais naturais. Descargas defendem seu espaço; não há potência física definida, previsão de cheias ou identidade estabelecida com a enguia do jogo Mar de Sangue.",
  "role": "predador elétrico / risco de travessia",
  "instinct": "Capturar presas e afastar ameaças.",
  "moves": [
   {
    "name": "Perceber movimentos próximos na água.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Morder uma presa e enrolar o corpo entre raízes.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Anunciar uma descarga com lampejos e afastar intrusos.",
    "description": "Movimento DW de referência"
   }
  ],
  "dw": {
   "modo": "estatizado",
   "pv": 16,
   "armadura": 1,
   "dano": "d10+1",
   "minimo_dano": 1,
   "alcances": [
    "corpo_a_corpo",
    "alcance",
    "perto"
   ],
   "tags": [
    "solitario",
    "grande",
    "magico",
    "corpo_a_corpo",
    "alcance",
    "perto"
   ],
   "decisoes": {
    "organizacao": "solitario",
    "porte": "grande",
    "defesa": "couro",
    "destaques": [
     "adaptacao",
     "magia"
    ],
    "tracos": [],
    "ataque": {
     "nome": "Mordida e descarga",
     "opcoes": [
      "distancia"
     ]
    }
   },
   "instinto": "Capturar presas e afastar ameaças.",
   "movimentos": [
    "Perceber movimentos próximos na água.",
    "Morder uma presa e enrolar o corpo entre raízes.",
    "Anunciar uma descarga com lampejos e afastar intrusos."
   ],
   "qualidades": [
    "Respiração aquática",
    "Eletricidade sobrenatural",
    "Sentido eletrossensorial local"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Grande",
   "tipo": "monstruosidade",
   "alinhamento": "sem alinhamento",
   "ca": 13,
   "pv": 75,
   "dados_vida": "10d10+20",
   "deslocamento": "0 m, natação 12 m",
   "atributos": {
    "FOR": 16,
    "DES": 14,
    "CON": 14,
    "INT": 2,
    "SAB": 12,
    "CAR": 4
   },
   "proficiencia": 2,
   "nd_provisorio": 2,
   "xp": 450,
   "pericias": "Percepção +3",
   "sentidos": "percepção às cegas 6 m na água; Percepção passiva 13",
   "idiomas": "—",
   "tracos": [
    "Respiração aquática. Respira apenas debaixo d’água.",
    "Percepção eletrossensorial. Percepção às cegas 6 m enquanto submersa; cobertura total sólida bloqueia esse sentido. Não detecta pensamentos, magia em geral ou cheias."
   ],
   "acoes": [
    "Ataques múltiplos. Dois ataques de Mordida.",
    "Mordida. Ataque corpo a corpo com arma: +5 para atingir, alcance 1,5 m, um alvo. Acerto: 10 (2d6 + 3) perfurante.",
    "Descarga defensiva (recarga 5–6). Escolhe uma criatura na água a até 3 m. O alvo faz resistência de Constituição CD 12 (CON); falha: 14 (4d6) elétrico e não pode realizar reações até o início do próximo turno da enguia; sucesso: metade do dano e mantém reações. Não se propaga para outros alvos ou equipamentos automaticamente. Substitui o multiataque."
   ],
   "acoes_lendarias": [],
   "estimativa_nd": {
    "metodo": "PV/CA e DPR/ataque",
    "defensivo_base": 1,
    "defensivo_ajustado": 1,
    "ofensivo_base": 2,
    "ofensivo_ajustado": 3,
    "dpr": 20,
    "bonus_ataque": 5,
    "media": 2,
    "nd_estimado": 2,
    "limite": "DPR de duas mordidas; descarga de alvo único e controle alternativo não somados. Efeitos subaquáticos são regras ficcionais, não instrução elétrica real."
   },
   "nd": 2
  },
  "source": "data/propostas/bestiario-margens-devolvem-mortos-ciclo141.json"
 },
 {
  "id": "bestiario:cxli:vaza-nomes",
  "name": "Vaza-Nomes",
  "type": "espírito fluvial sobrenatural",
  "status": "proposta — não canônica",
  "region": "Margens do Rio Ancestral",
  "appearance": "Vulto de água cinzenta com uma abertura oval no rosto; finas membranas vibram dentro dela, produzindo nomes em vozes diferentes. Sua silhueta se desfaz em névoa quando recua.",
  "ecology": "Reproduz nomes realmente ouvidos na margem, em momentos diferentes. A motivação permanece aberta: imitação, curiosidade ou tentativa de comunicação. Não lê memórias, não rouba nomes verdadeiros e não comprova denúncias ou colaboração com autoridades.",
  "role": "desorientador / encontro social",
  "instinct": "Repetir chamados e procurar respostas.",
  "moves": [
   {
    "name": "Reproduzir um nome ouvido anteriormente em uma voz conhecida.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Imitar um chamado em momento inoportuno.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Confundir a origem de um som e recuar na névoa.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Responder a sinais combinados sem revelar uma identidade não observada.",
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
     "nao_biologico",
     "inteligente",
     "ardiloso"
    ],
    "ataque": {
     "nome": "Eco dissonante",
     "opcoes": [
      "distancia"
     ]
    }
   },
   "instinto": "Repetir chamados e procurar respostas.",
   "movimentos": [
    "Reproduzir um nome ouvido anteriormente em uma voz conhecida.",
    "Imitar um chamado em momento inoportuno.",
    "Confundir a origem de um som e recuar na névoa.",
    "Responder a sinais combinados sem revelar uma identidade não observada."
   ],
   "qualidades": [
    "Corpo sobrenatural",
    "Imitação vocal limitada",
    "Motivação em aberto"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Médio",
   "tipo": "elemental",
   "alinhamento": "neutro",
   "ca": 13,
   "pv": 58,
   "dados_vida": "9d8+18",
   "deslocamento": "6 m, natação 9 m",
   "atributos": {
    "FOR": 8,
    "DES": 16,
    "CON": 14,
    "INT": 10,
    "SAB": 12,
    "CAR": 13
   },
   "proficiencia": 2,
   "nd_provisorio": 1,
   "xp": 200,
   "pericias": "Percepção +3",
   "sentidos": "visão no escuro 18 m; Percepção passiva 13",
   "idiomas": "compreende Comum; fala apenas por imitação (opção provisória)",
   "tracos": [
    "Natureza elemental. Não precisa respirar, comer, beber ou dormir; imune à condição envenenado. Tipo elemental é aproximação mecânica, não identidade cosmológica homologada.",
    "Imitação. Reproduz nomes e vozes já ouvidos. Uma criatura que ouça pode reconhecer a imitação com Sabedoria (Intuição) CD 12; reconhecer imitação não identifica a pessoa original. A voz não é prova de presença, culpa ou localização."
   ],
   "acoes": [
    "Ataques múltiplos. Dois Ecos.",
    "Eco. Ataque à distância com magia: +5 para atingir, alcance 9 m, um alvo. Acerto: 7 (1d8 + 3) trovejante. O ataque usa Destreza como atributo sobrenatural próprio.",
    "Chamado deslocado (recarga 5–6). Uma criatura que possa ouvir a até 9 m faz resistência de Sabedoria CD 11 (CAR). Falha: não pode realizar reações e tem desvantagem no próximo teste de Sabedoria (Percepção) baseado em audição até o fim do próximo turno dela. Sucesso: nada ocorre. Não força movimento, não controla identidade e substitui o multiataque."
   ],
   "acoes_lendarias": [],
   "estimativa_nd": {
    "metodo": "PV/CA e DPR/ataque",
    "defensivo_base": 0.5,
    "defensivo_ajustado": 0.5,
    "ofensivo_base": 1,
    "ofensivo_ajustado": 2,
    "dpr": 14,
    "bonus_ataque": 5,
    "media": 1.25,
    "nd_estimado": 1,
    "limite": "DPR de dois ecos; imitação e desorientação não quantificadas."
   },
   "nd": 1
  },
  "source": "data/propostas/bestiario-margens-devolvem-mortos-ciclo141.json"
 },
 {
  "id": "bestiario:cxli:andorinha-ultima-corrente",
  "name": "Andorinha da Última Corrente",
  "type": "fauna fantástica",
  "status": "proposta — não canônica",
  "region": "Foz, região da queda do Rio Ancestral",
  "appearance": "Ave pequena de peito branco, asas curtas e cauda bifurcada com pontas cor de ferrugem. Em bando, parece uma sequência de traços de tinta que mudam de direção juntos.",
  "ecology": "Caça insetos aproveitando mudanças bruscas de vento. Nidifica em abrigos candidatos protegidos do spray. Mudanças de voo refletem condições imediatas, não previsão meteorológica infalível. Defende a postura com alarde e retirada, não com combate relevante a aventureiros.",
  "role": "insetívora não combatente / observação ambiental",
  "instinct": "Capturar insetos e preservar a postura.",
  "moves": [
   {
    "name": "Mudar a direção do bando ao perceber mudança de vento.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Recolher-se em abrigo quando o spray aumenta.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Alarmar o bando e fugir quando o ninho é perturbado.",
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
   "instinto": "Capturar insetos e preservar a postura.",
   "movimentos": [
    "Mudar a direção do bando ao perceber mudança de vento.",
    "Recolher-se em abrigo quando o spray aumenta.",
    "Alarmar o bando e fugir quando o ninho é perturbado."
   ],
   "qualidades": [
    "Voo ágil",
    "Fauna não combatente",
    "Indicador ambiental falível"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Miúdo",
   "tipo": "besta",
   "alinhamento": "sem alinhamento",
   "ca": 13,
   "pv": 2,
   "dados_vida": "1d4",
   "deslocamento": "3 m, voo 15 m",
   "atributos": {
    "FOR": 2,
    "DES": 16,
    "CON": 10,
    "INT": 2,
    "SAB": 12,
    "CAR": 4
   },
   "proficiencia": 2,
   "nd_provisorio": 0,
   "xp": 10,
   "pericias": "Percepção +3",
   "sentidos": "Percepção passiva 13",
   "idiomas": "—",
   "tracos": [
    "Não combatente. Não realiza ataques contra aventureiros.",
    "Voo evasivo. Pode usar Desengajar como ação bônus enquanto puder voar.",
    "Observação ambiental. A mudança de direção pode fornecer pista narrativa de alteração local, mas não determina previsão de vento ou rota segura."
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
    "limite": "ND 0 editorial por indivíduo; um bando não é enxame de combate."
   },
   "nd": 0
  },
  "source": "data/propostas/bestiario-margens-devolvem-mortos-ciclo141.json"
 },
 {
  "id": "bestiario:cxli:fossario-espuma",
  "name": "Fossário da Espuma",
  "type": "morto-vivo proposto",
  "status": "proposta — não canônica",
  "region": "Foz",
  "appearance": "Figura alta envolta em tiras de tecido úmido. Uma cesta vazada pende entre suas costelas; pequenos ossos, pedras e objetos fluviais estão presos a fios. Em vez de boca, apresenta uma fenda de espuma que desaparece quando fica imóvel.",
  "ecology": "Recolhe fragmentos ósseos e objetos que a água deposita, formando amontoados por tamanho e textura. A finalidade permanece incerta: memória funerária, coleta ou outra motivação. Defende o acervo quando alguém tenta removê-lo, mas não possui autoridade automática sobre restos mortais.",
  "role": "guardião ambíguo / encontro funerário",
  "instinct": "Reunir objetos e defender os montes.",
  "moves": [
   {
    "name": "Classificar fragmentos e proteger um pertence.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Oferecer ou rejeitar uma troca segundo critério revelado em jogo.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Barrar a retirada de um objeto reunido.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Recolher-se com parte do acervo quando ameaçado.",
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
    "inteligente",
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
     "nao_biologico",
     "inteligente"
    ],
    "ataque": {
     "nome": "Braços de coleta",
     "opcoes": []
    }
   },
   "instinto": "Reunir objetos e defender os montes.",
   "movimentos": [
    "Classificar fragmentos e proteger um pertence.",
    "Oferecer ou rejeitar uma troca segundo critério revelado em jogo.",
    "Barrar a retirada de um objeto reunido.",
    "Recolher-se com parte do acervo quando ameaçado."
   ],
   "qualidades": [
    "Morto-vivo",
    "Motivação funerária não definida",
    "Coletor"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Médio",
   "tipo": "morto-vivo",
   "alinhamento": "neutro",
   "ca": 14,
   "pv": 90,
   "dados_vida": "12d8+36",
   "deslocamento": "6 m, natação 6 m",
   "atributos": {
    "FOR": 16,
    "DES": 10,
    "CON": 16,
    "INT": 10,
    "SAB": 14,
    "CAR": 8
   },
   "proficiencia": 2,
   "nd_provisorio": 3,
   "xp": 700,
   "pericias": "Percepção +4",
   "sentidos": "visão no escuro 18 m; Percepção passiva 14",
   "idiomas": "compreende Comum, não fala (opção provisória)",
   "tracos": [
    "Natureza de morto-vivo. Não precisa respirar, comer, beber ou dormir; imune à condição envenenado.",
    "Coletor. Pode reconhecer objetos que reuniu pessoalmente, mas não conhece seus antigos donos ou histórias automaticamente.",
    "Interação ambígua. Pode compreender propostas simples, por palavras ou gestos; a razão pela qual reúne objetos é determinada na mesa, não por esta ficha."
   ],
   "acoes": [
    "Ataques múltiplos. Dois ataques de Braço.",
    "Braço. Ataque corpo a corpo com arma: +5 para atingir, alcance 1,5 m, um alvo. Acerto: 10 (2d6 + 3) contundente.",
    "Proteger acervo (recarga 5–6). Escolhe uma criatura a até 1,5 m de si. Resistência de Força CD 13 (FOR). Falha: é empurrada até 1,5 m para um espaço desocupado que possa ocupar, sem dano; sucesso: nada ocorre. Não força queda, não desarma e substitui o multiataque."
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
    "limite": "DPR de dois braços; defesa do acervo é alternativa sem dano. Não possui resistência a dano nem regeneração."
   },
   "nd": 3
  },
  "source": "data/propostas/bestiario-margens-devolvem-mortos-ciclo141.json"
 },
 {
  "id": "bestiario:cxli:verme-aneis-silte",
  "name": "Verme dos Anéis de Silte",
  "type": "fauna fantástica detritívora",
  "status": "proposta — não canônica",
  "region": "Rio Ancestral",
  "appearance": "Verme segmentado do comprimento de um dedo, cor de argila escura. Deixa pequenos anéis concêntricos de grãos finos sobre o lodo, como uma escrita sem alfabeto.",
  "ecology": "Consome matéria orgânica em sedimento fino, revolvendo pequenas camadas. Os anéis refletem sua movimentação, não inscrições, profecias ou vestígios infalíveis de cadáveres. Pode modificar a textura superficial de depósitos, sem criar solo fértil ou comprometer fundações por automatismo.",
  "role": "não combatente / revolvimento de sedimentos",
  "instinct": "Procurar detritos e manter abrigo úmido.",
  "moves": [
   {
    "name": "Revolver sedimento ao procurar alimento.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Deixar pequenos círculos de grãos na superfície.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Enterrar-se quando a camada superficial é perturbada.",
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
   "instinto": "Procurar detritos e manter abrigo úmido.",
   "movimentos": [
    "Revolver sedimento ao procurar alimento.",
    "Deixar pequenos círculos de grãos na superfície.",
    "Enterrar-se quando a camada superficial é perturbada."
   ],
   "qualidades": [
    "Detritívoro",
    "Bioturbação superficial",
    "Não combatente"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Miúdo",
   "tipo": "besta",
   "alinhamento": "sem alinhamento",
   "ca": 10,
   "pv": 5,
   "dados_vida": "2d4",
   "deslocamento": "1,5 m, escavação 1,5 m em sedimento solto",
   "atributos": {
    "FOR": 1,
    "DES": 10,
    "CON": 10,
    "INT": 1,
    "SAB": 6,
    "CAR": 1
   },
   "proficiencia": 2,
   "nd_provisorio": 0,
   "xp": 10,
   "pericias": "—",
   "sentidos": "percepção às cegas 1,5 m; cego além desse raio; Percepção passiva 8",
   "idiomas": "—",
   "tracos": [
    "Escavação limitada. Só escava sedimento fino e solto; não abre túneis transitáveis para outras criaturas nem atravessa rocha.",
    "Respiração anfíbia. Respira em água ou sedimento úmido e oxigenado, conforme a ficção; não é imune a asfixia.",
    "Anéis de silte. Observação de padrões em formação e Inteligência (Natureza) CD 12 permite reconhecer sua origem animal quando presentes. Não decifra escrita nem detecta restos mortais."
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
    "limite": "ND 0 editorial por indivíduo; investigação e alteração superficial são narrativas."
   },
   "nd": 0
  },
  "source": "data/propostas/bestiario-margens-devolvem-mortos-ciclo141.json"
 },
 {
  "id": "bestiario:cxli:ceifador-das-boias-perdidas",
  "name": "Ceifador das Boias Perdidas",
  "type": "elemental fluvial sobrenatural",
  "status": "proposta — não canônica",
  "region": "Foz do Rio Ancestral",
  "appearance": "Colosso de água escura e espuma, com ombros de madeira à deriva, fibras e pedras soltas. Três braços longos terminam em ganchos líquidos; objetos flutuantes descrevem círculos ao redor de uma cavidade luminosa no peito.",
  "ecology": "Reúne material flutuante e concentra correntes em torno de seu corpo. O nome vem de sua aparência e do efeito sobre boias; não é um ceifador de almas. Origem e propósito permanecem abertos. Sua influência é local, não explica a queda, não cria ligação com outros mares nem determina o destino dos mortos.",
  "role": "boss de resgate / controle de amarras",
  "instinct": "Reunir material flutuante e abrir espaço para o fluxo.",
  "moves": [
   {
    "name": "Anunciar a tração com um anel de espuma.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Enlaçar uma criatura com uma amarra líquida que pode ser desfeita.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Tensionar amarras ainda presentes e ameaçar quem ficou separado.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Afrouxar a corrente ou dispersar detritos ao perder o controle.",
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
     "nome": "Ganchos de espuma",
     "opcoes": [
      "distancia"
     ]
    }
   },
   "instinto": "Reunir material flutuante e abrir espaço para o fluxo.",
   "movimentos": [
    "Anunciar a tração com um anel de espuma.",
    "Enlaçar uma criatura com uma amarra líquida que pode ser desfeita.",
    "Tensionar amarras ainda presentes e ameaçar quem ficou separado.",
    "Afrouxar a corrente ou dispersar detritos ao perder o controle."
   ],
   "qualidades": [
    "Corpo elemental",
    "Amarras mágicas rompíveis",
    "Influência local e anunciada"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Enorme",
   "tipo": "elemental",
   "alinhamento": "sem alinhamento",
   "ca": 17,
   "pv": 207,
   "dados_vida": "18d12+90",
   "deslocamento": "6 m, natação 12 m",
   "atributos": {
    "FOR": 20,
    "DES": 10,
    "CON": 20,
    "INT": 4,
    "SAB": 14,
    "CAR": 8
   },
   "proficiencia": 4,
   "nd_provisorio": 10,
   "xp": 5900,
   "pericias": "Percepção +6",
   "sentidos": "percepção às cegas 9 m na água; Percepção passiva 16",
   "idiomas": "—",
   "tracos": [
    "Natureza elemental. Não precisa respirar, comer, beber ou dormir; imune à condição envenenado.",
    "Amarras de espuma. Ao fim de seu turno, se Tração estiver disponível, escolhe até duas criaturas visíveis Grandes ou menores na água a até 9 m, ligando cada uma por um filamento visível. As amarras não restringem movimento ou ações. Cada amarra tem CA 12 e 8 PV, imunidade a veneno e psíquico; pode ser atacada por quem a alcance. Uma criatura ligada ou adjacente a ela pode usar ação para desfazer uma amarra com Força (Atletismo) ou Inteligência (Arcanismo) CD 14. Uma amarra se desfaz se o alvo sair da água, ultrapassar 9 m do elemental, se cobertura total separar os dois, ou ao fim do próximo turno do elemental. Novas amarras substituem as anteriores. Nenhuma amarra se fixa em objetos, navios ou estruturas."
   ],
   "acoes": [
    "Ataques múltiplos. Dois ataques de Gancho.",
    "Gancho. Ataque corpo a corpo com arma: +9 para atingir, alcance 3 m, um alvo. Acerto: 18 (2d12 + 5) contundente.",
    "Tração (recarga 5–6). Requer pelo menos uma amarra ainda existente feita no turno anterior. Cada criatura ainda ligada faz resistência de Força CD 17 (CON). Falha: 27 (6d8) contundente e deslocamento de até 3 m horizontalmente em direção ao elemental, terminando em espaço desocupado na água; sucesso: metade do dano, sem deslocamento. Consome todas as amarras. Não atravessa cobertura total, força queda, submersão ou afogamento automaticamente. Substitui o multiataque."
   ],
   "acoes_lendarias": [
    "Possui 2 ações lendárias por rodada, recuperadas no início do próprio turno; uma opção por vez ao fim do turno de outra criatura, sem uso enquanto incapacitado.",
    "Derivar (1 ação). Move-se até 3 m, sujeito a ataques de oportunidade.",
    "Soltar amarra (1 ação). Desfaz uma amarra ativa, sem dano.",
    "Gancho (2 ações). Realiza um ataque de Gancho."
   ],
   "estimativa_nd": {
    "metodo": "PV/CA e DPR/ataque",
    "defensivo_base": 10,
    "defensivo_ajustado": 10,
    "ofensivo_base": 9,
    "ofensivo_ajustado": 10,
    "dpr": 60,
    "bonus_ataque": 9,
    "media": 10,
    "nd_estimado": 10,
    "limite": "DPR nominal em três rodadas: (54 + 72 + 54)/3 = 60. Tração na segunda rodada contra dois alvos ainda ligados (2 × 27) mais 18 lendário. Alvo único: três ganchos = 54. CD 17 = 8 + 4 + 5. Destruição, fuga e cancelamento de amarras reduzem perigo; mobilidade e controle não quantificados. Sem resistência lendária."
   },
   "nd": 10
  },
  "source": "data/propostas/bestiario-margens-devolvem-mortos-ciclo141.json"
 }
];
