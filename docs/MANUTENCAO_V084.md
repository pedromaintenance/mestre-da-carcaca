# Manual de manutenção e continuidade — v0.8.4

Referências: [Manual](MANUAL_V084.md), [Mecânicas](MECANICAS_V084.md), [Arquitetura](ARQUITETURA_V084.md), [Instalação histórica](INSTALACAO.md). Este runbook foi auditado por leitura de README, package.json, app.js, sync.js, cloud-save.js, sw.js, workflow pages.yml e scripts de smoke. Não certifica a implantação real do Apps Script.

## 1. Princípios e ambientes

Produção: https://pedromaintenance.github.io/mestre-da-carcaca/
Laboratório: https://pedromaintenance.github.io/mestre-da-carcaca/?teste=1
Repositório: pedromaintenance/mestre-da-carcaca, main. Sandbox possui save separado e bloqueia ações de sincronização, importação e exportação do save. Nunca usar conta real para teste destrutivo. Preservar a economia autônoma, gestão avançada opcional, rolagem contínua, compatibilidade offline e IDs persistentes. Monstros Carcaça é referência de lore; conteúdo procedural não é automaticamente cânone.

## 2. Preparar ambiente e testes

Node 22, Git e Python 3. Em checkout de desenvolvimento:

```sh
git clone https://github.com/pedromaintenance/mestre-da-carcaca.git
cd mestre-da-carcaca
git status --short
npm test
npm run serve
```

