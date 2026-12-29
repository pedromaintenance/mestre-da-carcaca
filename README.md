# Mestre da Carcaça v0.2.8
RPG incremental de necromancia offline-first. O frontend público roda no GitHub Pages via Actions; os saves em nuvem são restritos a Pedro e Cacau.
## Instalação
Leia [o guia atualizado](docs/INSTALACAO.md). Testes: `npm test` (Node 22).
## Identidade e persistência
- Qualquer visitante pode jogar localmente; login só ao vincular/sincronizar conta.
- A página de login Apps Script verifica Session.getActiveUser() e a lista de e-mails, sem cliente OAuth adicional ou e-mail de código.
- Duas implantações do mesmo Apps Script: login executado como visitante Google e sincronização executada como proprietário; handoff de uso único vinculado ao dispositivo, sessão revogável.
- IndexedDB por perfil, saves separados, integração de XP individual. Revogação não apaga progresso já baixado em dispositivo offline.
- Não publique .clasp.json, .clasprc.json, e-mails privados, credenciais de sessão ou saves.
- Missões cooperativas ainda não estão disponíveis; consulte docs/COOPERACAO.md.

As duas URLs de implantação permanecem preenchidas. A expansão v0.2.8 usa o backend existente, sem reimplantação.

## Expansão — A Carcaça Desperta
18 regiões, 113 espécies, 239 expedições, 28 objetivos, 5 construções, 3 especializações territoriais e 12 minigames. [Notas e roteiro de teste](docs/EXPANSAO_V02.md).

- [Jogo principal](https://pedromaintenance.github.io/mestre-da-carcaca/)
- [Laboratório de campanha (save separado)](https://pedromaintenance.github.io/mestre-da-carcaca/?teste=1)

## Save e troca de aparelho (v0.2.8)
Use **Salvar** no cabeçalho. Aguarde **Nuvem ✓ HH:mm**; se houver pendência, erro ou modo offline, o avanço foi preservado localmente, mas ainda não está confirmado remotamente. Ao abrir a mesma conta em outro aparelho online cujo save esteja limpo, o jogo busca a revisão mais recente. Se ambos tiverem avançado sem sincronizar, não sobrescreve automaticamente: exporte o local antes de usar Restaurar da nuvem. Mantenha os dois aparelhos na versão nova.

## Equipe de combate fixa
Nos encontros, clique em uma vaga + para escolher cada servo. A formação é salva automaticamente no dispositivo e acompanha o save em nuvem. Clique no cartão se quiser trocar ou retirar o servo. Missões e treinamentos não reservam nem apagam sua formação: os servos ocupados voltam a acompanhá-lo quando estiverem livres, respeitada a capacidade de comando.
