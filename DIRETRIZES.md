# Diretrizes do site — Pedro.fm (fichário de projetos)

**Desde 05/12/2026 o site é o fichário.** As regras abaixo mandam. A parte antiga, do caderno de ondas, ficou no fim deste arquivo só como histórico.

## Fichário: regras fixas (05/12/2026, v6 · atualizado na v7)

1. **Tudo em um arquivo:** `index.html` tem o texto inteiro no HTML (para quem lê, buscadores e IAs), o estilo e o script. Mídia em `assets/fichario/` com `?v=` no endereço; Three.js r170 em `vendor/three/`.
2. **O caderno ocupa a tela inteira.** Computador (a partir de 760 px de largura): duas páginas lado a lado. Celular: uma página. Celular deitado e baixo pede para girar.
3. **Abas no topo**, uma por projeto, sempre com o **nome completo**. No celular a faixa desliza para o lado. Projeto lido ganha um ✓.
4. **Nada surge do nada.** Cada folha tem uma linha do tempo presa à rolagem: rolar para a frente escreve o texto (frase por frase, palavra entrando de lado) e traz as peças pelo lado, maiores e diminuindo até o lugar. Rolar para trás desfaz na mesma ordem. Sem animação por tempo, exceto quando se chega por aba ou seta (aí a folha se escreve sozinha).
5. **Vai e volta:** folhas para trás ficam completas; folhas para a frente voltam ao começo.
6. **Etapas do projeto:** referência → esboço → teste → versão → peça final, como selos nas peças. A peça entra quando o "decidi" ligado a ela é escrito.
7. **Virada de folha** ~0,45 s; o conteúdo da folha acompanha a virada com um pequeno atraso.
8. **Som desligado até a pessoa ligar.** Folha, aba e fita usam **gravações reais** (pacote Kenney RPG Audio, CC0) em `assets/fichario/som-*.mp3`; o lápis é gerado no navegador, **baixo e sutil**. *(Mudou em 05/12/2026: o som sintetizado de papel não convencia.)*
9. **Tipos:** Archivo (letra de forma), Kalam (à mão), IBM Plex Mono (só a marca PEDRO.FM). Roxo `#6a4bc4` só em detalhes; cor de cada projeto nas abas.
10. `prefers-reduced-motion`: sem entradas nem giro; folhas trocam sem animação e tudo aparece completo.
11. **Formulário** envia pelo FormSubmit (mesmo endereço de antes) para oi@pedrofm.com.
12. **Celular sem piscar:** só as folhas perto da página aberta ficam ativas; mudar só a altura da tela (barra do navegador, teclado) não remonta o fichário. *(05/12/2026)*
13. **Textos se editam direto no `index.html`** sem mexer em classes nem atributos; o passo a passo está em `COMO-EDITAR-TEXTOS.md`.
14. **Testar antes de subir:** computador 1440 × 900 e 1280 × 720, iPhone 13, iPhone SE, Pixel 7 e iPad.

Os testes em `tests/` e os arquivos `.js`/`.css` soltos na raiz eram do caderno de ondas e não são usados pelo fichário.

---

# Histórico: diretrizes do caderno de ondas (até 04/12/2026)


Este é o documento único com as regras fixas do site. Qualquer versão nova segue estes valores.
Se uma regra precisar mudar, ela muda **aqui primeiro**, com data e motivo, e só depois no código.
Os valores existem como variáveis no `:root` do `index.html`, então mudar uma variável muda o site inteiro de uma vez.

Fixado em 29/11/2026 (v26). Fonte de verdade para: critérios, tipografia, ícones, imagens, variações e movimento.

## 1. Critérios (sempre valem)

1. A rolagem é presa à posição do dedo: nada anda por tempo nem puxa a página sozinho (sem snap). A tela travada (seção 6) para o conteúdo enquanto as colunas trocam.
2. Só se anima `translate`, `rotate`, `scale`, `opacity` e `transform`. Nunca largura, altura, margem ou posição.
3. Parado, nada fica torto: em repouso todo elemento está alinhado à grade. A inclinação só existe durante o movimento.
4. Grade suíça invisível: 12 colunas (4 no celular), calha de 16 px, linha de base de 24 px, margem esquerda de 88 px (`--gl`).
5. Roxo `#6a4bc4` só em detalhes: linha da margem, palavra destacada, links, marcações. Nunca em fundo ou bloco grande.
6. Desenhos (p5) e vídeos param quando saem da tela. Tela de carregamento só aparece se passar de 150 ms.
7. `prefers-reduced-motion` desliga todas as entradas laterais e a paralaxe.
8. Testar no computador (1440 × 900) e no celular (Pixel 7, CPU 4× mais lenta) antes de entregar.
9. Visitante nunca precisa de Ctrl+F5: a página tem `no-cache` e a mídia tem `?v=` no nome (ver `_headers`).

