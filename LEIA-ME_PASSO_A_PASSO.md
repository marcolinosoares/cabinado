# VERSAO WEB (iPhone) E BANCO DE DADOS

O app agora usa login e grava as avaliacoes no Supabase (projeto "cabinado").
O mesmo codigo gera o APK (Android) e a versao web (iPhone, pelo GitHub Pages).

## Ativar a versao web no GitHub Pages
1. No repositorio: Settings > Pages > Build and deployment > Source: **GitHub Actions**.
2. No plano gratuito do GitHub, o Pages exige repositorio **publico** (Settings > General > Danger Zone > Change visibility).
   O codigo fica visivel, mas as avaliacoes nao, pois ficam no Supabase protegidas por login.
3. Faca um push (ou rode "Publicar versao web" em Actions). Ao terminar, o link aparece no resumo da execucao:
   https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/
4. No iPhone: abra o link no **Safari** > botao Compartilhar > **Adicionar a Tela de Inicio**.

## Usuarios
- Crie os usuarios no painel do Supabase: Authentication > Users > Add user (marque Auto Confirm User).
- O e-mail deve ser usuario@cabinado.app. Na tela de login digita-se so a parte antes do @ (ex.: marcolino).
- Desative novos cadastros: Authentication > Sign In / Providers > desligue "Allow new users to sign up".

---

# Avaliação de Cabinado – Gerar o APK pelo Git (GitHub Actions)

Neste caminho o APK é compilado pelo GitHub, na nuvem. Você não precisa instalar Android Studio nem Node.

## Passo a passo
1. Crie uma conta em https://github.com (se ainda não tiver).
2. Crie um repositório novo: botão **New repository**. Dê um nome (ex.: `cabinado-app`). Pode ser **Private**. Não marque README nem .gitignore.
3. Extraia o zip. No terminal, dentro da pasta `cabinado-app`, rode:

       git init
       git add .
       git commit -m "Primeira versao"
       git branch -M main
       git remote add origin https://github.com/SEU-USUARIO/cabinado-app.git
       git push -u origin main

   (troque `SEU-USUARIO` e o nome do repositório pelos seus; o GitHub mostra esse endereço na página do repositório novo).
4. No GitHub, abra a aba **Actions**. O workflow **Gerar APK** começa sozinho ao enviar o código (leva uns 5 a 10 minutos). Se não começar, clique em **Gerar APK > Run workflow**.
5. Quando ficar com o ícone verde, abra a execução e desça até **Artifacts**. Baixe **avaliacao-cabinado-apk** (vem em zip).
6. Extraia o zip: dentro está o `app-debug.apk`. Passe para o celular e instale (o Android vai pedir para permitir fontes desconhecidas).

## Para atualizar o app depois
Mude o `www/index.html`, depois rode:

    git add .
    git commit -m "Atualizacao"
    git push

O GitHub gera um APK novo em Actions.

## Se der erro (ícone vermelho)
Clique na execução, abra o passo que falhou e me mande o texto do erro.

---

# Alternativa: gerar no seu computador (sem GitHub)


Este projeto usa o Capacitor para transformar o app em um APK.
Os dados (avaliações e formulário editado) ficam salvos dentro do app, no próprio celular.
Os PDFs e o Excel abrem a tela de compartilhar do Android, onde você escolhe salvar, abrir ou enviar.

## 1. Instalar o que é preciso (uma vez só, no computador)
1. **Node.js LTS** (versão 18 ou mais nova): https://nodejs.org
2. **Android Studio**: https://developer.android.com/studio
   - Na primeira abertura, aceite instalar o Android SDK e as licenças.
   - O Android Studio já traz o Java (JDK) necessário.

## 2. Preparar o projeto
Abra o terminal (Prompt de Comando, PowerShell ou Terminal) dentro desta pasta e rode, um de cada vez:

    npm install
    npm run libs
    npx cap add android
    npx cap sync android

- `npm install` baixa as bibliotecas (precisa de internet).
- `npm run libs` copia os gráficos, o PDF e o Excel para dentro do app. Deve mostrar "copiado" 3 vezes.
- `npx cap add android` cria a pasta `android` (só na primeira vez).
- `npx cap sync android` copia o app para dentro do projeto Android.

## 3. Gerar o APK
    npx cap open android

1. O Android Studio abre. Espere o Gradle terminar de sincronizar (barra de progresso embaixo; pode demorar vários minutos na primeira vez).
2. Menu **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
3. Quando terminar, clique em **locate** na mensagem que aparece embaixo à direita.
4. O arquivo fica em: `android/app/build/outputs/apk/debug/app-debug.apk`

## 4. Instalar no celular
1. Passe o `app-debug.apk` para o celular (cabo USB, WhatsApp, e-mail ou Drive).
2. Abra o arquivo no celular. O Android vai pedir para permitir a instalação de fontes desconhecidas para o app que você usou (por exemplo, Arquivos ou Chrome). Permita.
3. Instale e abra "Avaliação de Cabinado".

Para testar direto num celular conectado por cabo (com Depuração USB ativada): `npx cap run android`.

## 5. Ícone do app (opcional)
O arquivo `icone-app.png` é um ícone com a logo da Fagundes.
No Android Studio: clique com o botão direito na pasta `app` > **New > Image Asset**, escolha **Image** e selecione o `icone-app.png`. Depois gere o APK de novo.

## 6. Quando você mudar o app
Se mudar o arquivo `www/index.html`, rode `npx cap sync android` e gere o APK de novo.
Para atualizar um app já instalado, o novo APK precisa ser assinado com a mesma chave. O APK de depuração do mesmo computador costuma atualizar por cima sem problema.

## Problemas comuns
- **"npm não é reconhecido"**: feche e abra o terminal depois de instalar o Node.
- **Gradle/SDK não encontrado**: abra o Android Studio, vá em Settings > Languages & Frameworks > Android SDK e instale uma plataforma (Android 14 ou 15) e as Command-line Tools.
- **`npm run libs` diz "NAO ENCONTRADO"**: rode `npm install` de novo com internet.
- **Os gráficos ou o PDF não aparecem**: confira se existem 3 arquivos em `www/lib` (chart.umd.js, jspdf.umd.min.js, xlsx.full.min.js) e rode `npx cap sync android`.
- **Dados somem**: desinstalar o app ou limpar os dados dele no Android apaga as avaliações. Use o Excel como cópia de segurança.
