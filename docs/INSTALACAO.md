# Instalação — v0.1.3 (backend v0.1.2)
O jogo no GitHub Pages abre sem conta e salva localmente. Somente sincronização com a nuvem e atributos pessoais do Avatar Upgrade exigem identificação. Sem projeto adicional no Google Cloud, sem client ID/secret OAuth, sem código enviado por e-mail.
## 1. Atualizar Apps Script
No PowerShell:
```powershell
cd C:\Users\Vicente\AppsScript\MestreCarcaca
git pull origin main
clasp push
```
No editor Apps Script vinculado à Base_Mestre_da_Carcaca, execute setupMestre novamente. A função é idempotente e preserva os dados. Autorize os escopos solicitados pelo Apps Script.
## 2. Propriedades privadas
Configurações do projeto > Propriedades do script:
- MC_SPREADSHEET_ID: automático.
- MC_EMAIL_PEDRO: e-mail Google de Pedro.
- MC_EMAIL_CACAU: e-mail Google de Cacau, distinto de Pedro.
- AVATAR_SPREADSHEET_ID: ID da planilha original Avatar Upgrade.
- AVATAR_CHARACTER_PEDRO: id do personagem de Pedro na aba Personagens.
- AVATAR_CHARACTER_CACAU: id da Cacau.
Os valores da v0.1.1 já configurados não precisam ser recriados. MC_TOKEN, MC_PLAYER_ID, MC_OAUTH_CLIENT_ID, MC_OAUTH_CLIENT_SECRET, MC_OAUTH_REDIRECT_URI e MC_SUB_* são obsoletos; nenhum é necessário. Nunca publique a planilha ou as credenciais no GitHub.
## 3. Duas implantações, um único projeto Apps Script
O frontend Pages não recebe a identidade Google automaticamente. O login em página Apps Script usa Session.getActiveUser() e verifica que a identidade ativa coincide com a efetiva. O backend de sincronização executa como proprietário e verifica a sessão privada e a lista de e-mails a cada chamada.
A. Sincronização: Implantar > Nova implantação > Aplicativo da Web. Descrição: Mestre Carcaça Sync. Executar como: Eu. Quem tem acesso: Qualquer pessoa. Copie a URL /exec. Se já existe uma implantação de sincronização, atualize a versão existente para preservar URL. A planilha continua privada.
B. Login: Implantar > Nova implantação > Aplicativo da Web. Descrição: Mestre Carcaça Login. Executar como: Usuário que acessa o aplicativo da Web. Quem pode acessar: Qualquer pessoa com conta Google. Copie a segunda URL /exec. O Google poderá pedir autorização do Apps Script na primeira vez. A lista de e-mails é aplicada na página de login, antes de emitir autorização. As duas implantações devem usar a mesma versão 0.1.2. Não é necessário compartilhar a planilha com visitantes.
## 4. GitHub Actions
Settings > Pages > Source: GitHub Actions. O workflow publica exclusivamente os arquivos do frontend após testes. Site oficial: https://pedromaintenance.github.io/mestre-da-carcaca/
## 5. Sincronizar pela primeira vez
Abra o endereço oficial em uma aba normal do navegador para o primeiro vínculo. Jogue localmente sem conta. Em Ajustes, as duas URLs /exec já vêm preenchidas; clique Vincular conta e sincronizar. Altere as URLs apenas se a implantação mudar. Escolha a conta Google autorizada quando o Apps Script solicitar. A página de login oferece o botão Voltar ao Mestre da Carcaça. A autorização é de uso único, expira em 5 minutos e está vinculada ao navegador que iniciou o fluxo. Se o perfil ainda não tiver save remoto, você poderá confirmar a vinculação de um save local; se já tiver save, ele é restaurado. A sessão dura 30 dias e o servidor verifica novamente a permissão em cada sincronização. Para trocar de conta Google, use Sair / trocar jogador; a troca de conta no navegador não troca automaticamente o perfil conectado. Offline continua jogável e dados locais já baixados não podem ser revogados remotamente.
Em alguns dispositivos PWA instalados o redirecionamento pode sair do contexto do aplicativo; faça o primeiro vínculo em navegador normal. Se o Google recusar a identidade, confira a implantação de login (executar como usuário que acessa) e o e-mail da conta.
## 6. Aceitação
Teste Pedro e Cacau separadamente, um e-mail sem autorização e um acesso local sem login. Confirme duas linhas independentes em Saves, XP individual e salvamento offline. CORS, autorização real do Apps Script e retorno do navegador ainda precisam ser testados na implantação. Missões cooperativas são um próximo ciclo.