## 2. Tipografia

Três famílias do site. Nenhuma outra, exceto as fontes de um cliente mostradas como amostra da identidade dele (ver 2.4).

| Papel | Família | Variável |
| --- | --- | --- |
| Texto e títulos | Newsreader (serifada) | `--f-text` |
| Rótulos, legendas, botões, números | JetBrains Mono | `--f-mono` |
| Anotação à mão, palavra destacada | Caderno Pen (Nanum Pen Script com acentos) | `--f-hand` |

A letra à mão é a Nanum Pen Script, a mesma de sempre. A original não tem ç, ã, é, ô etc.: nesses acentos o navegador
trocava de fonte no meio da palavra, e no caderno 3D a troca era para uma serifada. Por isso o site usa **Caderno Pen**,
um recorte dela com os acentos do português montados com os sinais da própria fonte (`assets/caderno/caderno-pen.woff2`,
licença OFL em `caderno-pen-OFL.txt`). Newsreader e JetBrains Mono vêm do Google Fonts.

### 2.1 Escala do texto (Newsreader)

| Variável | Computador | Celular | Onde |
| --- | --- | --- | --- |
| `--fs-display` | 52–120 px (8,4vw) | 52 px | h1 da capa, título da folha que vira |
| `--fs-open` | 48–96 px (6vw) | 52 px | h1 da abertura de TODO projeto |
| `--fs-h2` | 30–54 px (4,2vw) | 30 px | títulos das partes |
| `--fs-h3` | 26–34 px (2,4vw) | 26 px | títulos de cartões e post-its |
| `--fs-lead` | 20 px | 17 px | parágrafo de abertura (`.lead`) |
| `--fs-body` | 18 px | 17 px | texto corrido, campos do formulário |
| `--fs-small` | 16 px | 15 px | texto de cartão, ficha técnica |
| `--fs-xs` | 13 px | 13 px | texto dentro de post-it pequeno |
| `--fs-brand` | 24 px | 16 px | marca no topo (reservado) |

### 2.2 Escala mono (JetBrains Mono)

| Variável | Computador | Celular | Onde |
| --- | --- | --- | --- |
| `--fm-m` | 12 px | 12 px | rótulo (eyebrow), legenda (figcap), botão, contador |
| `--fm-s` | 11 px | 11 px | marca, rótulo de formulário, legenda pequena |
| `--fm-xs` | 10 px | 9 px | etiqueta dentro de figura, número de post-it |

Rótulos mono são sempre em CAIXA ALTA com espaçamento de 0,08–0,12em.

### 2.3 Escala à mão (Caderno Pen)

| Variável | Computador | Celular | Onde |
| --- | --- | --- | --- |
| `--fh-xl` | 34–48 px (3,2vw) | 34 px | título escrito à mão, seta, título de cena |
| `--fh-l` | 28 px | 28 px | nota na margem (`.note`), dica de interação |
| `--fh-m` | 22 px | 21 px | opções do formulário, legendas à mão |
| `--fh-s` | 18 px | 18 px | post-its do menu, legenda curta |

Palavra destacada no título: classe `hand-em` (1,18em, roxo). No máximo uma por título.

### 2.4 Fontes de clientes

Só dentro da página do cliente e só como amostra da identidade dele: DM Serif Display e Inter (Laura Figueredo),
Cormorant Garamond e Helvetica (Seven Glow). Não usar essas fontes em textos do site.

### 2.5 Ilustrações desenhadas

Letras desenhadas dentro de canvas p5 ou de SVG (ônibus de letras, páginas do caderno 3D, diagramas) são desenho,
não texto. Usam só as três famílias do site e são desenhadas depois que as três carregam.
Páginas do caderno 3D (folha de 450 × 600): rótulo mono 12, título Newsreader 40, texto à mão 22 / 28 / 34;
capa igual ao título do site: "Caderno de" em Newsreader e "ondas." à mão em roxo.
Página de projeto no caderno: "PROJETO 0N", título, etiquetas do tipo de projeto (mono 10, caixa alta, borda cinza 1,5 px; as mesmas na anotação ao lado), a foto no formato dela
(cartaz em pé fica em pé, nada de recorte deitado) com fita adesiva, e um resumo à mão de uma frase (campos `tags` e `res` em `projects`). Etiquetas com fundo e borda na cor do projeto (a cor do post-it dele no menu); "clique para abrir" com marca-texto na cor do projeto e sublinhado roxo; botão "Abrir projeto" igual. Etiquetas em uso: Cartaz, Tipografia, Cinema, Instalação, Interação, Redes sociais, Eventos, Saúde, Identidade visual, Símbolo, Varejo, Bem-estar.

