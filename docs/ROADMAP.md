# Roadmap
- v0.1: combate, 15 espécies, reanimação, 6 missões, 3 regiões, PWA, save local, backend de snapshot e integração de XP.
- v0.2: validar implantação real, mapa navegável, especializações das criaturas, refinar balanceamento por simulação e UX.
- v0.3: necrópole, essência e matéria óssea, construções, pesquisa, equipamentos.
- v0.4: conquista territorial com facções, defesa, expedições militares, economia local.
- v0.5: rituais, mineração, pesca, masmorras e outros minigames, arte original completa.
- v1.0: campanha sistêmica, conteúdo de longo prazo, migrações e resolução de conflitos de saves.

## v0.1.1 — Autenticação e preparação cooperativa
- Implementado: perfis exclusivos Pedro/Cacau, OAuth Google com PKCE, propriedades privadas de e-mail, isolamento de saves e XP, workflow GitHub Actions.
- Validação operacional pendente: OAuth real, implantação Apps Script, teste de CORS e PWA por conta.
- Projeto futuro: protocolo de convite/aceitação e reservas de criaturas em missões cooperativas, descrito em COOPERACAO.md.

## v0.1.2 — Identidade somente na sincronização
- Jogo local aberto sem conta; autenticação no Apps Script com Session.getActiveUser e e-mails privados.
- Dois deployments do mesmo Apps Script, handoff de uso único e sessão por jogador. Sem cliente OAuth personalizado.
- Próximo: validar as duas implantações e o retorno Google/Pages; depois implementar expedições cooperativas.

- Backend 0.1.4: códigos de diagnóstico de login, sem exposição de contas ou credenciais; validação ao vivo pendente. Compatível com frontend 0.1.3 e Sync 0.1.2.
- Backend 0.1.5: escopo de identidade explícito e página de concessão de consentimento Google; sessão só criada com identidade ativa e efetiva verificadas. Teste real pendente.

- Oficina v0.1: editor procedural, PNG LPC importável, 15 fichas de referência, arena isolada e exportação local. Próximo: curadoria visual e combate de esquadrão no jogo principal.

- Oficina v0.2: 81 referências, anatomias raster originais (32 + legado), 20 paletas, 6 camadas, galeria, ficha de jogo, variantes e biblioteca persistente IndexedDB. Arena com testes de atributos, resistências e habilidades. Próximo: catalogar animações, importação de pacote no motor principal e combate de esquadrão.

## v0.2.0 — A Carcaça Desperta
- 18 regiões, 113 criaturas, 209 expedições (incluindo caçadas), 20 objetivos, 5 construções, 8 minigames e 6 perfis de IA tática.
- Atlas com desbloqueios, tributo diário, guardiões únicos; arte raster da Oficina nos encontros, servos e combate; laboratório isolado para testar o conteúdo avançado.
- Mantido o schema 1, autenticação e sincronização Apps Script; novas propriedades persistidas no snapshot.
- Próximo ciclo: refinar combate a partir de testes reais, individualizar poderes das criaturas/servos, animações e cenários, eventos de exploração, sucessão de chefes e modos de missão cooperativa. Ampliar a curadoria e importação dos rascunhos da Oficina para a biblioteca publicada.

## v0.2.1 — Poderes e enigmas
- 12 minigames. Poderes ativos de servos por perfil com recarga, atributos e custo de essência; assinaturas de ataque e referências DW visíveis na ficha.
- Próximo: especializar cada criatura com efeitos distintos, acrescentar animações e combates com múltiplos inimigos, explorar cooperação e eventos regionais.

