# Diário de exploração — v0.2.9

50 localidades, 50 NPCs e 100 cenas jogáveis (duas por local, duas decisões por cena). O [Monstros Carcaça](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/README.md) foi consultado na revisão `6d35b0a`. O Atlas possui onze setores de orientação; o jogo possui vinte regiões jogáveis, incluindo dois novos ramais Grama-Cortada e Cauda. Não se inventam coordenadas, rotas canônicas, fronteiras ou eventos de campanha. Os candidatos dos dossiês permanecem candidatos; um asterisco em fonte indica adaptação de personagem ou microespaço de jogo, não homologação do lugar.

## Regras de exploração

- Escolher região no Atlas e localidade através dos cartões. O jogo lembra o último local em cada região.
- Explorar sorteia fauna local ponderada por ameaça (guardião menos frequente) ou micro-evento. Se ainda houver histórias, são 45% de chances de evento, garantido após dois encontros de fauna.
- O encontro fica salvo até uma decisão, combate ou saída voluntária. Avistar atualiza o bestiário; combater usa o esquadrão permanente, sem reservar servos ocupados.
- Em cenas, escolha uma abordagem cautelosa ou ousada. Atributos (70% primário/30% secundário) e até dois servos livres acrescentam até cinco pontos de apoio; dificuldade cresce por região. Chances de 15–95%. O êxito concede recursos/XP e confiança local; tentativa parcial concede pequena XP e registra a história.
- O primeiro resultado é único. Depois de conhecer as duas histórias do local, 20% de chance de uma revisita, com prêmio reduzido (~35%) e sem nova confiança, no máximo uma revisita premiada por região e dia de São Paulo. Não altera recompensas do combate, nem concede diamantes por evento.
- Crônica > Exploração: relatório persistente por região, local, NPC, evento e consequência, sem revelar o título das cenas ainda desconhecidas. O save mantém schema 1 e é sincronizado pelo backend existente.

## Distribuição

| Região jogável | Localidades | Micro-eventos | Espécies possíveis |
|---|---:|---:|---:|
| Ruínas de Vandar | 3 | 6 | 7 |
| Floresta Sombria de Eldroth | 3 | 6 | 9 |
| Rio Ancestral | 3 | 6 | 9 |
| Galerias de Golzdov | 2 | 4 | 8 |
| Ironwood | 3 | 6 | 6 |
| Caatinga do Além Sul | 3 | 6 | 9 |
| Foz do Rio Ancestral | 3 | 6 | 5 |
| Drakport | 2 | 4 | 3 |
| Templo da Lua | 2 | 4 | 3 |
| Montanhas de Thargrid | 3 | 6 | 8 |
| Costa Sul · Portomonte | 3 | 6 | 5 |
| Ilhas da Costa Sul | 2 | 4 | 4 |
| Águas Azuis | 3 | 6 | 5 |
| Shadar-Riverie | 2 | 4 | 4 |
| Oficinas Abandonadas | 2 | 4 | 6 |
| Garganta | 3 | 6 | 5 |
| Mar de Sangue | 2 | 4 | 11 |
| Grama-Cortada | 2 | 4 | 3 |
| Cauda e Templo do Crepúsculo | 2 | 4 | 3 |
| Boca do Abismo | 2 | 4 | 6 |
| **Total** | **50** | **100** | **119** |

## Catálogo de cenas (spoilers de gameplay)

### ☠ Ruínas de Vandar

**Bairros em Ruínas** — Ruínas urbanas · [XVII*](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/worldbuilding/vandar-politica-dos-mortos-ciclo17.json)

Morador: **Iria Chave-Fria**, Guardadora de memória.

Fauna: Rato de Cripta, Corvo de Ossos, Sentinela Óssea.

- **Chave sem casa** — Iria guarda uma chave de ferro cujo endereço desapareceu sob a ocupação. Um morto repete o mesmo número diante de uma soleira partida.
  - Conferir as marcas nas soleiras (INT/SAB; Experiência). Você recompõe parte do endereço sem inventar uma família.
  - Conversar com o morto e devolver a chave (CAR/SAB; Confiança local). O morto reconhece a chave e Iria registra a lembrança.
- **O poço sem eco** — Uma voz chama do poço desativado, mas as cordas antigas esfarelam ao toque.
  - Escutar a voz pela abertura lateral (SAB/DES; Experiência). Você distingue o chamado de um eco ilusório.
  - Preparar uma descida com os servos (FOR/CON; Matéria óssea). O grupo recupera fragmentos ósseos soltos no fundo.

**Criptas de Vandar** — Sepulturas · ruínas · [XVII*](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/worldbuilding/vandar-politica-dos-mortos-ciclo17.json)

Morador: **Maro Véu-de-Cal**, Vigia de urnas.

Fauna: Rato de Cripta, Morcego do Ossuário, Sentinela Óssea, Guardião da Urna Vazia.

- **Nome na pedra** — Maro pede ajuda: um nome foi raspado da tampa de uma urna. As marcas finais ainda são visíveis.
  - Copiar as inscrições que restaram (INT/DES; Experiência). Você preserva o testemunho sem preencher a lacuna.
  - Convocar uma lembrança respeitosa (SAB/CAR; Confiança local). Maro agradece a breve lembrança do falecido.
- **A urna deslocada** — Uma patrulha abandonou uma urna no meio do corredor; as lajes cederam perto dela.
  - Sinalizar a laje e contornar (DES/SAB; Ouro). A passagem fica marcada e Maro oferece pagamento.
  - Esvaziar os escombros sem violar a urna (FOR/CON; Matéria óssea). Você separa os ossos soltos da estrutura e protege a urna.

**Muralhas Quebradas** — Ruínas militares · [XVII*](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/worldbuilding/vandar-politica-dos-mortos-ciclo17.json)

Morador: **Seren Olho-de-Cinza**, Observador da ocupação.

Fauna: Corvo de Ossos, Sentinela Óssea, Ogro de Vandar, Golem de Vértebra.

- **Bandeira sem brasão** — Um pedaço de tecido flutua numa torre derrubada. Seren procura sinais de patrulhas de Damaris, não um novo comandante.
  - Observar pelo chão (SAB/DES; Experiência). Você distingue o vento de passos recentes.
  - Alcançar o posto para retirar o pano (DES/FOR; Ouro). Você recupera o tecido e Seren recompensa a informação.
- **Inventário dos ausentes** — Seren encontra uma tábua com marcas de entrega, mas nenhuma delas identifica com segurança os desaparecidos.
  - Organizar as marcas por origem (INT/SAB; Experiência). Você separa fatos de suposições.
  - Negociar uma cópia com um vigia dissidente (CAR/INT; Confiança local). A cópia chega sem expor os nomes de quem colaborou.

### 🌲 Floresta Sombria de Eldroth

**O Casulo das Sete Vigílias** — Comunidade candidata · [LIII](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/povoamento-ecologia-thargrid-ironwood-eldroth-ciclo53.json) · [LXIX](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/memoria-dos-mortos-ritos-heranca-ciclo69.json)

Morador: **Seira Trama-Vigilante**, Aranha sapiente · fiandeira de abrigos.

Fauna: Lobo de Eldroth, Aranha Cadavérica, Viúva de Folha Negra.

- **Fio sem dono** — Seira vigia um ninho abandonado. Viajantes querem levar uma seda que pode guardar memórias dos habitantes.
  - Examinar o fio sem removê-lo (SAB/INT; Experiência). Você reconhece padrões e respeita a guarda local.
  - Mediar uma troca voluntária de fios (CAR/SAB; Ouro). Seira oferece compensação por um acordo cuidadoso.
