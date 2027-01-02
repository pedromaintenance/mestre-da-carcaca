# Exploração, desafios e crônica — v0.8.4
Revisão aberta. Fontes: [exploration.js](../src/exploration.js), [minigames.js](../src/minigames.js), [engine.js](../src/engine.js), [chronicle.js](../src/chronicle.js), [objective-catalog.js](../src/objective-catalog.js). Código inspecionado (C), testes existentes identificados (T), sem nova execução.

## 1. Catálogo e descoberta
Baseline: 20 regiões, 50 localidades, 100 eventos autorais (dois por local, duas escolhas por evento), 154 espécies. São 100 eventos no total, não por região. A cobertura é descrita no primeiro teste de exploration.test.js. Catálogo de lore e resultados procedurais são distintos. A exploração seleciona local por região, exige herói saudável e livre, região aberta e ausência de encontro pendente. Incrementa visitas no sorteio, não apenas na vitória. Monstro encontrado registra espécie vista. Abandonar encontro não paga recompensa; abandonar desafio iniciado registra resultado parcial. Estado persistido: locations, results, visits, streaks, repeatDays, lastRevisit, active. Migração filtra IDs inválidos e limpa encontro incompatível com combate.

## 2. Sorteio de encontros
Enquanto há eventos inéditos, probabilidade de cena 45%, garantida após dois sorteios consecutivos de fauna naquele local. Sorteio de cena reinicia streak. Eventos pendentes têm peso igual. Depois de concluir todos os eventos locais, chance de reencontro 20% se ainda não registrado naquele dia na região. Limite diário incide na resolução, não no sorteio. Reencontro não substitui resultado original.
Fauna: guardião regional peso 1; demais max(2,8−floor(ameaça/1,5)). Se coexistem espécies simple e não simple, pesos simple multiplicados por 1,5×soma selvagem/soma simple; participação agregada simple 60%. Todos os pesos positivos. A seleção usa pool local, não catálogo inteiro.
Dia de exploração, mercado, automação e tributo usa dayKey, America/Sao_Paulo; conversas sociais usam dia UTC. Essa diferença é comportamento atual, não proposta.

## 3. Abordagens e dificuldade
Escore pessoal P=0,8×atributo primário+0,2×secundário. D=round((5 se CAR participa, senão 4)×1,48^rank+2×risco). Apoio A=min(limite pessoal,5,soma dos dois maiores escores de servos elegíveis ×0,08). Limite pessoal social 0,12P; demais max(0,5,0,3P). Motor usa formação de combate pronta.
Curva F(p,d)=clamp(r²/(1+r²),0,005,0,98), r=max(0,p)/max(1,d). Chance indicativa C=F(P+A,D); social min(C,F(CAR,0,75D)). Não é probabilidade final de vitória sorteada: determina dificuldade do minigame.
| C | Etapas | Bônus |
|---|---:|---:|
| <12% | 3 | 0 |
| 12% a <40% | 2 | 0 |
| 40% a <65% | 1 | 1 |
| 65% a <85% | 1 | 2 |
| >=85% | 1 | 3 |
Exemplo rank 0, risco 1, FOR 10 DES 5, sem apoio: P=9,D=6,C=69,23%, uma etapa, bônus 2.
Escolha do jogo por atributo primário e hash do ID do evento+opção: FOR dig/duel; DES maze/mosaic/duel; CON fish/maze; INT runes/cipher/seals/pipes; SAB alchemy/pairs; CAR guards. Palavras de cabos, corda e pesca podem forçar fish para FOR/DES/CON.

## 4. Desafios de campo
B=bônus 0–3. fieldRound cria sessão do herói com poder sintético 8+7B e adapta regras do jogo-base. Cada ação persiste estado; vitória intermediária cria próxima etapa; somente vitória final paga sucesso. Falha ou abandono encerra cena como parcial. Não existe pagamento independente por etapa. IDs de sessão e encontro impedem repetição de ação antiga.
| ID | Jogo | Vitória | Limite de campo |
|---|---|---|---|
| runes | Círculo de Runas | Reproduzir 5 glifos | 2+B erros |
| alchemy | Caldeirão de Essência | Total exato, >=2 ações | 6+B ações |
| maze | Labirinto de Ossos | Chegar à saída 5×5 | 9+2B passos |
| seals | Selos da Penumbra | Apagar 9 selos | 5+2B ações |
| dig | Escavação Sepulcral | Encontrar 4 relíquias | max(12,11+B) ações; 2+min(1,B) armadilhas |
| cipher | Cifra do Ossuário | 3 glifos distintos em ordem | 7+B tentativas |
| duel | Treino de Esgrima | 5 acertos se B=0, 4 se B=1, 3 demais | 6 turnos |
| fish | Pesca dos Afogados | Distância <=0 | 14+B turnos; tensão <9+min(2,B) |
| pairs | Memórias dos Mortos | 6 pares | 11+2B tentativas |
| mosaic | Mosaico de Vértebras | Ordenar 8 peças | 18+3B movimentos |
| guards | Guardas do Sepulcro | 4 guardas sem conflito de linha, coluna ou diagonal | 8+2B ações |
| pipes | Condutos de Essência | Conectar entrada e saída | 20+2B rotações |
Labirinto gera caminho garantido antes de paredes; mosaico embaralha por movimentos legais; condutos geram caminho e giram peças; guardas preservam uma solução ao bloquear casas. Pesca alterna blocos embaralhados de −1,0,+1; recolher reduz distância 2 e soma tensão 3, soltar aumenta distância 1 e reduz tensão 3, esperar reduz tensão 1, além da onda. Tensão nunca negativa; ruptura avaliada antes da vitória. Não afirmar que todos os desafios são igualmente fáceis ou que toda instância cabe no limite sem teste específico.