## 3. Ícones

- Símbolo fm: letras f e m cortadas por uma onda que muda por projeto (`drawFM`). Sempre legível, nunca menor que 30 × 13 px.
- Topo: "PEDRO.FM" em mono, maiúsculas e cinza, ANTES do símbolo fm animado (preferência do Pedro, 28/11). Folha de rosto do caderno igual. Favicon: `favicon.svg` (fm com onda), mais PNG e ICO.
- Cursor: lápis em links e botões (`--pencil`), borracha no fundo das partes (`--eraser`).
- Visto riscado à mão nas caixas do formulário. Botão de enviar contornado a lápis.
- Traço de ícones: 1,5 px na cor da tinta (`--ink`), detalhe em roxo. Sem ícones de biblioteca pronta.

## 4. Imagens e vídeos

- Formato: imagem em `.webp`, vídeo em `.mp4` (H.264), tudo em `assets/caderno/` com `?v=` no endereço.
- Toda imagem de projeto fica num `figure.fig` com fita adesiva e legenda `figcap`: "**Fig. N** descrição curta" em mono 12 px.
- Pôster `.webp` para todo vídeo. Vídeos com `preload="metadata"`, sem som ao abrir, botão para ligar o som.
- Texto alternativo (`alt`) descrevendo a cena, em português.
- Pilha de imagens que sai com a rolagem: `makeDeck(secId, deckId)`.

## 5. Variações (o que pode mudar de um projeto para outro)

Pode mudar: a onda do símbolo fm, a cor do post-it do projeto no menu, o número de post-its da história,
o número de figuras, a interação p5 do tema.
Não muda: tipografia, escalas, grade, cores do site, ordem das partes (ver PADRAO-CADERNO.md), movimento.

## 6. Movimento

**Tela travada** (a que está no ar desde 28/11, mantida a pedido do Pedro em 29/11).
- Cada parte do projeto fica presa (sticky) e a próxima é puxada por cima dela (margem de -80vh).
- Na troca, as colunas da parte que sai vão para a esquerda e as da próxima chegam pela direita, presas à rolagem:
  entrada nos primeiros 75vh da parte presa, saída nos últimos 75vh, com uma pausa parada no meio.
- A segunda coluna anda mais que a primeira (`--lx` 1,7), então as colunas se mexem em tempos diferentes.
- Distância lateral 24vw, inclinação de 2° só durante o movimento.
- Alturas das partes com interação: ritual 490vh, agenda 450vh, história `n × 140vh + 230vh`, cenas 630vh,
  abertura de Uma viagem 475vh, figura que gira 410vh, caminhada 450vh, folha que vira 275vh.

**Carrossel de imagens** (`makeDeck`, desde 29/11): cada imagem fica parada à mostra durante metade do trecho dela.
Depois, a próxima entra pela direita e passa POR CIMA, sem esmaecer. As de baixo só somem quando já estão cobertas.
A imagem que entra fica dentro da moldura do carrossel e não cobre o texto ao lado.

**Leveza** (não muda o movimento): desenhos p5, ícones fm e vídeos param fora da tela; a altura do topo (`--hh`) é lida
só ao carregar e ao redimensionar; tela de carregamento só se passar de 150 ms, esperando apenas a primeira parte.

Na capa e no Sobre, onde as trocas são por tempo: 1,5 s com curva `cubic-bezier(.22,.61,.36,1)`, imagem 0,2 s depois do texto.
Post-its da história: lentos, cerca de 2,5 s, com pausa.

## Registro de mudanças nestas diretrizes

- 29/11/2026 (v27): volta a tela travada de 28/11 com só as melhorias de leveza; carrossel com pausa e imagem passando por cima.
- 29/11/2026: letra à mão passa a ser Caderno Pen (mesma Nanum Pen Script, com acentos) e o caderno 3D segue a escala do site.
- 29/11/2026: criadas. Escala de tipos unificada (antes havia 8 tamanhos de mono, mais de 12 de letra à mão e 3 tamanhos diferentes de título de abertura). Texto e imagem separados em camadas; entradas mais longas.
