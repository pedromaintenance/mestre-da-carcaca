# Mestre da Carcaça v0.1.1
RPG incremental offline-first para Pedro e Cacau. A publicação do frontend é por GitHub Actions; o backend permanece no Apps Script.
## Instalação
Leia [o guia de instalação v0.1.1](docs/INSTALACAO.md). Testes: `npm test` (Node 22). A primeira autenticação exige internet e OAuth configurado; depois o perfil ativo pode jogar offline.
## Segurança e arquitetura
- OAuth 2.0 por código de autorização, PKCE e state; troca de código e consulta de identidade no backend.
- MC_EMAIL_PEDRO e MC_EMAIL_CACAU nas propriedades privadas do Apps Script; sessões por jogador e revogação na API.
- IndexedDB com chaves por perfil, snapshots separados em Saves, integração de XP individual com Avatar Upgrade.
- O frontend do GitHub Pages é público, mas a API do jogo e saves são restritos. O dispositivo com save offline ativo precisa ser protegido; revogação remota não apaga dados offline.
- Não versionar .clasp.json, .clasprc.json, client secret, credenciais de sessão, e-mails reais ou saves privados.
- Missões cooperativas ainda não estão disponíveis. Veja docs/COOPERACAO.md.