## v0.2.2 — Cache PWA
- Módulos e CSS com identificador de versão; precache de respostas novas por build, navegação offline consistente, sem apagar IndexedDB ou saves. Corrige mistura de interface nova e código antigo em atualização.
- Endereço direto de recuperação em \`oficina/jogar.html\`, com o mesmo armazenamento por perfil, caso o documento antigo permaneça no cache.

## v0.2.3 — Celebração de recompensas
- Modal de resultado em vitórias, coleta de expedições, rituais, objetivos, tributos, reanimação e melhorias de construção.
- Ícones, revelação escalonada, ganhos efetivos (ouro, diamantes, XP, matéria óssea, cadáveres e XP dos servos) e marcos de nível/região. Diferencia sucesso excepcional, parcial e fracasso; treino sem prêmio não inventa ganhos.
- Interface responsiva, diálogo nativo com foco, Escape e botão Continuar. Respeita a preferência de movimento reduzido. Exibição somente após persistir o resultado, sem modificar economia, schema ou backend.
- Próximo: animação de golpes e estados, poderes exclusivos, eventos narrativos e exploração.

## v0.2.4 — Quadro de expedições e esquadrões
- Interface de jogo: cartões paginados de missão, filtros em botões, seleção de região por cartões e tela de detalhes com vagas +. Necromante, servo recomendado pelo peso dos atributos, último uso e demais recentes; elegibilidade real, capacidade de comando e troca/remoção de cada vaga.
- Uso recente registrado no início de missão, combate ou ritual, persistente por servo no save. Recupera histórico ainda presente nos saves antigos. Seleção de participante de ritual e servos de combate utiliza a mesma oficina de cartões.
- Tipografia compacta, cantos de até 2px nos painéis, cartões e controles do jogo, com áreas de toque preservadas.
- 12 contratos de campo em 3 cadeias, totalizando 221 missões. Adaptações originais dos encontros propostos nos ciclos 139, 140 e 141 do repositório Monstros Carcaça. Êxito desbloqueia a etapa seguinte; parcial/fracasso permite tentar novamente. Nenhuma canonização.
- Próximo: poderes exclusivos, combate visual, mais contratos dialogados, melhorias de navegação do Atlas e cooperação.

## v0.2.5 — Legião e domínios
- Bestiário progressivo: avistada ao iniciar combate, derrotada ao vencer/caçar com sucesso, reanimada após conversão. Migração reconstitui a evidência existente sem revelar espécies desconhecidas. Fichas com habitat, histórico, poderes e acesso a caçadas.
- Exército com cartões individuais, nível conforme a progressão de XP já existente, barras de evolução, seis atributos, especialidade, disponibilidade e favoritos persistentes. Pesquisa de espécie/região e filtros de estado. Favoritos não alteram a sequência de recomendação da seleção de missões.
- Atlas de domínios: depois da conquista existente, escolha uma especialização permanente entre Cofre (+20% ouro de tributo/nível), Ossuário (+2 ossos de tributo/nível) e Vigília (+4 pontos percentuais de chance regional/nível, teto de 95%). Três níveis, custo crescente e tributo explícito uma vez por dia. Não exige novo guardião para preservar conquistas anteriores.
- 18 ordens diárias pós-conquista e cinco objetivos novos: 239 missões totais, 25 objetivos, 18 regiões, 113 espécies. Cada ordem é reservada ao despacho no dia de São Paulo, não pode duplicar ativa e contabiliza sucesso/excepcional.
- Combate com cartões de habilidade, essência, descrição e animações de variação real de PV em turnos não finais. Popups de recompensa mantidos.
- Cache PWA atualizado, schema 1 preservado, 55 testes. Balanceamento inicial sujeito a experiência real.
- Próximo: estações interativas na cripta, habilidades individuais por espécie (sem multiplicar bônus indefinidamente), expedições militares com guarnições/defesas, novos minigames vinculados aos territórios e cooperação de dois perfis com salvamento seguro.

## v0.2.6 — Interface de campanha compacta
- Grades dimensionadas por largura e altura úteis: atlas, encontros, domínios, acervo, missões, rituais, construções, objetivos e histórico. Caso a grade ultrapasse a área útil, recalcula a paginação retirando uma linha completa; sempre conserva pelo menos uma linha.
- PC: cabeçalho/HUD na mesma faixa, maior largura útil, grupo regional e equipe lado a lado, expedição e preparação em colunas, batalha e ações em painéis, configurações e cripta compactas.
- Celular: dois cartões por linha na maioria dos catálogos, cronômetros em largura integral, alvos de toque preservados, métricas compactas e sem cortar descrições. Telas excepcionais (paisagem baixa, ficha extensa, configurações) mantêm rolagem interna em vez de esconder ações.
- Mantidos os cantos de 2px, o equilíbrio, contratos, progressão, o save e o backend. Cache PWA com o novo módulo de layout.
- Próximo: estações interativas da cripta, catálogo de habilidades por espécie, guarnições e rituais territoriais, com cooperação em fase posterior.

## v0.2.7 — Cripta como base de operações e save explícito
- Cabeçalho: botão Salvar em PC/celular; estado local, pendente, offline, erro ou confirmação da nuvem com hora de São Paulo. Configurações em engrenagem separada. O botão local nunca afirma que houve envio remoto.
- Sincronização: confirma cada pedido idempotente antes de enviar o snapshot atual; se o pedido antigo tiver sido aceito após timeout, retoma o mesmo ID e envia a continuação antes de confirmar. Reabre o save remoto mais recente ao iniciar um aparelho cujo local estava limpo; alterações concorrentes são preservadas e exigem resolução explícita. Sem mudanças no Apps Script.
- Oito estações clicáveis: reanimação, treinamento, tesouraria, mercado, grimórios, vigília, forja/construções e legião. Tesouraria mostra tributos diários dos territórios conquistados. Grimórios consultam os seis perfis de poder existentes.
- Treinos de 15 min, 1h ou 4h: investimento de ouro e ossos, ganho individual de XP calculado pelos atributos (bônus limitado a 25%), uma vaga inicialmente e mais uma a cada dois níveis da Cripta de Servos. O servo permanece ocupado até recolher XP, inclusive offline. Sem ganho de ouro, diamante ou XP do necromante. Três objetivos cumulativos, total 28.
- Schema 1 e backend preservados. A atualização abre o cache PWA novo. Usar a versão atual nos dois dispositivos evita que uma versão antiga ignore a ocupação por treino.
- Próximo: guarnições e defesa territorial, ordens táticas vinculadas ao domínio, habilidades de espécies além dos seis perfis e rituais ligados a regiões. Depois, cooperação Pedro/Cacau com protocolo de reserva e confirmação de saves.

## v0.2.8 — Formação de combate permanente
- Escolha servos no painel de combate uma única vez; a formação persiste entre confrontos, deslocamentos, reabertura offline e sincronização dos aparelhos. A escala de missões continua independente.
- Servos escolhidos que estejam em missão ou treino permanecem no painel (marcados como ocupados) e retornam automaticamente à formação disponível quando liberados. O jogo usa somente servos livres, respeitando os limites de comando e de vagas existentes; nenhum servo é reservado só por integrar a formação.
- Sem novas travas, custos ou mudanças econômicas. Schema 1 e backend preservados; um save anterior sem formação inicia vazio, exceto se tiver combate ativo, cuja equipe é recuperada.
- Próximo: guarnições e defesa territorial, ordens táticas de domínio, poderes individuais e rituais regionais; cooperação após estabilizar essas estruturas.

## v0.2.9 — Caminhos, assentamentos e micro-eventos
- Referência direta ao repositório Monstros Carcaça (revisão 6d35b0a, Atlas de superfície e ciclos XVII–CXL selecionados). 50 localidades de exploração (âncoras documentadas, comunidades candidatas e espaços originais de jogo), 50 moradores com retratos raster e 100 cenas específicas, cada uma com duas abordagens. Grama-Cortada e Cauda entram como ramais opcionais, sem modificar requisitos existentes.
- 20 regiões, 119 criaturas, 257 missões. Quatro criaturas adaptadas de propostas do Ciclo LV e dois guardiões originais para os ramais. Fauna de cada localidade explicitamente definida; todos os guardiões e espécies continuam alcançáveis. Sem homologar rotas, ocorrências, comunidades ou fatos de campanha.
- Exploração substitui a grade de desafio direto: escolha um local, explore, encontre fauna ou cenas; pode evitar confrontos. Encontros e decisões persistem offline, sem rerrolar ao reabrir. Formação de combate permanente preservada.
- Eventos usam os atributos do necromante e apoio limitado dos servos livres, com chances distintas e recompensas reais. A resolução inaugural só paga uma vez; após as duas histórias locais, reencontros diários regionais podem aparecer com prêmio reduzido. Confiança de NPC e crônica das cenas persistem.
- Painel de histórias por região em Crônica > Exploração. Layout compacto em celular, priorizando exploração/decisão; cartões e botões, sem formulários. Cache PWA atualizado e schema 1/backend existente preservados.
- Catálogo e referências: [EXPLORACAO_MICROEVENTOS_V029.md](EXPLORACAO_MICROEVENTOS_V029.md).
- Próximo: ampliar densidade de locais com as demais comunidades do Atlas, conversas e reputação com consequências encadeadas, eventos condicionais ao domínio/horários e fauna com habitats específicos, missões abertas por NPCs e defesa territorial.

## v0.2.10 — Catálogos contínuos
- Removida a paginação dos catálogos e seletores, com rolagem vertical interna, cabeçalho/HUD/navegação fixos, posição de leitura por tela e cache de sprites.
- A grade responde apenas à largura disponível; nenhum limite de conteúdo baseado na altura. Saves, economia e backend intactos.
- Próximo: refinar exploração e eventos regionais a partir do uso real; melhorar filtros e ordenação do exército quando a coleção crescer.

## v0.3.0 — A Legião e o Preço do Poder
- Progressão fixa em dez patamares (Grama-Cortada → Boca do Abismo); vitória sobre guardião mais contagem regional para abrir caminhos; atributos do Avatar Upgrade sem bônus pelo nível necromântico.
- 154 espécies (35 humanoides novos), 296 expedições, 50 assentamentos, 100 eventos e 12 rituais. Vínculo por CAR/SAB, PV e essência persistentes, recuperação paga, quinze equipamentos e cinco materiais além de ouro/ossos/diamantes.
- Assaltos temporizados, cofres, trabalhadores, guarnições e fortificação; incursões de 12h. Sem limite global de comando ou expedições, com pequenas equipes táticas por missão. Saves anteriores mantêm conquistas, servos e acesso já adquirido.
- Teste de 100 expedições paralelas, migração, recursos/raids offline, integridade de inventário, curva de dificuldade e custo de combate.
- Próximo ciclo: acompanhar economia real (ouro líquido/hora, recuperação, estoque e uso dos servos); calibrar dificuldade por patamar; aprofundar raids com escolhas táticas, níveis de ameaça, produção especializada, contratos comerciais e cooperação entre necromantes.

## v0.3.1 — A legião em serviço
- Atalho de envio dos servos mais fracos para missões/assaltos, com revisão de chance, tempo e participantes antes de confirmar; formação de combate equivalente.
- Filtros Todos, Meus assentamentos e Assaltos; sinalização de assalto concluído. Torre de Vigília abre os domínios próprios.
- Próximo: lotação coletiva em funções produtivas e guarnições, conforme testes reais de economia.

## v0.3.2 — Revisão de equipe compacta
- Corrigir dimensões herdadas dos retratos; condensar confirmação de missões, assaltos e formação em uma janela com cinco servos e controles visíveis.
- Regressão visual: verificar geometria de retratos, ausência de sobreposição e visibilidade da equipe completa em celular, paisagem e PC.

## v0.4.0 — Alquimia da Carcaça
- Integrar minigames às abordagens dos 100 microeventos, com 12 mecânicas, atributos de campo, margens de erro, escalonamento de etapas, persistência offline e resultado único por encontro.
- Substituir o salão de arcade por cinco rituais: fusão, sacrifício, ebulição, reconstituição e destilação. Previsão de custos, participantes elegíveis, preservação de equipamentos e validação transacional.
- Próximo ciclo: medir economia de ossos e essência por patamar; personalizar desafios pela narrativa e testar rotas alternativas de progressão e especialização dos servos.

## v0.4.1 — A grande Crônica
- Expor 636 objetivos permanentes, nove categorias, marcos locais nas 20 regiões e desafios longos da legião, da alquimia e de evolução no Avatar Upgrade.
- Manter as recompensas originais e registrar recordes, vitórias, missões, incursões, coletas e rituais de modo persistente.
- Interface compacta com pesquisa, filtros, contador de prontos e recolha individual/coletiva de recompensas, sem paginação.
- Próximo ciclo: objetivos de campanha encadeados por região, recompensas cosméticas e especializações; ajustar economia conforme feedback real.

## v0.5.0 — O quadro vivo de expedições
- Vinte vagas procedurais persistentes (quatro por nível), contando ofertas abertas e em curso. Reposição de uma única vaga do mesmo nível ao recolher o resultado, inclusive fracasso.
- N1/N2: referência fixa de cinco recém-reanimados com a menor combinação relevante de atributos do bestiário, 70%/50%; N3/N4: média ponderada da legião (70%/50%); N5: cinco melhores para os atributos da oferta (60%). Referências de vida plena; ferimentos reduzem a chance real. Menos de cinco servos: média disponível e substitutos fracos para as vagas do N5. Calibração acima de N2 recalculada antes do envio; dificuldade, resultado e prêmio congelados no despacho.
- Cinco participantes por oferta procedural desde a primeira cripta; seleção manual ou envio dos mais fracos. Combate e expedições de história preservam seus limites.
- A Cripta é a fonte inicial. Explorações reais, resolução de eventos, assentamentos próprios e regiões conquistadas introduzem novos contratos nas vagas que girarem. Caçadas continuam no Bestiário e contratos narrativos/ordens diárias têm acesso contextual.
- Recompensas de recursos e ofertas raras de N4/N5 com diamante ou equipamento regional, concedidas apenas no sucesso completo. Duração, economia e recompensa visíveis antes de enviar; pop-up de conclusão e aviso da nova oferta.
- Snapshot schema 1 preservado; módulo pré-cacheado para PWA. As expedições antigas em curso seguem até recolhimento normal.
- Próximo ciclo: telemetria local da taxa de sucesso por tier, taxa de ouro líquido por hora, saúde/essência, especialização das equipes, cadeias procedurais de eventos e contratos de cooperação. Ajustar frequência de prêmios raros após playtest.

## v0.5.1 — Trabalho permanente no mundo
- Mantém as 20 ofertas rotativas (4 por nível) como catálogo independente. Nenhum limite global de expedições: missões permanentes desbloqueadas coexistem com as rotativas e reabrem após recolher o resultado.
- Cada localidade de uma região acessível tem reconhecimento repetível. Sucesso mapeia o local e abre cinco tarefas de campo; não simula vitória de evento, visita pessoal ou conquista. Explorar pessoalmente também libera o local.
- Cada evento resolvido com sucesso abre um contrato contextual, cada assentamento próprio cinco tarefas de coleta, produção e defesa, cada região dominada quatro tarefas administrativas, investigação e incursão. Contratos de história e ordens diárias continuam separados.
- Graças aos IDs determinísticos, o catálogo permanente é reconstruído ao ler o mundo em vez de armazenar centenas de ofertas no save. Expedições ativas preservam seus snapshots e dificuldade/resultado. A calibração segue os 5 patamares da v0.5.0; diamantes e equipamento raro são reservados ao quadro rotativo, sem farm garantido de uma recompensa rara.
- A aba Mundo filtra por região, local e origem; atalhos em Exploração, Assentamentos e Domínios. Reconhecimento pode ser enviado sem deslocar o necromante.
- Próximo ciclo: especializações profissionais cumulativas dos servos (coleta, reconhecimento, administração, defesa e investigação) usando o histórico das tarefas permanentes.

## v0.6.0 — Ofícios da legião
- Sete profissões: Coletor, Batedor, Investigador, Artífice, Intendente, Sentinela e Caçador, com XP próprio por servo, progressão quadrática (50 × nível²), bônus restrito à função de 35% × nível/(nível+4). Não altera atributos nem dano de combate. N1/N2 permanecem fixas; referências de N3–N5 mantêm atributos como base.
- Experiência por duração nominal e resultado de expedições, inclusive aprendizado reduzido em fracassos. Envio congela ofício e resultado; coleta única credita participantes. Assaltos treinam Caçador; sentinelas saudáveis treinam durante a lotação e incursões; artífices treinam somente em horas produtivas, com bônus fracionário preservado no cofre. Mantém limite de 72 horas de produção offline e resolução de uma incursão por janela perdida.
- Cartões de profissão, filtro de especialistas, ficha detalhada, recomendação por atividade, pop-up de desempenho e 57 novos objetivos (693 no total). Fusão soma XP profissional. Migração uma única vez, recuperação do histórico de missões recolhidas ainda disponível.
- Próximo ciclo: opções de gestão em massa, lotações recomendadas por função e prioridades de cura/produção; depois, cadeias de produção e equipamentos profissionais com recursos, mantendo a exigência de atributos do Avatar Upgrade.

## v0.6.1 — Comando da legião
- Recolha de todas as missões prontas em transação única, inclusive mais de 30; resultado e premiação agregados, renovações rotativas e desbloqueios permanentes preservados.
- Cura coletiva de PV, essência ou ambos. Previsão exata do ouro, tratamento de todos ou no orçamento (necromante e gravidade primeiro, pulando tratamentos que não cabem); guardas e trabalhadores elegíveis. Impede gasto acima da cotação e tratamentos de servos em atividade incompatível.
- Administração territorial: resumo de cofres, produção por recurso/h, risco de incursões, depósitos cheios; recolha de todos os cofres; lotação coletiva por aptidão profissional com seleção manual e prioridade baixa para equipe fixa; retirada coletiva por função. Corrige validação antiga de servo ocupado.
- Arsenal: lotes de 1, 5, 10, 25 ou máximo até 1000, com orçamento total e receitas existentes, sem desconto ou duplicação.
- Próximo ciclo: cadeias de fabricação temporizadas, oficinas territoriais, insumos refinados, especialização de produção e rotas logísticas; depois, delegação de rotinas recorrentes com limites de recursos.

## v0.7.0 — Economia da Carcaça
- Oficinas instaladas em assentamentos próprios com 90 ouro, 4 madeira, 4 pedra; especialidade determinada pelo recurso regional (carpintaria, lapidação, fundição, tecelagem/alquimia, oficina rúnica). Cinco insumos refinados e 15 receitas de equipamento já existente, respeitando os patamares de acesso. Três unidades de matéria-prima por refinamento; equipamentos industriais custam 60% do ouro da compra direta mais insumos refinados, com tempo e trabalho como custo de oportunidade.
- Depósito central de matérias e refinados; encadeamento de materiais de múltiplas regiões (por exemplo madeira tratada e fibra alquímica em mantos). Apenas uma ordem por oficina, sem limite global de oficinas ou servos. Ordens de 1–100 unidades, insumos e teto de gasto reservados na confirmação, tempo por unidade congelado, recolha parcial ou automática. Nenhuma compra automática ilimitada; funcionamento offline por timestamps, sem alteração no backend.
- Artífices livres e saudáveis recomendados por atributos, profissão e especialização industrial; nenhum ganho de atributo de combate. Cinco especialidades acumulam XP e bônus de velocidade limitado; fusão preserva experiência. Ordens ocupam servos até recolha integral.
- Interface compacta em Cripta > Oficinas e atalho territorial, inventário de refinados, prévia do lote, tempo e custos; 21 objetivos industriais (714 totais).
- Próximo ciclo: rotas de transporte com caravanas, estoques locais de insumos, filas com prioridades e regras de reabastecimento/automação com orçamento diário e saldo mínimo. Aguardar feedback de economia e velocidade antes de alterar preços.


## v0.8.0 — Rotas da Carcaça
- Fonte exclusiva de lore para o ciclo: [Monstros Carcaça — Atlas XLI](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/docs/ATLAS_CIRCULACAO_MATERIAL_CICLO41.md) e [XLII](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/docs/ATLAS_DEPENDENCIAS_VULNERABILIDADES_CICLO42.md). Temas de despensas hobbits, circulação fluvial, minas/forjas/galerias de Thargrid, refúgio de Eldroth e trânsito costeiro; trajetos, duração, riscos e preços são abstrações lúdicas, não rotas homologadas nem afirmações sobre povos.
- Estoque bruto local usa o cofre existente; estoque refinado separado em cada domínio. Escolha local/central no despacho industrial; equipamento sempre vai ao arsenal central. Recolha convencional de cofre bruto permanece. Incursões também reduzem refinados locais em 45% se a defesa falhar.
- Caravanas entre quaisquer depósitos próprios: até 100 unidades por carga, frete central, zero a três escoltas livres, risco congelado no despacho, perda parcial de 25% arredondada para cima em caso de incidente, desgaste e XP de ofício. Sem limite global de caravanas; recolha individual/coletiva manual e tempo offline. Entregas não apagam material mesmo se o cofre estiver cheio; produção local pausa até liberar espaço.
- Comércio dos assentamentos próprios: compra/venda de cinco matérias-primas e cinco refinados; preço diferenciado por recurso regional; cota de 40 unidades por dia e assentamento nos dois sentidos. Preço de venda sempre abaixo do menor preço de compra do mesmo material. Não vende pessoas ou criaturas.
- Uma regra recorrente por oficina, com artífice, receita, estoque e quantidade fixos; orçamento global diário e reserva mínima de ouro. Não consome insumos nem inicia trabalho se o servo estiver ocupado, a oficina tiver ordem ou o saldo não permitir. Retoma a partir do tick atual, sem despesas retroativas. Lotes manuais não integram o limite de automação; regras processadas em ordem de configuração.
- 20 novos objetivos da Crônica (734 totais), validação de snapshots, cache offline e testes de regressão. Schema 1 e backend preservados.
- Próximo ciclo: rotas recorrentes por estoque mínimo/máximo, prioridades de abastecimento, armazéns com níveis, incidentes interativos e contratos de transporte provenientes dos NPCs conforme o atlas; medir custos e lucro real antes de ajustar economia. Posteriormente, missões cooperativas.

## v0.8.1 — Assentamentos vivos
- Mudança de direção: jogador investe e observa; a microgestão anterior é um painel avançado opcional, não o loop principal.
- 6.232 habitantes persistentes proceduralmente, distribuídos pelas localidades já existentes. Cada hora, residentes recebem um parceiro simétrico, uma atividade e uma âncora espacial simbólica; IDs estáveis permitem futura integração de mapas. Não há persistência individual de inventários, deslocamento ou relações complexas. População e nomes gerados não alteram o Atlas Monstros Carcaça.
- Instalações: produção comunitária, feira com compra/venda de excedentes, entreposto com despacho até a Cripta e vigília. Oficinas passam a produzir automaticamente com artífices locais na ausência de ordens manuais; armazéns, fortificações e registros econômicos preservam o motor existente. Gastos de operação ficam no cofre local (reserva 30); gastos de construção são explícitos. Simulação social offline limitada a 72h, sem gastos retroativos.
- Motor avançado preservado e ampliado: regras de abastecimento, filas, prioridades, contratos diários e opções de recuperação de incidentes. 759 objetivos, save compatível.
- Próximo: governadores com prioridades próprias, histórico de relações persistentes, eventos emergentes entre residentes, transferências entre comunidades, consumo e produção por famílias, interface cartográfica baseada em âncoras e IDs; validar economia e autonomia antes de ampliar complexidade. Não transformar o jogador em operador de estoque.

## v0.8.2 — Sociedade em movimento
- Referências: [Atlas XLII](https://github.com/pedromaintenance/monstros-carcaca/blob/main/docs/ATLAS_DEPENDENCIAS_VULNERABILIDADES_CICLO42.md) (circulação e vulnerabilidade, com limites explícitos de inferência) e [Atlas XLIV](https://github.com/pedromaintenance/monstros-carcaca/blob/main/docs/ATLAS_INVENTARIO_POVOAMENTO_CICLO44.md) (comunidades heterogêneas, sem censo canônico). Nenhuma nova geografia, rota ou população da lore foi declarada.
- 6.232 personagens procedurais: encontros individuais determinísticos, pontuação bilateral, relações derivadas de memória de 336 horas de calendário; contadores civis persistentes, histórico de oito ocorrências por local, núcleos de até quatro moradores com turnos. Interrupção de produção, desabastecimento, mutirões, disputas, celebrações e ajuda material civil.
- Provisões abstratas civis são contabilizadas separadamente: saldo inicial + produção - consumo + recebimentos - doações. A ajuda entre comunidades não cria recurso nem ouro para o jogador. Governança adapta estoque mínimo, reservas, lotes e venda; transporte físico autônomo prioriza outro domínio carente da mesma macro-região, quando aplicável. Gastos usam o cofre local, sem despacho retroativo.
- Exportação `carcaca.population.v1`, por local: IDs dos moradores, anatomia de referência, moradia, profissão, encontro, âncora espacial e coordenadas nulas para ligação futura. Nenhuma importação no Map Maker ainda.
- Próximo ciclo: personalidades, preferências, reputação e facções individuais com armazenamento compacto; interações com o jogador e consequências locais; calendário de acontecimentos, eventos de assentamentos que gerem expedições ou contratos; criar adaptador real ao schema do RPG Map Maker após estabilização da ferramenta. Moradias não implicam família biológica; mudanças demográficas e deslocamento físico ainda não implementados.

## v0.8.3 — Vozes da Carcaça
- Fonte de inspiração: [Cultura popular, festas e sátira — ciclo LXX](https://github.com/pedromaintenance/monstros-carcaca/blob/main/docs/CULTURA_POPULAR_FESTAS_SATIRA_CICLO70.md), que enfatiza trabalho, memória, descanso, conflitos e cultura cotidiana. Organizações, crenças genéricas e pessoas procedurais são abstrações da partida, não nomes de instituições ou religiões canônicas.
- Personalidade estável de cada morador altera probabilidades de cooperação e conflito após migração. Janela de relações mantém algoritmo anterior para horas já simuladas. Cinco organizações locais têm membros, influência dinâmica comparativa e tensões bilaterais derivadas de encontros.
- Interação voluntária do jogador por temas, até três conversas/local/dia UTC e uma/pessoa/dia. Afinidade e reputação de facção limitadas a ±100; memória pessoal de 24 contatos/local; sem ganho monetário direto.
- Missões comunitárias originadas por escassez, interrupção, disputa, mutirão ou celebração em local conhecido. Um pedido/local, intervalo mínimo de 24h, oferta expira em 48h; pedidos ativos preservam a ocorrência durante avanço offline e coleta única. Êxito, parcial e fracasso afetam bem-estar e reputação; pedidos de abastecimento/produção bem-sucedidos acrescentam apenas provisões civis contabilizadas. Quadro rotativo de 20 ofertas permanece intacto.
- 10 objetivos sociais (769 totais); nova seção de expedições, fichas políticas e memória, exportação JSON aditiva. Backend e cap offline preservados.
- Próximo: relações continuadas com NPCs e contratos ramificados; reputação que afete negociações, alianças e acesso, sem bloquear a campanha central; comunidades fantásticas adicionais revisadas no Monstros Carcaça; integração real com mapas após contrato estável de entidades/eventos. Famílias biológicas, cultos específicos, demografia, deslocamentos e política inter-regional não foram implementados.


## v0.8.4 — Histórias emergentes
- Referência de modelagem: [Rede material e estado de campanha](https://github.com/pedromaintenance/monstros-carcaca/blob/main/docs/REDE_MATERIAL_E_ESTADO_DE_CAMPANHA.md). Acordos são consequência da partida, não instituições, rotas ou relações canônicas do atlas.
- Arquivo compacto de até quatro pares marcantes por localidade, originados de disputas, mutirões, celebrações e colheitas. Pontuação bilateral e contagem cumulativa só mudam quando o encontro ocorre na simulação; nunca reconstroem lacunas offline. Demais pares conservam memória de 336h.
- Convite de NPC com reputação pessoal ≥8, um por local, autor fixo e protegido da expulsão da memória. Escolha entre três contratos independentes dos pedidos comunitários. Expiram após 48h não enviados; execução bloqueia troca; parcial/falha exige 24h e confiança antes de tentar novamente. Cada local pode firmar um único acordo permanente. Abastecimento diminui preço de compra local, sem arbitragem; proteção efetivamente soma +4 defesa territorial; solidariedade aumenta produção civil em até uma provisão/hora (não retroativa nem destinada à Cripta). Nenhum efeito exige ações repetitivas do jogador.
- Ficha pessoal e painel de facções mostram propostas, resultados e efeito; expedições usam o mesmo motor de atributos, equipes e premiação. Dez novos objetivos (779). Exportação de entidades acrescenta relações duradouras, mantém âncoras sem coordenadas.
- Próximo ciclo: ampliar consequências sociais com incidentes entre locais conhecidos e relações de cooperação/antagonismo entre comunidades; observar pactos no mapa por adaptador de entidades e âncoras do RPG Map Maker quando o schema de mapas estiver estável. Não presumir rotas canônicas nem criar censo, genealogia ou migração sem curadoria. Acordos atuais não alteram o combate central nem o acesso à campanha.

## Consolidação documental v0.8.4 — D01 a D05
- D01 manual; D02 mecânicas; D03 arquitetura; D04 manutenção; D05 biblioteca navegável em docs/index.html.
- Preservados motor, saves e backend. Auditoria matemática complementar e schema exaustivo pendentes. Novas mecânicas somente mediante decisão explícita.

## Segunda revisão documental — aberta até aprovação do proprietário
D06: [matriz de auditoria](AUDITORIA_V084.md), correções de calibração e pacto. D07 GDD; D08 enciclopédia modular; D09 catálogos; D10 laboratório; D11 portal; D12 contratos; D13 governança. Nenhuma entrega encerra a revisão sem aprovação explícita.

- D07: [Game Design Document](GDD_V084.md) versionado; nove decisões registradas. Próximo D08, sem encerramento da revisão.

- D08.1: [Enciclopédia econômica](ECONOMIA_V084.md), indústria, logística, comércio e automação; D08.2 sociedade a seguir.

- D08.2: [Enciclopédia social](SOCIEDADE_V084.md) versionada; D08.3 exploração, minigames e crônica a seguir.

- D08.3: [Exploração, desafios e crônica](EXPLORACAO_V084.md) versionado; próximo D08.4.

- D08.4: [Desenvolvimento da legião e domínios](PROGRESSAO_V084.md) versionado. D08 4/4 entregas; revisão aberta, próximo D09.

- D09.1: Atlas geográfico em atlas.html, dados derivados dos módulos originais, filtros e dois testes de catálogo. Próximo D09.2 Bestiário. Revisão aberta.

- D09.2: Bestiário vivo, filtros, fichas e comparação de até três criaturas; dois testes novos. D09.1 deploy confirmado (53322263414). Próximo D09.3. Revisão aberta.

- D09.3: Almanaque de Aventuras, quatro catálogos, cobertura por região/atributo, desafios e recompensas derivados do motor. D09.2 publicação confirmada (53322568578). Próximo D09.4. Revisão aberta.

- D09.4: Grimório Econômico, 75 registros em nove categorias, custos por lote e nível territorial; dois testes adicionados. D09 4/4 entregas versionadas. D09.3 publicação confirmada (53322884441). Próximo D10. Revisão aberta.

- D10.1: Laboratório de combate e progressão, estado hipotético isolado, atributos, equipamento, vínculo, PV, essência, cura e comando nominal. Próximo D10.2. Revisão aberta.

- D10.2: simulador de expedições N1–N5, equipe heterogênea e reserva homogênea, probabilidades, valor esperado e desgaste. D10.1 publicação confirmada (53324156822). Próximo D10.3. Revisão aberta.

- D10.3: laboratório dos cinco rituais, árvore de fusões e ebulições sucessivas. Próximo D10.4. Revisão aberta.

- D10.4: laboratório de produtividade, capacidade, defesa, oficina e caravanas. Próximo D10.5. Revisão aberta.

- D10.5: Observatório Social, ticks sucessivos, demografia, provisões, política, autonomia e exportação espacial. D10.4 publicado com sucesso (53325495569). D10 versionado; próximo D11 Codex Carcaça 2.0. Revisão aberta.

- D11.1: Codex Carcaça, entrada por cartões, grimórios agrupados, navegação recolhível e leitura responsiva. Próximo D11.2 pesquisa global. Revisão aberta.

- D11.2: pesquisa global de capítulos e catálogos, relevância, filtros e links diretos. Próximo D11.3. Revisão aberta.

- D11.3: referências cruzadas entre atlas, bestiário, almanaque, economia e laboratórios; âncoras individuais de assentamentos. Próximo D11.4.

- D11.4: CSS compartilhado, navegação uniforme, filtros recolhíveis e tabelas com rolagem. D11.3 publicado (53328197168). Próximo D11.5 validação visual.

- D11.5: matriz Playwright de 10 páginas × 7 resoluções, screenshots e bloqueio de publicação em caso de falha. D11.4 confirmado (53329165477). D11.5 aguarda primeira execução. Próximo D12 contratos técnicos após validação.

- D11.5: matriz e publicação confirmadas (53334202593). D12.1: contrato estrutural de snapshot schema 1, persistência e sincronização; próximo D12.2 catálogo de ações. Revisão aberta.

- D12.2: catálogo de 66 ações (65 ativas, 1 legado desativado), índice JSON e teste de cobertura. D12.1 publicado (53334514936). Próximo D12.3 Avatar Upgrade.

- D12.3: contrato Avatar Upgrade, schema de cache e testes de consumidor. Divergência linear/exponencial registrada; nenhuma mudança de balanceamento. Próximo D12.4 RPG Map Maker.

- D12.4: contrato espacial RMM v1, manifesto proposto e teste de projeção social. D12.2 e D12.3 publicados (53337328020, 53337743940). Próximo D12.5 ADRs.

- D12.5: 12 ADRs retrospectivos, integrados ao Codex e busca. Próximo D12.6 validação e compatibilidade.

- D12.6: validação formal dos três schemas em CI, matriz de compatibilidade e política de migração proposta. Execução pendente. Próximo D13 governança documental.

- D13.1: política de governança, matriz de impacto e critérios de aceite; manual de manutenção corrigido quanto à publicação do Codex. D12.5 publicado; D12.6 contratos JSON e testes unitários aprovados, deploy em andamento na consulta. Próximo D13.2.

- D13.2: matriz inicial de 16 requisitos, JSON e teste de integridade; D12.6 e D13.1 publicados com sucesso. Próximo D13.3 auditoria final.

- D13.3: comparação de baseline confirma zero alterações no runtime original; 14 livros conferidos, D13.2 build/deploy aprovados. Correção de entrada direta da biblioteca. Próximo D13.4 roadmap funcional pós-revisão.

- D13.4: [roadmap funcional proposto](ROADMAP_POS_V084.md), seis marcos candidatos com dependências e aceite. Nenhum desenvolvimento funcional autorizado. Próximo D13.5 relatório final.

- D13.5: [relatório final](RELATORIO_FINAL_V084.md) versionado. Todas as etapas documentais entregues; publicação final e aprovação explícita pendentes. F01 não iniciado.

## Aceite — 02/01/2027

Proprietário aprovou explicitamente a revisão documental ("aprovado"). Publicação final confirmada: https://github.com/pedromaintenance/mestre-da-carcaca/actions/runs/53342556596. Revisão encerrada; baseline 0.8.4 preservada. Próximo marco F01, robustez e escalabilidade. Nenhuma alteração funcional neste registro de aceite.