- **A teia estalando** — Folhas pesadas dobram a entrada do abrigo; Seira pede que ninguém rompa a teia dos ovos.
  - Retirar as folhas uma a uma (DES/SAB; Confiança local). A entrada volta a ficar livre.
  - Sustentar os galhos com os servos (FOR/CON; Matéria óssea). As folhas caem para fora e o grupo recolhe ossos secos.

**Horta dos Anéis de Cinza** — Comunidade candidata · [LIII](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/povoamento-ecologia-thargrid-ironwood-eldroth-ciclo53.json) · [LXXII](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/servicos-invisiveis-infraestrutura-ciclo72.json)

Morador: **Nessa Micélio-Entrelaçado**, Miconídea · cuidadora de estruturas.

Fauna: Caramujo da Chuva Tardia, Fungo do Segundo Fôlego, Javali Corrompido, Cultista Errante.

- **Tronco de duas memórias** — Nessa precisa preservar o micélio, mas uma família deseja retirar a madeira que lembra sua antiga casa.
  - Identificar regiões ocupadas pelo fungo (INT/SAB; Experiência). Você mapeia os pontos vivos sem afirmar que toda madeira é fungo.
  - Facilitar um acordo de cuidado compartilhado (CAR/SAB; Confiança local). A família e Nessa aceitam uma solução provisória.
- **Esporos na trilha** — Uma nuvem de esporos impede a passagem. Nessa não sabe se ela é perigosa para visitantes.
  - Sinalizar distância e observar (SAB/CON; Confiança local). Você evita exposição e indica uma alternativa.
  - Carregar provisões por terreno irregular (FOR/DES; Ouro). A entrega termina sem pisotear a horta.

**O Velório dos que Aprenderam a Falar** — Comunidade candidata · [LIII](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/povoamento-ecologia-thargrid-ironwood-eldroth-ciclo53.json) · [LXIX](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/memoria-dos-mortos-ritos-heranca-ciclo69.json)

Morador: **Meris Selo-Apago**, Morta-viva consciente · catalogadora.

Fauna: Javali Corrompido, Cultista Errante, Serpente de Osso, Catedral de Raízes Andantes.

- **Relíquia não é pessoa** — Meris guarda um anel e teme que o reclamante queira tratar o antigo portador como propriedade.
  - Examinar o testemunho do objeto (INT/SAB; Experiência). Você registra uma origem possível sem reivindicar ninguém.
  - Mediar a devolução com consentimento (CAR/SAB; Confiança local). O anel é destinado conforme um acordo de guarda.
- **A última canção** — Um coro de mortos-vivos não consegue recordar a estrofe final de uma cantiga antiga.
  - Ouvir e anotar as versões (SAB/INT; Experiência). Você conserva versões divergentes.
  - Ajudar a organizar a vigília (CAR/CON; Ouro). A comunidade agradece o tempo dedicado à memória.

### 🌊 Rio Ancestral

**Porto dos Três Fios** — Comunidade candidata · [LII*](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/povoamento-ecologia-eixo-garganta-rio-foz-ciclo52.json)

Morador: **Luma Nó-de-Três**, Barqueira · personagem de jogo.

Fauna: Vaza-Nomes, Enguia de Cobre, Garça da Água Escura, Caranguejo Abissal.

- **Três amarras** — Uma barca encalha perto do cais improvisado. Luma precisa distinguir qual corda está presa ao fundo.
  - Examinar corrente e marcas (SAB/INT; Experiência). Você identifica a amarra tensionada.
  - Coordenar o recolhimento dos cabos (FOR/DES; Ouro). A barca desliza para águas tranquilas.
- **Carta molhada** — Um envelope sem destino cai da bolsa de um passageiro. Luma pede discrição.
  - Secar o papel sem ler o conteúdo (DES/INT; Confiança local). A carta é recuperada intacta.
  - Localizar o remetente pelas marcas externas (CAR/SAB; Ouro). A carta retorna ao dono.

**Casa dos Sinos sem Badalo** — Comunidade candidata · [LII](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/povoamento-ecologia-eixo-garganta-rio-foz-ciclo52.json) · [LXXII](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/servicos-invisiveis-infraestrutura-ciclo72.json)

Morador: **Tessa Campânula-Rasa**, Gnoma · inspetora de sinais táteis.

Fauna: Vaza-Nomes, Verme dos Anéis de Silte, Garça da Água Escura, Sapo do Sangue.

- **Aviso que ninguém sente** — Tessa testa um ressonador, mas um trabalhador não percebe a vibração que todos dizem sentir.
  - Anotar as respostas sem assumir consenso (INT/SAB; Experiência). Você registra uma falha real do teste.
  - Experimentar uma sequência de sinais com voluntários (CAR/INT; Confiança local). Tessa reformula o teste junto aos usuários.
- **O badalo achado** — Uma peça de cobre chega sem origem comprovada. A oficina não quer confundi-la com seus próprios instrumentos.
  - Comparar desgaste e inscrições (INT/DES; Ouro). O objeto é separado para devolução.
  - Improvisar um suporte de exposição reversível (FOR/DES; Matéria óssea). A oficina consegue guardar a peça e libera refugos.

**Assembleia da Greda Escura** — Comunidade candidata · [LII*](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/povoamento-ecologia-eixo-garganta-rio-foz-ciclo52.json)

Morador: **Torva Barro-Fundo**, Ceramista · personagem de jogo.

Fauna: Enguia de Cobre, Sapo do Sangue, Caranguejo Abissal, Espectro do Rio, Arauto do Mar de Sangue, Draco Sepulcral.

- **Marca da cheia** — A água apagou marcas de uma parede de barro. Torva quer refazê-las sem prometer que a próxima cheia será igual.
  - Comparar as marcas sobreviventes (SAB/INT; Experiência). As observações são preservadas com suas incertezas.
  - Preparar placas removíveis para futuras leituras (FOR/DES; Matéria óssea). Vocês instalam placas de jogo e guardam os fragmentos inúteis.
- **Jarros em disputa** — Duas famílias reivindicam o último jarro sem rachadura. Nenhuma concorda em esperar.
  - Inventariar os recipientes restantes (INT/SAB; Experiência). A quantidade disponível fica clara.
  - Propor turnos de uso com as famílias (CAR/SAB; Confiança local). A assembleia adota um revezamento experimental.

### 🦴 Galerias de Golzdov

**Lajes Ouvintes** — Habitat de jogo · [CXXXIX*](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/bestiario-costelas-golzdov-ciclo139.json)

Morador: **Ema Risco-Branco**, Cartógrafa de fissuras · personagem de jogo.

Fauna: Cascudo do Marfim Morto, Lagartixa das Lajes Ouvintes, Líquen do Osso Adormecido, Limo de Tutano.

- **O eco que não retorna** — Ema distingue um silêncio estranho numa fissura; não sabe se há um organismo ou simples obstrução.
  - Marcar os sons de pontos seguros (SAB/INT; Experiência). O mapa ganha limites de observação honestos.
  - Usar os servos para recolher fragmentos soltos (FOR/DES; Matéria óssea). Os detritos liberam uma visão mais clara da laje.
- **Pó de marfim** — Uma camada de pó mostra rastros muito pequenos. Ema tenta identificar se pertencem a um cascudo.
  - Comparar os vestígios sem tocar neles (INT/SAB; Experiência). Você reconhece sinais compatíveis, não uma certeza.
  - Separar refugo sem atingir o osso íntegro (DES/CON; Matéria óssea). Você recupera matéria óssea já desprendida.

**Canal do Esterno** — Habitat de jogo · [CXXXIX*](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/bestiario-costelas-golzdov-ciclo139.json)

Morador: **Nilo Sete-Marcas**, Escavador de refugo · personagem de jogo.

