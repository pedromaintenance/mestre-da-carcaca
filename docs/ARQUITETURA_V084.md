# Arquitetura e dicionário de dados — v0.8.4

Complementa [manual](MANUAL_V084.md) e [mecânicas](MECANICAS_V084.md). Referência estrutural auditada por leitura dos módulos em main. Não é um JSON Schema exaustivo nem altera o formato existente.

## 1. Camadas

```mermaid
flowchart TD
 UI[app.js: interface] --> E[engine.js: transições]
 UI --> Q[Consultas e projeções]
 E --> M[Motores especializados]
 M --> C[Catálogos estáticos]
 Q --> C
 E --> S[Snapshot de jogo]
 UI --> P[storage.js: IndexedDB]
 S --> P
 UI --> N[cloud-save.js e sync.js]
 N --> B[Apps Script]
 N --> P
 SW[Service worker] --> UI
```

Catálogos: data.js, exploration-data.js, objective-catalog.js. Consultas: balance.js, party.js, management.js, collection.js, rewards.js. Motores: territory.js, industry.js, logistics.js, society.js, rituals.js, training.js, exploration.js, minigames.js, mission-generator.js, domains.js, professions.js, chronicle.js. app.js coordena apresentação, persistência e sincronização; layout.js organiza interface; oficina/anatomia.js renderiza anatomia. Não presumir grafo acíclico: party importa engine; engine importa módulos especializados; society importa territory, industry e logistics. Evitar efeitos no topo de módulos que dependam de inicialização circular.

## 2. Contrato do motor

- fresh(now): cria snapshot schema 1 e aplica migrate.
- migrate(s): completa campos legados e normaliza dados; modifica o objeto recebido.
- validate(s): predicado estrutural composto pelos validadores especializados. Não substitui regras de elegibilidade.
- act(previous,a,at,rng): clona previous, migra, avança relógio monotônico, atualiza território e indústria (exceto ações explícitas de recolha industrial), despacha ação, registra crônica e incrementa seq. worldTick também executa automação logística e sociedade. Erros lançados não devem substituir o snapshot anterior.
- rng injetável permite controlar sorteios; IDs também dependem de uid, portanto não prometer determinismo byte a byte apenas com RNG fixo.
- busy(s,id): consulta comboios, indústria, lotações, treino, missões não recolhidas, batalha e desafio ativo. Missão terminada mas não recolhida ainda ocupa participantes.
- nowFor: max(lastNow, relógio recebido). Timestamps em ms; duração de missão em segundos; hora social em índice de hora Unix; dia civil em UTC.

## 3. Dicionário do snapshot

| Campo | Tipo / papel | Autoridade |
|---|---|---|
| schema | número, 1 | engine |
| balanceVersion | número, 3 | balance |
| playerId, name | strings de perfil | app/engine |
| gold, diamonds, bones | saldos centrais | engine e motores |
| xp | experiência local do herói, não atributos Avatar | engine |
| avatar | xp por atributo, xpPerLevel, updatedAt | integração Avatar |
| hero | equipamento, wounds, spent | balance |
| units | array de servos | engine |
| corpses | array de cadáveres | engine |
| combatParty | IDs de servos da formação fixa | engine |
| battle | objeto de combate ou null | engine |
| region | ID de região atual | engine |
| wins | contagem por região | engine |
| resources | madeira, pedra, ferro, ervas, cristal | balance |
| inventory | quantidades de equipamento por ID | balance |
| upgrades | níveis por ID de melhoria | engine |
| missions | ordens despachadas e histórico limitado | engine |
| missionBoard | version, seed, serial, offers | mission-generator |
| training | ordens de treinamento | training |
| domains | especialização e nível por região | domains |
| tribute | controle de tributos | engine |
| settlements | estado territorial por localidade | territory |
| industry | oficinas, ordens, refinados centrais | industry |
| logistics | estoques refinados locais, transporte e comércio | logistics |
| society | simulação social e civil | society |
| exploration | locais, encontros, visitas e resultados | exploration |
| arcade | desafio ativo, dia, counts, total | minigames/engine |
| progress | fatos e contadores de progresso | engine/chronicle |
| legacyAccess, legacyConquests | compatibilidade histórica | balance |
| log | histórico recente, até 100 entradas | engine |
| lastNow, seq | relógio monotônico e sequência de alterações | engine |

