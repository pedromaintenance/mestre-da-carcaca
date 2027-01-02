# Matriz de rastreabilidade — v0.8.4

D13.2. GD01–GD08 preservam IDs do GDD; RT09–RT16 são identificadores editoriais novos. Cobertura indica evidência selecionada, não certificação integral nem percentual de linhas. Testes de laboratório não substituem testes do jogo completo.

| ID | Requisito | Módulo | Documento | Evidência | Cobertura |
|---|---|---|---|---|---|
| GD01 | Legião sem teto global | [código](../src/engine.js) | [documento](GDD_V084.md) | [teste](../tests/docs-laboratorio.test.js) | Parcial: limites de equipe, não stress de legião |
| GD02 | Expedições sem teto global | [código](../src/engine.js) | [documento](EXPLORACAO_V084.md) | [teste](../tests/docs-expedicoes.test.js) | Parcial: calibração, não volume ilimitado |
| GD03 | Autonomia territorial | [código](../src/society.js) | [documento](ECONOMIA_V084.md) | [teste](../tests/society.test.js) | Automatizado: investimento, mercado, oficina |
| GD04 | Mundo vivo e identidades | [código](../src/society.js) | [documento](SOCIEDADE_V084.md) | [teste](../tests/society.test.js) | Automatizado: identidade, encontros, conservação |
| GD05 | Offline e sincronização | [código](../src/cloud-save.js) | [documento](MANUTENCAO_V084.md) | [teste](../tests/cloud-save.test.js) | Parcial: protocolo simulado; backend real pendente |
| GD06 | Lore e cânone separados | [código](../src/society.js) | [documento](GDD_V084.md) | [teste](../tests/docs-map-binding.test.js) | Parcial: canonical false; curadoria manual |
| GD07 | Formação fixa e ações coletivas | [código](../src/app.js) | [documento](MANUAL_V084.md) | [teste](../scripts/layout-smoke.cjs) | Parcial: layout não certifica todas ações |
| GD08 | Baseline preservada | [código](../src/engine.js) | [documento](AUDITORIA_V084.md) | [teste](../scripts/contracts-check.mjs) | Parcial: contratos; diff baseline na D13.3 |
| RT09 | Avatar externo e XP separado | [código](../src/balance.js) | [documento](CONTRATOS_V084.md) | [teste](../tests/docs-avatar.test.js) | Automatizado consumidor; produtor pendente |
| RT10 | Mapas como projeção | [código](../src/society.js) | [documento](CONTRATOS_V084.md) | [teste](../tests/docs-map-binding.test.js) | Parcial: exportação; adaptador proposto |
| RT11 | Fusão e rituais | [código](../src/rituals.js) | [documento](PROGRESSAO_V084.md) | [teste](../tests/docs-alquimia.test.js) | Automatizado: cenários de laboratório |
| RT12 | Produção e logística | [código](../src/territory.js) | [documento](ECONOMIA_V084.md) | [teste](../tests/docs-produtividade.test.js) | Automatizado: cenários de produtividade |
| RT13 | Atlas derivado | [código](../docs/atlas-data.js) | [documento](GDD_V084.md) | [teste](../tests/docs-atlas.test.js) | Automatizado: cobertura e filtros |
| RT14 | Pesquisa global | [código](../docs/search-data.js) | [documento](GOVERNANCA_V084.md) | [teste](../tests/docs-search.test.js) | Automatizado: ranking e âncoras |
| RT15 | Codex responsivo | [código](../docs/codex.css) | [documento](GOVERNANCA_V084.md) | [teste](../scripts/codex-smoke.cjs) | Automatizado: sete resoluções; inspeção visual parcial |
| RT16 | Observatório isolado | [código](../docs/observatorio-data.js) | [documento](SOCIEDADE_V084.md) | [teste](../tests/docs-observatorio.test.js) | Automatizado: conservação e pausa |

## Uso

Antes de alterar módulo, localizar requisitos relacionados e ampliar testes quando necessário. IDs não devem ser reciclados. A matriz é seleção inicial, não inventário exaustivo de funcionalidades. O teste de rastreabilidade verifica existência dos caminhos, unicidade e presença dos IDs GD no GDD; não prova adequação semântica da cobertura.