Fauna: Limo de Tutano, Escorpião de Calcário, Ouvinte do Osso sem Eco, Lombardo do Canal Estreito, Falso Esterno.

- **A pedra que imita osso** — Nilo encontra um fragmento semelhante a uma peça anatômica. Ele teme perturbar um organismo camuflado.
  - Observar movimento e temperatura (SAB/INT; Experiência). Você demarca o objeto como incerto.
  - Remover apenas detritos da borda (FOR/DES; Matéria óssea). Vocês liberam acesso sem tocar a forma central.
- **Cordão preso** — A linha de marcação de Nilo desaparece por uma fenda estreita, com vibração intermitente.
  - Soltar a linha pelo gancho exterior (DES/INT; Ouro). O material retorna sem puxar nada oculto.
  - Abrir espaço entre detritos superficiais (FOR/CON; Matéria óssea). A corda é recuperada junto a pequenos fragmentos soltos.

### 🏹 Ironwood

**Bosque da Hospitalidade Estreita** — Comunidade candidata · [LIII](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/povoamento-ecologia-thargrid-ironwood-eldroth-ciclo53.json) · [LXXII](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/servicos-invisiveis-infraestrutura-ciclo72.json)

Morador: **Ero Folha-Cautelosa**, Gnomo · avaliador de galhos.

Fauna: Lagarta do Verniz Vivo, Furão das Folhas Ocas, Onça do Musgo de Sombra.

- **Galho sobre o refúgio** — Ero quer fechar toda a passagem após ouvir estalos numa árvore; os moradores precisam circular.
  - Examinar os sinais à distância (SAB/INT; Experiência). Você separa a suspeita de risco observado.
  - Mediar um acesso provisório com os moradores (CAR/SAB; Confiança local). Ero aceita uma alternativa cuja segurança ainda será conferida.
- **Fada sem lugar** — Uma fada recém-chegada receia que seu brilho revele o abrigo. Ero não quer expulsá-la.
  - Ensinar uma marca discreta de entrada (DES/INT; Confiança local). O abrigo recebe um novo sinal reversível.
  - Organizar um acordo de acolhimento (CAR/SAB; Ouro). A comunidade agradece por preservar a autonomia da hóspede.

**O Ninho dos Relâmpagos Mudos** — Comunidade candidata · [LIII*](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/povoamento-ecologia-thargrid-ironwood-eldroth-ciclo53.json)

Morador: **Rai Vento-Mudo**, Observador de tempestades · personagem de jogo.

Fauna: Lagarta do Verniz Vivo, Onça do Musgo de Sombra, Carrilhão de Vértebras, Urso da Casca Rúnica.

- **Galho vitrificado** — Rai encontra uma árvore com a casca brilhante depois de um fenômeno elétrico incomum.
  - Desenhar as marcas entre as raízes (INT/SAB; Experiência). Você preserva o sinal sem repetir o fenômeno.
  - Recuperar ferramentas esquecidas longe da árvore (DES/CON; Ouro). As ferramentas são devolvidas aos observadores.
- **Canto sem trovão** — Um ruído de asas antecede um breve clarão. Rai quer comparar relatos de duas vigílias.
  - Ouvir os relatos separados (CAR/INT; Confiança local). Vocês distinguem o que cada testemunha viu.
  - Montar um ponto de observação móvel (FOR/DES; Experiência). A observação fica mais útil, sem pretender prever raios.

**Fortaleza Ranger de Ironwood** — Âncora documentada · [Atlas](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/atlas/atlas-base-superficie-v0.1.json) · [XIV*](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/worldbuilding/eldroth-ironwood-vandar-ciclo14.json)

Morador: **Aven Rastro-de-Luar**, Batedor · personagem de jogo.

Fauna: Furão das Folhas Ocas, Carrilhão de Vértebras, Urso da Casca Rúnica, Vigia do Galho Partido.

- **Sinal trocado** — Aven encontra uma fita de reconhecimento cujo nó está invertido. Não sabe se é engano ou emboscada.
  - Comparar com o sinal antigo (INT/SAB; Experiência). O nó é classificado como duvidoso.
  - Negociar uma confirmação por intermediário (CAR/DES; Confiança local). Um batedor confirma a mensagem sem revelar o refúgio.
- **Vigília emprestada** — Uma patrulha cansada precisa que alguém observe uma clareira por alguns instantes.
  - Escutar a mata por sinais próximos (SAB/CON; Confiança local). Você relata movimentos úteis sem sair da clareira.
  - Levar provisões pela mata com os servos (FOR/DES; Ouro). A patrulha agradece a entrega.

### 🌵 Caatinga do Além Sul

**Conselho das Sete Cumbucas** — Comunidade candidata · [LIV](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/povoamento-ecologia-alem-sul-ciclo54.json) · [LXXII](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/servicos-invisiveis-infraestrutura-ciclo72.json)

Morador: **Dura Poeira-Segura**, Orc · inspetora de recipientes.

Fauna: Aranha do Orvalho Roubado, Besouro da Argila Oca, Mocó-Cantil, Carcará do Vidro Quente.

- **A cumbuca trincada** — Dura encontra uma fissura numa vasilha reservada a uma família rival; acusam-na de favorecer aliados.
  - Comparar as rachaduras dos recipientes (INT/SAB; Experiência). Um registro comum reduz a arbitrariedade.
  - Convocar uma conferência aberta das filas (CAR/SAB; Confiança local). O conselho aceita reexaminar a distribuição.
- **Sombra compartilhada** — Um carregador chega exausto e a cobertura de pano não comporta toda a fila.
  - Abrir espaço sem recolher pertences (DES/SAB; Confiança local). A pessoa repousa sem perder sua vez.
  - Coordenar a montagem de extensão provisória (FOR/CON; Ouro). A fila ganha abrigo temporário.

**A Horta das Sombras Curtas** — Comunidade candidata · [LIV*](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/povoamento-ecologia-alem-sul-ciclo54.json)

Morador: **Sera Folha-Curta**, Guardiã de mudas · personagem de jogo.

Fauna: Besouro da Argila Oca, Urubu do Segundo Sol, Mandacaru de Boca Funda, Escorpião da Sede.

- **Semente no chão rachado** — Sera encontra sementes entre pedras ressecadas. Não há prova de que consigam crescer ali.
  - Identificar sementes e conservar amostras (INT/SAB; Experiência). O registro permite um ensaio posterior.
  - Organizar proteção para mudas existentes (FOR/DES; Ouro). Uma fileira de brotos fica protegida.
- **Orvalho de vidro** — Um brilho sobre a folha parece água, mas um animal minúsculo esconde-se ali.
  - Observar sem arrancar a folha (SAB/DES; Experiência). Você identifica sinais de um organismo.
  - Recolher apenas cascas e espinhos secos (DES/CON; Matéria óssea). O material solto vira matéria ritual sem ferir as mudas.

**Os Ninhos da Areia que Escuta** — Comunidade candidata · [LIV*](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/povoamento-ecologia-alem-sul-ciclo54.json)

Morador: **Oru Duna-Quieto**, Guardião de trilhas · personagem de jogo.

Fauna: Mocó-Cantil, Carcará do Vidro Quente, Urubu do Segundo Sol, Verme da Duna Oca, Besta da Estação Roubada.

- **Passos duplicados** — Oru percebe rastros que se dividem apesar de um único viajante ter passado.
  - Comparar as pegadas de longe (SAB/INT; Experiência). Você registra o padrão sem atribuir uma origem falsa.
  - Ajudar o viajante a reencontrar seu grupo (CAR/DES; Confiança local). O encontro ocorre em terreno conhecido.
