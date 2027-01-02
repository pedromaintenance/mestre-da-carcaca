# Mestre da Carcaça — Game Design Document
Baseline v0.8.4 · revisão aberta até aprovação explícita do proprietário.

Este documento separa decisões expressas pelo proprietário (D), comportamento documentado da baseline (B) e propostas de design sujeitas a avaliação (P). B não significa nova execução de testes. Fontes internas: [manual](MANUAL_V084.md), [mecânicas](MECANICAS_V084.md), [arquitetura](ARQUITETURA_V084.md), [roadmap](ROADMAP.md), [auditoria](AUDITORIA_V084.md). Em divergência sobre comportamento atual, consultar código e testes.

## 1. Identidade
RPG incremental de necromancia em um mundo de fantasia sombria. O jogador começa como necromante relativamente fraco, conquista poder pela reanimação, especialização e acumulação de uma legião. A experiência desejada é passar de sobrevivente a potência territorial sem transformar o jogo em trabalho administrativo.
D: crescimento acelerado, possibilidade de tornar-se muito poderoso, autonomia de assentamentos e milhares de personagens interagindo.
P: usar a expressão fantasia de poder emergente como síntese editorial, não como novo requisito de balanceamento.

## 2. Pilares e limites
| Pilar | Consequência para o design | Estado |
|---|---|---|
| Legião crescente | Captura e evolução são centrais; não impor teto de comando | D/B |
| Autonomia | Investir em melhorias e observar resultados; gestão detalhada opcional | D/B |
| Mundo vivo | Residentes e comunidades interagem sem exigir ação a cada encontro | D/B |
| Continuidade | Partida offline, relógio persistente, sincronização entre aparelhos | D/B |
| Mundo explorável | Preparar identidades e âncoras para mapas futuros | D/P |
| Interface compacta | Cards, rolagem, controles coletivos, bordas discretas | D |
| Lore | Monstros Carcaça como referência; fatos procedurais não são cânone | D/B |

## 3. Ciclos de jogo
Curto prazo (B): explorar → enfrentar criatura ou evento → obter recompensas e cadáveres → reanimar, curar, equipar → explorar novamente.
Médio prazo (B): selecionar equipe → despachar expedição → aguardar relógio → recolher → investir em treinamento, equipamento e rituais → ampliar capacidade.
Longo prazo (B): conquistar localidade/região → investir em infraestrutura → observar produção, defesa e sociedade → reinvestir ou expandir.
Social (B): conhecer comunidade → conversar → criar reputação → aceitar pedido ou contrato → resolver → observar consequência.
P: avaliar a experiência pela qualidade das decisões, não pela quantidade de cliques ou tempo obrigatório de tela. Não impor duração de sessão.

## 4. Progressão e balanceamento
D: necromante inicialmente fraco; captura deve permitir crescimento muito poderoso; curva desejada acelerada. Isso não significa que todas as fórmulas atuais sejam exponenciais.
B: nível do servo cresce com raiz quadrada do XP; fusão soma níveis; atributos do herói derivam do Avatar Upgrade; ofícios têm XP próprio. N1/N2 calibram contra referência mínima fixa, N3/N4 contra média e N5 contra maiores escores. Não confundir dificuldade adaptativa com punição universal ao crescimento.
P: preservar tarefas antigas que se tornam fáceis, desafios adequados à legião atual e oportunidades de especialização. Avaliar mudanças com cenários iniciante, intermediário e veterano; não aplicar teto arbitrário apenas para reduzir poder.
A economia deve manter conservação de recursos e recompensas únicas. Cura, desgaste, essência, tempo e disponibilidade são restrições distintas de um limite de comando.

