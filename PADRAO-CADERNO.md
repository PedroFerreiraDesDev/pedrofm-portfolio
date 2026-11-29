# Padrão do caderno de ondas — como fazer a página de um projeto

A identidade do site é um caderno de anotações de estudos de ondas sonoras (o que as ondas causam, não músicas).
Uma viagem é o modelo. Todo projeto novo segue este padrão para a navegação continuar igual.
Os valores fixos (tipos, tamanhos, ícones, imagens, tempos do movimento) estão em DIRETRIZES.md, que manda sobre este arquivo.

## Regras fixas

- Fundo de papel quadriculado claro. Tinta quase preta. Roxo #6a4bc4 só em detalhes (linhas, palavra destacada, links).
- Sem som de fundo. Vídeo do projeto começa sem som e tem botão para ligar.
- Escrever "projeto", nunca "estudo".
- Ícone fm sempre legível: letras f e m cortadas por uma onda que muda por projeto.
- Menu de post-its com o nome completo de cada projeto. Cursor de lápis em links; borracha no fundo.
- Formulário de contato em todas as páginas (FormSubmit, oi@pedrofm.com).
- Grade única de 12 colunas (4 no celular), calha de 16 px, linha de base de 24 px. O botão "Ver a grade" mostra essa grade.

## Movimento

- Projetos usam a classe `flow` na view: as partes simples andam com o dedo e as partes com interação ficam presas (sticky). Os elementos surgem pela direita e saem pela esquerda, o texto antes da imagem (tempos em DIRETRIZES.md).
- TUDO anda na medida da rolagem e para quando ela para: sem transição por cima, sem suavização, sem limite de velocidade, sem puxar a página sozinho.
- Animar só translate, rotate, scale e opacity. Sem filtros e sombras pesadas em coisas que se mexem.
- O título da parte fica escrito na margem vertical.
- Títulos podem ter uma palavra em outra letra (classe hand-em). Parado, nada fica fora do eixo: a inclinação só existe durante o movimento.
- prefers-reduced-motion desliga as animações.

## Ordem das partes de um projeto

1. Abertura: vídeo grande no centro, que vai para a esquerda com texto à direita e depois para a direita com notas à esquerda.
2. Cenas do projeto (pilha de cartões, clique avança).
3. Uma figura que gira em 3D (frente e verso).
4. Uma interação p5.js ligada ao tema do projeto (em Uma viagem: andar e ouvir pela distância).
5. A história: post-its vistos de cima, colados e sobrepostos. O de cima sai, é lido e cai.
6. Formulário de contato.
7. A pilha lateral, só com os post-its que caíram.
8. Virar a página: uma folha gira como num livro e mostra o começo do próximo projeto.

O número de post-its muda por projeto; a interação é a mesma. Para um projeto novo, chame `makeStory({view, chapters, sec, pile, cards, bar, count, endsec, endpile, endcount})` com os ids da seção dele (veja Moov&Go, projeto 03).
Para uma pilha de imagens que sai com a rolagem, use `makeDeck(secId, deckId)` (veja Laura Figueredo e Seven Glow, projetos 04 e 05).
Só entram no caderno projetos com conteúdo: acrescente o item em `projects` quando a página existir.

## Onde mexer

Tudo está em `index.html`: cada projeto é uma `<section class="view" data-view="id">`.
Mídia fica em `assets/caderno/`. p5.js 1.9.4 fica em `vendor/p5-1.9.4/`.
Os arquivos antigos (app.js, conteudo.js e os demais) não são mais carregados pela página inicial, mas continuam no repositório como referência.