## 5. Recompensas e confiança
Rank r, risco k. Sucesso: XP=7+2r+3k, adicional 8+3k se recompensa XP; ouro=20+7r+12k apenas opção gold; ossos=2+floor(r/2)+k apenas opção bones; confiança 2 se trust, senão 1. Parcial: XP=2+floor(r/2), zero ouro, ossos e confiança. Reencontro bem-sucedido: floor(35% ouro), ossos max(1,floor(35%)) se havia ossos, XP max(2,floor(35%)), confiança zero. Parcial de reencontro XP 1. Exemplo rank 0 risco 1 gold: 32 ouro,10 XP,1 confiança; reencontro 11 ouro,3 XP,0 confiança.
Resultado original registrado uma vez inclusive parcial. Sucesso incrementa games, gameTypes e fieldWins; parcial não. Visita, confiança, evento concluído e vitória são métricas distintas. Reencontro atualiza apenas lastRevisit e repeatDays.

## 6. Crônica e objetivos
779 objetivos, 751 IDs chronicle: e 28 legados conforme baseline documentada e testes anteriores. Doze categorias: combate, bestiário, legião, expedições, exploração, assentamentos, alquimia, cripta/domínios, avatar, profissões, oficinas, logística. Catálogo deduplica par métrica|meta. Escadas de recompensa: ouro round(base×(1+0,65log2(i+1))), XP ceil(0,32×ouro), i inicia zero; diamante opcional somente último degrau; ossos floor(baseBone×(1+0,4i)). Objetivos regionais têm recompensas próprias.
Crônica version 1: counts e peaks. Contadores acumulam eventos efetivos (missões bem-sucedidas, excepcionais, >=7200s, rituais, vitórias de campo, incursões, cofres). Picos registram máximos históricos de legião, níveis, equipamentos, profissões, trabalhadores, guardas, atributos etc. Não confundir pico com estado atual. Nível necromântico da crônica 1+floor(sqrt(XP/40)), distinto dos atributos Avatar Upgrade. Bestiário visto reúne vistos, reanimados, derrotados, cadáveres e combate atual, filtrados pelo catálogo.
Migração inicial reconstrói somente evidências disponíveis: missões recolhidas retidas, eventos bem-sucedidos, último reencontro, última incursão vencida por local, log ritual reconhecível, melhorias alquímicas existentes. Não reconstrói toda história perdida. Migrações seguintes sanitizam chaves e preservam máximos.
Recolha quest/questBatch calcula métricas antes de pagar; rejeita lista vazia, duplicada, desconhecida, já recolhida ou inelegível. Toda seleção validada antes de creditar ouro, diamantes, XP, ossos. Recompensas do lote não desbloqueiam outros objetivos dentro do mesmo lote. questClaims impede duplicação.

## 7. Reconhecimento e integração
Reconhecimento por expedição e visita direta são vias distintas de conhecer local. Missões permanentes e desbloqueios são tratados em mission-generator.js e MECANICAS_V084.md; não confundir visita de exploração com conclusão de reconhecimento. Futuro mapa deve preservar IDs de região, local, evento e espécie; não substituir resultados existentes por eventos gráficos. Não há integração espacial implementada.

## 8. Evidências e pendências
[Testes exploração](../tests/exploration.test.js): X01 catálogo e cobertura; X02 migração; X03 persistência e ações duplicadas; X04 parcial; X05 fauna e garantia; X06 atributos e apoio; X07 abandono; X08 cobertura e tamanho; X09 validação.
[Testes crônica](../tests/chronicle.test.js): X10 catálogo e recompensas; X11 migração; X12 contadores; X13 picos; X14 vitória final e reencontros; X15 território; X16 recolha transacional; X17 tamanho de save.
Arquivo tests/minigames.test.js não encontrado; inventariar testes específicos dos jogos pelo nome real no D13. Exemplos calculados manualmente. Nenhum motor alterado. Próximo D08.4.