- **Ninho na trilha** — Uma ventania deslocou galhos sobre uma trilha comunitária, perto de um ninho escondido.
  - Sinalizar o desvio (SAB/DES; Confiança local). Os viajantes evitam a área sensível.
  - Desobstruir apenas o trecho distante do ninho (FOR/CON; Ouro). A passagem parcial volta a ser usada.

### 🌫 Foz do Rio Ancestral

**Pouso dos Sinais de Queda** — Comunidade candidata · [LII*](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/povoamento-ecologia-eixo-garganta-rio-foz-ciclo52.json)

Morador: **Ivo Bandeira-Baixa**, Vigia de margens · personagem de jogo.

Fauna: Andorinha da Última Corrente, Gaivota das Boias, Lampreia do Sino Vazio.

- **Sinal sem testemunha** — Ivo encontra uma bandeirola de alerta longe da posição registrada; ninguém confirma quem a moveu.
  - Registrar o sinal como incerto (INT/SAB; Experiência). Os viajantes passam a distinguir aviso e confirmação.
  - Organizar uma nova marca à vista dos vigias (CAR/DES; Confiança local). O grupo concorda sobre o sentido da marca.
- **Pena de corrente** — Andorinhas voam baixo perto da água; um pescador confunde o comportamento com um anúncio infalível de queda.
  - Observar o bando e a espuma (SAB/CON; Experiência). Você anota o comportamento sem prever a corrente.
  - Recuperar um cesto preso na margem (DES/FOR; Ouro). O cesto volta ao pescador.

**Cooperativa do Nó Desfeito** — Comunidade candidata · [LII*](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/povoamento-ecologia-eixo-garganta-rio-foz-ciclo52.json)

Morador: **Tara Nó-Desfeito**, Cordoeira · personagem de jogo.

Fauna: Gaivota das Boias, Lampreia do Sino Vazio, Fossário da Espuma.

- **Quem fez o nó?** — Uma corda reparada aparece no depósito e duas pessoas reclamam crédito pelo trabalho.
  - Inventariar ferramentas e fios (INT/DES; Experiência). Você encontra contribuições de ambas.
  - Mediar a divisão do reconhecimento (CAR/SAB; Confiança local). A cooperativa registra a autoria conjunta.
- **Boia abandonada** — Tara avista uma boia presa à vegetação; sua recuperação não deve arrastar o fundo.
  - Tentar soltar a corda apenas da margem (DES/SAB; Ouro). A boia é recolhida sem sondar a queda.
  - Preparar um reboque curto com os servos (FOR/CON; Matéria óssea). Vocês recuperam a boia e restos de amarra.

**Círculo das Conchas Sonoras** — Comunidade candidata · [LII*](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/povoamento-ecologia-eixo-garganta-rio-foz-ciclo52.json)

Morador: **Uli Concha-Oca**, Intérprete de sons · personagem de jogo.

Fauna: Andorinha da Última Corrente, Fossário da Espuma, Ceifador das Boias Perdidas.

- **Concha de voz alheia** — Uli ouve uma voz triste numa concha e pede que ela não seja vendida como espírito confirmado.
  - Comparar ressonâncias naturais (INT/SAB; Experiência). A gravação distingue som físico e hipótese.
  - Promover uma escuta coletiva consentida (CAR/SAB; Confiança local). Os ouvintes compartilham interpretações.
- **O assobio da espuma** — Um assobio vem de boias distantes; pode indicar fauna ou alguém em necessidade.
  - Escutar de um ponto seco (SAB/CON; Experiência). Você identifica a direção provável.
  - Mover os marcos exteriores de aviso (FOR/DES; Ouro). A cooperativa agradece os sinais mais visíveis.

### ⚓ Drakport

**Cais de Drakport** — Espaço de jogo em âncora documentada · [XXVIII*](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/worldbuilding/rio-drakport-ciclo28.json)

Morador: **Dara Remo-Partido**, Trabalhadora do cais · personagem de jogo.

Fauna: Rato dos Armazéns, Sentinela Espectral do Cais.

- **Saldo sem salário** — Dara mostra marcas de esforço que o capataz chama de dívida. O registro não demonstra pagamento algum.
  - Conferir jornadas e somas (INT/SAB; Experiência). Você identifica divergências documentais.
  - Ajudar Dara a guardar uma cópia discreta (DES/CAR; Confiança local). A cópia fica sob controle de quem trabalhou.
- **Ferramenta devolvida** — Um remo quebrado tem a marca de outro grupo de trabalhadores; Dara não quer que virem responsáveis por sua perda.
  - Identificar a marca sem acusação (INT/DES; Confiança local). A origem provável fica registrada.
  - Reparar a peça solta em local abrigado (FOR/DES; Ouro). O remo retorna ao grupo.

**Becos de Drakport** — Espaço de jogo em âncora documentada · [XXVIII*](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/worldbuilding/rio-drakport-ciclo28.json)

Morador: **Nira Folha-Dobrada**, Mensageira civil · personagem de jogo.

Fauna: Rato dos Armazéns, Sentinela Espectral do Cais, Autômato dos Grilhões.

- **Boato de revolta** — Circula uma notícia perigosa de que a revolta já começou; Nira sabe que ainda não houve confirmação.
  - Confrontar versões sem expor fontes (INT/SAB; Experiência). O boato permanece identificado como boato.
  - Convencer os curiosos a preservar os mensageiros (CAR/SAB; Confiança local). A notícia deixa de expor quem a ouviu.
- **Casa aberta** — Uma família pede abrigo passageiro, mas não deseja que seu caminho seja ditado por outra facção.
  - Oferecer informações sem exigir destino (SAB/CAR; Confiança local). A família conserva a escolha de partida.
  - Carregar pertences até um abrigo acordado (FOR/DES; Ouro). A bagagem chega junto dos próprios donos.

### 🌙 Templo da Lua

**Margem do Templo da Lua** — Espaço de jogo em âncora documentada · [XXIX*](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/worldbuilding/templo-lua-severina-ciclo29.json)

Morador: **Lira Água-Quieta**, Barqueira · personagem de jogo.

Fauna: Mariposa Lunar, Sombra de Prata.

- **O remo que parou** — Lira hesita em lançar uma barca porque um reflexo incomum cruza a água. Ninguém sabe quanto tempo durará.
  - Comparar o reflexo com a margem (SAB/INT; Experiência). Você registra um sinal, não uma garantia de travessia.
  - Ajudar a recolher a barca de volta (FOR/DES; Ouro). A barca permanece em terra.
- **Selo da corrente** — Um viajante mostra um selo e afirma que ele garante águas seguras. Lira desconfia da promessa.
  - Examinar a inscrição sem validar a bênção (INT/SAB; Experiência). Você distingue autenticidade de eficácia.
  - Apoiar a decisão de não embarcar (CAR/SAB; Confiança local). O viajante escolhe aguardar sem ser coagido.

**Pátio dos Reflexos** — Espaço de jogo em âncora documentada · [XXIX*](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/worldbuilding/templo-lua-severina-ciclo29.json)

Morador: **Mina Vela-de-Prata**, Observadora de ritos · personagem de jogo.

Fauna: Mariposa Lunar, Sombra de Prata, Guardião do Eclipse.

- **Reflexo divergente** — Dois observadores descrevem a luz lunar com cores opostas. Mina procura entender de onde observaram.
  - Organizar posições e testemunhos (INT/SAB; Experiência). As diferenças deixam de parecer fraude automática.
  - Conduzir uma observação conjunta (CAR/INT; Confiança local). Os observadores aceitam que ainda há incerteza.
- **Fragmento sem bênção** — Um pedaço de vidro lunar parece valioso, mas Mina não confirma qualquer poder.
  - Analisar a forma à luz comum (INT/DES; Experiência). Você separa evidência visual de superstição.
  - Recolher vidro descartado da borda (DES/CON; Matéria óssea). O material solto é recuperado sem profanar o rito.

