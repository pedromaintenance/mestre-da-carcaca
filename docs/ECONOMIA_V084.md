# Enciclopédia econômica — v0.8.4
Revisão aberta. Complementa [mecânicas](MECANICAS_V084.md) e [GDD](GDD_V084.md). Evidência C: leitura de industry.js, logistics.js e trechos de society.js; T: nomes dos testes existentes inspecionados, sem nova execução. Fórmulas abaixo descrevem a baseline, não propostas de rebalanceamento.

## 1. Fluxo material
Produção territorial → estoque bruto local → oficina → refinado local ou central → transporte → fabricação de equipamento. Comércio e contratos são alternativas opcionais. Tesouro central, ouro territorial e provisões civis são contas distintas. A interface avançada não deve ser obrigatória.
```mermaid
flowchart LR
 A[Produção territorial] --> B[Estoque bruto]
 B --> C[Oficina]
 C --> D[Refinados]
 D --> E[Equipamentos]
 B --> F[Caravanas]
 D --> F
 F --> G[Outros depósitos]
 B --> H[Mercado]
```

## 2. Oficinas
Fonte: [industry.js](../src/industry.js), recipes, recipeBudget, recipeTime, applyIndustry.
Construção: 90 ouro central, 4 madeira e 4 pedra centrais; local conquistado, região aberta, uma oficina por local. Família determinada pelo recurso local.
| Família | Oficina | Produto |
|---|---|---|
| wood | Carpintaria | Madeira tratada |
| stone | Lapidação | Pedra talhada |
| iron | Fundição | Lingote de ferro |
| herbs | Tecelagem e alquimia | Fibra alquímica |
| crystal | Oficina rúnica | Cristal lapidado |

Cinco receitas de refino: 3 brutos + 3 ouro por unidade, 12 minutos base. Quinze receitas de equipamento derivadas do catálogo gear: ouro ceil(0,6 × preço direto); cada material refinado ceil(material direto/3); família principal exige pelo menos 1 unidade no tier 0 e 2 nos demais. Tempo base 30+15×tier minutos. Receita liberada se alguma região aberta tem rank >= tier, além de oficina da família correta.
Lote 1–100, uma ordem por oficina, servo saudável e desocupado (exceto artífice residente autônomo para refino local). Limite do lote é mínimo entre 100, capacidade de saída local quando aplicável, floor(ouro/custo) e floor(estoque/consumo) para cada insumo. Insumos e ouro debitados integralmente no início. Manual local usa materiais locais, mas ouro central; autonomia usa financiamento local por wrapper social.
Exemplo: 10 refinados custam 30 brutos e 30 ouro; tempo base sem bônus 120 min. Não confundir custo industrial com custo total incluindo oficina, transporte e aquisição de insumos.

## 3. Tempo e especialização
P = actorPower com atributos produtivos do local; multiplicador de habilidade = 1+0,55P/(P+18). Rank de especialização R=floor(sqrt(XP/50)); bônus B=0,20R/(R+4). Velocidade = habilidade × multiplicador profissional producer × (1+B). Tempo unitário em ms = max(60000,ceil(minutosBase×60000/velocidade/1000)×1000). Artífice residente usa tempo base. Tempo congelado no despacho.
Prontas = max(0,min(lote,floor((agora−início)/tempoUnitário))−recolhidas). Recolha parcial não libera artífice até completar lote. XP profissional e especialização por recolha = max(1,round(minutosBase×0,20))×unidades recolhidas, quando ator existe. Equipamentos sempre vão ao inventário central; refinados seguem opção local/central. Ordem automática recolhe unidades prontas sem novo débito. Fusão soma XP de especialização, respeitando MAX_SAFE_INTEGER.

## 4. Depósitos e reservas
Fonte: [logistics.js](../src/logistics.js), stock, incoming, cargoRoom.
Brutos centrais: resources; refinados centrais: industry.refined; brutos locais: settlements[id].stock; refinados locais: logistics.refined[id]. Chave refinada r:familia. Capacidade central infinita no motor; local round(stockLimit). Capacidade livre = max(0,capacidade−estoque−entradas reservadas). Entradas incluem comboios não contratuais e saída restante de ordem local de refino. Não confundir capacidade de cada material com capacidade total compartilhada.

