# Contratos técnicos — v0.8.4

## D12.1 — Salvamentos

Fonte normativa: src/engine.js (fresh, migrate, validate), src/storage.js, src/cloud-save.js e src/app.js. O schema do jogo é 1, distinto de balanceVersion 3 e da versão do aplicativo 0.8.4.

[JSON Schema estrutural](save-v1.schema.json). É um contrato mínimo de intercâmbio, não substitui validate do motor. Campos adicionais são preservados. IDs de catálogo, relações e regras dos subsistemas exigem validação semântica.

### Três formatos distintos

| Formato | Conteúdo | Uso |
|---|---|---|
| Snapshot | game | Backup JSON manual |
| Registro local | game, profile, settings, rev, syncedSeq, lastSync, pending; expires e clockOffset opcionais | IndexedDB privado |
| Pedido remoto | action, playerId; push inclui requestId, baseRev, game | Sincronização |

Nunca exportar settings ou token como parte de um backup de jogo.

### Snapshot

| Campo | Contrato |
|---|---|
| schema | literal 1 |
| playerId | string; importação exige identidade atual |
| avatar.xp | FOR, DES, CON, INT, SAB, CAR, números finitos não negativos |
| avatar.xpPerLevel | número finito positivo |
| gold, diamonds, xp, lastNow, seq | números finitos não negativos |
| units | id, species existente no catálogo, xp não negativo |
| corpses | id, species existente |
| missions | template conhecido ou oferta gerada bloqueada válida, unitIds, end finito |
| region | ID existente |
| wins | pelo menos vandar, eldroth, rio não negativos |
| log | array; motor mantém até 100 registros |
| battle | nulo ou combate válido |

### Subsistemas

migrate modifica o objeto recebido, preenchendo valores ausentes e normalizando dados legados. act clona antes de migrar. Não executar migrate sobre a única cópia de um backup.

| Subsistema | Campos principais |
|---|---|
| Progressão | progress, upgrades, hero, bones |
| Legião | units, corpses, combatParty, training |
| Território | domains, tribute, settlements |
| Exploração | exploration, arcade, battle |
| Economia | industry, logistics, resources |
| Sociedade | society |
| Missões | missions, missionBoard |

A estrutura interna de cada subsistema é regida por seu módulo e respectivos validadores. Este contrato não congela campos internos ainda não auditados.

### Persistência e concorrência

IndexedDB mestre-da-carcaca-v01, versão 1, store state. Chaves active, profile:<id>, save (legado), endpoint. O registro local é persistido antes de confirmar sincronização.

rev é revisão remota; seq é sequência local; syncedSeq identifica a sequência confirmada. pending contém requestId, baseRev e snapshot game. Repetir o mesmo pedido pendente após timeout; não gerar novo ID para o mesmo lote. Resposta push deve ter rev igual a baseRev + 1. Até três lotes por sincronização. serverNow finito fornece clockOffset. Pull automático apenas quando não há mudanças locais; restauração explícita é operação distinta. A revisão remota anterior é rejeitada no pull normal.

### Importação segura

1. Ler JSON como dados, sem executar código.
2. Validar com validate(game), verificar playerId.
3. Confirmar substituição.
4. seq = max(seq importado, seq atual) + 1.
5. Limpar pending e persistir. Não alterar rev arbitrariamente.

### Limites e compatibilidade

O JSON Schema é deliberadamente permissivo quanto a campos extras e não verifica catálogos nem regras relacionais. Não é um novo formato de save, não altera backend, não introduz migração obrigatória. O motor continua sendo autoridade. A validação formal do schema e fixtures históricas será aprofundada em D12.6.

## D12.2 — Interface de ações

