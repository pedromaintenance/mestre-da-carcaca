# Enciclopédia de mecânicas — v0.8.4 (D02)

Referência auditada por leitura de balance.js, engine.js, party.js, collection.js, rituals.js, professions.js, mission-generator.js e territory.js em main. Complementa [Manual](MANUAL_V084.md). Não altera balanceamento. Fórmulas de indústria, logística, treinamento, minigames e sociedade ainda exigem auditoria própria; não extrapolar este documento para esses motores.

## Convenções
floor = arredondar para baixo; ceil = para cima; round = Math.round; clamp = limitar ao intervalo. XP e atributos são distintos; duração de missão em segundos, timestamps em milissegundos. FOR, DES, CON, INT, SAB, CAR são os seis atributos.

## Atributos, níveis e saúde
Fonte: [balance.js](../src/balance.js), [collection.js](../src/collection.js).
- Herói: atributo = 1 + floor(max(0, XP Avatar do atributo)/max(1, XP por nível Avatar)) + equipamento. XP local não entra.
- Servo: nível L = 1 + floor(sqrt(XP/180)); atributo = base da espécie + L−1 + equipamento + alquimia. Limiar XP = 180(L−1)². Próximo = 180L².
- Exemplos: níveis 1, 2, 3, 5, 10 exigem 0, 180, 720, 2880, 14580 XP respectivamente.
- PV máximo herói = 30 + 3 CON; servo = max(14, round(12 + 3 CON + 0,20 PV da espécie)).
- Essência máxima herói = 3 + floor(INT/4) + nível biblioteca; servo = 2 + floor(INT/5).
- PV atual = clamp(PV máximo − wounds, 0, máximo); essência análoga com spent. Saúde significa PV > 0, não PV cheio.
- Cura integral em ouro = ceil(0,45 × PV faltante) + 4 × essência faltante. Tratamento parcial por tipo omite a outra parcela.
- Equipamentos: arma, armadura, talismã; bônus somados. Troca devolve item antigo ao estoque.

## Combate
Fonte: [engine.js](../src/engine.js), [balance.js](../src/balance.js).
Vínculo B = clamp(0,12 + 0,88 S/(S+N) + 0,03 altar, 0,12, 1), S = 0,65 CAR + 0,35 SAB do herói; N = 3 + 1,8 ameaça × 1,26^rank da espécie.
Ataque de servo saudável = max(1, round((2 + 0,6 FOR + 0,25 DES + 0,20 ataque da espécie + forja) × B × (0,5 + 0,5 PV/PVmax))). Incapacitado contribui zero.

| Ação | Dano bruto | Essência | Multiplicador de dano recebido |
|---|---|---|---|
| Ataque | 3 + floor(1,25 FOR + 0,35 DES) + d(0,3) | 0 | 1 |
| Magia | 7 + floor(1,25 INT) + d(0,3) | 1 | 1 |
| Defesa | 1 + floor(0,18 DES) | 0 | 0,30 |
| Maldição | 3 + floor(0,7 SAB) | 2 | 1 |
| Dreno | 5 + floor(0,9 INT) | 2 | 1 |
| Comando | 1 + floor(0,25 CAR) + soma dos ataques dos servos | 0 | 0,85 |