### ⛰ Montanhas de Thargrid

**As Forjas de Cinza Fria** — Comunidade candidata · [LIII](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/povoamento-ecologia-thargrid-ironwood-eldroth-ciclo53.json) · [LXXII](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/servicos-invisiveis-infraestrutura-ciclo72.json)

Morador: **Dorma Cinza-da-Válvula**, Anã · operadora de segurança de forja.

Fauna: Musgo do Fôlego Mineral, Tatu-de-Escória, Fungo Carrapato-de-Veio, Centopeia de Quartzo Serrado.

- **O direito de parar** — Dorma percebe ruído incomum numa forja; um mestre quer ignorá-lo para terminar uma entrega.
  - Ajudar a registrar o sinal e interromper a área (INT/SAB; Confiança local). A discussão passa a tratar a condição observada.
  - Mediar uma prioridade de trabalho alternativa (CAR/INT; Ouro). A entrega é renegociada sem normalizar o risco.
- **Limalha de dois tamanhos** — As bancadas de gigantes e anões acumulam fragmentos diferentes que devem ser separados.
  - Classificar fragmentos já frios (INT/DES; Matéria óssea). O refugo é segregado e parte é cedida.
  - Coordenar a coleta dos recipientes (FOR/CON; Ouro). Dorma agradece o apoio no transporte.

**Salão do Juramento de Cinza** — Comunidade candidata · [LIII](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/povoamento-ecologia-thargrid-ironwood-eldroth-ciclo53.json) · [LXIX](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/memoria-dos-mortos-ritos-heranca-ciclo69.json)

Morador: **Breda Cinzel-Sem-Selo**, Anã · gravadora de marcas memoriais.

Fauna: Mariposa do Degelo Cego, Fungo Carrapato-de-Veio, Raposa do Quartzo, Colosso de Geada.

- **Pedra para lembrar** — Breda deseja registrar os nomes de refugiados, mas a pedra também foi pedida para a defesa.
  - Preparar cópias provisórias das marcas (DES/INT; Experiência). Os nomes sobrevivem em suporte alternativo.
  - Mediar uma partilha das reservas (CAR/SAB; Confiança local). O salão aceita preservar ambas as necessidades.
- **Juramento raspado** — O cinzel antigo tem a inscrição de um trabalhador esquecido. Uma voz pede que a marca seja apagada.
  - Copiar a inscrição com consentimento (INT/SAB; Experiência). A memória é preservada sem fixar uma herança.
  - Conduzir uma roda de testemunhos (CAR/SAB; Ouro). Breda recompensa o cuidado com as versões.

**A Vila da Pedra que Respira** — Comunidade candidata · [LIII*](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/povoamento-ecologia-thargrid-ironwood-eldroth-ciclo53.json)

Morador: **Tera Veio-Calmo**, Cuidadora mineral · personagem de jogo.

Fauna: Musgo do Fôlego Mineral, Tatu-de-Escória, Raposa do Quartzo, Centopeia de Quartzo Serrado, Maciço das Sete Bocas.

- **Pedra viva ou solta?** — Tera mostra um fragmento que responde à vibração. Ela não quer que seja tratado como simples minério.
  - Observar alterações sem quebrá-lo (SAB/INT; Experiência). O fragmento recebe uma indicação de cautela.
  - Isolar os detritos que não respondem (FOR/DES; Matéria óssea). Vocês recolhem apenas o refugo inequívoco.
- **Porta estreita** — Uma passagem não comporta moradores de tamanhos muito diferentes. Tera precisa de sugestões.
  - Medir o espaço útil sem prometer ampliação (INT/DES; Experiência). O grupo entende a limitação.
  - Facilitar uma decisão sobre horários de passagem (CAR/SAB; Confiança local). Moradores acordam um uso provisório.

### ⚓ Costa Sul · Portomonte

**Portomonte** — Âncora documentada · [Atlas](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/atlas/atlas-base-superficie-v0.1.json) · [L*](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/docs/ATLAS_VIABILIDADE_COSTA_CICLO50.md)

Morador: **Vela Sal-de-Pedra**, Pescadora · personagem de jogo.

Fauna: Ostra de Cobre, Caranguejo dos Degraus Salgados, Polvo dos Espelhos de Maré.

- **A colheita junto ao mar** — Vela ouve alguém afirmar que todas as águas próximas ao templo são potáveis. A lavoura não prova isso.
  - Separar os relatos de cultivo e consumo (INT/SAB; Experiência). A origem de cada afirmação fica clara.
  - Ajudar a levar cestos de cultivo à sombra (FOR/CON; Ouro). A produção já recolhida é protegida.
- **Rede sem peixe** — Uma rede foi devolvida rasgada depois da rebentação. O dono teme culpar a pessoa errada.
  - Comparar fios e marcas de ruptura (INT/DES; Experiência). A rede é classificada como danificada, não roubada.
  - Reparar as partes aproveitáveis com Vela (DES/CON; Ouro). A pescadora agradece a ajuda no reparo.

**O Terreiro dos Panos Virados** — Comunidade candidata · [XLIX](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/povoamento-costa-continental-ciclo49.json) · [LXXII](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/servicos-invisiveis-infraestrutura-ciclo72.json)

Morador: **Brana Linha-de-Água**, Orc · organizadora de lavagem e abrigo.

Fauna: Ostra de Cobre, Polvo dos Espelhos de Maré, Mordente das Falésias.

- **Os panos de quem?** — Brana recebe uma encomenda pública, mas várias famílias precisam de panos para seus próprios abrigos.
  - Organizar o inventário por função (INT/SAB; Experiência). A escassez fica explícita.
  - Mediar prioridades com as famílias (CAR/SAB; Confiança local). Brana aceita incluir necessidades privadas.
- **Tenda solta** — Uma cobertura ameaça se desprender e expor pertences à brisa carregada de sal.
  - Ajudar a prender os pertences leves (DES/SAB; Confiança local). Os objetos ficam protegidos.
  - Coordenar a retirada da cobertura com os servos (FOR/CON; Ouro). A tenda é recolhida para reparo.

**A Casa dos Dois Sobrenomes** — Comunidade candidata · [LIV](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/povoamento-ecologia-alem-sul-ciclo54.json) · [LXIX](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/memoria-dos-mortos-ritos-heranca-ciclo69.json)

Morador: **Oruva Cinza-de-Duas-Casas**, Orc · preservadora de histórias.

Fauna: Caranguejo dos Degraus Salgados, Mordente das Falésias, Coroa da Rebentação Morta.

- **Duas versões da lápide** — Oruva escuta versões incompatíveis da mesma memória familiar. Nenhuma deve virar prova automática de propriedade.
  - Registrar as versões separadamente (INT/SAB; Experiência). As histórias permanecem com seus autores.
  - Facilitar uma conversa entre os dois ramos (CAR/SAB; Confiança local). As famílias aceitam manter as versões lado a lado.
- **Cesto de lembranças** — Objetos familiares precisam sair de um depósito úmido, mas cada família reivindica a guarda.
  - Identificar e etiquetar sem distribuir (INT/DES; Confiança local). Todos reconhecem os próprios pertences.
  - Coordenar o transporte com os donos (FOR/CON; Ouro). Os objetos são protegidos sem mudar a titularidade.

### 🏝 Ilhas da Costa Sul

**Mosteiro dos Registros de Vento** — Comunidade candidata · [LIV*](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/povoamento-ecologia-alem-sul-ciclo54.json)

Morador: **Talu Rastro-de-Brisa**, Cronista insular · personagem de jogo.

