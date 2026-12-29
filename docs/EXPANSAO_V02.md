# Mestre da Carcaça 0.2.0 — A Carcaça Desperta

## Conteúdo entregue
- 18 regiões conectadas por requisitos de domínio. O atlas mostra as rotas bloqueadas e abertas.
- 113 espécies jogáveis: 15 anteriores, 64 adaptações distintas dos ciclos 131–141 do Monstros Carcaça (duas duplicatas nominais consolidadas), 34 propostas de jogo originais. As adaptações não promovem os registros a cânone.
- 209 expedições: 6 gerais, 90 ordens regionais (5 por região), 113 caçadas a espécies. Caçadas bem-sucedidas recuperam cadáveres; não contam como vitórias de domínio/guardiões.
- 20 objetivos de campanha com recompensas únicas.
- 18 guardiões regionais (a espécie mais ameaçadora de cada região), com recompensa única por vitória direta. O domínio segue a contagem de vitórias anterior, preservando o progresso.
- 5 construções: altar (comando), torre (espaços de missão), cripta (tamanho do esquadrão), biblioteca (essência), forja (ataque dos servos).
- 8 minigames jogáveis com o necromante ou um servo livre: Círculo de Runas, Caldeirão de Essência, Labirinto de Ossos, Selos da Penumbra, Escavação Sepulcral, Cifra do Ossuário, Treino de Esgrima e Pesca dos Afogados.
- Sessões dos minigames persistidas a cada ação, 2 vitórias remuneradas por jogo e 12 no conjunto/dia. Treino ilimitado sem recompensa adicional. Atributos do participante afetam a margem de erro ou opções, onde aplicável.
- Combate tático: 6 ações, seis perfis inimigos, fraquezas, resistências, intenções anunciadas, veneno, carapaça, enfraquecimento, dreno e comando de servos. A batalha usa atributos reais importados quando disponíveis, com valores provisórios no modo local.
- Arte raster original da Oficina aplicada aos encontros, fichas, exército e batalha. Não são sprites profissionais animados.
- Laboratório isolado em `?teste=1`: 18 regiões acessíveis, 2.500 ouro, 15 diamantes, 7 servos, 100 ossos e atributos experimentais. IndexedDB no perfil sandbox, não altera o perfil ativo nem sincroniza.
- Modo normal com save schema 1 compatível e migração aditiva dos campos antigos. Não há necessidade de reimplantar Apps Script. Ainda não há multiplayer, rascunhos da Oficina não são promovidos automaticamente, e o saldo offline não é anti-cheat.

## Roteiro de teste
1. No jogo normal desafiar Rato de Cripta, derrotá-lo e reanimá-lo por um diamante.
2. Enviar o servo em uma expedição ou caçada, fechar o jogo e aguardar o relógio real. O necromante pode fazer outra atividade.
3. Abrir Rituais, escolher o necromante ou servo livre e testar os oito desafios; o estado sobrevive ao fechamento.
4. Recolher objetivos pela Crônica e construir na Cripta. Após as vitórias exigidas, viajar pelo Atlas e receber tributos diários nas regiões dominadas.
5. Usar o modo teste para verificar conteúdos avançados imediatamente, sem contaminar o save real.
6. Para offline, abrir a página online uma vez até a instalação do service worker; testar novamente com rede desligada.
7. Para sincronizar, voltar ao modo real e seguir o login já existente. O autosave remoto permanece a cada 60 minutos enquanto a aplicação está ativa e conectada.

## Balanceamento (provisório)
O motor conserva a progressão pela raiz quadrada para reduzir crescimento explosivo. Espécies adaptadas usam ND e PV como referências, não reprodução literal das fichas de mesa; ataques/recargas foram ajustados ao jogo. O preço de reanimação permanece 1 diamante para qualquer espécie, com capacidade de comando como restrição por esquadrão. Expedições têm 15–95% de sucesso, conforme atributos e composição. Não existe monetização.

## Atualização 0.2.1
- 12 minigames: além dos oito iniciais, Memórias dos Mortos (pares), Mosaico de Vértebras (puzzle de deslizamento), Guardas do Sepulcro (disposição sem colisão de linhas/colunas/diagonais), Condutos de Essência (rotação de tubulações). Permanece o limite de 12 vitórias remuneradas por dia, total.
- Todos os seis perfis de servo possuem poderes ativos: dano, flanco/evasão, escudo, ruína arcana, peçonha ou dreno. Dependem dos atributos individuais, consomem essência e têm recarga. Os 64 registros adaptados preservam o nome do ataque ou os movimentos do DW onde disponíveis; os efeitos precisam de curadoria adicional para se tornarem idênticos às referências de mesa.
