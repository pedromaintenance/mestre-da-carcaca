# Auditoria documental v0.8.4 — revisão aberta

**Estado: em revisão. Encerramento exclusivamente mediante aprovação explícita do proprietário.** Entregas intermediárias não equivalem a aprovação. Baseline executável: 31260a4f180acd6b99a329510fb43394f3fbbb5c. A auditoria não autoriza alteração de mecânicas.

## Classificação de evidências
- C: regra conferida no código; não implica execução.
- T: teste existente inspecionado; não implica aprovação em execução nova.
- CI: execução confirmada, limitada ao commit e workflow indicados.
- D: decisão de design explicitada pelo proprietário.
- P: proposta futura, não implementada.
- A: auditoria pendente ou parcial.

## Matriz inicial de rastreabilidade
| ID | Regra | Evidência | Estado |
|---|---|---|---|
| M01 | 20 ofertas, quatro por nível | [mission-generator](../src/mission-generator.js), [teste](../tests/mission-generator.test.js) | C/T |
| M02 | N1/N2 usam mínimo do catálogo, não cinco servos possuídos | referencePower, weakScore; teste fixed tiers | C/T |
| M03 | N3/N4 média, N5 maiores escores | referencePower; teste mean tiers | C/T |
| M04 | Despacho congela dificuldade; recolha única | teste dispatch accepts five | T |
| M05 | Sem limite global de missões ou comando | engine capacity e missionSlots | C |
| M06 | Missão gerada sem bônus de domínio | engine chance | C |
| S01 | Identidades estáveis e encontros simétricos | [society.test](../tests/society.test.js), primeiro teste | T |
| S02 | Limite de avanço offline e memória | society.test, world ticks e offline gaps | T |
| S03 | Provisões conservadas sem débito central | society.test, civic relief | T |
| S04 | Exportação populacional sem dados privados | society.test, population export | T |
| S05 | Pactos exclusivos e recolha única | society.test, personal contracts | T |
| S06 | Desconto respeita preço de venda + 1 | [logistics](../src/logistics.js), marketQuote | C |
| S07 | Proteção afeta defesa | society.test, expired personal offer | T |
| S08 | Vínculos duradouros limitados e recíprocos | society.test, long-term resident bonds | T |
| S09 | Solidariedade não retroativa | society.test, personal and ordinary | T |
| P01 | Publicação D05 | [workflow 53317134404](https://github.com/pedromaintenance/mestre-da-carcaca/actions/runs/53317134404) | CI |
| P02 | Portal offline independente | não implementado; fallback do SW pode devolver jogo | A |
| P03 | Integração física com mapas | proposta em arquitetura | P |

Referências relativas apontam para main e podem evoluir. Para reprodução histórica usar o SHA da baseline acima. A matriz é inicial, não cobertura integral.

## Correções D06
1. Manual: calibração N1/N2 usa equipe hipotética de cinco criaturas novas com menor escore do catálogo para atributos da missão, não seleção dos cinco servos mais fracos possuídos.
2. Manual: compra com pacto = max(venda+1, normal−max(1,floor(normal×0,1))). Não prometer redução percentual exata.
3. D05: publicação confirmada pelo workflow; não confundir com teste visual específico do portal.

## Registro de pendências
| ID | Pendência | Ciclo |
|---|---|---|
| A01 | Auditar indústria, logística, treinamento, exploração, minigames, sociedade, crônica e domínios | D08 |
| A02 | [GDD](GDD_V084.md) versionado; avaliação do proprietário pendente | D07 |
| A03 | Catálogos derivados de dados reais | D09 |
| A04 | Calculadoras que reutilizem funções reais quando possível | D10 |
| A05 | Pesquisa por relevância e âncoras coerentes com blocos de código | D11 |
| A06 | Markdown, diagramas, navegação móvel e tratamento offline | D11 |
| A07 | Contratos formais, schema e migração | D12 |
| A08 | Testes documentais, links, smoke visual e rastreabilidade automatizada | D13 |
| A09 | Validar procedimentos reais de backend sem expor dados privados | D12/D13 |
| A10 | Revisão final e aprovação explícita do proprietário | aberta |

## Critérios de aceite
Cada sistema deve distinguir comportamento atual, design pretendido e proposta. Fórmulas devem ter fonte, unidades, arredondamentos, exemplos e testes associados. Catálogos devem evitar duplicação manual. Portal deve ter pesquisa, navegação e links verificados em desktop e mobile. Nenhuma mudança de save, economia ou backend sem autorização separada. Testes não executados devem ser declarados. Após D13, apresentar evidências, pendências e solicitar avaliação; não marcar revisão concluída automaticamente.

D06: leitura de código e testes existentes, sem nova execução local. Correções documentais apenas. Próximo ciclo D07.

D07: GDD versionado, decisões anteriores separadas de propostas editoriais. Revisão permanece aberta.

D08.1: [economia](ECONOMIA_V084.md), evidências E01–E10; A01 parcialmente atendida. Testes não reexecutados; cobertura de contratos, filas e rotas pendente.

D08.2: [sociedade](SOCIEDADE_V084.md), evidências S10–S23, 17 testes identificados sem reexecução. Integração espacial permanece proposta. A01 parcialmente atendida.

D08.3: [exploração e crônica](EXPLORACAO_V084.md), X01–X17; 17 testes identificados, sem reexecução. Inventário específico de minigames pendente. Fuso dayKey confirmado America/Sao_Paulo; conversas sociais UTC.

D08.4: [progressão](PROGRESSAO_V084.md), P01–P12; oito testes identificados sem reexecução. Bônus watch regional não incide sobre missões geradas; inventário de testes de domínios pendente.

D09.1: atlas-data.js consulta regiões, localidades, população e recursos diretamente; docs-atlas.test.js cobre integridade e filtros. Sem coordenadas inventadas; publicação e execução dos testes a confirmar.

D09.2: bestiario-data.js deriva atributos, perfis, poderes e localidades dos catálogos originais; distingue movimentos da fonte de ações implementadas. Dois testes adicionados; execução a confirmar. D09.1 workflow 53322263414 concluído com sucesso.

D09.3: almanaque-data.js importa microEvents, missions, games, quests e usa eventChallenge/eventPayout para desafios e recompensas. Atributos hipotéticos 10 apenas para resolver o tipo de desafio, não para prometer chances. Dois testes novos; execução pendente. D09.2 workflow 53322568578 sucesso.

D09.4: economia-data.js importa arsenal, receitas, recursos, melhorias, domínios, programas, profissões e rituais; usa upgradeCost, defenseCost e warehouseCost. Custos nominais, não cotação de mercado nem disponibilidade no save. Dois testes novos; execução pendente. D09.3 workflow 53322884441 sucesso.

D10.1: laboratorio-data.js usa heroStats, servantStats, vitals, bond, servantHit, healCost e servantLevel. Comando nominal reproduz a expressão de engine.js, não executa combate. Limites de entrada documentais; dois testes adicionados. D09.4 publicação confirmada (53323323252).

D10.2: expedicoes-data.js importa chance, combatOrderPower, referencePower, calibratedMission e missionCareerXP; reproduz fatores de recompensa e desgaste de engine.js e oferta comum de mission-generator.js. Não simula aquisição, cura, recompensas especiais ou ocupação. Dois testes adicionados. D10.1 workflow 53324156822 sucesso.

D10.3: alquimia-data.js executa applyRitual e ritualQuote em estados descartáveis; árvore de fusões iguais calcula custo de ambas as subárvores. Exclui captura e reanimação; dois testes adicionados.

D10.4: produtividade-data.js usa fresh, updateTerritory, productionRate, stockLimit, defenseStrength, raidStrength, recipeTime e convoyQuote. Estado isolado, estoque vazio, sem incursão executada. Retorno nominal da casa de ofícios exclui materiais e saturação. Dois testes adicionados.

D10.5: observatorio-data.js usa fresh/act worldTick, civicSite, politicalGroups, politicalTensions, mapPopulation e residentHistory. Cenário hipotético até 168h, ticks de 1/6/24/72h, oficina e estoque inicial opcionais via conquista; incursões desativadas, RNG fixo, exportação não canônica sem coordenadas. Dois testes adicionados. D10.4 workflow 53325495569 sucesso.

D11.1: index.html e library.js reorganizados, preservando URLs dos nove catálogos/laboratórios e hashes dos dez documentos. Sem dependências externas; validação visual pendente.

D11.2: search-data.js agrega os quatro catálogos existentes e capítulos Markdown, ignora blocos de código, normaliza acentos, prioriza títulos e limita a 60 resultados. Links de assentamentos apontam à região; demais catálogos recebem filtros por ID. Sem indexação de saves.

D11.3: related.js centraliza links; atlas abre detalhes por ID, catálogos aceitam filtros de região, laboratórios recebem espécie ou assentamento. Relações econômicas por busca textual; validação de navegação no navegador pendente.

D11.4: dez páginas carregam codex.css; nove páginas internas usam codex-ui.js para filtros e tabelas dinâmicas. CSS local da biblioteca preservado. D11.3 testes e publicação confirmados. Inspeção visual pendente.

D11.5: scripts/codex-smoke.cjs verifica renderização, erros JS/HTTP, overflow horizontal, pesquisa, links contextuais e simulação/exportação social. CI testa o diretório _site antes de publicar e guarda screenshots como artefato. Não equivale a inspeção visual humana nem cobre todos os fluxos. Execução inicial pendente.

D12.1: CONTRATOS_V084.md e save-v1.schema.json derivados de engine, storage, cloud-save e app. Schema estrutural permissivo, não equivalente ao validate semântico. D11.5 CI confirmado (53334202593). Validação formal de schemas prevista em D12.6.

D12.2: ações auditadas nos dispatchers engine, territory, industry, logistics, society e rituals. Índice descritivo actions-v1.json e teste de cobertura; payloads específicos de minigames e validação formal ficam pendentes. D12.1 publicação confirmada.

D12.3: comparação com documentação AvatarUpgrade 1.5.1 e código consumidor 0.8.4. Divergência de progressão, login sem validação específica e ausência de ordenação temporal registrados. Adaptador produtor não homologado; testes de consumidor adicionados. D12.2 publicação ainda aguardava execução na consulta.

D12.4: comparação com RMM v0.3.4 e adaptador D5.3 proposto; mapPopulation auditado no código. Manifesto externo é proposta, não runtime. Teste de identidade, âncoras e parceiros adicionado. D12.2/D12.3 build e deploy confirmados.

D12.5: registro retrospectivo de 12 ADRs; alternativas são análise editorial, não decisões históricas confirmadas. D12.4 build confirmado, deploy ainda em andamento na consulta inicial.

D12.6: Ajv 8.17.1 somente em CI; casos sintéticos de snapshot, avatar, manifesto e migração. Não há fixtures históricas reais nem homologação de integrações externas. D12.5 execução ainda não confirmada na consulta.

D13.1: GOVERNANCA_V084.md integrado à biblioteca e build. Corrigida descrição obsoleta do workflow no manual de manutenção. D12.5 build/deploy aprovados (53338739555); D12.6 npm test e Ajv aprovados (53338946297), smoke em execução na consulta. Política proposta, revisão aberta.

D13.2: 16 requisitos rastreados, cobertura parcial explicitada; teste de caminhos e IDs não certifica cobertura semântica. D12.6 (53338946297) e D13.1 (53339170115) publicados com sucesso.

## D13.3 — Auditoria transversal

Comparação Git entre 31260a4f180acd6b99a329510fb43394f3fbbb5c e 025df279b7562ed41dd9d7d3564a2def0457bd3f: 217 commits à frente, zero atrás; arquivos alterados exclusivamente docs/, tests/docs-*, scripts de documentação, README e workflow Pages. Nenhum arquivo original de runtime alterado. Evidência: https://github.com/pedromaintenance/mestre-da-carcaca/compare/31260a4f180acd6b99a329510fb43394f3fbbb5c...025df279b7562ed41dd9d7d3564a2def0457bd3f

D13.2 run 53341604154: build e deploy concluídos com sucesso. Os 14 livros foram lidos e conferidos contra a lista explícita de publicação; referências locais extraídas, instalação, cooperação e sete arquivos de testes adicionais confirmados. Não houve verificação HTTP de todos os links externos nem recálculo independente de todas as fórmulas. Corrigida entrada direta #biblioteca que podia deixar leitor vazio. Roadmap, instalação e cooperação continuam acessíveis via GitHub, não como livros locais. Pendências: inspeção visual completa, homologação externa, fixtures históricas e payloads de minigames; manter no roadmap funcional. Nova correção de navegação aguarda CI.

D13.4: roadmap pós-revisão com seis marcos candidatos; ordem e versões propostas, dependentes de aprovação. D13.3 run 53342137772 ainda em execução na consulta inicial.

D13.5: relatório final integrado ao Codex; D13.3 build/deploy confirmados, D13.4 em execução na consulta inicial. Revisão aberta até aprovação explícita e confirmação da publicação final.

## Aceite — 02/01/2027

Proprietário aprovou explicitamente a revisão documental ("aprovado"). Publicação final confirmada: https://github.com/pedromaintenance/mestre-da-carcaca/actions/runs/53342556596. Revisão encerrada; baseline 0.8.4 preservada. Próximo marco F01, robustez e escalabilidade. Nenhuma alteração funcional neste registro de aceite.