Fauna: Albatroz da Vela Rasgada, Lagartixa da Vela Verde, Cangulo de Ferro.

- **Pergaminho encharcado** — Talu encontra um manuscrito cujas marcas de vento ainda são legíveis, mas datas e rotas estão incompletas.
  - Copiar apenas o que permanece legível (INT/DES; Experiência). O registro é recuperado sem completar lacunas.
  - Buscar um abrigo para os materiais molhados (CON/FOR; Ouro). O material fica protegido e recebe atenção.
- **Vento que mente** — Duas bandeiras mostram direções distintas. Talu teme transformar uma única medição em rota segura.
  - Registrar posições e momento de leitura (SAB/INT; Experiência). As duas observações são preservadas.
  - Montar um suporte de leitura reversível (FOR/DES; Confiança local). O mosteiro ganha uma forma de comparar observações.

**Porto da Trégua Quebrada** — Comunidade candidata · [LIV](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/povoamento-ecologia-alem-sul-ciclo54.json) · [LXXII](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/servicos-invisiveis-infraestrutura-ciclo72.json)

Morador: **Nerka Vela-Curta**, Tortle · zeladora de cabos de manutenção.

Fauna: Albatroz da Vela Rasgada, Cangulo de Ferro, Espírito do Nó Desatado.

- **Pano de abrigo ou vela** — Nerka descobre que uma peça destinada ao reparo é necessária para cobrir uma moradia.
  - Conferir o inventário civil (INT/SAB; Experiência). As necessidades aparecem lado a lado.
  - Mediar um empréstimo voluntário de material (CAR/SAB; Confiança local). O pano é alocado sem apagar a necessidade da família.
- **O nó de emergência** — Uma corda deteriorada aparece entre itens de salvamento. Nerka não quer que seja confundida com material adequado.
  - Separar o material duvidoso (INT/DES; Confiança local). A corda não volta ao uso indevido.
  - Carregar as peças descartadas para triagem (FOR/CON; Matéria óssea). Ela cede os fragmentos sem utilidade.

### 🐚 Águas Azuis

**Jardim das Canções Recuperadas** — Comunidade candidata · [LIV](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/povoamento-ecologia-alem-sul-ciclo54.json) · [LXXII](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/servicos-invisiveis-infraestrutura-ciclo72.json)

Morador: **Eriam Maré-Não-Dita**, Tritão · observador de obstáculos.

Fauna: Rêmora de Nácar, Coral das Marés Lentas, Manta de Vidro Azul.

- **Último coral da passagem** — Eriam receia que uma barreira proposta bloqueie um coral que ninguém estudou.
  - Observar os limites do jardim (SAB/INT; Experiência). O mapa mostra o que a obra ainda precisa esclarecer.
  - Negociar uma solução temporária com os cuidadores (CAR/SAB; Confiança local). A decisão não remove o coral vivo.
- **Canção interrompida** — Duas sereias discordam sobre a última estrofe de uma canção de memória.
  - Anotar as duas versões (INT/SAB; Experiência). Ambas ficam preservadas.
  - Facilitar uma apresentação voluntária (CAR/CON; Ouro). Os cuidadores agradecem a escuta.

**A Vila das Tintas de Polvo** — Comunidade candidata · [LIV](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/povoamento-ecologia-alem-sul-ciclo54.json) · [LXXII](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/servicos-invisiveis-infraestrutura-ciclo72.json)

Morador: **Toru Mancha-Desfeita**, Polvo sapiente · guardião de suportes.

Fauna: Coral das Marés Lentas, Manta de Vidro Azul, Serra de Recife.

- **Cor não é tinta** — Um visitante quer retirar a cor de um habitante para uma encomenda. Toru precisa acabar com a confusão.
  - Explicar a diferença entre corpo e suporte (INT/SAB; Experiência). O visitante compreende a distinção.
  - Mediar uma encomenda de arte consentida (CAR/SAB; Confiança local). O artista mantém domínio sobre sua obra.
- **Padrão de despedida** — Um símbolo familiar foi copiado para uma mensagem perigosa e seus donos receiam represálias.
  - Comparar os contextos das marcas (INT/DES; Experiência). Você identifica a reutilização indevida.
  - Ajudar Toru a registrar a contestação (CAR/INT; Ouro). A comunidade preserva evidência do uso.

**Conselho dos Corais Livres** — Comunidade candidata · [LIV](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/povoamento-ecologia-alem-sul-ciclo54.json) · [LIX*](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/civilizacoes-submersas-mar-sangue-aguas-azuis-ciclo59.json)

Morador: **Maelis da Canção Interrompida**, Cantora de recifes · presença de jogo.

Fauna: Rêmora de Nácar, Serra de Recife, Arquitetor das Correntes Errantes.

- **Escudo de coral** — Uma proposta de defesa exige afastar trabalhadores de recifes que já precisam de cuidado.
  - Comparar as necessidades declaradas (INT/SAB; Experiência). As responsabilidades são discutidas sem inventar recursos.
  - Negociar uma escala voluntária de vigília (CAR/SAB; Confiança local). O conselho preserva o trabalho civil.
- **Corrente sem mapa** — Maelis identifica um canto distante, mas não sabe se é ajuda ou eco.
  - Ouvir de um recife conhecido (SAB/CON; Experiência). A origem continua incerta, com direção anotada.
  - Recuperar uma ferramenta na parte abrigada (DES/FOR; Ouro). A ferramenta retorna sem seguir a corrente.

### 🏰 Shadar-Riverie

**O Ateliê das Máscaras Legíveis** — Comunidade candidata · [LV](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/povoamento-shadar-grama-cauda-ciclo55.json) · [LXXII](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/servicos-invisiveis-infraestrutura-ciclo72.json)

Morador: **Ysra Poeira-de-Baile**, Costureira shadow fey · tinturas.

Fauna: Serpente das Lajes, Gárgula de Caliça Solta, Eco da Cidade Soterrada.

- **Máscara que mancha** — Uma encomenda exige tintura que Ysra teme manusear. Pressionam-na a cumprir o prazo.
  - Documentar os materiais duvidosos (INT/SAB; Experiência). A preocupação fica registrada sem testar em pessoas.
  - Ajudar a negociar prazo para outro material (CAR/INT; Confiança local). Ysra preserva sua autonomia no trabalho.
- **Bainha rasgada** — Uma máscara cerimonial caiu na poeira e uma costureira é acusada sem prova.
  - Examinar as marcas do dano (INT/DES; Experiência). O relatório distingue dano e culpa.
  - Ajudar a reparar a bainha sem expor a colega (DES/CON; Ouro). A encomenda fica pronta provisoriamente.

**As Salas do Favor Não Pago** — Comunidade candidata · [LV*](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/povoamento-shadar-grama-cauda-ciclo55.json)

Morador: **Leris Fio-Sem-Selo**, Intermediária de ofício · personagem de jogo.

Fauna: Gárgula de Caliça Solta, Eco da Cidade Soterrada, Vigia de Pedra de Gualápolis.

- **O favor que virou dívida** — Leris mostra uma promessa informal que uma Casa trata como dívida permanente.
  - Examinar o registro em busca de termos (INT/SAB; Experiência). Você identifica o que nunca foi acordado.
  - Acompanhar uma contestação junto a testemunhas (CAR/CON; Confiança local). A obrigação é contestada sem nova submissão.
- **Degrau de caliça** — O reboco se desprende de um degrau usado por trabalhadores em serviço.
  - Avisar sobre a passagem instável (SAB/DES; Confiança local). A área recebe uma marca de cautela.
  - Remover somente detritos já soltos (FOR/CON; Matéria óssea). Os restos são triados longe do degrau.