Campos adicionais podem existir por migração ou funcionalidades específicas. Não descartar campos desconhecidos ao exportar ou sincronizar.

## 4. Entidades e referências

Servo: id (instância), species (ID de catálogo), xp, raisedAt; campos adicionais nickname, favorite, equipment, wounds, spent, alchemy, professions, craftXP, lastUsedAt/Seq/Order. Atributos e PV máximos são calculados, não fontes independentes de verdade. Cadáver: id, species, at. Reanimação consome cadáver e cria nova instância. Herói usa ID reservado hero.

Missão: id da execução, template (ID da definição), unitIds, start, end, chance, result, profession, claimed; geradas guardam offer com locked:true. IDs gen:seed:serial, perm:tipo:fonte:índice, civic:local:hora:tipo:emissor. Não usar nome de missão como chave. Estado conceitual: disponível → despachada → pronta pelo relógio → recolhida. Resultado sorteado no despacho; recolha aplica efeitos uma vez. Histórico mantém 30 recolhidas além das ativas.

Batalha: id, started, species, region, locationId, hp/heroMax, enemyHp/enemyMax, unitIds, turn, mana/manaMax, heroStats, unitCooldowns, enemyPoison, unitAttack, poison, curse, ward, enemyGuard, history, last. Campos transitórios coexistem com desgaste persistente; não restaurar PV automaticamente ao sair.

Assentamento: owned, defense, stock, guards, workers, assault, cooldown, nextRaid, lastProduction, productionCarry, lastRaid; warehouse opcional. guards/workers referenciam instâncias de servos. Cofre territorial não é tesouro central. Domínio regional é entidade distinta da localidade conquistada.

Exploração: locations (região→local), results (evento→resultado), visits, streaks, repeatDays, lastRevisit, active. Crônica: progress.chronicle = {version:1,counts:{},peaks:{}}. Migração recupera apenas evidências existentes; não inventar histórico.

## 5. Indústria e logística

industry = {refined,workshops,orders,produced,crafted}. Ordens indexadas por local, com recipe, actor, start, unitMs, count, claimed e flags de automação/localidade. Prontas = max(0,min(count,floor((now−start)/unitMs))−claimed). Não recolher novamente unidades já contabilizadas.

logistics = {refined,convoys,market,rules,budget,reserve,day,spent,arrived,delivered,ambushes,traded,autoOrders,last,routes,queue,ledger,contractDays,autoConvoys,contracts,rescues,queuedOrders}. Depósito central usa ID central; carga refinada usa prefixo r:. stock(s,id,key) é consulta unificada: recursos brutos centrais em resources, refinados centrais em industry.refined, brutos locais em settlements[id].stock, refinados locais em logistics.refined[id]. Não somar esses estoques como se fossem duplicatas. cargoRoom desconta entradas reservadas por comboios e produção local. Orçamento disponível respeita teto diário e reserva central. Fusão remove regras, filas e rotas que referenciem servos consumidos.

## 6. Sociedade procedural

