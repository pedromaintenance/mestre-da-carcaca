# Mestre da Carcaça v0.1.3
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

As duas URLs de implantação já vêm preenchidas na v0.1.3. O backend v0.1.2 não precisa ser reimplantado para esta atualização do frontend.