### ⚙ Oficinas Abandonadas

**Pátio dos Trilhos Cegos** — Habitat de jogo · [CXL*](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/bestiario-monstros-trabalham-ruinas-ciclo140.json)

Morador: **Mira Rebite-Quieto**, Triadora de sucata · personagem de jogo.

Fauna: Traça do Nó Solto, Gralha dos Rebites, Besouro da Ferrugem, Contramestre dos Turnos Partidos.

- **Etiqueta sem dono** — Mira encontra etiquetas de peças muito antigas. Não sabe se indicam propriedade, destino ou lote.
  - Classificar inscrições por semelhança (INT/SAB; Experiência). O índice separa dados e hipóteses.
  - Carregar caixas leves já liberadas para triagem (FOR/DES; Ouro). A triagem recebe material sem dono reclamado.
- **Rebites brilhantes** — Uma gralha coleciona rebites no trilho abandonado. Mira quer suas ferramentas, não o ninho.
  - Observar os objetos fora do ninho (SAB/DES; Experiência). Você identifica as ferramentas acessíveis.
  - Recuperar apenas o refugo distante do animal (DES/CON; Matéria óssea). O material é segregado sem perseguir a gralha.

**Pórtico dos Trilhos Cegos** — Habitat de jogo · [CXL*](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/bestiario-monstros-trabalham-ruinas-ciclo140.json)

Morador: **Aron Trava-Solta**, Vigia de ruínas · personagem de jogo.

Fauna: Besouro da Ferrugem, Contramestre dos Turnos Partidos, Ariete de Osso e Latão, Pórtico dos Trilhos Cegos.

- **Turno que não acaba** — Aron ouve batidas repetidas de uma máquina esquecida. Não há indicação de que possa ser operada com segurança.
  - Registrar o padrão de fora (INT/SAB; Experiência). O vigia distingue os ruídos recorrentes.
  - Sinalizar a área com ajuda dos servos (FOR/DES; Confiança local). A passagem perigosa fica marcada.
- **Engrenagem fora do lugar** — Um mecanismo antigo lançou uma peça para fora de uma estrutura instável.
  - Inspecionar a peça a distância (SAB/INT; Experiência). O fragmento é identificado como refugo incerto.
  - Recolher peças soltas fora da construção (DES/CON; Matéria óssea). Vocês recuperam somente material desprendido.

### 🦷 Garganta

**A Vigia das Mandíbulas Vazias** — Comunidade candidata · [LII*](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/povoamento-ecologia-eixo-garganta-rio-foz-ciclo52.json)

Morador: **Ira Cal-Vigia**, Vigia de trabalhadores · personagem de jogo.

Fauna: Vespa de Caliche, Verme do Crânio, Guarda das Etiquetas Vazias.

- **Carga sem etiqueta** — Ira vê um lote sem indicação de origem. Um fiscal quer cobrá-lo como se fosse contrabando.
  - Separar fatos e marcas de transporte (INT/SAB; Experiência). O lote permanece pendente de identificação.
  - Ajudar os carregadores a reunir testemunhos (CAR/SAB; Confiança local). O grupo apresenta sua versão sem aceitar culpa automática.
- **Mandíbula fissurada** — Pó cai de uma abertura na escavação, assustando os moradores.
  - Observar os sinais de um ponto protegido (SAB/INT; Experiência). As alterações recebem registro provisório.
  - Ajudar a levar recipientes para fora da passagem (FOR/CON; Ouro). Os trabalhadores recuperam seus materiais.

**O Refúgio da Chama Apagada** — Comunidade candidata · [LII](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/povoamento-ecologia-eixo-garganta-rio-foz-ciclo52.json) · [LXXII](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/servicos-invisiveis-infraestrutura-ciclo72.json)

Morador: **Ferra Cinza-de-Guardião**, Ex-devota · reparadora de abrigos.

Fauna: Vespa de Caliche, Guarda das Etiquetas Vazias, Sentinela da Chama Pálida.

- **Luz sem altar** — Ferra teme que uma antiga chama seja tratada como autorização religiosa para controlar o refúgio.
  - Examinar a luz sem atribuir culto (INT/SAB; Experiência). Você registra a chama como fenômeno, não ordem.
  - Escutar os moradores sobre a regra de uso (CAR/SAB; Confiança local). Ferra aceita discutir o cuidado em conjunto.
- **Vaso apagado** — Um recipiente antigo tem valor de memória, mas seus suportes estão cedendo.
  - Documentar o objeto antes de mover (INT/DES; Experiência). O vaso recebe uma ficha provisória.
  - Ajudar Ferra a guardar a peça consentida (FOR/DES; Ouro). O objeto fica longe dos detritos.

**O Terreiro das Escamas de Giz** — Microterritório candidato · [LVI](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/microterritorios-oficios-ecologia-ciclo56.json)

Morador: **Orma Veio-Longo**, Moradora do terreiro · candidata.

Fauna: Verme do Crânio, Guarda das Etiquetas Vazias, Sentinela da Chama Pálida, Ídolo de Calcário.

- **Escama de procedência incerta** — Orma encontra uma placa branca entre o refugo; ninguém sabe se é osso, calcário ou objeto trabalhado.
  - Observar textura e marcas (INT/SAB; Experiência). Você distingue hipóteses sem classificar à força.
  - Separar os restos já identificados (DES/CON; Matéria óssea). O refugo conhecido fica disponível.
- **Giz na roupa** — Um visitante confunde o pó das roupas com marca de uma facção; Orma teme nova perseguição.
  - Conferir a origem material do pó (INT/SAB; Experiência). A marca perde sua interpretação automática.
  - Ajudar a contestar a acusação (CAR/SAB; Confiança local). O terreiro preserva a versão dos trabalhadores.

### 🩸 Mar de Sangue

**O Tribunal das Pupilas Viradas** — Comunidade candidata · [LIV](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/povoamento-ecologia-alem-sul-ciclo54.json) · [LIX](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/civilizacoes-submersas-mar-sangue-aguas-azuis-ciclo59.json)

Morador: **Shukk da Imagem Vazia**, Artesão de imagens · presença de jogo.

Fauna: Ostra dos Três Tons, Siri de Hematita, Tainha das Duas Peles, Cria do Olho Invertido, Medusa das Âncoras Mudadas, Oficiante da Maré Cega.

- **A imagem usada contra alguém** — Uma peça de Shukk foi invocada para justificar uma captura. Ele não considera a obra uma ordem.
  - Comparar o contexto da imagem (INT/SAB; Experiência). Você distingue representação de autorização.
  - Acompanhar a contestação do artista (CAR/CON; Confiança local). O uso da imagem é questionado publicamente.
- **Concha de duas camadas** — Uma concha traz marcas antigas e recentes, confundidas com símbolo ritual.
  - Examinar as camadas da superfície (INT/DES; Experiência). As marcas são registradas separadamente.
  - Recuperar fragmentos fora do recinto (DES/CON; Matéria óssea). Você recolhe restos sem remover a concha.

**O Mercado de Vozes Afundadas** — Comunidade candidata · [LIV](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/povoamento-ecologia-alem-sul-ciclo54.json) · [LIX](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/civilizacoes-submersas-mar-sangue-aguas-azuis-ciclo59.json)

Morador: **Ulma do Registro Rasurado**, Registradora · presença de jogo.

Fauna: Medusa das Âncoras Mudadas, Manta das Costuras Rubras, Cartógrafo de Sal, Bagre do Sino Mudo, Leviatã dos Olhos Emprestados, Baleia do Avesso Rubro.

