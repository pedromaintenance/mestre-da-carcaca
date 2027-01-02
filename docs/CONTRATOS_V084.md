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