Abrir http://127.0.0.1:8080/?teste=1. Não abrir index.html via file://. npm test executa node --test tests/*.test.js. Não requer backend real. Para smoke visual, instalar Playwright em checkout descartável ou ambiente de testes:

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node scripts/layout-smoke.cjs
node scripts/cloud-ui-smoke.cjs
```

Servidor deve permanecer ativo na porta 8080 em outro terminal. MC_CHROME permite informar executável Chromium. Layout testa sete resoluções: 360x640, 390x844, 412x915, 768x1024, 1366x768, 1920x1080, 844x390. Cloud smoke intercepta endpoint e simula servidor: não prova login real, CORS ou integridade da planilha. Testar também PWA instalada e offline após precache. Não versionar node_modules nem alterações incidentais de dependências.

## 3. Publicação e reversão

Workflow .github/workflows/pages.yml dispara em push main ou manualmente; checkout, Node 22, npm test, preparação _site, upload e deploy. Publica somente index.html, CSS, SW, manifesto, ícones, .nojekyll, src/*.js e oficina/. O Codex e seus documentos são incluídos por lista explícita no workflow. O CI valida os contratos JSON com Ajv e executa smoke Chromium sobre _site antes do deploy. Backend e repositório completo não são publicados.

Antes de publicar código: conferir diff, executar testes e smoke relevantes, atualizar README/roadmap, manter versão coerente em package.json, imports, CSS/index e SW, atualizar lista de precache e testes que a verificam. Não incrementar schema só por mudança visual. Em documentação pura, preservar versão executável e cache.

Após push: verificar SHA e conclusão dos workflows, conferir versão servida e testar sandbox. Não declarar deploy concluído com workflow pendente. Em regressão grave, preservar backups e preferir git revert do commit defeituoso (sem reescrever main), executar testes e republicar. Se versão nova gravou formato incompatível, avaliar migração antes de reverter; rollback de código não reverte saves.

## 4. Diagnóstico de versão antiga

1. Confirmar URL, SHA publicado e versão exibida; conferir workflow.
2. Inspecionar DevTools > Application > Service Workers e Cache Storage. Cache atual mestre-carcaca-v0.8.4-mundo.
3. SW instala todos os assets com parâmetro __mc_build e cache reload; se um fetch falha, instalação pode não concluir. Verificar HTTP e caminho exato de cada recurso.
4. Fechar diálogos, salvar, reabrir aplicativo. controllerchange pode recarregar automaticamente ou pedir reabertura se interface estiver ocupada.
5. Se necessário, após backup, atualizar/desregistrar apenas SW e remover somente caches mestre-carcaca-* obsoletos. Não usar Clear site data, não excluir IndexedDB. Reabrir online e confirmar instalação offline.

Ctrl+F5 sozinho não garante troca de geração do SW. Não misturar módulos de versões diferentes.

## 5. Backup e recuperação

Configurações > Exportar gera mestre-da-carcaca-save.json com estado do jogo, não o envelope de sessão. Guardar privadamente com data, perfil e versão. Exportação populacional é outro formato, não backup. Antes de manutenção de dados, exportar de cada dispositivo que tenha progresso divergente.

Importar exige JSON aceito por validate e mesmo playerId; confirmação substitui estado local, eleva seq para max(importado,atual)+1 e limpa pending. Não editar playerId para contornar isolamento. Importação não é merge e não resolve automaticamente conflito remoto. Se backup antigo não passa validate, preservar original e construir migração testada em cópia; não relaxar validador indiscriminadamente.

Restaurar da nuvem substitui snapshot local mediante confirmação. Exportar antes. Se ambos os dispositivos avançaram offline, escolher conscientemente qual progresso manter; não há merge automático. Se conflito persistir, não apagar banco, não forçar revisão nem sobrescrever servidor manualmente. Investigar com cópias e decidir recuperação com proprietário.

## 6. Diagnóstico de sincronização

| Sintoma | Verificação | Ação segura |
|---|---|---|
| Offline / pendente | conexão, perfil, seq vs syncedSeq | preservar local, tentar Salvar online |
| Nuvem com horário antigo | lastSync, pending, rev | aguardar confirmação nova |
| Timeout | rede, endpoint /exec, pedido pendente | repetir Salvar; não recriar requestId |
| Conflito de revisão | baseRev e rev remota | exportar ambos, decidir restauração |
| Conta inválida | sessão, conta Google, allowlist | vincular novamente com conta correta |
| Login expirado | state, verifier, idade do fluxo | iniciar login novamente no navegador |
| Erro de IndexedDB | espaço, permissões, console | não limpar dados; exportar se possível |
| XP Avatar desatualizado | avatar.updatedAt, perfil, resposta | verificar vínculo e integração |

cloudDirty = pending ou syncedSeq diferente de game.seq. Nuvem confirmada requer rev>0, lastSync>0 e estado limpo. O cliente persiste pending antes de enviar push; retry reutiliza requestId e baseRev. Resposta esperada baseRev+1. Confirmação só é aplicada após persistência local. Até três envios por chamada; mudanças restantes exigem nova tentativa. Pull rejeita save inválido ou de outro jogador e revisão anterior, salvo restauração explícita. Sincronização periódica de 60 minutos depende do app ativo e condições de interface/rede; não é serviço garantido em background com app fechado. Timeout HTTP 25 s.

## 7. Backend e segurança

Duas implantações do mesmo Apps Script: login executado como visitante Google, sincronização como proprietário. Consultar INSTALACAO.md para propriedades privadas e configuração; cabeçalho desse guia é histórico, não versão verificada do backend atual. Não reimplantar backend por mudança documental ou frontend compatível.

Se alteração backend for necessária: confirmar projeto CLASP correto, fazer backup privado da planilha e código, revisar escopos e propriedades, executar testes, atualizar implantações existentes preservando URLs e verificar login autorizado, rejeição de conta não autorizada, isolamento dos dois perfis e integração Avatar. Não executar setup ou clasp push cegamente. Nunca versionar .clasp.json, .clasprc.json, tokens, e-mails privados, planilhas ou saves. URLs públicas de deployment não são credenciais. Login usa state aleatório e desafio SHA-256; verifier permanece em sessionStorage, retorno remove fragmento e valida state e idade de até 15 min no cliente. Não registrar payloads com token. Revogar sessão não apaga dados offline já baixados.

## 8. Matriz mínima de regressão

| Área | Aceitação |
|---|---|
| Combate | vitória, derrota, retirada, desgaste, formação fixa |
| Missões | despacho, relógio, recolha única/coletiva, sem limite global |
| Alquimia | custos, fusão, equipamento devolvido, referências removidas |
| Economia | conservação de recursos, lotes, caravanas, cofre local |
| Sociedade | avanço offline limitado, relações reais, autonomia sem ouro central |
| Persistência | migração antiga, reload, perfil separado, export/import |
| Nuvem | timeout, retry idempotente, conflito, revisão e troca de aparelho |
| PWA | cache completo, atualização, offline, sem apagar saves |
| Interface | sete resoluções, rolagem, modais, ausência de overflow |
| Segurança | nenhuma credencial em artefatos, acesso negado a perfil indevido |

Testes de regras não substituem smoke de navegador; mock não substitui validação real. Registrar resultados, SHA, ambiente e falhas, não apenas contagem.

## 9. Protocolo para agentes de IA

1. Ler README, roadmap, manual, mecânicas, arquitetura e este runbook. Consultar código atual como autoridade.
2. Identificar branch, SHA, versão, escopo e restrições. Reproduzir problema com fixture sintética.
3. Definir critérios de aceitação e impactos em saves, cache, economia e interface.
4. Implementar menor mudança coerente, com testes de regressão; não remover infraestrutura útil sem autorização.
5. Revisar diff, referências e segredos. Não modificar backend sem necessidade.
6. Versionar com mensagem descritiva, verificar CI e publicação; entregar link de teste e limitações.
7. Atualizar documentação e roadmap com decisões reais. Não inventar testes, commits ou deploys. Se ferramenta indisponível, declarar bloqueio.
8. Não confundir proposta de integração com funcionalidade implementada. Preservar v0.8.4 enquanto ciclo for exclusivamente documental.

## 10. Pendências e escopo

D05: portal navegável com índice, pesquisa, referências cruzadas e publicação seletiva de documentação. O portal deve funcionar em mobile e não interferir no SW do jogo. Auditoria matemática complementar e JSON Schema exaustivo continuam pendentes. Este ciclo não executou testes locais, não alterou código executável, não acessou saves reais e não verificou implantação Apps Script ao vivo. O workflow de publicação pode executar testes automaticamente após commit documental; verificar execução antes de afirmar resultado.

## Governança documental

Consultar [política de manutenção documental](GOVERNANCA_V084.md).
