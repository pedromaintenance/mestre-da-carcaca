export default [
 {
  "id": "bestiario:cxxxii:rasga-selo",
  "name": "Rasga-Selo",
  "type": "demonio",
  "status": "proposta — não canônica",
  "region": "Abismo e suas margens",
  "appearance": "Um demônio do tamanho de um cão, com quatro braços finos, cabeça de máscara rachada e dentes semelhantes a lascas de cera negra. Sua sombra parece procurar frestas independentemente do corpo.",
  "ecology": "Proposta de pequeno demônio que ronda barreiras, proteções e passagens. Não se presume que consiga atravessar qualquer selo; prefere explorar brechas já existentes.",
  "role": "minion",
  "instinct": "Encontrar uma brecha e ampliá-la.",
  "moves": [
   {
    "name": "Forçar uma abertura já fragilizada.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Escapar por uma fresta compatível e atacar de outro ângulo.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Distrair intrusos enquanto o bando invade uma passagem.",
    "description": "Movimento DW de referência"
   }
  ],
  "dw": {
   "pv": 3,
   "armadura": 1,
   "dano": "d6",
   "minimo_dano": 1,
   "alcances": [
    "corpo_a_corpo"
   ],
   "tags": [
    "horda",
    "pequeno",
    "furtivo",
    "magico",
    "corpo_a_corpo"
   ],
   "instinto": "Encontrar uma brecha e ampliá-la.",
   "movimentos": [
    "Forçar uma abertura já fragilizada.",
    "Escapar por uma fresta compatível e atacar de outro ângulo.",
    "Distrair intrusos enquanto o bando invade uma passagem."
   ],
   "qualidades": [
    "Corpo flexível",
    "Afinidade por limiares",
    "Movimento de bando"
   ],
   "decisoes": {
    "organizacao": "horda",
    "porte": "pequeno",
    "defesa": "couro",
    "destaques": [
     "trapaça",
     "magia"
    ],
    "tracos": [],
    "ataque": {
     "nome": "Dentes de cera",
     "opcoes": []
    }
   }
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Pequeno",
   "tipo": "corruptor (demônio)",
   "alinhamento": "a definir pelo mestre",
   "ca": 13,
   "pv": 18,
   "dados_vida": "4d6+4",
   "deslocamento": "9 m, escalada 6 m",
   "atributos": {
    "FOR": 8,
    "DES": 14,
    "CON": 12,
    "INT": 6,
    "SAB": 10,
    "CAR": 8
   },
   "proficiencia": 2,
   "nd_provisorio": 0.25,
   "xp": 50,
   "pericias": "Furtividade +4",
   "sentidos": "visão no escuro 18 m, Percepção passiva 10",
   "idiomas": "Abissal (entende, não fala)",
   "tracos": [
    "Corpo flexível. Pode atravessar espaços de até 15 cm de largura sem se espremer, desde que desocupados e sem uma barreira mágica intacta."
   ],
   "acoes": [
    "Dentada. Ataque corpo a corpo com arma: +4 para atingir, alcance 1,5 m, um alvo. Acerto: 7 (1d10 + 2) de dano perfurante.",
    "Roer a brecha. Causa 7 (1d10 + 2) de dano a um objeto não mágico desocupado ao alcance, sem teste de ataque. Não dissipa magia."
   ],
   "acoes_lendarias": [],
   "estimativa_nd": {
    "defensivo": "1/8",
    "ofensivo": "1/2",
    "dano_por_rodada": 7,
    "limite": "Ameaça em bando; abrir uma passagem pode ser mais relevante que o dano."
   },
   "nd": 0.25
  },
  "source": "data/propostas/bestiario-horrores-abismo-mar-sangue-ciclo132.json"
 },
 {
  "id": "bestiario:cxxxii:carcereiro-mandibulas",
  "name": "Carcereiro de Mandíbulas",
  "type": "demonio",
  "status": "proposta — não canônica",
  "region": "Abismo e suas margens",
  "appearance": "Demônio robusto cujo tórax se abre como uma gaiola de mandíbulas. Os braços terminam em ganchos de osso e as pernas se dobram em ângulos diferentes a cada passo.",
  "ecology": "Caçador e captor demoníaco candidato. Procura separar oponentes e retê-los vivos quando isso atende seus interesses; não representa uma hierarquia demoníaca confirmada.",
  "role": "elite",
  "instinct": "Separar e aprisionar quem resiste.",
  "moves": [
   {
    "name": "Arrancar alguém da formação com seus ganchos.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Prender uma vítima entre as mandíbulas do tórax.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Oferecer a soltura de um prisioneiro em troca de uma concessão.",
    "description": "Movimento DW de referência"
   }
  ],
  "dw": {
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
    "aterrador",
    "inteligente",
    "corpo_a_corpo",
    "alcance"
   ],
   "instinto": "Separar e aprisionar quem resiste.",
   "movimentos": [
    "Arrancar alguém da formação com seus ganchos.",
    "Prender uma vítima entre as mandíbulas do tórax.",
    "Oferecer a soltura de um prisioneiro em troca de uma concessão."
   ],
   "qualidades": [
    "Gaiola torácica",
    "Ganchos articulados",
    "Inteligência predatória"
   ],
   "decisoes": {
    "organizacao": "solitario",
    "porte": "grande",
    "defesa": "escamas",
    "destaques": [
     "forca"
    ],
    "tracos": [
     "terrivel",
     "inteligente"
    ],
    "ataque": {
     "nome": "Ganchos de osso",
     "opcoes": []
    }
   }
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Grande",
   "tipo": "corruptor (demônio)",
   "alinhamento": "a definir pelo mestre",
   "ca": 15,
   "pv": 110,
   "dados_vida": "13d10+39",
   "deslocamento": "9 m",
   "atributos": {
    "FOR": 18,
    "DES": 12,
    "CON": 16,
    "INT": 11,
    "SAB": 12,
    "CAR": 10
   },
   "proficiencia": 2,
   "nd_provisorio": 4,
   "xp": 1100,
   "pericias": "Atletismo +6, Percepção +3",
   "sentidos": "visão no escuro 18 m, Percepção passiva 13",
   "idiomas": "Abissal",
   "tracos": [
    "Prisioneiro único. Pode manter apenas uma criatura agarrada pela gaiola torácica; soltar não exige ação. A vítima não fornece cobertura ao demônio."
   ],
   "acoes": [
    "Ataques múltiplos. Realiza dois ataques de Gancho.",
    "Gancho. Ataque corpo a corpo com arma: +6 para atingir, alcance 3 m, um alvo. Acerto: 13 (2d8 + 4) de dano cortante.",
    "Gaiola torácica. Uma criatura Média ou menor a até 1,5 m deve passar em resistência de Força CD 14 ou ficar agarrada e impedida (restrained). Pode usar sua ação para escapar com teste de Força (Atletismo) ou Destreza (Acrobacia) CD 14. A condição impedida termina com o agarrão. Esta ação substitui os ataques múltiplos."
   ],
   "acoes_lendarias": [],
   "estimativa_nd": {
    "defensivo": "3",
    "ofensivo": "3 → 4 (ataque +6 contra +4)",
    "dano_por_rodada": 26,
    "limite": "Agarrar e impedir substitui dano naquele turno; aliados podem aproveitar o controle."
   },
   "nd": 4
  },
  "source": "data/propostas/bestiario-horrores-abismo-mar-sangue-ciclo132.json"
 },
 {
  "id": "bestiario:cxxxii:demonio-coro-oco",
  "name": "Demônio do Coro Oco",
  "type": "demonio",
  "status": "proposta — não canônica",
  "region": "Abismo e suas margens",
  "appearance": "Um gigante demoníaco de três gargantas verticais e costelas que vibram como tubos de órgão. No lugar do rosto, uma membrana escura mostra expressões que nunca coincidem com a voz.",
  "ecology": "Entidade demoníaca que imita vozes para perturbar grupos e proteger seu domínio imediato. Nenhuma relação hierárquica com a invasão de 983 EC é estabelecida.",
  "role": "boss",
  "instinct": "Romper a confiança entre aqueles que o enfrentam.",
  "moves": [
   {
    "name": "Imitar uma voz familiar e dar uma ordem falsa.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Abrir as gargantas num coro que anuncia uma onda de pavor.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Varre o espaço com as costelas e isola quem tenta fugir.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Trocar a voz ameaçadora por uma oferta que divide o grupo.",
    "description": "Movimento DW de referência"
   }
  ],
  "dw": {
   "pv": 20,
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
    "inteligente",
    "aterrador",
    "alcance"
   ],
   "instinto": "Romper a confiança entre aqueles que o enfrentam.",
   "movimentos": [
    "Imitar uma voz familiar e dar uma ordem falsa.",
    "Abrir as gargantas num coro que anuncia uma onda de pavor.",
    "Varre o espaço com as costelas e isola quem tenta fugir.",
    "Trocar a voz ameaçadora por uma oferta que divide o grupo."
   ],
   "qualidades": [
    "Três gargantas",
    "Imitação vocal",
    "Presença aterradora"
   ],
   "decisoes": {
    "organizacao": "solitario",
    "porte": "enorme",
    "defesa": "osso",
    "destaques": [
     "forca",
     "magia"
    ],
    "tracos": [
     "inteligente",
     "terrivel"
    ],
    "ataque": {
     "nome": "Clava de costelas",
     "opcoes": []
    }
   }
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Enorme",
   "tipo": "corruptor (demônio)",
   "alinhamento": "a definir pelo mestre",
   "ca": 17,
   "pv": 189,
   "dados_vida": "18d12+72",
   "deslocamento": "9 m",
   "atributos": {
    "FOR": 20,
    "DES": 12,
    "CON": 18,
    "INT": 14,
    "SAB": 14,
    "CAR": 16
   },
   "proficiencia": 3,
   "nd_provisorio": 8,
   "xp": 3900,
   "pericias": "Enganação +6, Percepção +5",
   "sentidos": "visão no escuro 36 m, Percepção passiva 15",
   "idiomas": "Abissal, Comum",
   "tracos": [
    "Imitação. Pode imitar vozes que ouviu; uma criatura que ouça a imitação pode usar uma ação para fazer Sabedoria (Intuição) CD 14 e reconhecer a falsificação. A voz não controla mentes."
   ],
   "acoes": [
    "Ataques múltiplos. Realiza dois ataques de Clava de costelas.",
    "Clava de costelas. Ataque corpo a corpo com arma: +8 para atingir, alcance 3 m, um alvo. Acerto: 18 (2d12 + 5) de dano contundente.",
    "Coro oco (recarga 5–6). Cada criatura à sua escolha em um raio de 9 m que possa ouvi-lo faz resistência de Sabedoria CD 14. Em falha, fica amedrontada até o fim do próximo turno do demônio. Substitui os ataques múltiplos."
   ],
   "acoes_lendarias": [
    "Possui 2 ações lendárias por rodada, recuperadas no início do próprio turno. Apenas uma opção por vez, no fim do turno de outra criatura; não as usa incapacitado.",
    "Passo dissonante (1 ação). Move-se até metade do deslocamento, sujeito a ataques de oportunidade.",
    "Clava (2 ações). Realiza um ataque de Clava de costelas."
   ],
   "estimativa_nd": {
    "defensivo": "8",
    "ofensivo": "8",
    "dano_por_rodada": 54,
    "limite": "Inclui uma clava lendária por rodada; medo e imitação não quantificados. Não possui resistência lendária."
   },
   "nd": 8
  },
  "source": "data/propostas/bestiario-horrores-abismo-mar-sangue-ciclo132.json"
 },
 {
  "id": "bestiario:cxxxii:cria-olho-invertido",
  "name": "Cria do Olho Invertido",
  "type": "mar",
  "status": "proposta — não canônica",
  "region": "Mar de Sangue",
  "appearance": "Criatura pequena, semelhante a uma larva de peixe com seis nadadeiras transparentes. O único olho fica dentro de uma cavidade que se vira para fora quando detecta movimento.",
  "ecology": "Parasita oportunista de animais marinhos, proposto sem relação necessária com cultos ou demônios. Busca alimento em águas turvas e pode aderir a superfícies.",
  "role": "minion",
  "instinct": "Aderir à fonte de alimento.",
  "moves": [
   {
    "name": "Aderir a um membro exposto.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Cobrir uma superfície de muco escorregadio.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Dispersar-se e voltar em outro ponto da corrente.",
    "description": "Movimento DW de referência"
   }
  ],
  "dw": {
   "pv": 3,
   "armadura": 0,
   "dano": "d6",
   "minimo_dano": 1,
   "alcances": [
    "corpo_a_corpo"
   ],
   "tags": [
    "horda",
    "pequeno",
    "corpo_a_corpo"
   ],
   "instinto": "Aderir à fonte de alimento.",
   "movimentos": [
    "Aderir a um membro exposto.",
    "Cobrir uma superfície de muco escorregadio.",
    "Dispersar-se e voltar em outro ponto da corrente."
   ],
   "qualidades": [
    "Respiração aquática",
    "Olho retrátil",
    "Adesão temporária"
   ],
   "decisoes": {
    "organizacao": "horda",
    "porte": "pequeno",
    "defesa": "carne",
    "destaques": [
     "adaptacao"
    ],
    "tracos": [],
    "ataque": {
     "nome": "Mordida de adesão",
     "opcoes": []
    }
   }
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Pequeno",
   "tipo": "aberração",
   "alinhamento": "a definir pelo mestre",
   "ca": 12,
   "pv": 27,
   "dados_vida": "6d6+6",
   "deslocamento": "0 m, natação 9 m",
   "atributos": {
    "FOR": 8,
    "DES": 14,
    "CON": 12,
    "INT": 2,
    "SAB": 12,
    "CAR": 4
   },
   "proficiencia": 2,
   "nd_provisorio": 0.25,
   "xp": 50,
   "pericias": "Furtividade +4",
   "sentidos": "percepção às cegas 6 m, Percepção passiva 11",
   "idiomas": "—",
   "tracos": [
    "Respiração aquática. Só respira debaixo d’água.",
    "Aderência. Pode permanecer em uma superfície submersa compatível sem gastar movimento. Não ganha aderência automática a criaturas."
   ],
   "acoes": [
    "Mordida de adesão. Ataque corpo a corpo com arma: +4 para atingir, alcance 1,5 m, um alvo. Acerto: 5 (1d6 + 2) de dano perfurante. Pode agarrar um alvo Médio ou menor (CD 12 para escapar); enquanto o agarrão durar, não pode atacar outro alvo. Não fica impedido."
   ],
   "acoes_lendarias": [],
   "estimativa_nd": {
    "defensivo": "1/8",
    "ofensivo": "1/4",
    "dano_por_rodada": 5,
    "limite": "ND arredondado para cima por agarrão e risco de grupo."
   },
   "nd": 0.25
  },
  "source": "data/propostas/bestiario-horrores-abismo-mar-sangue-ciclo132.json"
 },
 {
  "id": "bestiario:cxxxii:oficiante-mare-cega",
  "name": "Oficiante da Maré Cega",
  "type": "abissal_marinho",
  "status": "proposta — não canônica",
  "region": "Mar de Sangue",
  "appearance": "Abissal marinho com véu de membranas e anéis ritualísticos, armado com um tridente de pontas curvas. Os adornos evocam olhos fechados e correntes descendentes.",
  "ecology": "Perfil de combatente cultual das profundezas, não uma nova espécie. Atua em incursões ou defesa ritual quando o mestre escolher; não presume que todos os Abissais tenham a mesma função ou que sejam demônios.",
  "role": "elite",
  "instinct": "Conduzir prisioneiros ao objetivo de sua incursão.",
  "moves": [
   {
    "name": "Ordenar que companheiros separem e cerquem um alvo.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Arrastar uma vítima em direção à água mais profunda.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Invocar uma perturbação sombria que dificulta a visão.",
    "description": "Movimento DW de referência"
   }
  ],
  "dw": {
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
    "magico",
    "inteligente",
    "corpo_a_corpo"
   ],
   "instinto": "Conduzir prisioneiros ao objetivo de sua incursão.",
   "movimentos": [
    "Ordenar que companheiros separem e cerquem um alvo.",
    "Arrastar uma vítima em direção à água mais profunda.",
    "Invocar uma perturbação sombria que dificulta a visão."
   ],
   "qualidades": [
    "Anfíbio como hipótese do perfil",
    "Autoridade ritual local",
    "Magia de turbidez"
   ],
   "decisoes": {
    "organizacao": "grupo",
    "porte": "medio",
    "defesa": "escamas",
    "destaques": [
     "magia",
     "adaptacao"
    ],
    "tracos": [
     "inteligente"
    ],
    "ataque": {
     "nome": "Tridente da maré",
     "opcoes": []
    }
   }
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Médio",
   "tipo": "humanoide (abissal marinho)",
   "alinhamento": "a definir pelo mestre",
   "ca": 14,
   "pv": 97,
   "dados_vida": "15d8+30",
   "deslocamento": "9 m, natação 9 m",
   "atributos": {
    "FOR": 16,
    "DES": 12,
    "CON": 14,
    "INT": 12,
    "SAB": 14,
    "CAR": 10
   },
   "proficiencia": 2,
   "nd_provisorio": 3,
   "xp": 700,
   "pericias": "Atletismo +5, Religião +3, Percepção +4",
   "sentidos": "visão no escuro 18 m, Percepção passiva 14",
   "idiomas": "Comum, idioma marinho (candidato)",
   "tracos": [
    "Anfíbio. Pode respirar ar e água (capacidade deste perfil candidato, não regra para todo o povo)."
   ],
   "acoes": [
    "Ataques múltiplos. Realiza dois ataques de Tridente.",
    "Tridente. Ataque corpo a corpo com arma: +5 para atingir, alcance 1,5 m, um alvo. Acerto: 12 (2d8 + 3) de dano perfurante.",
    "Véu de turbidez (recarga 5–6). Cria uma esfera de água turva de raio 3 m centrada num ponto submerso a até 9 m. A área fica fortemente obscurecida até o início do próximo turno do oficiante. Não causa dano, substitui os ataques múltiplos e não afeta regiões fora d’água."
   ],
   "acoes_lendarias": [],
   "estimativa_nd": {
    "defensivo": "2",
    "ofensivo": "3",
    "dano_por_rodada": 24,
    "limite": "ND arredondado para 3; visibilidade pode alterar dificuldade. Idioma é descrição provisória, não idioma canônico."
   },
   "nd": 3
  },
  "source": "data/propostas/bestiario-horrores-abismo-mar-sangue-ciclo132.json"
 },
 {
  "id": "bestiario:cxxxii:leviata-olhos-emprestados",
  "name": "Leviatã dos Olhos Emprestados",
  "type": "mar",
  "status": "proposta — não canônica",
  "region": "Mar de Sangue profundo",
  "appearance": "Uma massa colossal de cartilagem alongada, com nadadeiras semelhantes a mantos e dezenas de olhos de tamanhos diferentes em membranas externas. Quando se contrai, os olhos desaparecem sob uma pele escura.",
  "ecology": "Predador sobrenatural candidato, que persegue grandes presas e reage à luminosidade. A hipótese de olhos externos é estética e funcional, não implica roubo de almas ou relação comprovada com Daegon.",
  "role": "boss",
  "instinct": "Isolar e consumir a presa que se destaca.",
  "moves": [
   {
    "name": "Fazer os olhos externos se voltarem para uma única presa, anunciando a investida.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Atravessar a formação e separar os aventureiros pela massa do corpo.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Cerrar as membranas, desaparecer na turbidez e ressurgir de outro lado.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Concentrar um olhar sobrenatural que ameaça desorientar quem o encara.",
    "description": "Movimento DW de referência"
   }
  ],
  "dw": {
   "pv": 20,
   "armadura": 2,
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
   "instinto": "Isolar e consumir a presa que se destaca.",
   "movimentos": [
    "Fazer os olhos externos se voltarem para uma única presa, anunciando a investida.",
    "Atravessar a formação e separar os aventureiros pela massa do corpo.",
    "Cerrar as membranas, desaparecer na turbidez e ressurgir de outro lado.",
    "Concentrar um olhar sobrenatural que ameaça desorientar quem o encara."
   ],
   "qualidades": [
    "Corpo colossal",
    "Respiração aquática",
    "Olhos distribuídos"
   ],
   "decisoes": {
    "organizacao": "solitario",
    "porte": "enorme",
    "defesa": "escamas",
    "destaques": [
     "forca",
     "adaptacao",
     "magia"
    ],
    "tracos": [
     "terrivel"
    ],
    "ataque": {
     "nome": "Mandíbulas profundas",
     "opcoes": []
    }
   }
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Enorme",
   "tipo": "aberração",
   "alinhamento": "a definir pelo mestre",
   "ca": 16,
   "pv": 172,
   "dados_vida": "15d12+75",
   "deslocamento": "0 m, natação 15 m",
   "atributos": {
    "FOR": 20,
    "DES": 14,
    "CON": 20,
    "INT": 6,
    "SAB": 16,
    "CAR": 10
   },
   "proficiencia": 3,
   "nd_provisorio": 7,
   "xp": 2900,
   "pericias": "Percepção +6",
   "sentidos": "percepção às cegas 9 m, visão no escuro 36 m, Percepção passiva 16",
   "idiomas": "—",
   "tracos": [
    "Respiração aquática. Só respira debaixo d’água.",
    "Passagem de massa. Pode atravessar o espaço de criaturas Grandes ou menores como terreno difícil, sem terminar seu movimento nele. Não causa dano automático."
   ],
   "acoes": [
    "Ataques múltiplos. Realiza dois ataques de Mordida.",
    "Mordida. Ataque corpo a corpo com arma: +8 para atingir, alcance 3 m, um alvo. Acerto: 16 (2d10 + 5) de dano perfurante.",
    "Olhar disperso (recarga 5–6). Uma criatura a até 9 m que possa ver os olhos faz resistência de Sabedoria CD 14. Em falha, não pode realizar reações e tem desvantagem no próximo ataque que fizer antes do fim de seu próximo turno. Substitui os ataques múltiplos.",
    "Cauda. Ataque corpo a corpo com arma: +8 para atingir, alcance 4,5 m, um alvo. Acerto: 14 (2d8 + 5) de dano contundente."
   ],
   "acoes_lendarias": [
    "Possui 2 ações lendárias por rodada, recuperadas no início do próprio turno. Uma opção por vez no fim do turno de outra criatura; não as usa incapacitado.",
    "Deslizar (1 ação). Move-se até metade do deslocamento de natação, sujeito a ataques de oportunidade.",
    "Cauda (2 ações). Realiza um ataque de Cauda."
   ],
   "estimativa_nd": {
    "defensivo": "7",
    "ofensivo": "7",
    "dano_por_rodada": 46,
    "limite": "Inclui uma cauda lendária por rodada. Ambiente aquático e controle não quantificados; sem resistência lendária."
   },
   "nd": 7
  },
  "source": "data/propostas/bestiario-horrores-abismo-mar-sangue-ciclo132.json"
 }
];