## 5. Caravanas
Carga 1–100, origem e destino distintos e próprios (ou central), até três escoltas saudáveis e livres. Rank central 0. Distância D=1+abs(rank origem−rank destino)+1 se ambos locais e regiões distintas. Perigo H=7+8×max(rank)+3D+0,25×carga. E=soma actorPower(CON,DES)×multiplicador guard; S=soma actorPower(DES,SAB)×multiplicador scout.
Risco = clamp(0,10+H/(H+45)×0,55/(1+E/18),0,04,0,65).
Minutos = max(3,ceil((5+6D+0,12×carga)/(1+0,4S/(S+40)))).
Frete = ceil(3+2D+0,08×carga). Perda em incidente = max(1,ceil(0,25×carga)).
Exemplo sem escolta, rank 0, D=1, 20 unidades: H=15; risco 23,75%; 14 minutos; 7 ouro; perda 5 se incidente. Carga e frete debitados no despacho; perda sorteada uma vez. Recolha credita carga líquida e remove comboio. Escoltas recebem XP scout 10 e guard 8 sem incidente, 4 em ambos com incidente; desgaste em incidente max(1,ceil((rank destino+2)×0,8)).
Recuperação manual após chegada, antes da recolha, uma vez: pagar 4+3×perda recupera tudo; desvio com escolta recupera ceil(perda/2), acrescenta 5 min e 1 desgaste por escolta. Incidente original ainda conta para XP/desgaste. Automáticos não oferecem recuperação manual.

## 6. Mercado e contratos
Base B=12 refinado ou 4 bruto, +4 cristal ou +2 ferro. Compra normal ceil(B×1,15 se recurso local, senão 1,65). Venda max(1,floor(B×0,55 local ou 0,90 externo)). Pacto de abastecimento: max(venda+1,normal−max(1,floor(normal×0,10))). Cota 40 unidades por local/dia compartilhada entre compras, vendas e materiais. Relógio usa dayKey importado de minigames.js; fuso America/Sao_Paulo confirmado no D08.3. Exemplo madeira bruta local: compra 5, venda 2, com pacto compra 4. Madeira bruta externa: compra 7, venda 3. Compra manual debita ouro central; venda manual credita central.
Contrato diário por local seleciona deterministicamente bruto não local pelo dia numérico e índice da localidade; quantidade 10,15 ou 20; preço unitário compra local +2. Reserva disponibilidade no despacho; paga apenas carga entregue, não credita estoque de destino. Frete e risco normais. Não confundir contrato com comércio sem transporte.

## 7. Automação configurável
Orçamento disponível = max(0,min(teto diário−gasto do dia,ouro central−reserva)). Teto configurável até 100000, reserva até 1000000. Ordens manuais não debitam orçamento automático. Uma regra recorrente por oficina, fila até cinco entradas; cabeça da fila precede regra recorrente, inclusive quando bloqueada. Prioridade 3 antes de 2 antes de 1; desempate por tipo e ID em ordem lexical.
Rota automática: se estoque destino + entradas < mínimo, enviar min(máximo−presente,estoque origem−reserva de origem,capacidade livre,100), desde que positivo e frete caiba no orçamento. Não duplicar rota em trânsito. A cada tick recolhe comboios automáticos prontos e inicia trabalhos elegíveis no tempo atual, sem retroagir gastos. Exemplo orçamento 100, gasto 70, ouro 80, reserva 60: disponível 20.

## 8. Autonomia territorial
Fonte: [society.js](../src/society.js), chamadas fund, applyIndustry e sendAutonomousSupply. Feira compra insumos e vende excedentes; oficina residente refina lotes pequenos; entreposto prioriza local próprio carente na mesma região antes da Cripta. Estoque alvo do destino 20 local ou 100 central, lote máximo 25, mínimo 5. Refino residente limitado por prioridade civil (2,5 ou 3 unidades), matéria-prima, capacidade e ouro local acima da reserva. Decisões econômicas uma vez no tick atual, não uma por hora retroativa. Auditoria completa de fund, provisões e prioridades no D08.2. Não confundir automação configurada pelo jogador com decisões residentes.

## 9. Evidências e limitações
| ID | Regra | Fonte / teste existente |
|---|---|---|
| E01 | Cinco refinados e quinze equipamentos | industry.js recipes; industry.test.js five refinery outputs |
| E02 | Reserva e recolha parcial | industry.test.js workshop consumes exact |
| E03 | Ordem automática sem débito repetido | industry.test.js automatic finite lot |
| E04 | Especialização e fusão | industry.test.js specialization improves |
| E05 | Reserva e entrega única | logistics.test.js dispatch reserves |
| E06 | Risco congelado e escolta | logistics.test.js convoy loss fixed |
| E07 | Cota diária e margem | logistics.test.js trade is local |
| E08 | Refinado local e transferência | logistics.test.js local refinery |
| E09 | Orçamento e não retroatividade | logistics.test.js recurring orders |
| E10 | Validação de endpoints e ocupação | logistics.test.js invalid endpoints |

[Testes indústria](../tests/industry.test.js) · [Testes logística](../tests/logistics.test.js).
Contratos, recuperação, filas e rotas foram conferidos no código, mas cobertura específica de testes adicionais ainda não inventariada. Exemplos calculados manualmente, não executados no motor. Nenhuma mudança de mecânica. Próximo D08.2: sociedade e autonomia.
