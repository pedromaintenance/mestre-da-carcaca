# Registro de decisões arquiteturais — v0.8.4

Registro retrospectivo D12.5. Estados distinguem comportamento existente, requisito expresso e proposta. Alternativas e consequências são análise editorial retrospectiva, não atas históricas nem aprovação de novas decisões. IDs permanentes; revisão aberta.

## ADR-001 — Motor transacional por snapshot

**Estado:** Implementado.

**Decisão:** act clona e valida transições; persistência externa.

**Alternativa considerada nesta revisão:** Mutação direta pela UI ou event sourcing integral.

**Consequências e riscos:** Custo de clonagem; RNG injetável não garante replay byte a byte.

**Rastreabilidade:** src/engine.js; ARQUITETURA_V084.md

## ADR-002 — Offline-first

**Estado:** Requisito e implementação.

**Decisão:** IndexedDB e PWA; sincronização manual e periódica.

**Alternativa considerada nesta revisão:** Servidor obrigatório a cada ação.

**Consequências e riscos:** Cache e migração precisam de testes; mundo não avança em servidor contínuo.

**Rastreabilidade:** src/storage.js; sw.js; MANUTENCAO_V084.md

## ADR-003 — Revisões de nuvem

**Estado:** Implementado.

**Decisão:** Revisão otimista, requestId persistido e conflito explícito.

**Alternativa considerada nesta revisão:** Última escrita vence silenciosamente.

**Consequências e riscos:** Conflitos exigem resolução; não presumir merge automático.

**Rastreabilidade:** src/cloud-save.js; src/sync.js

## ADR-004 — Relógio monotônico e recuperação limitada

**Estado:** Implementado.

**Decisão:** lastNow monotônico e recuperação social limitada a 72h.

**Alternativa considerada nesta revisão:** Simular todo intervalo ausente sem limite.

**Consequências e riscos:** Períodos longos não equivalem a simulação contínua; documentar limites por subsistema.

**Rastreabilidade:** src/engine.js; src/society.js

## ADR-005 — Legião sem teto global de comando

**Estado:** Requisito e implementação.

**Decisão:** Capacidade global e vagas de missão ilimitadas; equipe de combate e disponibilidade continuam restritas.

**Alternativa considerada nesta revisão:** Teto global de servos ou 20 expedições.

**Consequências e riscos:** Crescimento de snapshot e interface; medir desempenho sem impor teto arbitrário.

**Rastreabilidade:** GDD_V084.md; src/engine.js; src/party.js

## ADR-006 — Autonomia territorial

**Estado:** Requisito e implementação.

**Decisão:** Melhorias compráveis e decisões locais; preservar indústria e comércio avançado.

**Alternativa considerada nesta revisão:** Microgestão obrigatória ou remoção da infraestrutura.

**Consequências e riscos:** Explicar resultados agregados; pausa não cancela ordens pagas.

**Rastreabilidade:** src/society.js; src/logistics.js; ECONOMIA_V084.md

## ADR-007 — Identidade procedural estável

**Estado:** Implementado.

**Decisão:** IDs por assentamento e índice; encontros por hora; memória limitada.

**Alternativa considerada nesta revisão:** Persistir cada NPC e cada encontro indefinidamente.

**Consequências e riscos:** Alterações no algoritmo podem alterar identidades ou histórico; exigir compatibilidade.

**Rastreabilidade:** src/society.js; SOCIEDADE_V084.md

## ADR-008 — Separação entre cânone e simulação

**Estado:** Requisito.

**Decisão:** Monstros Carcaça como referência; população exportada canonical:false.

**Alternativa considerada nesta revisão:** Transformar resultados de partidas em lore oficial.

**Consequências e riscos:** Proveniência explícita; novas espécies exigem referência adequada.

**Rastreabilidade:** GDD_V084.md; src/society.js

## ADR-009 — Autoridade do Avatar Upgrade

**Estado:** Implementado parcialmente.

**Decisão:** Consumir XP externo; XP local separado; preservar fórmula linear atual.

**Alternativa considerada nesta revisão:** Misturar XP real e necromântico ou alinhar curvas sem decisão.

**Consequências e riscos:** Divergência exponencial/linear e validação de login pendentes; backend não homologado.

**Rastreabilidade:** CONTRATOS_V084.md; src/balance.js

## ADR-010 — Mapa como projeção do mundo

**Estado:** Proposto.

**Decisão:** RMM fornece geometria; manifesto externo vincula IDs; motor mantém autoridade.

**Alternativa considerada nesta revisão:** Segunda simulação dentro do mapa.

**Consequências e riscos:** Adaptador, pathfinding e benchmarks pendentes; não alterar formato de autoria.

**Rastreabilidade:** CONTRATOS_V084.md; map-binding-v1.schema.json

## ADR-011 — Catálogos e laboratórios derivados do motor

**Estado:** Implementado.

**Decisão:** Codex importa catálogos e funções reais; cenários sintéticos sem save.

**Alternativa considerada nesta revisão:** Duplicar tabelas e fórmulas manualmente.

**Consequências e riscos:** Dependência de contratos internos; testes e publicação conjunta.

**Rastreabilidade:** docs/search-data.js; docs/laboratorio-data.js

## ADR-012 — Baseline congelada durante revisão

**Estado:** Requisito de processo.

**Decisão:** Documentação e testes sem alterações jogáveis; aprovação explícita para encerrar.

**Alternativa considerada nesta revisão:** Misturar refatoração funcional e revisão.

**Consequências e riscos:** Achados viram pendências; correções funcionais exigem ciclo separado.

**Rastreabilidade:** GDD_V084.md; AUDITORIA_V084.md

## Revisão e substituição

Não apagar decisões antigas. Nova decisão deve indicar ADR substituído, contexto, alternativas, impacto em saves, testes e plano de migração. Propostas não autorizam implementação. Aprovação do proprietário é necessária para mudança de requisitos ou encerramento da revisão.