`act(previous, action, at = Date.now(), rng = Math.random)` recebe snapshot, ação com type, timestamp em milissegundos e fonte aleatória. Retorna novo snapshot; não persiste nem sincroniza. Clona previous, migra, usa max(lastNow, at), atualiza território e indústria (exceto coletas industriais), despacha ação, registra crônica e incrementa seq. Exceções rejeitam a transação; o snapshot original permanece intacto. Não é uma API HTTP nem garantia de replay determinístico: uid usa UUID ou relógio/aleatoriedade global. Não pressupor que toda ação é idempotente.

Catálogo de 66 tipos, incluindo gameStart desativado. Interrogação indica parâmetro opcional ou condicional. IDs são contextuais: id de missão oferecida não é id de expedição iniciada; hero identifica necromante; species identifica catálogo, não servo. O motor é autoridade sobre custos e elegibilidade.

### Motor central

| type | Parâmetros além de type | Efeito e condição principal |
|---|---|---|
| worldTick | — | Atualiza automação e sociedade |
| ritual | ritual, target, donor?, attr? | Executa ritual conforme ritualQuote; limpa regras órfãs |
| healBatch | ids, what, cost | Trata lote; custo deve coincidir com cotação atual |
| heal | id, what | Recupera PV ou essência; cobra healCost |
| emergency | — | Recupera 25% PV do herói incapacitado sem ouro suficiente; intervalo 8h |
| buyGearBatch | id, count | Compra lote de equipamento desbloqueado |
| buyGear | id | Compra equipamento desbloqueado |
| equipGear | actor, id | Equipa item disponível |
| unequipGear | actor, id | Remove equipamento |
| travel | id | Viaja para região aberta; limpa encontro ao mudar |
| visitSite | id | Seleciona local da região atual |
| explore | id | Sorteia encontro no local atual; exige herói livre e saudável |
| exploreLeave | id | Encerra encontro sem desafio ativo |
| exploreChoice | encounter, id | Inicia desafio da opção do evento |
| setCombatParty | ids | Salva formação de servos sem reservar participantes |
| startBattle | id, ids?, encounter? | Inicia combate com criatura regional e equipe disponível |
| strike | move, unitId? | Executa turno; pode concluir combate e conceder recompensas |
| retreat | — | Encerra combate mantendo ferimentos e essência |
| buyDiamond | — | Compra diamante pelo preço CONFIG |
| raise | id | Consome cadáver e diamante; cria servo |
| favorite | id | Alterna favorito do servo |
| developDomain | id, path | Melhora domínio conquistado; especialização fixa |
| mission | id, ids | Reserva equipe e fixa resultado e prazo |
| claim | id | Recolhe missão concluída |
| claimBatch | — | Recolhe todas as missões prontas |
| quest | id | Recolhe objetivo elegível |
| questBatch | ids | Recolhe objetivos com elegibilidade congelada |
| tribute | id | Recebe tributo diário de domínio conquistado |
| trainStart | id, program | Paga treino de servo livre; fixa XP e prazo |
| trainClaim | id | Credita XP do treino concluído |
| upgrade | id | Compra nível de melhoria da cripta |
| gameStart | actor? | Legado desativado; sempre rejeitado |
| gamePlay | id, input? | Executa entrada do desafio ativo |
| gameAbandon | — | Abandona desafio; resultado parcial |

### Território

| type | Parâmetros além de type | Efeito e condição principal |
|---|---|---|
| settlementCollectAll | — | Recolhe cofres disponíveis |
| settlementAttack | id, ids | Inicia assalto; equipe livre e saudável |
| settlementClaim | id | Resolve assalto terminado; saque ou cooldown |
| settlementAssignBatch | id, ids, role | Lota servos livres; respeita vagas de guarda |
| settlementReleaseBatch | id, role | Libera todos os servos da função |
| settlementAssign | id, actor, role | Lota servo livre |
| settlementRelease | id, actor | Libera servo lotado |
| settlementWarehouse | id | Compra nível de armazém até 10 |
| settlementUpgrade | id | Compra nível de defesa até 10 |
| settlementCollect | id | Transfere cofre não vazio à cripta |

