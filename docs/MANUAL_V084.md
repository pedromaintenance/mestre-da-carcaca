# Mestre da Carcaça — Manual de referência v0.8.4

Baseline funcional: v0.8.4. Revisão documental aberta, sujeita à aprovação explícita do proprietário. Ver [matriz de auditoria](AUDITORIA_V084.md). Este manual descreve a versão consolidada, não autoriza alterações de mecânica. Em divergências, consultar o código e os testes da versão. O [roadmap](ROADMAP.md) registra evolução histórica; não deve ser interpretado como especificação cumulativa.

## 1. Visão e princípios
RPG incremental de necromancia, offline-first. O jogador explora, combate, reanima criaturas, desenvolve sua legião e conquista territórios. O mundo social e econômico deve funcionar com autonomia: investir e observar é o fluxo principal; microgestão é opcional. A progressão do Avatar Upgrade é individual. A referência de ambientação é [Monstros Carcaça](https://github.com/pedromaintenance/monstros-carcaca); população procedural e resultados de campanha não são cânone.

## 2. Manual do jogador
- Mundo: começar em Grama-Cortada, escolher localidade, explorar, enfrentar criaturas ou resolver eventos. Conquistas liberam regiões. O catálogo tem 20 regiões, 154 espécies e 100 microeventos (duas abordagens cada).
- Combate: configurar formação fixa nas vagas +. Servos ocupados ou incapacitados não participam, mas não são removidos automaticamente da formação. Não há orçamento de comando. Ataques, defesa, magia e poderes dos servos consomem os recursos previstos na ficha.
- Legião: reanimar cadáveres com diamantes, treinar, equipar, curar e especializar. Cura coletiva permite PV, essência ou ambos, com previsão de custo e orçamento.
- Missões: selecionar equipe, conferir chance e duração, enviar e recolher. O atalho dos mais fracos exclui necromante e servos indisponíveis; exige revisão. Recolher todas agrega resultados.
- Cripta: construções, arsenal, treinamento, oficinas, logística e domínios. Alquimia permite fusão, sacrifício, ebulição, reconstituição e destilação.
- Crônica: 779 objetivos permanentes, filtros, pesquisa, coleta individual/coletiva e histórico de exploração. Recompensas de objetivo são únicas.
- Assentamentos: conquistar por assalto e recolher resultado; investir em melhorias, observar cofre, produção, defesa e sociedade. Gestão avançada continua disponível, mas não é obrigatória.

## 3. Expedições e progressão
As 20 vagas rotativas são quatro por dificuldade, não um limite global de expedições. Contratos permanentes, caçadas, pedidos comunitários e pessoais coexistem. Uma vaga rotativa é renovada somente após recolha, inclusive fracasso. Referências N1/N2: equipe hipotética de cinco servos novos com o menor escore de atributos do catálogo para a missão, 70%/50%; N3/N4: média da legião, 70%/50%; N5: cinco mais aptos, 60%. São referências de calibração, não garantia de sucesso. Ferimentos reduzem chance; condições são congeladas no despacho. Reconhecimento bem-sucedido abre cinco tarefas locais sem inventar visita pessoal ou vitória de evento. Contratos permanentes reabrem após recolha. Diamantes e equipamentos raros do quadro exigem sucesso completo.
Sete ofícios básicos têm XP independente: Coletor, Batedor, Investigador, Artífice, Intendente, Sentinela, Caçador. Limiar de nível: 50 × nível²; bônus funcional: 35% × nível/(nível+4). Especializações industriais têm progressão própria. Fusão conserva XP profissional. Não confundir nível do servo, XP profissional e atributos do Avatar Upgrade.

## 4. Alquimia
- Fusão: mesma espécie; soma níveis, consome doador, custo em ossos igual à média dos níveis arredondada para cima. Equipamentos do doador retornam ao inventário; maior bônus alquímico por atributo e menores proporções de PV/essência são preservados.
- Sacrifício: cadáver vira ceil(soma dos atributos/10) ossos; essência custa ceil(ameaça).
- Ebulição: +1 atributo; ossos = ceil(4 + atributo-base/5 + nível/2 + 3×(n+1)^1,5); essência = 1 + floor(n/4), n = ebulições anteriores naquele atributo.
- Reconstituição: ceil(PV faltante/6) ossos e 1 + floor((PV faltante−1)/30) essência.
- Destilação: quatro ossos por ponto de essência restaurado.
Os 12 minigames são desafios de campo, não arcade independente de recompensas.

## 5. Economia e autonomia
Separar tesouro central, cofres territoriais, estoque refinado e provisões civis. Oficinas têm cinco especialidades e vinte receitas; lotes manuais de até 100 unidades, insumos reservados no despacho. Caravanas transportam até 100 unidades, escolta opcional até três servos, risco congelado e recolha única. Mercado local tem cota diária compartilhada de 40 unidades e margem compra/venda. Automação industrial respeita orçamento diário, reserva e disponibilidade; não refaz compras retroativas.
Casa de ofícios, feira, entreposto e vigília habilitam decisões autônomas. Oficinas podem operar com artífices locais. Despesas autônomas usam cofre territorial e preservam 30 ouro. Pausar gestão não cancela ordens pagas. Entrepostos priorizam domínio próprio carente na mesma macro-região quando aplicável. Provisões civis não são recursos do jogador: saldo inicial + produção − consumo + recebimentos − doações.

## 6. Sociedade e histórias
6.232 residentes procedurais com IDs estáveis, encontros simétricos por hora, personalidade, função, moradia simbólica e âncora espacial. Núcleos de até quatro moradores não implicam parentesco biológico. Cinco organizações locais: ofícios, amparo, trocas, vigília e histórias. Memória recente de 336 horas de calendário; até quatro pares marcantes por local preservam vínculos além dessa janela. Histórico local de oito ocorrências. Avanço offline social limitado a 72 horas; não inventar encontros em lacunas descartadas.
Conversas: três por local/dia UTC, uma por pessoa; tema preferido +3, demais +1; reputação limitada a ±100 e memória de até 24 contatos por local. Pedidos comunitários: local conhecido, um pendente por local, intervalo mínimo 24h, validade 48h antes do envio. Contrato em execução não expira.
Convite pessoal a partir de reputação +8, um por local. Três ramos mutuamente exclusivos: abastecimento (preço de compra normal menos max(1, floor(10% do preço normal)), limitado inferiormente ao preço de venda + 1), proteção (+4 defesa territorial), solidariedade (até +1 provisão civil/hora). Falha ou parcial permite nova tentativa após 24h e recuperação da confiança. Acordo bem-sucedido permanente; não exige ações repetidas.

## 7. Arquitetura e mapa de código
| Módulo | Responsabilidade |
|---|---|
| src/app.js | Interface, navegação, ações e integração de persistência |
| src/engine.js | Estado, migração, validação, transições de jogo |
| src/data.js | Catálogos e referências de conteúdo |
| src/balance.js, src/party.js | Atributos, chances, seleção de equipes |
| src/mission-generator.js | Ofertas rotativas, permanentes e comunitárias |
| src/exploration.js, src/exploration-data.js, src/minigames.js | Campo, encontros, desafios |
| src/territory.js, src/domains.js | Conquista e gestão territorial |
| src/industry.js, src/logistics.js, src/management.js | Produção, transporte e administração |
| src/society.js | Residentes, economia civil, reputação, pactos e exportação |
| src/professions.js, src/training.js, src/rituals.js | Desenvolvimento dos servos |
| src/chronicle.js, src/objective-catalog.js, src/rewards.js | Métricas, objetivos e resultados |
| src/storage.js, src/cloud-save.js | Persistência local e sincronização |
| sw.js | Cache versionado e funcionamento offline |

Fluxo conceitual: interface → ação → motor → validação e novo estado → persistência → renderização. Testar invariantes no motor, não somente na interface. Snapshot schema 1; migrações aditivas devem preservar IDs, saldos, missões em andamento e recompensas já recolhidas.

## 8. Operação, saves e segurança
Ver [instalação](INSTALACAO.md). Frontend público no GitHub Pages, jogo local sem login. IndexedDB por perfil; nuvem restrita às contas autorizadas. Duas implantações Apps Script: login como visitante Google e sincronização como proprietário. Handoff de uso único e sessão revogável. Nunca publicar credenciais, e-mails privados ou saves.
Salvar manualmente e aguardar confirmação Nuvem ✓ antes de trocar aparelho. Se houver conflito, exportar o save local antes de restaurar da nuvem; não sobrescrever automaticamente progresso divergente. Revogação não apaga cópias offline. Laboratório ?teste=1 usa save separado.
Para desenvolver: Node 22, npm test; npm run serve para servidor local. Testes de interface em scripts/layout-smoke.cjs e scripts/cloud-ui-smoke.cjs usam Playwright; o segundo simula backend e não comprova operação real da nuvem. Não testar com saves pessoais. Última validação registrada da v0.8.4: 159 testes de motor e sete tamanhos de tela. Esta revisão documental não constitui nova execução desses testes.

## 9. Integrações e limites
Exportação carcaca.population.v1 por localidade: IDs estáveis, residentes, parceiros, âncoras e relações, sem dados da conta. Coordenadas nulas; ainda não há importador RPG Map Maker, deslocamento físico, inventário individual de NPC, genealogia, demografia dinâmica ou diplomacia inter-regional completa. Cooperação entre jogadores ainda não implementada; ver [proposta](COOPERACAO.md). Simulação ocorre no avanço do jogo, não como servidor permanentemente ativo.

## 10. Protocolo para futuras mudanças
1. Ler este manual, código e testes relevantes; conferir versão e estado real do repositório.
2. Distinguir correção, conteúdo, balanceamento e mudança de schema; não misturar sem necessidade.
3. Preservar autonomia, rolagem vertical, interface compacta, isolamento de perfis e compatibilidade offline.
4. Testar migração, idempotência, conservação de recursos, conflito de saves e interface mobile/desktop.
5. Atualizar manual, histórico e roadmap; versionar assets e cache se houver alteração executável.
6. Publicar e confirmar a versão efetivamente servida. Registrar limitações e testes não executados.
Durante a consolidação, priorizar documentação e correções comprovadas; novas mecânicas dependem de decisão explícita.
