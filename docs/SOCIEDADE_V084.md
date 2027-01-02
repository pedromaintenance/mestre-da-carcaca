# Sociedade da Carcaça — v0.8.4
Revisão aberta até aprovação explícita. Fonte principal [society.js](../src/society.js); integração [territory.js](../src/territory.js), [economia](ECONOMIA_V084.md). Evidência C: código inspecionado; T: testes existentes identificados, não reexecutados.

## 1. Identidade e escala
População fixa por localidade N=80+12×rank regional; total documentado da baseline 6232. Cada residente tem ID site:resident:index, índice de 0 a N−1, nome e profissão determinísticos por hash. Índice zero usa NPC do catálogo; anatomia vem do NPC local para todos. Não há nascimento, morte, migração, inventário individual ou genealogia simulados. Nomes e relações procedurais não são cânone.
Moradia site:home:floor(index/4), até quatro residentes. Não implica parentesco. Produção doméstica: uma provisão quando (índice da casa+hora)%4=0.

## 2. Encontros e memória
Hora h=floor(timestamp ms/3600000). N é par; M=N/2, deslocamento k=(h+hash(site)) mod M. Índice par 2i encontra 2((i+k) mod M)+1; ímpar 2j+1 encontra 2((j−k) mod M). Módulo positivo. Pareamento recíproco, uma interação por pessoa/hora, N/2 encontros por local. Em rank 0, 80 habitantes, 40 encontros/hora e 40 parceiros distintos em 40 horas consecutivas. Mundo: 3116 encontros/hora; 224352 em 72 horas simuladas, assumindo catálogo de 6232.
Atividade e âncora derivadas de hash compartilhado pelo par e hora. Âncoras: moradia, oficina, praça, mercado, portão, armazém. Não há deslocamento físico.
Delta de encontro: número determinístico 0–99; após personalitySince, +12 mesma facção ou −3 diferente, +5 se algum conciliador, −5 se algum impulsivo; clamp 0–99. Delta −2 se <20, 0 se <32, +1 se <85, +2 demais. Não é sorteio independente.
Relação recente soma deltas dos encontros reais na janela de 336 horas de calendário; lacunas offline não são preenchidas. Rótulos: <=−3 rivalidade, negativo atrito, >=5 aliança, >=2 amizade, demais conhecido. Histórico padrão oito encontros. Até quatro pares duradouros por local, primeiros encontros relevantes em eventos de cooperação, disputa, festival ou colheita; atualizados apenas quando reencontram, escore limitado ±100. Não são os quatro melhores pares recalculados.

## 3. Relógio e persistência
updateSociety só executa se hora atual > lastHour. Avança min(72, diferença) horas mais recentes; atualiza lastHour, intervalos de memória, contadores e comunidades. Exemplo: ausência de 100 horas simula últimas 72, omite 28. Mesmo tick não duplica encontros. Decisões econômicas ocorrem uma vez no tick atual, não 72 vezes. Simulação não é serviço continuamente ativo.
Estado: lastHour, hours, interactions, sites, memory, civic, politics, requests, stories, bonds, personalitySince. Migração inicializa campos ausentes e preserva relações antigas com personalitySince=lastHour+1. Validação limita intervalos, índices, escores, eventos e contatos; não equivale a prova de todas as invariantes econômicas.

## 4. Provisões e moral
Demanda D=ceil(N/16) por hora; inicial 12D, capacidade 24D, moral inicial 65. Casas H=ceil(N/4), ativas A=floor((H+3−((4−h%4)%4))/4). Onda determinística −3 a +3. Interrupção diária quando mix(seed,floor(h/24),41)%9=0; reduz ceil(D/2) da produção.
Produção potencial=max(0,A+onda−penalidade+2 se casa de ofícios própria+1 se pacto care já resolvido em hora anterior+ajuste moral). Ajuste moral +1 se >=75, −2 se <35, senão 0. Produção efetiva=min(potencial,24D−estoque); consumo=min(estoque após produção,D). Moral varia −3 se falta, senão +1 se estoque restante >12D, mais −1 se encontros negativos >N/6; clamp 0–100. Eventos podem modificar moral adicionalmente.
Conservação: estoque=12D+produzido−consumido+ajuda recebida−ajuda enviada. Exemplo rank 0: D=5, inicial 60, capacidade 120, 20 casas, cinco ativas por hora. Com onda zero, sem interrupção ou bônus, produção e consumo 5.
A cada seis horas, local abaixo de 6D pode receber de outro da mesma região acima de 12D do doador; quantidade=min(2D receptor, excedente do doador, déficit até 6D). Escolhe maior estoque absoluto, desempate por ID. Transferência civil instantânea abstrata, não caravana, não ouro do jogador.
Eventos: escassez, interrupção, colheita, mutirão, disputa, celebração, mudança de prioridade, ajuda, expedição e interação com jogador. Arquivo recente até oito por local; contador acumulado separado.

## 5. Política e personalidade
Cinco organizações: Círculo dos Ofícios (trabalho/autonomia), Rede de Amparo (cuidado/partilha), Liga de Trocas (circulação), Pacto da Vigília (segurança), Círculo das Histórias (memória/expressão). Cada residente tem grupo, temperamento (reservado, pragmático, curioso, conciliador, impulsivo, persistente), crença entre quatro opções, valor e ambição determinísticos. Não há filiação dinâmica.
Influência inicial 50 por grupo, reputação do jogador 0, dez pares de tensão inicial 0. A cada seis horas em fase própria do local, influência muda pelo sinal da diferença entre média de delta do grupo e média local, com correção +1 abaixo de 30 ou −1 acima de 70; clamp 0–100. Tensão acumula sinal de confrontos (+3 por encontro negativo entre grupos, −1 positivo), correção em extremos ±60, clamp ±100. Influências não somam obrigatoriamente 100.
Governante determinístico, índice não zero, orientação fixa. Prioridade: abastecimento se provisões <6D ou moral <35; senão segurança se território próprio sofreu última incursão perdida; senão produção se próprio com oficina; senão orientação do governante. Quatro prioridades, não cinco facções.

