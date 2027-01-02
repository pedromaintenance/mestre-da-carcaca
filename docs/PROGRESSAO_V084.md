# Desenvolvimento da legião e domínios — v0.8.4
D08.4. Revisão aberta. Fontes: [training.js](../src/training.js), [professions.js](../src/professions.js), [domains.js](../src/domains.js), [engine.js](../src/engine.js), [data.js](../src/data.js), [balance.js](../src/balance.js), [industry.js](../src/industry.js), [territory.js](../src/territory.js), [logistics.js](../src/logistics.js). Fórmulas verificadas no código; exemplos calculados, não testes executados.

## 1. Quatro eixos de desenvolvimento
XP do necromante (nível local), atributos importados do Avatar Upgrade, XP de combate dos servos e XP profissional são grandezas distintas. Especialidade industrial é um quinto registro, por família de receita. Alquimia e equipamento alteram atributos efetivos, não equivalem a XP profissional. Treino aumenta XP de servo, não XP do herói nem diretamente atributos específicos. Fusão soma experiência profissional e industrial, conforme MECANICAS_V084.md.

## 2. Treinamento
| Programa | Atributos | Duração | Ouro | Ossos | XP base | XP máximo |
|---|---|---|---:|---:|---:|---:|
| Exercício de combate | FOR/CON | 15 min | 40 | 1 | 20 | 25 |
| Disciplina da legião | DES/SAB | 60 min | 110 | 3 | 60 | 75 |
| Vigília arcana | INT/CAR | 240 min | 280 | 8 | 150 | 187 |
XP = base + floor(base × clamp((0,7A+0,3B)/100,0,0,25)). A e B são atributos efetivos no início. Exemplo FOR 20 CON 10: escore 17, exercício rende 23 XP. Bônus não aumenta após iniciar. Vagas = 1+floor(nível da Cripta de Servos/2), máximo 3. trainStart exige servo livre e saudável, vaga e recursos; paga antecipadamente, registra id, unitId, program, start, end e xp. Duração em segundos convertida para milissegundos. trainClaim exige now>=end, credita XP, remove registro, incrementa trained. Servo permanece ocupado até recolha, mesmo após fim do prazo. Sem ouro, diamantes, XP do herói ou XP profissional como recompensa. Não há cancelamento/reembolso no fluxo inspecionado.
Eficiência base XP/h: 80,60,37,5; ouro/XP: 2,1,8333,1,8667; ossos/XP: 0,05,0,05,0,0533. Treinos curtos privilegiam velocidade; disciplina é ligeiramente mais econômica em ouro por XP base; vigília reduz frequência de interação. Não confundir XP/h com ganho por ação do jogador.

## 3. Profissões
| ID | Nome | Atividade típica |
|---|---|---|
| gather | Coletor | Coleta |
| scout | Batedor | Reconhecimento, escolta |
| scholar | Investigador | Investigação |
| producer | Artífice | Produção |
| steward | Intendente | Apoio, contratos, administração |
| guard | Sentinela | Defesa |
| raider | Caçador | Incursões, caçadas |
Nível L=floor(sqrt(XP/50)); início 50L², próximo 50(L+1)². Bônus=0,35L/(L+4), multiplicador 1+bônus. Não há teto artificial de nível, mas bônus tende a 35% sem alcançá-lo em nível finito. XP é inteiro seguro não negativo. Profissão principal é maior XP positivo, desempate pelo ID. Um servo pode desenvolver todas as profissões.
| Nível | XP mínimo | Bônus |
|---:|---:|---:|
| 1 | 50 | 7% |
| 3 | 450 | 15% |
| 5 | 1250 | 19,44% |
| 10 | 5000 | 25% |
| 20 | 20000 | 29,17% |
Missão usa profissão pertinente, não necessariamente a principal. Caçada com quarry prioriza raider; exceções por job/nome/ID precedem mapeamento por tipo. Coleta gather, reconhecimento scout, investigação scholar, apoio/contrato steward, caçada/incursão raider, domínio explícito steward e demais domínio guard; Geral depende de INT/CAR/material, fallback steward para tipo desconhecido.
XP profissional por missão = max(1,round(minutos×0,20×(1+0,12(tier−1))×fator)), fatores excepcional 1,25, sucesso 1, parcial 0,45, fracasso 0,2. Só participantes servos, na recolha; atraso não gera XP adicional. Exemplo 60 min tier 3 sucesso: 15 XP. Migração professionVersion=1 recupera apenas missões recolhidas ainda retidas; não inventa serviço passado.

## 4. Aprendizado no trabalho
Sentinelas saudáveis recebem 2 XP por hora simulada de guarnição; incursão defensiva concede (12 vitória ou 4 derrota)+rank. Trabalhadores recebem 3 XP de artífice por hora em que há produção material ou ouro; estoque cheio pode interromper aprendizado produtivo. Assalto territorial concede caçador 8+2rank no sucesso ou 3+rank na falha; XP de combate do servo 12+5rank ou 4. Escolta de caravana recebe batedor 10 e sentinela 8 sem perda, 4 em cada com perda. Não atribuir essas taxas a tempo real fora do avanço simulado. Limites offline e capacidade documentados em ECONOMIA_V084.md.
Crônica preserva picos de especialização, quantidade de especialistas, versatilidade (>=2 profissões nível 1), variedade de profissões, XP total e maior nível. Estado atual pode diminuir por consumo de servos.

