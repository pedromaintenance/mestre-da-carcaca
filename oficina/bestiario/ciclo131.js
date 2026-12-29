export default [
 {
  "id": "bestiario:cxxxi:medusa-ancoras-mudadas",
  "name": "Medusa das Âncoras Mudadas",
  "type": "criatura",
  "status": "proposta — não canônica",
  "region": "Mar de Sangue",
  "appearance": "Campânula translúcida da cor de vinho diluído, com franjas que lembram cabos de navio; dentro dela, pequenas placas de ferrugem orbitam uma luz pálida.",
  "ecology": "Predadora oportunista de pequenos animais junto a ferragens submersas. Filamentos se prendem a superfícies e recolhem partículas metálicas; a criatura pode abandonar um ponto de caça quando a corrente muda.",
  "instinct": "Imobilizar presas e defender seu ponto de alimentação.",
  "moves": [
   {
    "name": "Envolver um membro e arrastar a presa para longe do grupo.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Soltar os filamentos e deixar uma passagem emaranhada.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Confundir o mergulhador com uma ondulação de tentáculos vindos de outra direção.",
    "description": "Movimento DW de referência"
   }
  ],
  "dw": {
   "instinto": "Imobilizar presas e defender seu ponto de alimentação.",
   "movimentos": [
    "Envolver um membro e arrastar a presa para longe do grupo.",
    "Soltar os filamentos e deixar uma passagem emaranhada.",
    "Confundir o mergulhador com uma ondulação de tentáculos vindos de outra direção."
   ],
   "qualidades": [
    "Corpo gelatinoso",
    "Filamentos aderentes",
    "Percepção de vibrações"
   ],
   "decisoes": {
    "organizacao": "grupo",
    "porte": "grande",
    "defesa": "carne",
    "destaques": [
     "adaptacao",
     "magia"
    ],
    "tracos": [
     "ardiloso"
    ],
    "ataque": {
     "nome": "Tentáculos de arrasto",
     "opcoes": []
    }
   },
   "pv": 10,
   "armadura": 0,
   "dano": "d6+1",
   "minimo_dano": 1,
   "alcances": [
    "corpo_a_corpo",
    "alcance"
   ],
   "tags": [
    "grupo",
    "grande",
    "magico",
    "ardiloso",
    "corpo_a_corpo",
    "alcance"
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
   "deslocamento": "0 m, natação 9 m",
   "atributos": {
    "FOR": 16,
    "DES": 14,
    "CON": 16,
    "INT": 3,
    "SAB": 12,
    "CAR": 5
   },
   "nd_provisorio": 2,
   "xp": 450,
   "proficiencia": 2,
   "pericias": "Percepção +3",
   "sentidos": "percepção às cegas 9 m, Percepção passiva 13",
   "idiomas": "—",
   "tracos": [
    "Respiração aquática. A medusa só respira debaixo d’água.",
    "Filamentos sensoriais. Enquanto estiver submersa, percebe a posição de criaturas em contato com seus tentáculos dentro do alcance de sua percepção às cegas."
   ],
   "acoes": [
    "Ataques múltiplos. Realiza dois ataques de Tentáculo.",
    "Tentáculo. Ataque corpo a corpo com arma: +5 para atingir, alcance 3 m, uma criatura. Acerto: 10 (2d6 + 3) de dano elétrico. Uma vez por turno, a medusa pode agarrar um alvo Grande ou menor atingido (CD 13 para escapar). Enquanto o agarrão durar, ela não pode agarrar outro alvo; o alvo pode ser solto sem ação."
   ],
   "estimativa_nd": {
    "dano_por_rodada": 20,
    "defensivo": "1",
    "ofensivo": "2 → 3 (+5 contra +3)",
    "limite": "Agarrão sem restrição adicional; controlar alvo pode elevar dificuldade."
   },
   "nd": 2
  },
  "source": "data/propostas/bestiario-predadores-e-assombros-ciclo131.json"
 },
 {
  "id": "bestiario:cxxxi:manta-costuras-rubras",
  "name": "Manta das Costuras Rubras",
  "type": "criatura",
  "status": "proposta — não canônica",
  "region": "Mar de Sangue",
  "appearance": "Manta colossal com bordas recortadas, linhas rubras que parecem costuras e boca ventral cercada por placas flexíveis.",
  "ecology": "Filtradora que captura presas oportunistas. Percorre massas de água abertas; a força de seu corpo é perigosa principalmente quando acuada ou quando protege a própria passagem.",
  "instinct": "Manter livre seu espaço de natação.",
  "moves": [
   {
    "name": "Bater as nadadeiras e separar o grupo pela turbulência.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Virar de lado e atravessar um espaço aparentemente estreito.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Investir contra quem a cerca e deixar uma abertura para fuga.",
    "description": "Movimento DW de referência"
   }
  ],
  "dw": {
   "instinto": "Manter livre seu espaço de natação.",
   "movimentos": [
    "Bater as nadadeiras e separar o grupo pela turbulência.",
    "Virar de lado e atravessar um espaço aparentemente estreito.",
    "Investir contra quem a cerca e deixar uma abertura para fuga."
   ],
   "qualidades": [
    "Corpo cartilaginoso enorme",
    "Movimento subaquático",
    "Deslocamento de água"
   ],
   "decisoes": {
    "organizacao": "solitario",
    "porte": "enorme",
    "defesa": "couro",
    "destaques": [
     "forca",
     "adaptacao"
    ],
    "tracos": [],
    "ataque": {
     "nome": "Asas de cartilagem",
     "opcoes": []
    }
   },
   "pv": 20,
   "armadura": 1,
   "dano": "d10+5",
   "minimo_dano": 1,
   "alcances": [
    "alcance"
   ],
   "tags": [
    "solitario",
    "enorme",
    "impetuoso",
    "alcance"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Enorme",
   "tipo": "monstruosidade",
   "alinhamento": "sem alinhamento",
   "ca": 14,
   "pv": 114,
   "dados_vida": "12d12+36",
   "deslocamento": "0 m, natação 15 m",
   "atributos": {
    "FOR": 19,
    "DES": 14,
    "CON": 16,
    "INT": 3,
    "SAB": 14,
    "CAR": 6
   },
   "nd_provisorio": 4,
   "xp": 1100,
   "proficiencia": 2,
   "pericias": "Percepção +4",
   "sentidos": "visão no escuro 18 m, Percepção passiva 14",
   "idiomas": "—",
   "tracos": [
    "Respiração aquática. A manta só respira debaixo d’água.",
    "Nadadora de mar aberto. A manta pode mover-se através do espaço de criaturas de tamanho Grande ou menor como terreno difícil, sem terminar seu movimento ali."
   ],
   "acoes": [
    "Ataques múltiplos. Realiza dois ataques de Nadadeira.",
    "Nadadeira. Ataque corpo a corpo com arma: +6 para atingir, alcance 3 m, um alvo. Acerto: 15 (2d10 + 4) de dano contundente.",
    "Onda de afastamento (recarga 5–6). Em vez dos ataques múltiplos, cada criatura à escolha da manta em um raio de 3 m deve passar em teste de resistência de Força CD 14 ou ser empurrada até 3 m para longe dela; nenhum dano."
   ],
   "estimativa_nd": {
    "dano_por_rodada": 30,
    "defensivo": "3",
    "ofensivo": "4",
    "limite": "Deslocamento em área sem dano; ND não contempla integralmente perigo do ambiente submerso."
   },
   "nd": 4
  },
  "source": "data/propostas/bestiario-predadores-e-assombros-ciclo131.json"
 },
 {
  "id": "bestiario:cxxxi:gargula-calica-solta",
  "name": "Gárgula de Caliça Solta",
  "type": "criatura",
  "status": "proposta — não canônica",
  "region": "Shadar",
  "appearance": "Escultura inacabada, feita de rostos erodidos, fragmentos de capitel e argamassa. Uma asa parece recém-esculpida; a outra é apenas um arco de pedra.",
  "ecology": "Animada por magia residual candidata, procura superfícies estáveis para repousar e incorpora caliça solta. Não é servidora automática da Corte.",
  "instinct": "Encontrar um apoio que não desmorone sob seu peso.",
  "moves": [
   {
    "name": "Confundir-se com uma escultura e despertar quando o apoio é removido.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Arrancar-se da parede e bloquear uma passagem com o próprio corpo.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Lançar fragmentos de revestimento e procurar outro pouso.",
    "description": "Movimento DW de referência"
   }
  ],
  "dw": {
   "instinto": "Encontrar um apoio que não desmorone sob seu peso.",
   "movimentos": [
    "Confundir-se com uma escultura e despertar quando o apoio é removido.",
    "Arrancar-se da parede e bloquear uma passagem com o próprio corpo.",
    "Lançar fragmentos de revestimento e procurar outro pouso."
   ],
   "qualidades": [
    "Corpo mineral",
    "Imobilidade escultórica",
    "Asas incompletas"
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
     "nome": "Garras de cantaria",
     "opcoes": []
    }
   },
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
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Médio",
   "tipo": "constructo",
   "alinhamento": "sem alinhamento",
   "ca": 15,
   "pv": 90,
   "dados_vida": "12d8+36",
   "deslocamento": "9 m, escalada 6 m",
   "atributos": {
    "FOR": 15,
    "DES": 10,
    "CON": 16,
    "INT": 5,
    "SAB": 12,
    "CAR": 6
   },
   "nd_provisorio": 3,
   "xp": 700,
   "proficiencia": 2,
   "pericias": "Furtividade +2",
   "sentidos": "visão no escuro 18 m, Percepção passiva 11",
   "idiomas": "—",
   "tracos": [
    "Aparência falsa. Enquanto imóvel, é indistinguível de uma escultura comum de pedra incompleta.",
    "Natureza de constructo. Não precisa respirar, comer, beber ou dormir.",
    "Imunidades a condições: envenenado."
   ],
   "acoes": [
    "Ataques múltiplos. Realiza dois ataques de Garra.",
    "Garra. Ataque corpo a corpo com arma: +4 para atingir, alcance 1,5 m, um alvo. Acerto: 11 (2d8 + 2) de dano cortante."
   ],
   "estimativa_nd": {
    "dano_por_rodada": 22,
    "defensivo": "2 → 3 (CA 15 contra 13)",
    "ofensivo": "3",
    "limite": "Aparência falsa e imunidade a uma condição não receberam ajuste numérico adicional."
   },
   "nd": 3
  },
  "source": "data/propostas/bestiario-predadores-e-assombros-ciclo131.json"
 },
 {
  "id": "bestiario:cxxxi:urubu-segundo-sol",
  "name": "Urubu do Segundo Sol",
  "type": "criatura",
  "status": "proposta — não canônica",
  "region": "Caatinga",
  "appearance": "Ave necrófaga de plumagem negra e cabeça alaranjada. As penas do pescoço formam um disco que parece um segundo sol quando visto de longe.",
  "ecology": "Alimenta-se de carcaças e pequenos animais debilitados; seus halos ilusórios confundem distâncias e tornam difícil encontrar a origem de uma sombra.",
  "instinct": "Defender uma fonte de alimento sem arriscar a própria vida.",
  "moves": [
   {
    "name": "Projetar uma miragem de claridade e ocultar a verdadeira direção do voo.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Picar uma presa distraída e ganhar distância.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Reunir outras aves diante de uma carcaça disputada.",
    "description": "Movimento DW de referência"
   }
  ],
  "dw": {
   "instinto": "Defender uma fonte de alimento sem arriscar a própria vida.",
   "movimentos": [
    "Projetar uma miragem de claridade e ocultar a verdadeira direção do voo.",
    "Picar uma presa distraída e ganhar distância.",
    "Reunir outras aves diante de uma carcaça disputada."
   ],
   "qualidades": [
    "Halo ilusório",
    "Voo em círculos",
    "Necrofagia"
   ],
   "decisoes": {
    "organizacao": "grupo",
    "porte": "pequeno",
    "defesa": "carne",
    "destaques": [
     "magia",
     "trapaça"
    ],
    "tracos": [
     "ardiloso"
    ],
    "ataque": {
     "nome": "Bico abrasador",
     "opcoes": []
    }
   },
   "pv": 6,
   "armadura": 0,
   "dano": "d6",
   "minimo_dano": 1,
   "alcances": [
    "corpo_a_corpo"
   ],
   "tags": [
    "grupo",
    "pequeno",
    "magico",
    "furtivo",
    "ardiloso",
    "corpo_a_corpo"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Pequeno",
   "tipo": "monstruosidade",
   "alinhamento": "sem alinhamento",
   "ca": 13,
   "pv": 45,
   "dados_vida": "10d6+10",
   "deslocamento": "3 m, voo 15 m",
   "atributos": {
    "FOR": 8,
    "DES": 16,
    "CON": 12,
    "INT": 4,
    "SAB": 14,
    "CAR": 6
   },
   "nd_provisorio": 1,
   "xp": 200,
   "proficiencia": 2,
   "pericias": "Percepção +4",
   "sentidos": "Percepção passiva 14",
   "idiomas": "—",
   "tracos": [
    "Halo enganoso. Enquanto em voo, a ave pode emitir um brilho ilusório em um espaço desocupado a até 9 m dela. Trata-se apenas de imagem; uma criatura que use sua ação para examiná-la e passe em Inteligência (Investigação) CD 12 identifica a ilusão. O brilho termina quando a ave pousa ou fica incapacitada.",
    "Visão aguçada. Tem vantagem em testes de Sabedoria (Percepção) baseados na visão."
   ],
   "acoes": [
    "Bico abrasador. Ataque corpo a corpo com arma: +5 para atingir, alcance 1,5 m, um alvo. Acerto: 10 (2d6 + 3) de dano, sendo 6 (1d6 + 3) perfurante e 3 (1d6) de fogo (média total 10 antes de arredondamentos separados; role ambos os dados)."
   ],
   "estimativa_nd": {
    "dano_por_rodada": 10,
    "defensivo": "1/4",
    "ofensivo": "1 → 2 (+5 contra +3)",
    "limite": "Ilusão não impõe cegueira nem vantagem automática."
   },
   "nd": 1
  },
  "source": "data/propostas/bestiario-predadores-e-assombros-ciclo131.json"
 },
 {
  "id": "bestiario:cxxxi:carrilhao-vertebras",
  "name": "Carrilhão de Vértebras",
  "type": "criatura",
  "status": "proposta — não canônica",
  "region": "Ironwood",
  "appearance": "Um conjunto de aros de ossos animais, madeira seca e fibras vegetais que se move como um artrópode suspenso. Cada aro produz uma nota diferente quando se dobra.",
  "ecology": "Constructo candidato de origem desconhecida. Procura restos minerais e madeira morta para substituir partes desgastadas; não se alimenta de pessoas e não requer um criador identificado.",
  "instinct": "Proteger os aros que sustentam sua forma.",
  "moves": [
   {
    "name": "Dobrar os anéis e golpear em arco, abrindo uma lacuna em sua defesa.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Pendurar-se acima de uma passagem e tocar uma nota que denuncia a aproximação.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Desmontar parte do corpo para escapar por entre os ramos.",
    "description": "Movimento DW de referência"
   }
  ],
  "dw": {
   "instinto": "Proteger os aros que sustentam sua forma.",
   "movimentos": [
    "Dobrar os anéis e golpear em arco, abrindo uma lacuna em sua defesa.",
    "Pendurar-se acima de uma passagem e tocar uma nota que denuncia a aproximação.",
    "Desmontar parte do corpo para escapar por entre os ramos."
   ],
   "qualidades": [
    "Corpo articulado não biológico",
    "Ressonância perturbadora",
    "Aros suspensos"
   ],
   "decisoes": {
    "organizacao": "solitario",
    "porte": "grande",
    "defesa": "osso",
    "destaques": [
     "magia",
     "forca"
    ],
    "tracos": [
     "nao_biologico",
     "terrivel"
    ],
    "ataque": {
     "nome": "Arco de ossos",
     "opcoes": []
    }
   },
   "pv": 20,
   "armadura": 3,
   "dano": "d10+3",
   "minimo_dano": 1,
   "alcances": [
    "corpo_a_corpo",
    "alcance"
   ],
   "tags": [
    "solitario",
    "grande",
    "magico",
    "impetuoso",
    "aterrador",
    "corpo_a_corpo",
    "alcance"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Grande",
   "tipo": "constructo",
   "alinhamento": "sem alinhamento",
   "ca": 15,
   "pv": 136,
   "dados_vida": "16d10+48",
   "deslocamento": "9 m, escalada 9 m",
   "atributos": {
    "FOR": 18,
    "DES": 12,
    "CON": 16,
    "INT": 6,
    "SAB": 13,
    "CAR": 7
   },
   "nd_provisorio": 5,
   "xp": 1800,
   "proficiencia": 3,
   "pericias": "Percepção +4",
   "sentidos": "percepção às cegas 9 m, Percepção passiva 14",
   "idiomas": "—",
   "tracos": [
    "Natureza de constructo. Não precisa respirar, comer, beber ou dormir.",
    "Aros ressonantes. Uma criatura pode reconhecer a aproximação do Carrilhão pelo som, se tiver capacidade de ouvi-lo; nenhum efeito automático de medo.",
    "Imunidades a condições: envenenado."
   ],
   "acoes": [
    "Ataques múltiplos. Realiza dois ataques de Arco de ossos.",
    "Arco de ossos. Ataque corpo a corpo com arma: +7 para atingir, alcance 3 m, um alvo. Acerto: 17 (2d12 + 4) de dano contundente.",
    "Dissonância (recarga 5–6). Em vez dos ataques múltiplos, criaturas à escolha do Carrilhão em um raio de 3 m que possam ouvi-lo devem passar em teste de resistência de Sabedoria CD 12 ou ficar amedrontadas até o fim do próximo turno do Carrilhão."
   ],
   "estimativa_nd": {
    "dano_por_rodada": 34,
    "defensivo": "5",
    "ofensivo": "5",
    "limite": "Medo substitui dano; a ação pode ser mais forte em certos terrenos."
   },
   "nd": 5
  },
  "source": "data/propostas/bestiario-predadores-e-assombros-ciclo131.json"
 },
 {
  "id": "bestiario:cxxxi:lampreia-sino-vazio",
  "name": "Lampreia do Sino Vazio",
  "type": "criatura",
  "status": "proposta — não canônica",
  "region": "Foz do Rio Ancestral",
  "appearance": "Peixe alongado de pele cinzenta com boca anelar e bolsas laterais que vibram como sinos cobertos de pano.",
  "ecology": "Predadora de pequenos animais e consumidora oportunista de restos orgânicos; usa vibrações para reconhecer obstáculos em água turva.",
  "instinct": "Fixar-se ao alimento e escapar quando perturbada.",
  "moves": [
   {
    "name": "Aderir a uma presa e puxá-la para junto do fundo.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Emitir um toque abafado que confunde a percepção de distância.",
    "description": "Movimento DW de referência"
   },
   {
    "name": "Soltar-se e desaparecer entre sedimentos.",
    "description": "Movimento DW de referência"
   }
  ],
  "dw": {
   "instinto": "Fixar-se ao alimento e escapar quando perturbada.",
   "movimentos": [
    "Aderir a uma presa e puxá-la para junto do fundo.",
    "Emitir um toque abafado que confunde a percepção de distância.",
    "Soltar-se e desaparecer entre sedimentos."
   ],
   "qualidades": [
    "Boca circular",
    "Natação em água turva",
    "Vibração abafada"
   ],
   "decisoes": {
    "organizacao": "grupo",
    "porte": "pequeno",
    "defesa": "couro",
    "destaques": [
     "adaptacao",
     "magia"
    ],
    "tracos": [
     "ardiloso"
    ],
    "ataque": {
     "nome": "Mordida circular",
     "opcoes": []
    }
   },
   "pv": 6,
   "armadura": 1,
   "dano": "d6",
   "minimo_dano": 1,
   "alcances": [
    "corpo_a_corpo"
   ],
   "tags": [
    "grupo",
    "pequeno",
    "magico",
    "ardiloso",
    "corpo_a_corpo"
   ]
  },
  "dnd": {
   "edicao": "2014",
   "tamanho": "Pequeno",
   "tipo": "monstruosidade",
   "alinhamento": "sem alinhamento",
   "ca": 13,
   "pv": 33,
   "dados_vida": "6d6+12",
   "deslocamento": "0 m, natação 9 m",
   "atributos": {
    "FOR": 10,
    "DES": 14,
    "CON": 14,
    "INT": 2,
    "SAB": 12,
    "CAR": 4
   },
   "nd_provisorio": 0.5,
   "xp": 100,
   "proficiencia": 2,
   "pericias": "Percepção +3",
   "sentidos": "percepção às cegas 6 m, Percepção passiva 13",
   "idiomas": "—",
   "tracos": [
    "Respiração aquática. Só respira debaixo d’água.",
    "Percepção vibratória. Não usa sua percepção às cegas fora d’água."
   ],
   "acoes": [
    "Mordida circular. Ataque corpo a corpo com arma: +4 para atingir, alcance 1,5 m, um alvo. Acerto: 9 (2d6 + 2) de dano perfurante. O alvo Médio ou menor fica agarrado (CD 12 para escapar). A lampreia só pode agarrar uma criatura e não pode morder outro alvo enquanto o agarrão durar."
   ],
   "estimativa_nd": {
    "dano_por_rodada": 9,
    "defensivo": "1/8",
    "ofensivo": "1",
    "limite": "Agarrão é controle leve; em água profunda pode aumentar o perigo."
   },
   "nd": 0.5
  },
  "source": "data/propostas/bestiario-predadores-e-assombros-ciclo131.json"
 }
];
