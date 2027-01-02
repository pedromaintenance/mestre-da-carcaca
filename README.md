# Mestre da Carcaça v0.8.4
RPG incremental de necromancia offline-first. O frontend público roda no GitHub Pages via Actions; os saves em nuvem são restritos a Pedro e Cacau.
## Biblioteca da Carcaça
[Portal de documentação](https://pedromaintenance.github.io/mestre-da-carcaca/docs/) · [Manual](docs/MANUAL_V084.md) · [Mecânicas](docs/MECANICAS_V084.md) · [Arquitetura](docs/ARQUITETURA_V084.md) · [Manutenção](docs/MANUTENCAO_V084.md).

## Instalação
Leia [o guia atualizado](docs/INSTALACAO.md). Testes: `npm test` (Node 22).
## Identidade e persistência
- Qualquer visitante pode jogar localmente; login só ao vincular/sincronizar conta.
- A página de login Apps Script verifica Session.getActiveUser() e a lista de e-mails, sem cliente OAuth adicional ou e-mail de código.
- Duas implantações do mesmo Apps Script: login executado como visitante Google e sincronização executada como proprietário; handoff de uso único vinculado ao dispositivo, sessão revogável.
- IndexedDB por perfil, saves separados, integração de XP individual. Revogação não apaga progresso já baixado em dispositivo offline.
- Não publique .clasp.json, .clasprc.json, e-mails privados, credenciais de sessão ou saves.
- Missões cooperativas ainda não estão disponíveis; consulte docs/COOPERACAO.md.

As duas URLs de implantação permanecem preenchidas. A expansão v0.3.0 usa o backend existente, sem reimplantação.

## Expansão — A Carcaça Desperta
20 regiões, 154 espécies, 296 expedições, 28 objetivos, 5 construções, 3 especializações territoriais e 12 minigames. [Notas e roteiro de teste](docs/EXPANSAO_V02.md).

- [Jogo principal](https://pedromaintenance.github.io/mestre-da-carcaca/)
- [Laboratório de campanha (save separado)](https://pedromaintenance.github.io/mestre-da-carcaca/?teste=1)

## Save e troca de aparelho (v0.2.9)
Use **Salvar** no cabeçalho. Aguarde **Nuvem ✓ HH:mm**; se houver pendência, erro ou modo offline, o avanço foi preservado localmente, mas ainda não está confirmado remotamente. Ao abrir a mesma conta em outro aparelho online cujo save esteja limpo, o jogo busca a revisão mais recente. Se ambos tiverem avançado sem sincronizar, não sobrescreve automaticamente: exporte o local antes de usar Restaurar da nuvem. Mantenha os dois aparelhos na versão nova.

## Equipe de combate fixa
Nos encontros, clique em uma vaga + para escolher cada servo. A formação é salva automaticamente no dispositivo e acompanha o save em nuvem. Clique no cartão se quiser trocar ou retirar o servo. Missões e treinamentos não reservam nem apagam sua formação: os servos ocupados voltam a acompanhá-lo quando estiverem livres, desde que tenham PV e estejam livres; sem orçamento de comando.

## Exploração de campo (v0.2.9)
Escolha a região e uma localidade, depois clique em **Explorar local**. Cada área possui fauna própria, um personagem local e duas histórias; o resultado aleatório fica salvo até a decisão. Escolha entre duas abordagens, com atributos e apoio da formação, ou siga caminho sem enfrentar a criatura. Acompanhe as histórias em Crônica > Exploração. [Catálogo dos 100 micro-eventos e fontes](docs/EXPLORACAO_MICROEVENTOS_V029.md).

## Navegação contínua (v0.2.10)
Catálogos e seleção de participantes exibem todos os resultados em rolagem vertical, com cartões compactos e navegação principal fixa. A interface mantém a posição de leitura ao retornar aos detalhes. Nenhuma mudança no save ou no backend.


## A Legião e o Preço do Poder (v0.3.0)
Comece em Grama-Cortada. A ficha do necromante importa os seis atributos do Avatar Upgrade (1 + nível ganho por XP), sem converter XP necromântico em atributos. Os servos sofrem desgaste individual e o comando em combate depende do vínculo com CAR/SAB. Cura e essência custam ouro. Veja **Mundo → Locais** para assaltar, lotar e fortificar os assentamentos e **Cripta → Arsenal** para equipar os personagens. A incursão é processada ao retornar ao jogo; a produção é limitada pelo cofre. [Regras, migração e roteiro de balanceamento](docs/BALANCEAMENTO_V030.md).


## Envio rápido (v0.3.1)
Em missões e assaltos, **Enviar os mais fracos** prepara os servos livres com menor soma de atributos (incluindo treino e equipamentos) até ocupar a equipe tática. Revise participantes, chance e duração e confirme; cancelar conserva a seleção original. Na formação de combate, **Selecionar os mais fracos** permite salvar a equipe sem iniciar a luta. O necromante e servos ocupados/incapacitados não entram nesse atalho.
Em Mundo → Locais, use Meus assentamentos e Assaltos para encontrar domínios e resultados com facilidade. Conquistar exige assalto bem-sucedido e clicar em Ver resultado. Depois, lote trabalhadores/defensores, fortifique e recolha o cofre.

### v0.3.2 — Revisão de equipe compacta
- Retratos isolados em 36 px, barras de vida e essência ao lado, confirmação e chance visíveis sem rolagem para cinco servos nos tamanhos testados.

### v0.4.0 — Alquimia da Carcaça
- Os 12 minigames agora resolvem as 200 abordagens dos 100 eventos de campo. A dificuldade determina etapas (1–3) e margem de erro, e o desempenho decide o resultado. A sessão é persistida a cada jogada; sem recompensa independente de arcade.
- Fusão soma os níveis exatos e consome o doador; custo de ossos é a média arredondada para cima. Itens do doador retornam ao inventário, preserva-se o maior bônus alquímico por atributo e as proporções de vida/essência mais baixas.
- Sacrifício converte o cadáver em ceil(soma dos atributos / 10) ossos; consome ceil(ameaça) de essência do necromante.
- Ebulição: +1 atributo, custo de ossos ceil(4 + atributo-base/5 + nível/2 + 3*(n+1)^1,5), essência 1 + floor(n/4), n = ebulições anteriores do atributo.
- Reconstituição: recupera todos os PV do servo por ceil(PV faltante/6) ossos e 1 + floor((PV faltante-1)/30) essência. Destilação: quatro ossos por ponto de essência restaurado.
- Saves antigos são compatíveis, sem alteração no backend. Partidas autônomas antigas não concluídas são encerradas, mantendo conquistas e recompensas já obtidas.

### v0.4.1 — A grande Crônica
- 636 objetivos permanentes (28 antigos preservados + 608 novos) em nove categorias: combate, bestiário, legião, expedições, exploração, assentamentos, alquimia, cripta/domínios e Avatar.
- Metas escalonadas, checklists das 20 regiões, recompensa única por objetivo, ossos em algumas metas, progresso concreto e novos contadores persistentes.
- Filtros por categoria/estado, pesquisa, destaque de objetivos prontos, contador na navegação e coleta individual ou coletiva das conquistas visíveis. Rolagem vertical, cartões compactos em desktop/mobile.
- Saves antigos recuperam somente evidências disponíveis: conquistas anteriores, atributos, exército, eventos, histórico de missões/rituais ainda guardado e último ataque de cada assentamento. Contadores específicos passam a registrar toda atividade futura; não repetem a migração.
- Recompensas novas moderadas por esforço (608 objetivos somam 24.382 ouro, 30 diamantes, 7.727 XP e 252 ossos ao longo da campanha completa). Os prêmios anteriores não foram alterados.

### v0.5.0 — O quadro vivo de expedições
20 ofertas persistentes, quatro de cada dificuldade, substituídas ao recolher o resultado. Níveis 1/2 têm referência fixa; 3/4 usam a média dos servos, e 5 os cinco mais aptos aos atributos da oferta. Chance real depende da equipe e dos ferimentos. A expedição congela suas condições ao ser enviada. Exploração, eventos e conquistas desbloqueiam novas fontes; contratos raros concedem material, diamante ou equipamento. O quadro funciona offline sem mudanças no Apps Script.

### v0.5.1 — Trabalho permanente no mundo
Além das 20 rotativas, a aba **Missões > Mundo** mostra um catálogo crescente de tarefas permanentes. Reconhecimentos repetíveis abrem localidades; exploração, eventos resolvidos, assentamentos próprios e domínios liberam novas expedições. Cada contrato permanente reabre ao recolher e não utiliza uma vaga rotativa. As expedições antigas, o save e o backend permanecem compatíveis.

## v0.6.0 — Ofícios da legião
Servos acumulam XP profissional em sete ofícios independentes do nível de combate. A aba Servos > Profissões permite encontrar especialistas; a ficha individual mostra as sete barras. Expedições, produção, guarnições e assaltos concedem XP no trabalho real. O primeiro nível custa 50 XP e a contribuição específica ganha +7%; os bônus crescem com retornos decrescentes, abaixo de 35%. As fundições conservam o XP de ambos. A Crônica ganha 57 objetivos (693 ao todo). Saves antigos preservam todos os dados e recuperam apenas a experiência das expedições ainda registradas. Sem alteração no backend.

## v0.6.1 — Comando da legião
Missões: Recolher todas reúne todas as expedições concluídas em um resultado único. Servos > Cura coletiva e Cripta > Enfermaria permitem tratar vida, essência ou ambas, com orçamento e previsão de custo. Assentamentos: painel de produção, risco, cofres; recolha geral; lotação e retirada de grupos, por aptidão e escolha manual. Arsenal: fabricação em lotes usando receitas de ouro e materiais existentes. Nenhum novo custo nem alteração de backend/schema.

## v0.7.0 — Economia da Carcaça
Cripta > Oficinas: instale oficinas em assentamentos conquistados. Cinco especialidades territoriais e vinte receitas (cinco refinamentos, quinze equipamentos). Recolha matérias-primas dos cofres, refine-as e fabrique equipamentos com insumos de várias localidades. Lotes temporizados de até 100 unidades, pagos integralmente antes do despacho. Modo manual ou automático de recolha, com avanço offline e nenhum gasto extra. Artífices ganham XP profissional e XP da especialidade industrial; a fusão conserva ambos. São 21 novos objetivos na Crônica, totalizando 714. O transporte é representado pelo depósito central; rotas físicas e reabastecimento automático ficam para um próximo ciclo.


## v0.8.0 — Rotas da Carcaça
- Cripta → Logística: estoques, caravanas, comércio e automação; atalhos nos assentamentos e oficinas.
- Transfira até 100 unidades de matérias-primas e refinados entre a Cripta e assentamentos próprios, com frete, tempo e escolta opcional de até três servos. Carga reservada no despacho; incidentes congelados, recolha única e XP de Batedor/Sentinela.
- Mercado regional: cotação por especialidade local, cota compartilhada de 40 unidades por dia e margem compra/venda sem arbitragem instantânea. Ouro no tesouro central; materiais no estoque territorial.
- Oficinas podem usar estoque central (compatível com saves antigos) ou territorial; refinados locais podem ser transportados. Equipamento produzido entra no arsenal central.
- Repetição opt-in com limite global de ouro por dia (São Paulo), saldo mínimo, artífice disponível e insumos. Nunca reconstitui compras de dias offline; retoma no primeiro tick válido. O botão de desativar cancela a regra, não o lote já pago.
- 734 objetivos; 20 logísticos novos. Não requer alteração no Apps Script.

## v0.8.1 — Assentamentos vivos
- Mundo > Assentamentos ou Cripta > Domínios: observe a população, produção, cofre, defesa, eventos recentes e compre melhorias. A gestão manual fica opcional; todas as receitas, mercados, estoques, alocações e caravanas continuam disponíveis.
- Casa de ofícios, feira, entreposto e posto de vigília; oficinas, fortificações e armazéns adquiridos como instalações. Artífices locais refinam matérias automaticamente, sem ocupar servos. Despesas autônomas usam exclusivamente o cofre territorial e preservam 30 ouro; não refazem compras durante períodos offline. Pausar gestão suspende novas decisões, sem cancelar ordens já pagas.
- 6.232 habitantes procedurais com IDs estáveis, função, moradia simbólica, ponto de encontro e par social variável por hora. Simulação compacta, até 72 horas de avanço offline. NPCs, horários e atividades procedurais são conteúdo lúdico, não lore canônica. Não há ainda deslocamento em mapas, inventário individual ou IA independente.
- Motor avançado: rotas por estoque mínimo/máximo, fila FIFO de oficinas, prioridades, armazéns, contabilidade territorial, recuperação de incidentes e contratos de entrega. 759 objetivos da Crônica. Sem alteração de backend.

## v0.8.2 — Sociedade em movimento
- Cada hora efetivamente simulada produz encontros individuais simétricos; colaboração e conflito afetam a memória social. As relações são reconstruídas de intervalos persistentes de tempo, com janela de 336 horas de calendário e sem preencher períodos offline descartados.
- Núcleos de até quatro moradores têm turnos de provisões, separados do inventário do jogador. Produção, consumo, bem-estar, interrupções e ajuda entre comunidades da mesma macro-região são contabilizados. As ocorrências têm participantes quando aplicável.
- Prioridades automáticas de abastecimento, produção, segurança e comércio alteram reservas, lotes, estoque mínimo e vendas. Entrepostos podem encaminhar carga física a outro domínio próprio carente da mesma região, antes da Cripta.
- Observe em Mundo > Assentamentos: indicadores, histórico, fichas de moradores, relações, moradias e exportação de população JSON. Âncoras espaciais não têm coordenadas; a importação no RPG Map Maker ainda não existe.
- Referência de ambientação: Monstros Carcaça, Atlas XLII e XLIV; população, vulnerabilidades, economia e relações simuladas são adaptações lúdicas, não fatos do cânone.
- Sem alteração no backend; cap de 72h por reabertura, último histórico local limitado a oito ocorrências, orçamento de decisões atuais somente. Saves antigos mantêm contadores, sem inventar memórias anteriores.

## v0.8.3 — Vozes da Carcaça
- Personalidades, preferências, valores, ambições e posturas espirituais procedurais para cada habitante. Os encontros novos levam em conta afinidade e temperamento; memórias anteriores preservam a regra original.
- Cinco organizações locais procedurais (ofícios, amparo, trocas, vigília, histórias), com membros, influência, tensões bilaterais e reputação do necromante. Não são facções ou cultos canônicos.
- Nas fichas de moradores, converse sobre temas: até três conversas por dia UTC por local, uma por pessoa; tema preferido concede +3 e outros +1, limitados a 100. Nenhuma recompensa monetária por conversa. Até 24 contatos lembrados por local.
- Pedidos comunitários gerados pelas ocorrências de locais reconhecidos/visitados/conquistados. Até um pedido pendente por local, intervalo mínimo de 24h entre gerações, validade 48h para aceitar; expedição aceita não expira. Equipe, tempo, dificuldade e recompensas usam o sistema existente; sucesso/resultado parcial/fracasso alteram a reputação e bem-estar, e recuperação de abastecimento gera provisões somente civis.
- Missões > Comunidades; Mundo > Assentamentos > Facções e reputação. Dez objetivos adicionais por atendimento bem-sucedido e diversidade de comunidades (769 no total). Exportação de população inclui personalidade, sem expor dados da conta.
- Referência: Atlas e [Cultura popular, festas e sátira — ciclo LXX](https://github.com/pedromaintenance/monstros-carcaca/blob/main/docs/CULTURA_POPULAR_FESTAS_SATIRA_CICLO70.md), tratado como proposta autoral, não declaração de cânone.


## v0.8.4 — Histórias emergentes
- Relações marcantes retenidas em até quatro pares por local; encontros reais atualizam pontuação, número de encontros e última interação para além da memória de 336h.
- Um convite pessoal por local, obtido ao alcançar +8 com um morador por conversa ou ajuda comunitária. Escolha entre abastecimento (desconto na compra), proteção (+4 defesa de assentamento próprio) e solidariedade (+1 provisão civil/hora quando houver capacidade). Acordos são permanentes e mutuamente exclusivos; nenhum minigerenciamento.
- Contratos pessoais usam vagas independentes dos pedidos comunitários e das 20 rotativas: expiram em 48h sem envio, não expiram em execução, e falhas/parciais permitem tentar novamente após 24h e recuperar confiança. Sucesso oferece um benefício local e recompensas normais de expedição, uma única vez.
- 779 objetivos; exportação de população inclui laços duradouros. Sem alterações no Apps Script.