## 5. Economia e sociedade
D: o proprietário rejeitou comprar/vender recursos individualmente como rotina divertida, mas pediu preservar infraestrutura. Oficinas e sistemas devem aparecer como melhorias adquiríveis com resultados observáveis.
B: cofres locais, tesouro central, refinados e provisões civis são separados. Autonomia utiliza recursos locais; gestão avançada continua disponível. A pausa impede novas decisões, não cancela ordens pagas.
B: população procedural tem identidade estável, encontros, memória, facções, reputação e pactos. Simulação avança com o jogo e tem limite offline; não é servidor continuamente ativo.
P: novas melhorias devem expor custo, efeito, estado e resultado agregado; detalhes ficam disponíveis sob demanda. Evitar transformar NPCs em meros multiplicadores econômicos: preservar relações e consequências civis.

## 6. Experiência de interface
D: priorizar cartões e botões, tipografia compacta, bordas de 2px e rolagem em vez de paginação. Formação fixa, seleção rápida de equipe, cura coletiva e recolha coletiva reduzem repetição.
P: hierarquia de informação em três níveis: decisão principal, resultado resumido, detalhes opcionais. Mostrar custo e risco antes de confirmar; apresentar resultado após ação. Não esconder falhas ou indisponibilidade. Testar em celular e desktop; não exigir precisão de mouse em telas pequenas.
A interface deve refletir o estado do motor, não manter uma segunda economia ou inventário independente.

## 7. Mundo, cânone e mapas
D: usar Monstros Carcaça como referência de lore, não Carcaça Lore. Não converter automaticamente eventos de partida, NPCs procedurais ou acordos em fatos canônicos.
B: exportação carcaca.population.v1 contém entidades e âncoras sem coordenadas. Não há importador de mapas ou deslocamento físico implementado.
P: RPG Map Maker fornece geometria, tiles, charsets e eventos; simulação fornece identidade, rotina e relações; adaptador futuro vincula IDs estáveis e resolve âncoras. Não presumir compatibilidade antes de inspecionar schema real. Renderizar apenas entidades relevantes ao mapa carregado, sem exigir que todos os habitantes estejam na tela.

## 8. Registro de decisões
| ID | Decisão | Motivação | Estado |
|---|---|---|---|
| GD01 | Remover orçamento de comando | Permitir expansão da legião | D/B |
| GD02 | Não limitar globalmente expedições a 20 | Permitir missões de eventos, domínios e assentamentos | D/B |
| GD03 | Manter infraestrutura de comércio e indústria, retirar obrigatoriedade de microgestão | Investir e observar é mais divertido para o proprietário | D/B |
| GD04 | Simular milhares de personagens | Base para mundo vivo e mapas futuros | D/B |
| GD05 | Offline-first e sincronização periódica | Continuidade entre sessões e dispositivos | D/B |
| GD06 | Monstros Carcaça como referência | Separar cânone e simulação | D |
| GD07 | Formação fixa e ações coletivas | Reduzir repetição operacional | D/B |
| GD08 | Preservar baseline durante revisão documental | Não introduzir regressões por documentação | D |
| GD09 | Aprovação explícita para encerrar revisão | Controle de qualidade pelo proprietário | D |

Decisões D são paráfrases de solicitações anteriores, não transcrições literais. Não atribuir ao proprietário propostas P.

## 9. Filtro para novas funcionalidades
P: antes de implementar, responder: qual decisão interessante acrescenta? Qual repetição elimina ou cria? Pode funcionar autonomamente? Que efeito tem sobre progressão inicial e veterana? Preserva recursos, saves e IDs? É compatível com offline e mobile? Usa lore validada? Como testar?
Se a proposta exigir microgestão obrigatória, limite artificial de comando ou reescrita incompatível de save, devolver para avaliação explícita em vez de implementar silenciosamente.

## 10. Escopo e critérios de revisão
Não são entregas desta baseline: mapas exploráveis integrados, demografia dinâmica, genealogia, diplomacia inter-regional completa ou cooperação real. Não prometer cronograma para esses sistemas.
D07 entrega referência de design; D08 completa auditoria de mecânicas. O GDD permanece sujeito a correções do proprietário. Nenhum teste novo foi executado neste ciclo; nenhum motor, save ou backend foi alterado.