society = {lastHour,hours,interactions,sites,memory,civic,politics,requests,stories,bonds,personalitySince}.
- sites[local]: builds, paused, decisions, last; somente assentamentos próprios.
- civic[local]: provisions, morale, priority, hours, cooperation, conflict, produced, consumed, aidIn, aidOut, events, last. Provisões civis separadas do inventário.
- politics[local]: influence e renown (cinco grupos), friction (dez pares), contacts, day, talks, lastRequest, completed, failed, missions, relief.
- contacts[índice]: score, last, talks. Até 24 contatos por local.
- bonds[local]: tuplas [índice A, índice B, score, meetings, lastHour]; pares duradouros.
- requests e stories: pedidos comunitários e histórias pessoais, ligados a missões pelo ID cívico.
- resident(local,index,hour) gera identidade estável e atividade variável; população não é array integral persistido. Nome e papel derivam de catálogo e hash; índice 0 usa NPC principal da localidade. Parceiro simétrico por hora. Moradia agrupa até quatro residentes. Não alterar algoritmo de identidade sem estratégia de migração.

## 7. Contrato existente de exportação para mapas

mapPopulation(s,site) retorna null para local inválido; caso contrário:
```json
{
  "schema": "carcaca.population.v1",
  "canonical": false,
  "site": {"id":"<local>","name":"<nome>","region":"<região>"},
  "hour": 0,
  "anchors": [{"id":"<local>:home:0","kind":"moradia","x":null,"y":null}],
  "residents": [{
    "id":"<local>:resident:0",
    "name":"<nome>",
    "role":"<ofício>",
    "anatomy":"<valor do catálogo>",
    "home":"<local>:home:0",
    "anchor":"<local>:home:0",
    "partner":"<local>:resident:1",
    "activity":"<atividade>",
    "personality":{},
    "enduringRelations":[]
  }]
}
```
Exemplo ilustrativo parcial, não fixture validada. Export real inclui todas as âncoras e residentes do local. enduringRelations inclui index, score, meetings, last, label, id. Âncoras públicas usam local:anchor:tipo; moradias local:home:índice. Coordenadas ainda nulas. canonical:false significa simulação não canônica, não ausência de identidade estável.

### Proposta futura, não implementada
Manter mapa e população como arquivos separados, vinculados por site.id e IDs de âncoras. Editor associa âncoras a coordenadas e residentes a charsets/eventos. Runtime seleciona somente NPCs relevantes à área carregada; não instanciar milhares de sprites simultaneamente. Rotina social fornece destino lógico, mapa resolve caminho físico. Não alterar identidade por mudança de tile, sprite ou nome exibido. Validar referências órfãs e mapas sem âncoras; não inventar coordenadas. Definir contrato de importação com o código real do RPG Map Maker antes de implementar. Nenhum save privado deve integrar export público.

## 8. Persistência e sincronização

IndexedDB: banco mestre-da-carcaca-v01, versão 1, object store state. Chaves active, profile:<id>, save (legado), endpoint. Registro local envolve game e metadados de sincronização; não confundir schema do game com versão do banco ou revisão remota.
cloud-save.js: cloudDirty = pending ou syncedSeq diferente de game.seq; cloudConfirmed exige rev>0, lastSync>0 e ausência de alterações pendentes. syncProfile recebe request, persist, makeId, validate, restore e now injetáveis. Confirmação deve persistir antes de alterar registro em memória. Pull valida revisão e snapshot; revisão remota anterior é rejeitada fora de restauração explícita. Offset de relógio deriva de serverNow−now. Conflitos devem preservar cópia local; ver manual de instalação.
Service worker e imports versionados garantem coerência de assets; não confundir versão de cache com schema. Sandbox separado de perfis reais.

## 9. Checklist de evolução

Preservar IDs e referências; testar migração idempotente, snapshots antigos, recursos não negativos, exclusividade de ocupação, recolha única, relógio regressivo, falha de persistência, conflito remoto, funcionamento offline e exportação sem credenciais. Mudança de catálogo exige avaliar referências persistidas. Mudança de formato exige versionamento explícito e testes de compatibilidade. Não usar saves pessoais como fixtures.
Esta revisão não executou testes nem inspecionou integralmente backend Apps Script, formato do RPG Map Maker ou todos os validadores aninhados. D04 deverá aprofundar operação, recuperação e diagnóstico; auditoria matemática complementar permanece aberta.
