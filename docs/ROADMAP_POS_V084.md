# Roadmap funcional pós-revisão — proposta

Baseline 0.8.4. D13.4 não autoriza desenvolvimento funcional. Versões abaixo são marcos candidatos, não compromissos de lançamento.

| Marco | Objetivo | Dependência | Aceite |
|---|---|---|---|
| F01 / 0.8.5 | Robustez e diagnóstico | Aprovação da revisão | Backup anonimizado, migração em cópia, conflito simulado, benchmark de legião e mundo |
| F02 / 0.8.6 | Ponte espacial RMM | F01 e mapa de teste autorizado | Importar layout v1, resolver assets, manifesto e spawn; rejeitar referências inválidas |
| F03 / 0.8.7 | Cripta explorável | F02 | Movimento, colisão, eventos, retorno ao menu; nenhuma recompensa duplicada |
| F04 / 0.8.8 | Grama Cortada viva | F03 e mapa aprovado | NPCs com IDs estáveis, âncoras, conversa pelo motor, subconjunto visual, persistência entre visitas |
| F05 / 0.8.9 | Política entre comunidades | F01; pode avançar independentemente de F04 | Incidentes, cooperação e antagonismo contabilizados, pactos e consequências observáveis sem microgestão |
| F06 / 0.9.0 | Integração Avatar e consolidação | Contrato produtor e decisão de curva | Identidade autorizada, cache offline, snapshots obsoletos tratados, regressão e homologação controlada |

## Sequência e limites

F01 mede antes de otimizar: snapshots com 100, 1000 e 5000 servos sintéticos, expedições simultâneas e ticks de 1/24/72h; registrar tamanho, tempo e ambiente, sem impor teto global. Testar recuperação em cópia, nunca usar saves pessoais em CI. Validar payloads de minigames e revisar falhas de login. Não alterar curva de XP sem aprovação.

F02 começa por fixture pequena criada para testes, não mapa canônico. Reusar formato RMM e manifesto proposto; verificar IDs, tiles, colisão, charsets, spawn e assets ausentes. Sem execução de código arbitrário em eventos. F03 e F04 preservam interface atual como alternativa; mapa é projeção, não segundo motor. Renderização não avança tempo nem gera produção. Escolher mapas reais com proprietário; não publicar assets sem licença.

F05 retoma direção já registrada na v0.8.4. Usar Monstros Carcaça como referência de lore, distinguir relações procedurais, contabilizar transferências e limitar custo computacional. Jogador compra melhorias e observa resultados; infraestrutura avançada continua opcional.

F06 depende de homologação do produtor Avatar Upgrade; avaliar manter conversão linear ou alinhar progressão exponencial com simulação e migração. Não assumir equivalência dos níveis. Não expor dados pessoais. A ordem pode mudar após feedback; correções de segurança e integridade têm precedência.

## Critérios transversais

Cada ciclo atualiza código, testes, documentos afetados, roadmap e evidências de CI; confirma deploy antes de anunciar publicação. Testar desktop/mobile, offline e compatibilidade. Medir desempenho em ambiente registrado antes de definir metas numéricas. Nenhuma mudança de schema, lore ou balanceamento sem justificativa e decisão explícita quando alterar requisitos. Preservar saves e possibilidade de recuperação.

## Próxima decisão

D13.5 apresenta relatório de encerramento. Somente após aprovação explícita iniciar F01 ou reordenar marcos conforme preferência do proprietário.