### Indústria

| type | Parâmetros além de type | Efeito e condição principal |
|---|---|---|
| industryBuild | id | Constrói oficina em local conquistado acessível |
| industryStart | id, recipe, actor, count, auto, local?, repeat? | Consome insumos e ouro; inicia ordem; repeat cria regra logística |
| industryClaim | id | Recolhe produtos prontos |
| industryCollectAll | — | Recolhe produtos prontos de todas as oficinas |

### Logística

| type | Parâmetros além de type | Efeito e condição principal |
|---|---|---|
| logisticsSend | from, to, key, count, ids | Envia carga; cobra frete e fixa risco |
| logisticsContract | from, to, key, count, ids | Envia carga de contrato disponível |
| logisticsRecover | id, mode | Recupera perdas por pagamento ou desvio |
| logisticsRoute | from, to, key, ids, min, max, keep, priority? | Cria rota automática com orçamento |
| logisticsRouteStop | id | Remove rota |
| logisticsQueue | id, recipe, actor, count, local, priority? | Adiciona ordem à fila; máximo cinco por oficina |
| logisticsQueueRemove | id, index | Remove ordem da fila |
| logisticsPriority | kind, id, index?, priority | Ajusta prioridade 1 a 3 |
| logisticsClaim | id | Recolhe caravana chegada |
| logisticsClaimAll | — | Recolhe todas as caravanas chegadas |
| logisticsTrade | id, key, count, side | Compra ou vende dentro da cota diária |
| logisticsBudget | budget, reserve | Define orçamento e reserva |
| logisticsRule | id, recipe, actor, count, local | Configura produção repetida com orçamento |
| logisticsStop | id | Remove regra de produção |

### Sociedade

| type | Parâmetros além de type | Efeito e condição principal |
|---|---|---|
| societyStory | id, branch | Escolhe ramo de contrato pessoal disponível |
| societyTalk | id, index, topic | Conversa com residente; altera reputação e política |
| societyPause | id | Alterna pausa da automação local conquistada |
| societyBuild | id, building | Compra melhoria autônoma única em local conquistado |

### Valores e restrições

- strike.move: attack, guard, spell, curse, drain, servo, command. servo exige unitId, essência e recarga disponível. spell custa 1 essência; curse e drain custam 2. Vitória concede ouro da espécie, XP do herói de 35% do ouro arredondado, XP de servos vivos de 25%, ossos e cadáver se houver espaço.
- ritual.ritual: sacrifice, fusion, boil, restore, distill. target é cadáver no sacrifício; donor obrigatório na fusão; attr obrigatório na ebulição. Consultar ritualQuote antes de executar.
- heal.what: hp, essence, both; role: guard, worker; logisticsTrade.side: buy, sell; logisticsRecover.mode: pay, detour; logisticsPriority.kind: route, queue ou regra de produção (fallback do motor).
- Caravanas: até três escoltas distintas, carga até 100, origem e destino distintos; contratos exigem oferta correspondente. Rotas exigem min >= 1, max > min, max <= 1000 e capacidade de destino; keep <= 1000. Orçamento até 100000 e reserva até 1000000, inteiros não negativos.
- industryStart exige auto booleano, count inteiro positivo dentro do orçamento de receita, oficina livre e ator elegível; autonomous é reservado à simulação interna. repeat pode falhar se regra logística inválida, rejeitando a transação inteira.
- societyTalk: index de residente e topic inteiro de facção; limites diários e região acessível. societyBuild: labor, market, outpost, watch; cobra ouro, madeira e pedra.
- Missões: resultado fixado no envio; recompensa no claim; fatores de ouro 1.35, 1, .35, 0. Treino fixa XP no início. Consultar as funções de cotação e os grimórios para fórmulas completas.

### Integração segura