- **Taxa por proteção inexistente** — Ulma registra uma cobrança cuja patrulha não foi testemunhada; o pagador pede revisão.
  - Comparar registros de serviço (INT/SAB; Experiência). A cobrança fica marcada como contestada.
  - Mediar uma audiência de revisão (CAR/INT; Confiança local). A voz do pagador entra no registro.
- **Voz no bagre** — Um som grave provoca rumores de que a mercadoria está amaldiçoada. Ulma prefere examinar sinais.
  - Observar as vibrações do entorno (SAB/CON; Experiência). Você identifica uma origem possível sem fechar o diagnóstico.
  - Auxiliar no recolhimento dos itens já soltos (FOR/DES; Ouro). Os trabalhadores retomam parte dos materiais.

### 🌾 Grama-Cortada

**Pouso da Panela Retornada** — Comunidade candidata · [LV](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/povoamento-shadar-grama-cauda-ciclo55.json) · [LXXII](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/servicos-invisiveis-infraestrutura-ciclo72.json)

Morador: **Lina Cesto-Lavado**, Hobbit · organizadora da limpeza.

Fauna: Rato dos Grãos Gêmeos, Corça do Pasto Regressado.

- **Depois do jantar** — Lina lembra que servir comida cria trabalho de limpeza, mas os convidados discordam sobre a contribuição.
  - Contabilizar tarefas sem impor equivalência (INT/SAB; Experiência). O trabalho invisível fica registrado.
  - Organizar ajuda voluntária conforme condições (CAR/SAB; Confiança local). Lina recebe colaboração sem cobrança uniforme.
- **Colher de viagem** — Uma colher familiar se perde entre utensílios de visitantes. A dona receia que a levem por engano.
  - Identificar marcas nos cabos (INT/DES; Confiança local). A colher é devolvida à família.
  - Auxiliar a lavar e organizar os utensílios (DES/CON; Ouro). Os anfitriões recompensam o trabalho.

**Vila das Despensas Miúdas** — Comunidade candidata · [LV*](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/povoamento-shadar-grama-cauda-ciclo55.json)

Morador: **Tilo Semente-Guardada**, Zelador de despensa · personagem de jogo.

Fauna: Rato dos Grãos Gêmeos, Corça do Pasto Regressado, Guardião do Celeiro Esquecido.

- **Grãos gêmeos** — Tilo acha rastros duplicados no depósito e alguém anuncia que a colheita se multiplicou magicamente.
  - Comparar o volume real dos grãos (INT/SAB; Experiência). Você desmente a multiplicação sem negar a ilusão.
  - Reparar a proteção dos sacos com os servos (FOR/DES; Ouro). As reservas ficam protegidas das pequenas criaturas.
- **A reserva do vizinho** — Dois proprietários disputam o acesso às sementes que famílias vizinhas necessitam.
  - Inventariar as ofertas voluntárias (INT/SAB; Experiência). A quantidade disponível fica clara.
  - Mediar um acordo de empréstimo sem coerção (CAR/SAB; Confiança local). A vila discute condições de devolução aceitáveis.

### 🌘 Cauda e Templo do Crepúsculo

**O Pátio dos Servidores sem Sombra** — Comunidade candidata · [LV*](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/povoamento-shadar-grama-cauda-ciclo55.json)

Morador: **Nara Pavio-Sem-Luz**, Zeladora de luminárias · personagem de jogo.

Fauna: Mariposa do Vidro Fosco, Rastejante dos Cortinados.

- **Luz que ninguém mantém** — As luminárias se apagam em momentos diversos; Nara teme que a culpa recaia sobre os servidores.
  - Registrar horários e sinais observáveis (INT/SAB; Experiência). As falhas deixam de ser atribuídas a uma pessoa.
  - Ajudar Nara a reunir relatos de seus colegas (CAR/SAB; Confiança local). Os trabalhadores conseguem contestar a acusação.
- **Cortinado em movimento** — Um pano se contrai sem vento, perto de uma passagem usada por servidores.
  - Observar o tecido a distância (SAB/INT; Experiência). Você registra um possível organismo, sem declarar sua origem.
  - Retirar objetos soltos da passagem exterior (DES/CON; Ouro). O grupo limpa a área sem agarrar o tecido.

**O Jardim das Flores que Escutam** — Comunidade candidata · [LV*](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/povoamento-shadar-grama-cauda-ciclo55.json)

Morador: **Ari Folha-de-Vigília**, Cuidador vegetal · personagem de jogo.

Fauna: Mariposa do Vidro Fosco, Rastejante dos Cortinados, Sentinela da Luz Morta.

- **Flores não são ornamento** — Ari ouve uma encomenda da Corte que trata os habitantes vegetais como objetos de decoração.
  - Ouvir as necessidades dos cuidadores (SAB/CAR; Confiança local). Os habitantes permanecem sujeitos de decisão.
  - Ajudar a negociar uma exibição não coercitiva (CAR/INT; Ouro). O jardim preserva sua autonomia.
- **Vidro fosco na sombra** — Fragmentos de uma luminária atraem mariposas e sombreiam uma parte do jardim.
  - Observar os reflexos sem mover os insetos (SAB/INT; Experiência). Você registra as condições de atração.
  - Recolher apenas fragmentos já afastados (DES/CON; Matéria óssea). A matéria solta é recuperada sem perturbar o enxame.

### 👁 Boca do Abismo

**Fortaleza da Boca do Abismo** — Âncora documentada · [Atlas](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/atlas/atlas-base-superficie-v0.1.json) · [XXVII*](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/docs/FOZ_SHADAR_MEMORIA_CICLO27.md)

Morador: **Kael Selo-Fraturado**, Guarda de fronteira · personagem de jogo.

Fauna: Rasga-Selo, Abocanhador da Fenda, Carcereiro de Mandíbulas.

- **Selo que perdeu uma letra** — Kael percebe uma lacuna num marco da defesa. Não pretende testar seus limites com uma travessia.
  - Copiar marcas de fora (INT/SAB; Experiência). O registro distingue os trechos preservados.
  - Ajudar a demarcar a zona suspeita (FOR/DES; Ouro). Viajantes são orientados a evitar a área.
- **Passo do lado errado** — Surge um ruído depois da barreira, mas não há confirmação de que alguém esteja preso.
  - Comparar relatos e direção do som (SAB/INT; Experiência). O ruído recebe registro como incerto.
  - Organizar observação do lado protegido (CAR/CON; Confiança local). Kael mantém a vigília sem arriscar civis.

**Fenda de Vigília** — Habitat de jogo · [Atlas](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/atlas/atlas-base-superficie-v0.1.json) · [CXXXII*](https://github.com/pedromaintenance/monstros-carcaca/blob/6d35b0a18627bb57c65cb55ed53e68f65dbc2e20/data/propostas/bestiario-horrores-abismo-mar-sangue-ciclo132.json)

Morador: **Tara Olho-Coberto**, Observadora do véu · personagem de jogo.

Fauna: Rasga-Selo, Olho Sem Pálpebra, Carcereiro de Mandíbulas, Quimera da Ruptura, Demônio do Coro Oco.

- **Três ecos no véu** — Tara escuta três batidas de um mesmo som. Elas podem ser eco, criatura ou magia.
  - Marcar intervalos sem se aproximar (INT/SAB; Experiência). As medições permanecem observações.
  - Recolher os marcos caídos na borda exterior (DES/CON; Matéria óssea). O material é recuperado sem cruzar o véu.
- **Amuleto trincado** — Uma viajante perdeu um amuleto perto do limite observado; Tara não garante que o objeto tenha poder.
  - Identificar o amuleto por descrição (CAR/SAB; Confiança local). A viajante reconhece sua propriedade.
  - Buscar o objeto somente na faixa protegida (DES/FOR; Ouro). O amuleto é devolvido sem enfrentar a fenda.