## 6. Relação com o necromante
Local conhecido por conquista, visita, reconhecimento ou resultado de evento. Conversa exige região aberta, local conhecido, residente válido, uma conversa por residente/dia UTC e três por local/dia UTC. Tema preferido +3, demais +1, escore pessoal e reputação de facção limitados ±100. Sem ouro direto. Até 24 contatos por local; remove contato mais antigo, depois menor escore absoluto, depois índice, protegendo contato atual e emissor da história.
Pedido comunitário: evento elegível (escassez, interrupção, disputa, mutirão, celebração), local conhecido, um pedido ordinário por local, intervalo mínimo 24h e oferta não substituída antes de 48h. Aceitação antes de hora+48; missão despachada permanece válida após expiração. ID civic:site:hour:kind:issuer. Sucesso/excepcional +8 reputação e +5 moral; parcial +2 e +1; falha −3 e −2. Parcial conta em failed. Sucesso de escassez/interrupção acrescenta até 2D provisões respeitando capacidade e registra produção. Recolha remove pedido ordinário.

## 7. Histórias e pactos
Primeiro contato com escore >=8 pode abrir história única por local, por conversa ou pedido ordinário bem-sucedido. Emissor fixo. Estados choice → task → resolved. Três ramos exclusivos:
- supply: desconto de compra local, fórmula em ECONOMIA_V084.md.
- guard: +4 defesa enquanto território próprio.
- care: até +1 produção civil/hora posterior à resolução, respeitando capacidade.
Oferta pessoal tem slot separado do pedido ordinário; expira em 48h se não aceita, pode mudar ramo após expiração; ativa bloqueia troca. Parcial/falha volta a choice, remove ramo e exige 24h de espera e reputação >=8 para nova escolha. Sucesso fixa pacto permanente. Histórico até seis entradas. Não há árvore narrativa ilimitada ou múltiplos pactos simultâneos.

## 8. Melhorias e autonomia
| Melhoria | Ouro | Madeira | Pedra | Efeito |
|---|---:|---:|---:|---|
| Casa de ofícios | 120 | 6 | 6 | 2 materiais e 4 ouro/hora, +2 produção civil potencial |
| Feira local | 90 | 5 | 3 | Compra insumos e vende excedentes |
| Entreposto | 110 | 8 | 4 | Caravanas autônomas |
| Posto de vigília | 100 | 4 | 8 | +4 defesa |
Construção paga com recursos centrais, local próprio, uma de cada. Oficina industrial é construção separada. Pausa bloqueia govern, não simulação civil nem produção territorial ou conclusão de ordens já pagas.
Reserva de ouro local 45 em segurança, 30 demais; estoque bruto preservado na feira 75 em abastecimento, 50 em comércio, 60 demais. Refino residente só sem ordem, regra recorrente ou fila do jogador; feira pode comprar 3–6 insumos se estoque <3; lote refino máximo 2 em abastecimento, 5 em produção, 3 demais. Venda excedente até 15 em comércio, 10 demais, respeitando cota e capacidade de ouro. Entreposto prefere refinado se >10, mantém 10 refinados ou 70 brutos em abastecimento/50 demais. Prioriza local próprio da mesma região com estoque <8 e sem comboio do material; alvo 20, senão Cripta alvo 100. Lote 5–25, sem escolta. fund transfere temporariamente custo do cofre local ao central, executa motor existente e devolve delta ao local, restaurando ouro central. Compra/refino usam limite calculado pela prioridade; frete passa reserva explicitamente. Até seis mensagens econômicas recentes por local.
Limitação observada: fund não possui try/finally próprio; comportamento de erro depende da atomicidade do motor externo. Não alterar neste ciclo.

## 9. Contrato espacial futuro
mapPopulation exporta schema carcaca.population.v1, canonical:false, site{id,name,region}, hour, anchors e residents. Âncoras públicas site:anchor:kind (cinco) e moradias site:home:index; x/y null. Residente contém id,name,role,anatomy,home,anchor,partner,activity,personality,enduringRelations. Em encontro em moradia usa casa do menor índice do par, não necessariamente casa própria. Parceiro e vínculos referenciam IDs estáveis. Exportação não contém credenciais ou playerId.
Proposta P: adaptador futuro associa âncoras a coordenadas do mapa, resolve caminhos e charsets, mantém identidade social independente da geometria. Não existe importador implementado; compatibilidade com JSON real do RPG Map Maker ainda não auditada.

## 10. Evidências
[Testes sociais](../tests/society.test.js): S10 identidades e encontros; S11 tick e migração; S12 autonomia e ouro central; S13 memória e reload; S14 lacunas e limite; S15 conservação civil; S16 exportação; S17 abastecimento regional; S18 personalidade e migração; S19 conversas; S20 pedidos e expiração; S21 pactos e defesa; S22 vínculos duradouros; S23 coexistência e solidariedade não retroativa. Código inspecionado, nomes dos 17 testes identificados; nenhuma execução nova. Exemplos aritméticos manuais. Próximo D08.3.
