# Quiz de casal ❤️

## Como abrir
1. Extraia a pasta `quiz_de_casal`.
2. Abra a pasta no VS Code.
3. Abra `index.html` no navegador (recomendo a extensão **Live Server**).
4. Coloque suas imagens e música nos locais indicados abaixo.

## Imagens
Coloque os arquivos dentro da pasta `imagens`, com estes nomes exatos:
- `ImagemCapa.jpg`
- `Imagem 1.jpg` até `Imagem 20.jpg`
- `ImagemFinal.jpg`
- `ImagemCarta.jpg`

A capa e as imagens das perguntas já estão ligadas no CSS/JavaScript. `ImagemFinal.jpg` e `ImagemCarta.jpg` ficam reservadas para a próxima personalização visual; nesta primeira versão a avaliação e a carta usam cartões para manter o texto legível.

Se suas imagens forem PNG ou WEBP, altere a extensão nos caminhos em `style.css` e `script.js`.

## Música
Coloque a música como `audio/musica.mp3`. O navegador só inicia a reprodução depois do clique em “Iniciar”, por exigência comum dos navegadores. Se não adicionar a música, o quiz continua funcionando normalmente.

## Ajustes das perguntas
Todas as perguntas e respostas ficam no começo de `script.js`, no array `perguntas`.
O campo `certas` indica os índices das alternativas corretas, começando em zero:
- `[0]`: só a primeira alternativa é correta.
- `[1, 3]`: a segunda e a quarta são aceitas.
- `[0, 1, 2, 3]`: todas são aceitas.

A versão inicial reinicia o quiz inteiro quando uma alternativa errada é escolhida. A avaliação é exibida ao final e a carta aparece depois do botão “Continuar”. A avaliação/opinião ainda não é enviada para nenhum lugar: por enquanto fica apenas na tela do navegador.

## Publicar no GitHub Pages
Envie os arquivos para um repositório GitHub e, em **Settings > Pages**, escolha a branch principal e a pasta `/ (root)`. Salve e aguarde a publicação.
