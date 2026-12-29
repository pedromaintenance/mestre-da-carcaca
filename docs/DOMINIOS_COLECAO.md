# Legião e domínios — v0.2.5

## Experiência e regras
- Mundo → Domínios: as conquistas anteriores permanecem. Atingir o limiar de vitórias dá acesso ao tributo diário, uma ordem regional diária e uma especialização. Região ainda não conquistada permanece visível com progresso e rota de viagem.
- Especialização definitiva por região; três níveis. Custo do próximo nível n: ouro = (180 + 40 × rank) × n, ossos = (6 + 2 × rank) × n. A especialização não altera o Avatar Upgrade, nem constitui domínio político canônico.
- Cofre: +20% por nível sobre o ouro base do tributo; Ossuário: +2 ossos por nível no tributo; Vigília: +4 pontos percentuais de chance por nível em ordens daquela região, antes do limite de 95%. Tributo já coletado não é liberado novamente por melhoria. Ordens regionais são limitadas ao despacho por dia do relógio sincronizado (America/Sao_Paulo), com resultado fixado no despacho, tal como as outras missões.
- Servos → Bestiário: desconhecida → avistada → derrotada → reanimada. Iniciar um combate registra a espécie mesmo que recue; caçada só revela ao recuperar uma vitória. Cadáveres e servos antigos também são evidência válida. Favoritar um servo não interfere na ordem de recomendação das missões.
- Nível do servo = 1 + piso(raiz(XP/20)); corresponde ao bônus existente de atributos. Não foram introduzidos multiplicadores novos.

## Referências de ambientação
As ordens de manutenção territorial são adaptações ficcionais para o jogo, com base nas regiões já existentes e nos ciclos do repositório original:
- [Ciclo 139 — Costelas de Golzdov](https://github.com/pedromaintenance/monstros-carcaca/blob/main/docs/BESTIARIO_COSTELAS_GOLZDOV_CICLO139.md), blob 516a4b5a3370461be73149340868d34e0f748fdc. Separação de detritos, fragmentos soltos e osso primordial.
- [Ciclo 140 — Monstros que trabalham nas ruínas](https://github.com/pedromaintenance/monstros-carcaca/blob/main/docs/BESTIARIO_MONSTROS_TRABALHAM_RUINAS_CICLO140.md), blob 4049e3717a39ced7a0e38989d524869798fda18f. Inspeção de depósitos calcários, fauna e ferramentas.
- [Ciclo 141 — Margens que devolvem os mortos](https://github.com/pedromaintenance/monstros-carcaca/blob/main/docs/BESTIARIO_MARGENS_DEVOLVEM_MORTOS_CICLO141.md), blob 1a676be65665d0ba1db303854657fa8b62b3361c. Travessias, boias e lampejos fluviais, sem transplantar a Enguia de Cobre para o Mar de Sangue.

## Roteiro de teste
1. No laboratório, abra Servos, favorite uma unidade, filtre Favoritos e abra a ficha. Confira XP e poder.
2. Abra Bestiário: espécies do exército aparecem reanimadas; desconhecidas só mostram habitat. Enfrente uma criatura nova, recue e verifique o registro avistado.
3. Em Mundo, vença três confrontos em Vandar. Abra Domínios, selecione uma especialização e estabeleça a estrutura. Verifique a alteração de recursos e o popup.
4. Recolha tributo uma vez e tente recolher novamente. Envie a ordem diária e confirme que não é possível duplicar; colete quando o relógio encerrar.
5. Em combate contra um inimigo resistente, leia os custos e efeitos, use um golpe e veja a variação líquida de PV. A recompensa final continua em modal.
6. Sem rede (após o primeiro carregamento completo), reabra o PWA e confira que coleção, favoritos e domínios continuam no save local.
