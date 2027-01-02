# Governança documental — v0.8.4

D13.1 — Política proposta para manutenção contínua. A revisão permanece aberta até aprovação do proprietário.

## Autoridade das fontes

| Assunto | Fonte primária | Documentação derivada |
|---|---|---|
| Regras executáveis | src/ e testes | Mecânicas, enciclopédias, laboratórios |
| Intenção de design | requisitos aprovados | GDD e ADRs |
| Lore | Monstros Carcaça | Bestiário e Atlas |
| Persistência | engine, storage, cloud-save | Contratos e manutenção |
| Integrações | código e contratos dos dois projetos | Contratos técnicos |
| Entregas | commits e resultados de CI | Roadmap e auditoria |

Divergências devem ser registradas, não resolvidas silenciosamente. Comportamento existente não implica aprovação de design. Proposta não implica implementação.

## Fluxo por ciclo

1. Definir objetivo, requisitos e escopo; identificar documentos afetados.
2. Alterar código e testes quando autorizado; em revisão documental preservar runtime.
3. Atualizar fórmulas, contratos, ADRs e catálogos afetados no mesmo ciclo.
4. Registrar versão, SHA, limitações e pendências no roadmap e auditoria.
5. Executar testes relevantes, validação JSON e smoke do Codex.
6. Confirmar build e deploy antes de declarar publicação; registrar evidência.
7. Receber feedback e abrir próximo ciclo. Encerramento da revisão exige aprovação explícita.

## Matriz de impacto

| Mudança | Revisar |
|---|---|
| Combate, XP, rituais | Mecânicas, Progressão, Economia, laboratórios |
| Missões e exploração | Exploração, Almanaque, laboratório de expedições |
| Território e sociedade | Sociedade, Economia, Atlas, Observatório |
| Espécies e regiões | Bestiário, Atlas, proveniência, pesquisa |
| Save, sincronização | Arquitetura, Contratos, Manutenção, schemas |
| Integrações | Contratos, ADRs, testes de compatibilidade |
| Interface | Manual, smoke responsivo, acessibilidade |
| Publicação | Manutenção, workflow, roadmap |

## Versionamento

Versão executável, schema de save, balanceVersion e contratos externos são independentes. Documentos V084 descrevem a baseline 0.8.4; não reescrever retrospectivamente uma baseline para representar outra versão. Em novo ciclo funcional, atualizar a referência corrente e preservar histórico Git. Mudanças incompatíveis exigem decisão, migração e recuperação testadas. Revisão editorial não altera cache ou versão do jogo.

## Critérios de aceite

- Referências e fórmulas conferidas no código ou fonte de lore.
- Distinção entre implementação, proposta e pendência.
- Nenhum dado pessoal, token, save privado ou asset sem licença publicado.
- Livro registrado na biblioteca, incluído no build e pesquisável.
- Testes unitários, contratos JSON e matriz de navegador aprovados quando aplicáveis.
- Limitações e evidências de publicação registradas.

## Cadência

Atualizar por ciclo de desenvolvimento, não por calendário arbitrário. A cada marco funcional, revisar contratos e ADRs afetados. Antes de release, conferir compatibilidade e documentação. Auditoria ampla quando houver mudança de arquitetura, schema ou integração. O proprietário decide prioridades; automação detecta regressões, não aprova decisões de design.

## Pendências de governança

D13.2 matriz rastreável de requisitos, módulos e testes; D13.3 auditoria de consistência; D13.4 roadmap pós-revisão; D13.5 relatório de aceite. Esta política não certifica integrações reais nem autoriza alterações funcionais.