Usar funções de leitura (validate, available, busy, chance, missionStatus, partyLimit, ritualQuote, convoyQuote, recipeBudget) antes de apresentar ações. Revalidar no momento da execução. Persistir somente o retorno bem-sucedido. Serializar ações concorrentes na interface; não enviar snapshots arbitrários de clientes externos como comandos confiáveis. Não expor token ou registro local completo.

O arquivo actions-v1.json é índice descritivo, não schema de validação de payload. As entradas dos minigames dependem do tipo de desafio e não estão detalhadas aqui. Fontes: src/engine.js, society.js, territory.js, industry.js, logistics.js, rituals.js.

## D12.3 — Avatar Upgrade

Fontes: src/balance.js, engine.js, cloud-save.js, app.js; [motor RPG AvatarUpgrade 1.5.1](https://github.com/pedromaintenance/avatar-upgrade/blob/main/docs/rpg-engine-v1.5.1.md) e [contratos do backend](https://github.com/pedromaintenance/avatar-upgrade/blob/main/docs/backend-contracts-v1.5.1.md).

### Autoridade e divergência de progressão

AvatarUpgrade é autoridade sobre XP de atividades reais. Carcaça é autoridade sobre XP necromântico, inventário, servos e mundo. Os seis IDs FOR, DES, CON, INT, SAB, CAR correspondem diretamente. O consumidor atual calcula atributo base = 1 + floor(max(0, XP)/max(1,xpPerLevel)), padrão 100. Equipamento adiciona bônus local. XP necromântico não aumenta atributos base.

**Divergência confirmada:** AvatarUpgrade 1.5.1 usa custos exponenciais ceil(base * 1.35^(n-1)), acumulados; Carcaça 0.8.4 usa divisão linear. Com base 100 e XP 1000, AvatarUpgrade chega ao nível 6 (limiar 998), enquanto Carcaça chega a 11. Não interpretar o atributo importado como nível exibido no AvatarUpgrade. Preservar a regra atual nesta revisão; qualquer alinhamento futuro exige decisão de balanceamento, migração e testes.

Limiar AvatarUpgrade: nível 2 = 100; 3 = 235; 4 = 418; 5 = 665; 6 = 998; 7 = 1447 (custos calculados diretamente da potência). Portanto XP 1000 corresponde ao nível 6.

### Payload existente no consumidor

```json
{"xp":{"FOR":100,"DES":0,"CON":235,"INT":1000,"SAB":0,"CAR":0},"xpPerLevel":100,"updatedAt":null}
```

O schema avatar-v1.schema.json descreve o mínimo aceito pelo consumidor, não um endpoint novo. XP finito não negativo; xpPerLevel finito positivo (divisor efetivo mínimo 1); updatedAt opcional, sem validação de tipo no validate atual. Recomenda-se timestamp em milissegundos ou null. Nenhuma informação de saúde, missões pessoais, email ou token deve integrar esse payload.

### Fluxo e identidade

Login vincula profile.id a game.playerId. Local e sandbox não sincronizam. No login, app aplica remote.avatar diretamente se presente; em syncProfile, pull e push aplicam response.avatar apenas se validate do snapshot combinado passar. Ausência ou invalidez conserva o avatar anterior durante syncProfile. Não há comparação de updatedAt nem garantia de monotonicidade de XP; correções legítimas podem reduzir valores. A aplicação usa o último snapshot offline; sincronização automática em 60 minutos quando ativa e manual. O servidor deve autenticar e autorizar a identidade, nunca confiar apenas em playerId enviado pelo cliente.

O código atual envia game completo no push, incluindo avatar em cache; isso não deve autorizar alteração de XP na fonte. A documentação do AvatarUpgrade não define API pública para esse intercâmbio; getState é interno e contém dados além do necessário. O adaptador produtor e a implantação real não foram homologados neste ciclo. Não expor getState, planilha ou credenciais. Uma integração futura deve fornecer somente a projeção autorizada dos seis XP, versão de contrato e timestamp, com mapeamento explícito de identidade e proteção contra resposta obsoleta.

### Critérios de verificação

Testes de consumidor: XP zero, limiares lineares, independência de XP local, atualização válida em pull/push, retenção de cache para payload inválido ou ausente. Testes não fazem chamadas reais a Apps Script. Alinhamento exponencial, validação no login e ordenação de snapshots são pendências, não mudanças de runtime.

## D12.4 — RPG Map Maker

Fontes: src/society.js, src/engine.js, docs/actions-v1.json e [RMM v0.3.4 — interoperabilidade](https://github.com/pedromaintenance/rpgmapmaker/blob/main/docs/INTEROPERABILIDADE.md), [adaptador proposto D5.3](https://github.com/pedromaintenance/rpgmapmaker/blob/main/docs/integration/mestre-carcaca.md). A exportação de população existe; o adaptador gráfico ainda é proposta.

### Separação de responsabilidades

RMM é autoridade de autoria espacial: tiles, camadas, colisão, eventos, charsets. Carcaça é autoridade sobre população, relações, atividades, economia, combate e progresso. O adaptador futuro resolve recursos, materializa atores e traduz interações para comandos validados. Não grava progresso no JSON de autoria. Monstros Carcaça continua referência de lore; habitantes procedurais não se tornam cânone automaticamente.

### Formatos de entrada

RMM usa format rpg-map-maker (projeto completo) ou rpg-map-maker-layout (compacto), version 1. Dimensões 4–128 células, 1–12 camadas, coordenadas inteiras base zero, índice y*width+x. Camadas de baixo para cima; colisão inclui camadas ocultas. Referências {set,tile,raw?} resolvidas por ID, não nome. Layout rows usa tokens separados por espaços, ponto vazio e repetição token*N; alternativa cells. Assets ausentes exigem diagnóstico; não substituir silenciosamente atlas. Bancos de tilesets e charsets são independentes. Imagens privadas/licenciadas não devem ser publicadas automaticamente.

Eventos: id,x,y,name,type,trigger,data; graphic e movement opcionais. trigger action/step/touch. data é declarativo, nunca código. Charset rm2003: folha 288×256, oito slots, frame 24×32, x=(slot%4)*72+frame*24, y=floor(slot/4)*128+directionIndex*32; ordem up,right,down,left; animação 0,1,2,1. Âncora inferior central. Movimento fixed/wander/route é prévia local, não simulação social nem pathfinding.

### Exportação existente

mapPopulation(state,siteId) retorna null para local desconhecido; para local válido retorna schema carcaca.population.v1, canonical false, site {id,name,region}, hour (hora lógica), anchors e residents. Cada âncora tem id,kind,x:null,y:null. IDs: site:anchor:tipo e site:home:índice. Cada residente contém id site:resident:índice, name,role,anatomy,home,anchor,partner,activity,personality,enduringRelations. Quatro moradores por domicílio; partner é ID de residente, não evento. A identidade permanece entre horas, mas parceiro e atividade podem mudar. Não confundir home com anchor atual.

### Manifesto espacial proposto

map-binding-v1.schema.json define um manifesto externo, não alteração do formato RMM. mapId e revision identificam versão do mapa; siteId vincula assentamento; anchors mapeia ID lógico para eventId; spawnEventId identifica entrada; residents permite fixar gráficos por ID de residente. Cada mapa pode representar parte do assentamento. Vários mapas podem compartilhar siteId. IDs de eventos devem existir no layout; validar coordenadas transitáveis e saídas. Âncoras sem correspondência permanecem não materializadas; nunca inventar coordenadas no snapshot social. O manifesto não contém estado econômico ou recompensas.

### Ciclo de materialização proposto

1. Resolver mapa e recursos, validar manifesto e spawn.
2. Atualizar mundo pelo motor, obter mapPopulation para a hora atual.
3. Selecionar subconjunto estável de residentes por âncora e capacidade espacial; não excluir população lógica.
4. Resolver gráfico por ID e slot; fallback visual explícito se ausente. Posição runtime separada do evento de autoria.
5. Interações passam por handlers autorizados e act; revalidar identidade, região, disponibilidade e custos.
6. Ao sair, descartar projeção gráfica; preservar estado do motor. Não duplicar produção, XP ou encontros por renderização.

### Tradução de ações

| Interação espacial proposta | Ação existente ou leitura |
|---|---|
| Conversar | societyTalk {id:siteId,index:residentIndex,topic} |
| Comprar melhoria | societyBuild {id:siteId,building} |
| Inspecionar população | mapPopulation / resident |
| Entrar em assentamento | visitSite {id:siteId} |
| Explorar | explore {id:siteId} |
| Combater encontro | startBattle com espécie e encontro válidos |
| Entrar em edifício | Transição local proposta; não é ação existente |

Ações de mapa não concedem recompensas diretamente. Não aceitar custos/resultados fornecidos pelo evento. Bloquear duplo disparo durante transições; act não é universalmente idempotente. A simulação continua fora da tela, com limite atual de recuperação de 72 horas. Animações não avançam o relógio lógico.

### Aceite futuro

Testar IDs estáveis entre horas, parceiros simétricos, âncoras sem coordenadas, referências de manifesto, colisão, falta de recursos, retorno de combate, mudança de revisão, população maior que capacidade visual, ausência de produção duplicada e desempenho em desktop/mobile. Testes deste ciclo cobrem somente exportação existente; não certificam adaptador, pathfinding ou mapa jogável. Cripta e Grama Cortada são candidatos iniciais, sem mapas oficiais escolhidos neste ciclo.

## D12.5 — Decisões arquiteturais

Consultar [registro de ADRs](ADR_V084.md): 12 decisões retrospectivas, estados, alternativas, riscos e rastreabilidade.

## D12.6 — Compatibilidade e validação

| Interface | Versão | Estado |
|---|---|---|
| Snapshot Carcaça | schema 1 / balanceVersion 3 | Implementado; validação estrutural e semântica distintas |
| Avatar Upgrade | produtor documentado 1.5.1 / cache v1 | Consumidor testável; backend real não homologado; curvas divergentes |
| RPG Map Maker | formato v1 / editor 0.3.4 | Contrato de autoria; adaptador proposto |
| População | carcaca.population.v1 | Exportação existente |
| Manifesto espacial | carcaca.map-binding.v1 | Proposta, sem runtime |
| Ações | índice v1 | Cobertura de tipos, não validação completa de payload |

scripts/contracts-check.mjs compila os três JSON Schemas com Ajv 2020-12, verifica snapshots novos e após worldTick, round-trip JSON, migração sintética sem três subsistemas, rejeição de saldo negativo e divisor zero, e manifesto sintético válido/inválido. Região desconhecida demonstra que schema estrutural não substitui validate. Fixtures não são backups históricos reais. Ajv é dependência apenas de CI, não do jogo.

### Política proposta de compatibilidade

Preservar backup original; testar cópia; validar antes de substituir estado ativo; manter IDs e campos desconhecidos; não alterar schema por mera revisão editorial. Mudança incompatível exige versão explícita, migração testada, plano de recuperação e aprovação. Não reduzir rev remoto nem restaurar token a partir de backup. Não prometer downgrade sem teste. Para integração externa, validar referências e autorização além da estrutura JSON.

### Pendências para ciclos funcionais

1. Homologar produtor Avatar e validação de login, ordenar snapshots e decidir curva de progressão.
2. Implementar adaptador espacial, validar referências de manifesto e medir desempenho.
3. Obter fixtures históricas anonimizadas e testar migrações reais.
4. Especificar payloads de minigames e validar parâmetros de ações.
5. Homologar sincronização real e recuperação de conflitos em ambiente controlado.

Nenhuma pendência acima autoriza mudança funcional nesta revisão.
