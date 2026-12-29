# Instalação — v0.1.1
## 1. Atualizar o backend
No PowerShell, na pasta do jogo:
```powershell
cd C:\Users\Vicente\AppsScript\MestreCarcaca
git pull origin main
clasp push
```
No editor do Apps Script vinculado à Base_Mestre_da_Carcaca, execute setupMestre novamente. É idempotente: preserva Saves e propriedades já definidas.
## 2. GitHub Pages via Actions
No repositório Settings > Pages > Build and deployment > Source: GitHub Actions. Abra Actions > Publicar Mestre da Carcaça > Run workflow (main), caso a execução do push anterior tenha falhado. O workflow testa o motor e publica somente os arquivos do frontend. Endereço oficial: https://pedromaintenance.github.io/mestre-da-carcaca/
## 3. Google OAuth
Em Google Cloud Console (https://console.cloud.google.com/auth/overview), escolha/crie um projeto pessoal. Configure Google Auth Platform: Branding (nome Mestre da Carcaça, e-mail de suporte), Audience (External; se em Testing, adicione exatamente os dois e-mails como test users), Data Access (openid, email, profile). Em Clients crie um OAuth client ID do tipo Web application. Em Authorized redirect URIs adicione exatamente:
https://pedromaintenance.github.io/mestre-da-carcaca/
Em Authorized JavaScript origins use https://pedromaintenance.github.io (opcional para este fluxo de redirecionamento, que não utiliza SDK GIS).
Copie o Client ID e Client secret para as propriedades privadas do Apps Script — não coloque no código ou no GitHub. As contas pessoais podem precisar autorizar a aplicação de teste; não solicite acesso a Drive, Sheets ou outros escopos ao OAuth do jogador. A conta que executa o Apps Script autoriza seus próprios serviços.
## 4. Propriedades do script
Configurações do projeto > Propriedades do script. setupMestre cria os campos vazios se ausentes.
- MC_SPREADSHEET_ID: preenchido automaticamente.
- MC_EMAIL_PEDRO: e-mail Google autorizado de Pedro.
- MC_EMAIL_CACAU: e-mail Google autorizado de Cacau (distinto de Pedro).
- MC_OAUTH_CLIENT_ID: ID do cliente OAuth.
- MC_OAUTH_CLIENT_SECRET: segredo OAuth.
- MC_OAUTH_REDIRECT_URI: https://pedromaintenance.github.io/mestre-da-carcaca/
- AVATAR_SPREADSHEET_ID: ID da planilha original do Avatar Upgrade, sem publicar.
- AVATAR_CHARACTER_PEDRO: valor exato da coluna id em Personagens de Pedro.
- AVATAR_CHARACTER_CACAU: valor exato da coluna id de Cacau.
- MC_SUB_PEDRO / MC_SUB_CACAU: vinculados automaticamente após o primeiro login; não editar, salvo troca de identidade autorizada. Se trocar um e-mail por outra conta, revogue as sessões e remova o MC_SUB do perfil apenas após revisar o vínculo.
Propriedades MC_TOKEN e MC_PLAYER_ID da v0.1 ficaram obsoletas; não são aceitas no backend atual. Pode removê-las depois de testar.
O jogo valida que o e-mail do personagem Avatar corresponde ao e-mail autorizado; se os e-mails do Avatar forem diferentes, a integração não é realizada até corrigir o vínculo. A aba Avatar serve de fallback manual por player_id (pedro/cacau) quando o ID da planilha ou personagem não estiver configurado. A aba Saves guarda uma linha por jogador; não é preciso criar outra planilha. O backend não escreve na planilha Avatar Upgrade.
## 5. Implantação Apps Script
Implantar > Nova implantação > Aplicativo da Web. Executar como você. Quem pode acessar: Qualquer pessoa. A API usa OAuth e lista privada de e-mails para autenticar, não o acesso anônimo à planilha. O transporte precisa ser acessível ao frontend; nenhum save é enviado ou retornado antes da autenticação. A única informação pública é versão, horário e configuração pública OAuth (client ID e redirect). A planilha deve permanecer privada. Copie URL /exec. Se uma implantação anterior já existir, gerencie a implantação existente e selecione nova versão para conservar o URL.
## 6. Primeiro acesso
Abra o Pages. Cole /exec na tela de login. Clique Entrar com Google, escolha uma conta autorizada e consinta. O navegador retorna ao Pages. O perfil é criado localmente ou restaurado da nuvem. O outro jogador repete o processo. Em Ajustes existe Sair / trocar jogador, Renovar login e backup JSON.
Um save local legado v0.1 pode ser importado por Pedro somente se nenhum save dele existir na nuvem, mediante confirmação. Os dados antigos permanecem em IndexedDB. A sessão tem validade de 30 dias e pode ser renovada. Retirar um e-mail da lista impede novas chamadas à API; não apaga um save offline já baixado. Não use a mesma conta Google nem compartilhe tokens.
## 7. Aceitação
Teste duas contas: Pedro deve ver só Pedro; Cacau só Cacau. Uma terceira conta deve receber acesso negado. Recarregue cada perfil em modo avião depois de login, e verifique missões/saves. Após reconectar, confirme duas linhas na aba Saves e XP correto. Confira que o login retorna exatamente ao endereço Pages oficial; CORS e implantação real ainda dependem de teste. Se falhar, mantenha os saves locais, não desative segurança. A versão de cooperação ainda não permite enviar unidades de um jogador para outro.