## 5. Especializações industriais
Cinco famílias: wood Carpintaria, stone Lapidação, iron Fundição, herbs Tecelagem e alquimia, crystal Oficina rúnica. craftXP separado de professions. Rank industrial R=floor(sqrt(craftXP/50)), bônus=0,20R/(R+4), assíntota 20%. Velocidade= (1+0,55P/(P+18)) × multiplicador Artífice × (1+bônus industrial), P=actorPower nos atributos de trabalho local. Tempo por unidade=max(60000,ceil(minutos nominais×60000/velocidade/1000)×1000) ms. Atributos de trabalho: ervas SAB/DES, cristal INT/SAB, demais FOR/CON. Ordem congela duração por unidade; experiência posterior não acelera retroativamente. Ao recolher n unidades, XP=max(1,round(minutos nominais×0,20))×n para Artífice e família industrial, se existe ator. Moradores autônomos sem servo não geram XP de servo. Seleção recomenda primeiro não reservados para combate, depois menor tempo e ID. Não confundir bônus de velocidade com redução percentual direta de duração.

## 6. Conquista e domínio regional
Região conquistada quando vitórias >= threshold e guardião derrotado, ou consta em legacyConquests. Acesso depende de conquistas exigidas, exceções sandbox e legacyAccess. Assentamento conquistado não equivale a região conquistada. Domínio exige conquista regional. Escolha de caminho permanente, nível 1–3, sem troca implementada. developDomain exige caminho válido e consistente, recursos suficientes; paga ouro e ossos.
| Caminho | Efeito por nível | Efeito máximo |
|---|---|---|
| Cofre tributário (coffer) | +20% ouro de tributo | +60% |
| Ossuário regional (ossuary) | +2 ossos de tributo | +6 |
| Posto de vigília (watch) | +4 pontos percentuais de chance | +12 p.p. |
Custo do próximo nível n: ouro=(180+40r)n; ossos=(6+2r)n. Total até nível 3: 6×base. Tributo diário manual por região conquistada: ouro round((30+15r)×(1+0,20L se coffer, senão 1)); ossos 2+r+(2L se ossuary, senão 0). Dia America/Sao_Paulo; sem acumular dias perdidos no fluxo tribute. Exemplo rank 0: custo total 1080 ouro/36 ossos; coffer máximo 48 ouro/dia contra 30 base, retorno simples 60 recolhas ignorando ossos e custo de oportunidade. Ossuary máximo 8 ossos/dia contra 2 base, retorno simples 6 recolhas em ossos ignorando ouro.
IMPORTANTE: watch aplica-se apenas ao ramo não gerado de missionChance: clamp(base+0,04L,0,005,0,95). Missões geradas retornam antes desse bônus; não prometer benefício universal a todas expedições. Posto regional watch é distinto de posto de vigília comunitário e Torre da Cripta.

## 7. Melhorias da Cripta
| ID | Construção | Máximo | Ouro base | Ossos base | Efeito |
|---|---|---:|---:|---:|---|
| altar | Altar de Vínculo | 5 | 200 | 8 | +0,03 vínculo por nível, limitado a 1 |
| torre | Torre de Vigília | 3 | 300 | 12 | +25% capacidade base por nível e +2 defesa territorial por nível |
| cripta | Cripta de Servos | 4 | 250 | 10 | +1 vaga de esquadrão e treino a cada 2 níveis |
| biblioteca | Arquivo de Grimórios | 3 | 280 | 10 | +1 essência máxima do herói por nível |
| forja | Forja de Vértebras | 4 | 220 | 10 | +1 no termo de ataque do servo antes de vínculo e saúde |
Custo nível n = base×n; total até N = base×N(N+1)/2. Totais altar 3000/120; torre 1800/72; cripta 2500/100; biblioteca 1680/60; forja 2200/100. Todas: 19 níveis, 11180 ouro, 452 ossos. Torre multiplica capacidade com defesa e armazém, não soma 25% sobre estoque atual. Cripta não limita quantidade total de servos nem missões simultâneas. Forja não garante exatamente +1 dano final devido a arredondamento e multiplicadores. Nenhuma construção altera XP do Avatar Upgrade.

## 8. Evidências e pendências
P01–P03 [training.test.js](../tests/training.test.js): pagamento e recolha únicos, vagas e candidatos, migração e adulteração.
P04–P08 [professions.test.js](../tests/professions.test.js): sete profissões e curva, crédito por participante, adequação, migração e fusão, produção e defesa.
P09–P12 evidência de código: domainState/developDomain/tribute; missionChance ramo gerado; upgradeCost/upgrade; recipeTime/collect. tests/domains.test.js não encontrado pelo nome consultado; inventário real pendente no D13. Sem reexecução dos oito testes identificados. Nenhuma mudança de mecânica. Próximo D09: catálogos derivados do código, sem duplicação manual.
