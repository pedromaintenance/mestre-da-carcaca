# Mestre da Carcaça v0.1
RPG incremental pessoal, original, ambientado em Carcaça. Explore Vandar, Eldroth e Rio Ancestral, derrote criaturas, reanime cadáveres por um diamante e envie esquadrões para missões temporizadas. Progressão acumulativa e Offline First.
## Regras
- Começa com 80 ouro, 1 diamante e atributos-base 10. Cada diamante custa 100 ouro.
- 15 espécies em três regiões, abertas por 3 vitórias em Vandar e 5 em Eldroth. O domínio é registrado em 3/5/7 vitórias. Não representa ainda uma conquista geopolítica completa.
- Combate por turnos: ataque, feitiço (mana), defesa (recupera mana), retirada. Derrota não elimina recursos; vitória gera XP, ouro e cadáver único.
- Atributo efetivo = piso(10 + 3 × raiz(XP atributo / XP por nível do Avatar) + raiz(XP necromântico / 100)). Nível necromântico = 1 + piso(raiz(XP/40)).
- Dois slots de expedição. Até três participantes por grupo. Capacidade por grupo = 5 + piso(CAR/5) + nível. Herói não pode lutar enquanto em missão, nem unidade lutar em duas atividades.
- Missões levam 1 min a 8 h, com dois atributos ponderados. Poder = 35% do apoio do necromante + participação do grupo. Probabilidade de sucesso = limitar(0,50 + 0,55 × (poder/dificuldade – 1), 0,15, 0,95). Resultado definido ao iniciar e revelado ao recolher. Recompensa multiplicada por 1,5/1/0,45/0 para excepcional/sucesso/parcial/fracasso.
- Cadáveres e criaturas ficam na coleção até uso; nenhuma punição por ausência.
## Persistência
IndexedDB guarda snapshot e solicitação de sincronização pendente. Service worker pré-cacheia o aplicativo. Apps Script armazena snapshot dividido em células com revisão e ID da operação. Sincronização horária ativa, manual, abertura e reconexão. Avatares são consultados em modo somente leitura. Jogo pessoal confiando no cliente; não é anti-cheat.

## Identidades a partir da v0.1.1
Pedro e Cacau possuem perfis, exércitos e saves individuais. Login Google e lista de e-mails privados no backend antes de criar o perfil. Persistência offline por perfil. O protocolo de expedições conjuntas está documentado em COOPERACAO.md, mas ainda não é jogável.

## Ajuste v0.1.2
O jogo local não exige login. Contas autorizadas só são necessárias para o serviço de sincronização e importação do Avatar Upgrade. O backend verifica a identidade Google inicialmente pelo Apps Script e valida a sessão/allowlist em cada operação na nuvem.