Magia, maldição e dreno são arcanos. Dreno cura floor(4+0,7 SAB). Defesa reduz contador de veneno em um, sem restaurar essência. Maldição aplica multiplicador 0,65 ao dano inimigo por três contra-ataques.
Poder individual: max(1, round((4 + 0,9 atributo do poder + 0,3 ataque da espécie) × B)); custo conforme perfil, contador de recarga inicial 3, decrementado no mesmo turno e nos seguintes. Bruto acrescenta ceil(35% dano); ágil recebe multiplicador 0,55; tanque recebe 0,20 e causa ceil(65% dano); arcano aplica maldição de pelo menos 2; veneno aplica três ticks de max(1,floor(30% dano)); dreno cura ceil(45% dano).
Resistência inimiga: ceil(75% dano); fraqueza: round(120%); guarda inimiga física: round(60%), mínimo 1. Veneno soma após esses ajustes. Vitória antes do contra-ataque.
Contra-ataque: ataque da espécie + d(0,3) − floor(0,12 CON herói). Intenção especial quando turno anterior % 3 = 1. Multiplicadores bruto 1,65; ágil 1,25; tanque 0,65 (ativa guarda); arcano 1,20 (drena 1 essência se não defender); veneno aplica 3 ticks se não defender; dreno cura max(2,ceil(0,5 ataque)) se não defender. Aplicar maldição e mitigação; dano total mínimo 1. Com servos saudáveis e sem defesa, alvo alternado pelo índice (turno−1)%quantidade; parcela ceil(65% total) em comando ou ceil(35%) nas demais ações, mínimo 1; dano do servo = max(1, parcela−floor(0,10 CON servo)); herói recebe max(1,total−parcela). Veneno acrescenta max(1,ceil(0,15 ataque)).
Vitória: ouro da espécie, XP herói round(0,35 ouro), XP de cada servo saudável round(0,25 ouro), ossos max(1,ceil(ameaça/2)), cadáver se houver espaço. Reanimação consome um cadáver e um diamante, servo inicia XP 0. Retirada mantém desgaste.
Não existe orçamento de comando; limite de formação = CONFIG.partyLimit + floor(nível cripta/2). Limite técnico de unidades/cadáveres é distinto.

## Expedições: poder e probabilidade
Fonte: [engine.js](../src/engine.js), [mission-generator.js](../src/mission-generator.js), [party.js](../src/party.js).
Poder individual = (0,75 atributo primário + 0,25 secundário) × (0,4 + 0,6 PV/PVmax). Servos recebem multiplicador profissional e, quando autoridade exigida, vínculo B. Ordenar contribuições decrescentes; contribuição i (índice zero) dividida por 1+0,65i. Herói soma integralmente, fora dessa redução.
P = clamp(r²/(1+r²), 0,005, 0,98), r = max(0,poder)/max(1,dificuldade). Missões geradas não usam vínculo nem bônus de domínio; missões legadas exigentes (caçada, Incursão, Contrato, Domínio) usam vínculo e todas as legadas somam bônus regional com teto 0,95.
Referência gerada: soma dos cinco pesos = 1+1/1,65+1/2,30+1/2,95+1/3,60. N1/N2 usam menor escore base do catálogo; N3/N4 média dos servos; N5 cinco maiores escores, completando vagas ausentes com escore fraco. Referência ignora ferimentos e bônus profissional. Dificuldade = max(1, referência × sqrt((1−p alvo)/p alvo)). N1/N2 fixas; N3–N5 recalibram antes do despacho.
| Nível | Alvo | Durações em minutos |
|---|---|---|
| 1 | 70% | 1, 3, 5, 10 |
| 2 | 50% | 5, 10, 15, 30 |
| 3 | 70% | 15, 30, 60, 90 |
| 4 | 50% | 30, 60, 120, 240 |
| 5 | 60% | 120, 240, 360, 480 |

Quatro vagas rotativas por nível; cinco participantes por missão gerada; sem limite global de missões. Ofertas raras N4/N5 requerem fonte especial e têm duração mínima 240 min. Ouro base = round((5+5 sqrt(duração/60)) × (1+0,65(N−1)) × (1+0,04 rank) × multiplicador raro 1,25 ou 1). XP base = max(3,round(0,28 ouro)). Pedidos civis omitem multiplicador regional e raro.
Sorteio único no despacho: excepcional = 0,2P; sucesso comum = 0,8P; parcial = min(1−P,0,35,0,8P); fracasso = restante. Exemplo P=0,70: 14%,56%,30%,0%. P=0,50: 10%,40%,35%,15%.
| Resultado | Fator ouro | Fator XP | Fator XP profissional |
|---|---|---|---|
| Excepcional | 1,35 | 1,35 | 1,25 |
| Sucesso | 1 | 1 | 1 |
| Parcial | 0,35 | 0,35 | 0,45 |
| Fracasso | 0 | 0,20 | 0,20 |

