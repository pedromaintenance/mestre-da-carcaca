# Mestre da Carcaça v0.3.0 — A Legião e o Preço do Poder

## Por que o balanceamento mudou
O necromante recebia 10 em atributos mesmo com zero XP do Avatar Upgrade; o comando somava os ataques dos servos duas vezes. Capturar um monstro avançado removia o desafio. Agora a progressão de campanha é fixa, independente do nível local, e a evolução pessoal vem do Avatar Upgrade.

- Atributo pessoal: 1 + piso(XP / XP por nível do Avatar Upgrade). Itens acrescentam bônus; XP necromântico não soma atributos. Treinamento de servo aumenta atributos por piso(sqrt(XP/180)).
- Guardiões: vida = (34 + 2,35 × ameaça) × 1,48^patamar; ataque = (5 + 0,25 × ameaça) × 1,39^patamar; arredondados. Inimigos comuns têm bases menores. A campanha começa no patamar 0.
- O vínculo de combate é contínuo, função de CAR, SAB e ameaça do servo. Não impede reanimar nem usar o servo como trabalhador. Comandar aplica o golpe de cada servo uma vez; ataque pessoal não soma passivamente dano de toda a equipe.
- Eventos sociais têm teto dependente do CAR efetivo do próprio necromante. Probabilidade usa razão quadrática; apoio de servos não substitui carisma. Expedições arriscadas também consideram vínculo, atributo e desgaste.
- Cada personagem tem PV e essência persistentes; gastos geram déficit salvo no mesmo snapshot. Cura custa 0,45 ouro/PV faltante arredondado para cima; essência, 4 ouro/ponto. Defesa não regenera magia. A cripta concede recuperação emergencial mínima após 8h se o herói estiver incapacitado sem ouro suficiente.

## Curva — amostra de guardiões
| Região | Patamar interno | PV | Ataque |
| --- | ---: | ---: | ---: |
| Grama-Cortada | 0 | 43 | 6 |
| Vandar | 1 | 71 | 9 |
| Thargrid | 6 | 604 | 54 |
| Mar de Sangue | 7 | 894 | 75 |
| Templo do Crepúsculo | 8 | 1161 | 94 |
| Boca do Abismo | 9 | 1959 | 145 |

Teste determinístico isolado, RNG 0,5, três servos (golem, draco e espectro) com 638 XP, sem equipamento, herói com atributos iguais, escolhido a cada turno o maior dano bruto estimado entre ataque/comando/feitiço. Não é uma estimativa estatística de vitória nem substitui playtest.
- Atributos 1: vence Grama-Cortada, perde Vandar e os quatro guardiões tardios.
- Atributos 5: vence Grama-Cortada e Vandar, perde os quatro tardios.
- Atributos 100: vence até os três guardiões tardios da amostra, perde Abismo.
- Atributos 250: vence toda a amostra.
- Evento inicial “Depois do jantar”, abordagem social de ajuda voluntária: atributos 1, CAR 1, 2% de chance; demais atributos 1, CAR 10, 57,8%.

## Território e economia
50 assentamentos, com 6 recursos de cofre (ouro, madeira, pedra, ferro, ervas, cristal). Abrir Mundo → Locais ou o botão Assentamento no local explorado. Cada assalto usa uma expedição, chance anunciada, desgaste e temporizador. Vitória conquista o local e transfere metade do estoque. Colete o restante quando quiser.
- Guarnição: 2 vagas iniciais + 2 por nível de fortificação, 10 níveis. Trabalhadores não têm limite global, só disponibilidade, capacidade do cofre e produtividade. Um servo não pode trabalhar e lutar ao mesmo tempo.
- Produção: por hora, material regional e ouro, conforme os atributos e PV dos trabalhadores; até 72h de produção acumulada. O cofre é finito. Incursão a cada 12h: defesa é comparada com força do ataque. Derrota subtrai 45% do saldo local, sem confiscar a carteira central nem apagar o assentamento. Defensores sofrem desgaste nos dois resultados. Retornos após ausência resolvem uma incursão, não dezenas em cascata.
- Missões simultâneas sem limite de comando ou vagas globais (até 100 verificadas em teste); cada missão/esquadrão permanece de tamanho tático limitado a 3–5, conforme cripta. Há um teto técnico de 1.000 servos no snapshot; o servidor continua limitado a 390.000 caracteres.
- 35 humanoides (humanos, hobbits, goblins, elfos, orcs e anões). Onde coexistem fauna e humanoides, 60% dos encontros de criatura são adversários humanoides. Reanimação segue custando 1 diamante. Tarefas simples: carregar, colher ervas, separar lenha, buscar pedras.
- 15 equipamentos, vagas arma/armadura/talismã; itens reais em inventário, transferíveis entre herói e servos. Projetos avançados dependem de acesso regional e materiais. Não há clonagem por equipar.

## Migração, offline e segurança
Sem mudança no schema de backend, planilha ou implantação. Novas propriedades são adicionadas a snapshots antigos, preservando recursos, servos, equipe fixa, conquistas antigas e acesso adquirido. Antigos ferimentos não existiam fora de batalhas; todos começam a nova versão sem déficit, exceto combate ativo migrado proporcionalmente. A instalação PWA inclui os dois novos módulos. A resolução de tempo usa o relógio sincronizado do jogo, sem servidor rodando constantemente; não é um sistema competitivo anti-tamper. Progresso remoto depende de salvar e confirmação Nuvem ✓.

## Próximo ciclo
Playtest de um save novo e de um save veterano: medir ouro líquido por encontro, tempo até o primeiro servo e primeiro assentamento, custo de manutenção, uso de materiais, relação de poder com atributos reais. Ajustar curva com dados, não com escalonamento automático pelo nível. Próximas mecânicas: ataques com opções táticas, tipos de guarnição e produção, lotação em massa, abastecimento, especialização de armas, missões cooperativas.
