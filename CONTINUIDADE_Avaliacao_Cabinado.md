# CONTINUIDADE – Avaliação de Cabinado (Fagundes)

Arquivo para retomar o projeto em outro chat. Envie este arquivo junto com o zip do projeto.

## O que é o app
- App para avaliar operadores de cabinado: formulário com perguntas (notas de 1 a 5), avaliação geral (Liberado / Não liberado), justificativa e assinatura de instrutor e avaliado.
- Abas: Nova avaliação, Histórico, Gráficos e Editar formulário (instrutores, lista de obras/locais, finalidades, perguntas e nome do campo "Obra").
- Exporta o PDF de cada avaliação, um Excel com todas as avaliações (abas Avaliações e Resumo) e um backup em JSON.
- Um único `index.html` gera as duas versões:
  - **APK Android** com Capacitor 6 (appId `com.fagundes.cabinado`), compilado pelo GitHub Actions (workflow "Gerar APK" → artifact `avaliacao-cabinado-apk`).
  - **Versão web/iPhone** no GitHub Pages (workflow "Publicar versao web"), que o usuário adiciona à Tela de Início pelo Safari.
- Login e dados no **Supabase**, projeto "cabinado" (`vtqctttdzoaubcooojxm`). O usuário digita só o nome antes do @ (o e-mail é `nome@cabinado.app`). Tem fila offline (as avaliações ficam pendentes e sobem depois).
- Bibliotecas: jsPDF 2.5.1, Chart.js 4.4.1, SheetJS (xlsx) 0.18.5, copiadas para `www/lib` pelo `copy-libs.js` (`npm run libs`).

## Arquivos do pacote → onde ficam no repositório
| Arquivo no zip | Caminho no repositório |
|---|---|
| index.html | www/index.html |
| icon-180.png | www/icon-180.png |
| icone-app.png | ícone do app (fonte) |
| copy-libs.js | scripts/copy-libs.js |
| build-apk.yml | .github/workflows/build-apk.yml |
| pages.yml | .github/workflows/pages.yml |
| _.gitignore | .gitignore |
| package.json, capacitor.config.json | raiz |
| LEIA-ME_PASSO_A_PASSO.md | raiz |

## Histórico de versões
### Versões anteriores
- Versão inicial: app local, dados salvos no próprio celular, APK pelo GitHub Actions.
- Versão Supabase: login, gravação no banco, fila offline e versão web pelo GitHub Pages para iPhone.

### Atualização de 01/12/2026
1. **PDF não baixava no PC e no iPhone (versão web).**
   - Causa: o PDF era gerado corretamente, mas a entrega na web dependia só de um download automático. Esse tipo de download não funciona no app adicionado à Tela de Início do iPhone e pode passar despercebido no navegador do PC.
   - Correção na função `dl()` (vale também para o Excel e o backup):
     - **iPhone/iPad:** abre a folha de compartilhar (botão "Salvar em Arquivos", AirDrop, WhatsApp etc.). Se o aparelho não suportar, aparece uma barra azul com o link "Abrir arquivo".
     - **PC/Android no navegador:** faz o download automático e mostra uma barra azul com o link "Baixar" como alternativa (some depois de 2 minutos ou no ×).
     - **APK:** continua igual (Filesystem + Share do Capacitor).
2. **Média em 10.**
   - As notas por pergunta continuam de 1 a 5. Todas as médias agora são exibidas de 0 a 10 (cada ponto vale 2): nota máxima em tudo = 10,0.
   - A constante `ESC=2` (perto de `ev_avg`) define a conversão.
   - Isso vale para o PDF ("Média: x / 10"), as prévias, o histórico, o Excel (as duas abas), a coluna `media` gravada no Supabase, o card "Média geral" e todos os gráficos (agora com eixo de 0 a 10, inclusive "Média por pergunta").
   - As avaliações antigas também passam a aparecer em 0–10, porque a média é recalculada a partir das notas (a coluna `media` antiga do banco não é lida pelo app).
   - Testado no Chrome (PC e iPhone simulado): as notas 5 e 4 dão média 9,00, e o download e a barra funcionam.

## Pontos de atenção / pendências
- No Supabase, a coluna `media` passa a receber valores até 10. Se ela tiver alguma regra limitando a 5 (check constraint), as novas avaliações vão aparecer como "recusada" no histórico. Nesse caso é preciso remover a regra no painel do Supabase.
- Os registros antigos no banco continuam com `media` na escala 0–5 (só importa se alguém ler essa coluna fora do app).

## Como publicar a atualização
1. Substitua `www/index.html` no repositório pelo `index.html` deste pacote.
2. `git add .` → `git commit -m "PDF na web e media 0-10"` → `git push`
3. GitHub → aba **Actions**: "Gerar APK" (baixe o artifact `avaliacao-cabinado-apk`) e "Publicar versao web" (o iPhone já pega a versão nova ao reabrir o app).
