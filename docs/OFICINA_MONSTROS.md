# Oficina de Monstros — v0.2
Página isolada em /oficina/, com o mesmo GitHub Pages. Não escreve no save ou no Apps Script.
- 15 registros autorais de dist/carcaca/creatures.json e dist/carcaca/eldroth-dw-statblocks.json (inclui propostas não aprovadas). Lacunas mantidas, sem conversão de ND em estatísticas de DW.
- Gerador local por máscara e semente (Pixel Sprite Generator v0.0.2, MIT, Zelimir Fedoran). Modificações locais: função aleatória injetável e transparência da cor de fundo. Máscaras e paletas próprias.
- LPC: fluxo de importação PNG e créditos por camada. Não distribui sprites LPC preexistentes nem incorpora o código GPL do gerador. Para sheets, recorte por tamanho, coluna e linha.
- Biblioteca de rascunhos: armazenamento local separado, exportação PNG e JSON com proveniência. Não publica automaticamente; revisar antes de integrar no bestiário.
- Arena: protótipo de duelo, d20 e 2d6, defesa, essência, intenções e poder especial a cada três rodadas. Ameaça de jogo independente dos PV de mesa. Não é uma implementação de D&D/DW.
## Recursos visuais para curadoria
- Universal LPC: https://github.com/LiberatedPixelCup/Universal-LPC-Spritesheet-Character-Generator — licenças por camada; exportar créditos.
- Game-icons.net: https://game-icons.net/ — CC BY 3.0, atribuição.
- RPG Icons CC0: https://merchant-shade.itch.io/16x16-mixed-rpg-icons
- Voxel Dungeon Sprites & Tiles: https://colefoster.itch.io/voxel-dungeon-pack — CC0, 28 criaturas animadas.
- Khaki Khameleon: https://khaki-khameleon.itch.io/pixel-monster-generator — consultar licença de código/arte antes de redistribuir.
- Kenney Tiny Dungeon: https://kenney-assets.itch.io/tiny-dungeon — CC0.
## v0.2 — biblioteca de produção
- 81 referências: 15 originais do piloto, mais 66 propostas dos ciclos 131–141 de Monstros Carcaça (todas com fichas de D&D/DW, inclusive fenômenos sem PV). Origem e aprovação independentes.
- 32 novas anatomias raster originais + gerador abstrato legado, 19 paletas fixas e uma personalizada, 6 categorias de peças, escala e espelhamento. As escolhas de anatomia inicial são sugestões visuais, não dados canônicos.
- Galeria de oito alternativas por semente, mutação geral, PNG e importação LPC mantidos.
- Ficha de jogo editável: atributos, papel, PV, defesa, raridade, habitat, reanimação, resistências/fraquezas e até 12 habilidades. Pronto para jogo é um estado editorial local, não uma publicação automática.
- IndexedDB separado do jogo, migração de rascunhos anteriores, variantes de ID independente, pacote JSON importável/exportável com sprite e créditos. Referências nunca sobrescritas.
- Arena: PV, defesa e FOR configuráveis, resistência/fraqueza a físico/necrótico, habilidade selecionada com potência, essência, efeito e recarga. Outros atributos e tipos de dano são registrados para o futuro combate de esquadrão.
## Próximo ciclo
1. Curar e incorporar sprites animados licenciados localmente com manifest de créditos; selecionar retratos do necromante LPC.
2. Revisar golpes/status por espécie; registrar atributos, resistências e papéis de combate. Fichas de mesa ficam como referência, enquanto os valores de jogo são calibrados por arena.
3. Levar a arena ao jogo principal com migração compatível de saves e turnos individuais de zumbis, iniciativa, alvo, efeitos, recuperação e recompensas.
4. Balancear a economia/progressão usando atributos Avatar Upgrade reais e simulações por estágio. 
