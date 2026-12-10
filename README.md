# Marlon Machado – Designer Gráfico

App de apresentação de serviços (Início, Produtos, Novidades e Contatos), com pedido de orçamento pelo WhatsApp.
O APK Android e o site são gerados automaticamente pelo GitHub.

## 1. Firebase (uma vez só)

1. Em https://console.firebase.google.com crie um projeto novo (ex.: `mm-servicos`). O plano gratuito (Spark) basta.
2. **Authentication** → Começar → **E-mail/senha** → ativar → Salvar.
   Depois, na aba **Usuários** → **Adicionar usuário**: cadastre o seu e-mail e uma senha (esse é o login de gestor).
3. **Authentication → Configurações → Domínios autorizados** → adicionar `marlonvinicios04-maker.github.io`.
4. **Firestore Database** → Criar banco de dados → local `southamerica-east1 (São Paulo)` → modo de produção.
5. **Firestore Database → Regras**: cole o arquivo `firestore.rules`, troque `SEU-EMAIL-AQUI@gmail.com` pelo e-mail do passo 2 e clique em **Publicar**.
6. **Configurações do projeto** (engrenagem) → **Seus apps** → ícone **Web (</>)** → registre o app →
   copie os valores de `firebaseConfig` para o arquivo `www/firebase-config.js` deste repositório.

## 2. Gerar o APK

Cada envio para a branch `main` gera um APK novo (aba **Actions**, fluxo "Gerar APK").
O APK fica em **Releases**. Link direto da última versão:

`https://github.com/marlonvinicios04-maker/mm-servicos/releases/latest/download/MM-Servicos.apk`

Para instalar: abra o arquivo baixado e permita "Instalar apps desconhecidos" quando o celular pedir.
As próximas versões instalam por cima.

## 3. Site para divulgação

Settings → Pages → Source: **GitHub Actions**. Depois: Actions → "Publicar versão web" → Run workflow.
Endereço: `https://marlonvinicios04-maker.github.io/mm-servicos/`

## 4. Uso como gestor

No rodapé do app toque em **Acesso do gestor**, entre com o e-mail e senha do Firebase.
Aparecem a área para publicar anúncios (Novidades) e os botões **Trocar imagem** nas capas dos serviços.
Os clientes só visualizam.

## Estrutura

- `www/index.html` – o app (HTML/JS, sem build)
- `www/firebase-config.js` – dados do projeto Firebase
- `firestore.rules` – regras de segurança do banco
- `scripts/` – cópia do Firebase e ajustes do projeto Android
- `resources/` – ícones do app
- `.github/workflows/` – geração do APK e publicação do site
