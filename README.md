# Mestre da Carcaça v0.1.0
RPG incremental de necromancia offline-first. Sem dependências externas no jogo.
## Instalação
Consulte o manual entregue junto ao pacote. Para testar localmente: `python3 -m http.server 8080`, abra http://localhost:8080. Testes de motor: `node --test tests/*.test.js`. Para publicação, envie os arquivos desta pasta à raiz do repositório e habilite Pages em main / root. O programa roda sem backend configurado. Não publique a planilha nem credenciais no repositório.
## Arquitetura
- src/data.js: catálogo e parâmetros da v0.1.
- src/engine.js: regras puras e progressão.
- src/storage.js: IndexedDB.
- src/sync.js: API POST simples.
- src/app.js: interface e integração.
- sw.js: cache offline (incremente CACHE sempre que publicar código).
- backend/Code.gs: vinculado a Google Sheets, protegido por token e revisão.
- docs: design e roadmap.
## Limitações
Protótipo single-player, interface em arte provisória, sem gráficos finais ou minigames avançados. O backend precisa ser implantado na conta do dono. Sem mesclagem automática entre dispositivos; não execute duas abas simultaneamente. Não é anti-cheat, não hospeda dados públicos. A API depende de teste de CORS/implantação real.