Ouro e XP arredondados; ossos floor(XP base/15 × fator ouro). Material em sucesso completo = max(1,round(2×fator ouro)); raros só em sucesso completo. Missão arriscada causa max(2,round(dificuldade×0,16×(0,6 se sucesso completo, senão 1,4))) PV de desgaste por participante, mais 1 essência se atributo primário INT. Não arriscada: zero em sucesso completo, senão 1 PV. Histórico retém 30 missões recolhidas, sem limitar ativas.
Seleção recomendada usa chance e escore 70/30 (diferente do poder real 75/25); mais fracos usa soma de seis atributos permanentes, desempate XP e ID.

## Profissões
Fonte: [professions.js](../src/professions.js). Nível = floor(sqrt(XP/50)); bônus = 0,35L/(L+4); multiplicador = 1+bônus. Níveis 1, 4, 10: 7%, 17,5%, 25%. XP de missão = max(1,round(duração em minutos × 0,20 × (1+0,12(N−1)) × fator profissional)). Atrasar recolha não gera XP adicional. Fusão soma XP profissional.

## Rituais
Fonte: [rituals.js](../src/rituals.js).
Fusão: mesma espécie, ambos saudáveis e livres; L = L1+L2; ossos ceil(L/2); XP final = 180(L−1)² + min(180(2L−1)−1, XP excedente 1 + XP excedente 2). Preserva maior bônus alquímico por atributo, soma XP profissional e industrial, devolve equipamento do doador, mantém menores frações de PV/essência (floor, PV mínimo 1). Exemplo níveis 2+3: nível 5, 3 ossos, XP mínimo 2880.
Sacrifício: max(1,ceil(soma dos atributos-base/10)) ossos; ceil(ameaça) essência.
Ebulição: +1 atributo, ossos ceil(4+base/5+L/2+3(n+1)^1,5), essência 1+floor(n/4). n = melhorias anteriores naquele atributo. Preserva PV e essência absolutos do alvo, não suas frações.
Reconstituição: ceil(PV faltante/6) ossos e 1+floor((PV faltante−1)/30) essência; restaura todos PV.
Destilação: 4 ossos por 1 essência. Necromante deve estar livre e saudável em todos os rituais; custos validados antes de aplicar.

## Territórios
Fonte: [territory.js](../src/territory.js).
Fortificação D de 0 a 10; vagas guarda 2+2D; capacidade por material = 150(D+1)(1+0,25 torre)(1+0,5 armazém); ouro tem capacidade cinco vezes maior (arredondamentos no motor). Próxima fortificação custa 60(D+1)² ouro e 4(D+1) de cada madeira e pedra.
Defesa = round(defesa comunitária + 4D + 2 torre + 4 se vigília + soma(0,9 poder CON/FOR × multiplicador Sentinela dos guardas saudáveis)). Incursão inimiga = round(6×1,5^rank); vitória se defesa >= força. Derrota perde floor(45% de cada estoque bruto e refinado). Guardas recebem XP profissional (12 vitória ou 4 derrota)+rank e desgaste max(1,ceil(força/max(1,total guardas) × (0,20 vitória ou 0,55 derrota))).
Assalto usa curva de chance com poder FOR/DES, vínculo e profissão Caçador; alvo round(5×1,5^rank). Desgaste ceil((3+2rank) × (0,65 sucesso ou 1,5 falha)); saque de sucesso floor(50% de cada estoque bruto).
Produção: trabalhador saudável contribui max(1,floor(sqrt(poder individual nos atributos locais))) × multiplicador Artífice. Soma arredondada a centésimos, +2 com casa de ofícios; acumula fração entre horas. Cada unidade produz 1 material regional e 2 ouro, respeitando capacidades. Até 72 horas por avanço e uma incursão por janela perdida.

## Invariantes e auditoria
Não confundir limites de interface, capacidade técnica e regras de progressão. Resultados congelados no despacho não devem ser sorteados na recolha. Não conceder recompensas duplicadas, nem XP por espera após conclusão. Verificar conservação de recursos em fusão, compra, equipagem, saque e cura.
Pontos para futura revisão, não bugs confirmados: probabilidade parcial pode eliminar fracasso em chances altas; recomendação usa pesos distintos do motor; defesa mínima do herói e servo pode elevar dano combinado acima do dano bruto; recarga começa a diminuir no próprio turno.
Não foram executados testes neste ciclo documental. As fórmulas acima foram transcritas do código, não verificadas por execução. Próxima etapa: auditoria dos motores complementares e dicionário de dados.
