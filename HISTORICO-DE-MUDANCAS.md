# Histórico explicado — Pedro.fm

Este documento acompanha o código no GitHub e pode ser lido no VS Code ou em
codigo.html, na opção “Histórico explicado”. Registra mudanças comprovadas no
repositório; não afirma que resultados visuais ou entrega de e-mail foram
verificados quando houve apenas teste automatizado.

## 05/12/2026 — textos da revisão editorial

Pedro mandou o PDF "PedroFM_Revisao_Editorial" e pediu para trocar só os textos do site pela
coluna "Redação sugerida". Nenhuma classe, `data-pin`, imagem ou regra de CSS mudou.

- Capa, perfil, índice, os seis projetos, contato, título e descrição para busca e compartilhamento,
  e a página `contato-enviado.html`.
- Os pares de anotação passaram de "descobri / decidi" para **Pista / Escolha** (e "Teste" em Marte Um),
  porque várias decisões foram da equipe.
- Legendas e descrições das imagens (alt e aria-label) pelo inventário do PDF; rótulos de controles
  (som, setas, foto ampliada, abas lidas, sete pilares, quatro bocas, distância).
- Mi&Lud: frases novas de fossa, afeto e ironia; as bocas continuam como estavam.
- Para caber na folha em celular pequeno (360 px) e em 1024×768, algumas frases ficaram um pouco mais
  curtas que no PDF (Seven Glow: explicação, 2ª escolha e contador; Mi&Lud: duas linhas das anotações).
- Não entraram (pediam folha nova ou dependem de confirmação): assinatura em inglês, folha
  "Sobre o fichário", anotação e fechamento opcionais de Moov&Go, "Minha atuação".

## 05/12/2026 — v7: Mi&Lud, som de papel gravado e celular sem piscar

- **Projeto 06 Mi&Lud** (aba rosa, 6 páginas): capa, ponto de partida, etapas (a mordida, o L que come,
  uma cor por humor), "descobri/decidi" ("Mi&Lud falado vira *me ilude*") com a interação
  **uma boca, quatro humores** (desejo, fossa, afeto, ironia: as bocas da marca trocam com cor e frase),
  peças (caixa, sacola, cintas, PIX com QR desfocado e sem nome/CNPJ, carimbo, adesivos), cores e voz.
  Instagram @mielud.bh feito com a Carol. Mídia `assets/fichario/milud-*.webp`.
- **Som:** folha, aba e fita passaram a ser gravações reais (Kenney RPG Audio, CC0) em
  `assets/fichario/som-*.mp3`; lápis mais baixo e grave.
- **Celular piscando:** as 38 páginas ficavam todas ativas como camadas 3D; agora só as próximas da
  página aberta. A barra do navegador aparecendo/sumindo não remonta mais o fichário.
- Índice: "seis projetos". Arquivos `?v=7`.

## 05/12/2026 — o site vira o fichário (v6)

Pedro pediu para repensar o site e aprovou o fichário depois de seis versões de protótipo.
O `index.html` antigo (caderno de ondas) foi trocado pelo fichário: um arquivo só, mídia em
`assets/fichario/`, Three.js em `vendor/three/`. Regras novas no topo de `DIRETRIZES.md`.
O que mudou para o visitante: caderno em tela inteira, abas no topo com o nome dos projetos,
texto e peças presos à rolagem (vão e voltam), etapas de cada projeto, cidade 3D em Uma viagem,
sons opcionais. O formulário continua no FormSubmit. Os arquivos antigos seguem no repositório
para consulta, mas não são carregados. Testado em navegador automatizado (computador e celulares
simulados); conferir num celular de verdade e testar o envio do formulário.

## Como o projeto funciona

| Arquivo | Responsabilidade | Quando editar |
| --- | --- | --- |
| index.html | Carrega a estrutura, os estilos e os scripts | Para incluir um recurso na página |
| conteudo.js | Dados, textos e imagens dos projetos | Para atualizar o portfólio |
| render-conteudo.js | Transforma os dados em HTML; monta estudos e formulário | Para mudar a estrutura comum |
| app.js | Estados de navegação: início, galeria e estudo | Para mudar navegação |
| experience.js, sequence.js, paper.js | Movimento da página, sequência e deformação de imagem | Para ajustar interação |
| contact.css | Campos, opções selecionáveis, ondas e pop-up | Para ajustar aparência |
| contact.js | Validação, envio e resposta ao visitante | Para ajustar comportamento |
| sound-controls.js | Preferência de som e presença na aba | Para ajustar pausa e retomada |
| _headers | Instruções HTTP aplicadas pela Cloudflare Pages | Para ajustar cache |
| tests/ | Verificações automatizadas locais | Para conferir comportamento |

HTML define estrutura, CSS define apresentação, JavaScript define comportamento.
O projeto não precisa de um framework para executar essas interações.

## 29/11/2026 — v27: tela travada de volta, só com a leveza

- Pedido: manter a tela travada que estava no ar e aplicar só as melhorias de leveza; nos carrosséis, ver cada imagem antes de a próxima passar por cima, sem esmaecer.
- Rolagem: CSS e JS da tela travada voltaram exatamente como em 5ef530f (alturas, margem de -80vh, entradas e saídas laterais de 75vh, suavização na capa). Saíram as camadas de texto e imagem e a tela presa da v26.
- Ficaram: desenhos, ícones e vídeos parando fora da tela, altura do topo guardada, letras do vletras em lote, caderno 3D mais leve no celular, carregamento mais curto; e tudo o que não é movimento (tipografia, Caderno Pen, caderno com etiquetas e resumos, destaques, diretrizes).
- Carrossel (`makeDeck`, também no Marte Um): cada imagem para à mostra por metade do trecho; a próxima entra pela direita por cima; a moldura recorta a que entra para não cobrir o texto.
- Medido no celular simulado (Moov&Go): quadros lentos de 145 (no ar antes da v26) para 27, sem puxões.

## 29/11/2026 — v26: rolagem fluida, texto e imagem em camadas, diretrizes fixas

- Pedido: a navegação ainda travava; manter as regras de tipografia, ícones e imagens sem mudar a cada versão; rolagem do texto separada das imagens; entradas com mais calma.
- Medição antes de mudar (Chrome com CPU 4× mais lenta, como celular): cerca de 8 telas de conteúdo para 30 de rolagem, e 6 a 9 desenhos rodando ao mesmo tempo mesmo fora da tela.
- Rolagem: as partes simples andam com o dedo, 1 para 1; só as partes com interação ficam presas, e mais curtas. Altura de `--hh` guardada em vez de lida a cada quadro.
- Desempenho: desenhos p5, ícones fm e vídeos param fora da tela (IntersectionObserver); letras do vletras desenhadas em lote; caderno 3D com densidade menor no celular; tela de carregamento só se passar de 150 ms.
- Camadas: colunas com imagem recebem a classe `mcol` (marcada uma vez no carregamento) e entram depois do texto, de mais longe, com paralaxe de 5vh no computador.
- Tipografia: escala única em variáveis (`--fs-*`, `--fm-*`, `--fh-*`); as aberturas de todos os projetos usam o mesmo tamanho de título e de parágrafo.
- Regras fixas em DIRETRIZES.md. PADRAO-CADERNO.md aponta para ele.
- Páginas dos projetos no caderno 3D: etiquetas com o tipo de projeto (ex.: Cartaz, Tipografia, Cinema), também na anotação ao lado, resumo curto à mão (`tags` e `res` em `projects`) e foto no formato original. Marte Um passa a mostrar o cartaz inteiro, em pé (`marte-cartaz.webp`), em vez do recorte deitado; Seven Glow também fica em pé.
- Tela presa de volta (pedido do Pedro): no computador as partes simples ficam presas no centro e os itens surgem um de cada vez (textos, depois imagem); nas partes com interação, o mesmo no começo. Etiquetas e "clique para abrir" com destaque na cor do projeto.
- Caderno 3D: a Nanum Pen Script não tem os acentos do português, e as páginas do caderno (desenhadas em canvas) trocavam esses acentos por uma serifada. Agora a letra à mão vem do próprio site (`assets/caderno/caderno-pen.woff2`, 13 KB, licença OFL), com os acentos montados a partir da própria fonte; as páginas só são desenhadas depois que as três letras carregam; capa com "Caderno de" + "ondas." como o título do site; tamanhos na escala das diretrizes.
- Verificado: sem erros de JavaScript nas 5 páginas de projeto, no computador e no celular; nenhum puxão da página depois que o dedo para.

## 28/11/2026 — Projetos 04 Laura Figueredo e 05 Seven Glow

- Pedido: duas páginas de identidade visual. Na Seven Glow, uma interação: cada pessoa chega por um caminho diferente e todos fecham no mesmo símbolo.
- Laura Figueredo (`data-view="laura-figueredo"`): o símbolo se monta com a rolagem em três partes (ondas = presença, árvore = desenvolvimento, casa = sustentação), desenhadas em vetor a partir do SIMBOLO.pdf. Depois vêm as cores em forma de folha, sete aplicações (`#lfdeck`), seis post-its, formulário, pilha e folha que vira para a Seven Glow.
- Seven Glow (`data-view="seven-glow"`): no anel (`#sgring`), a pessoa toca os sete pilares na ordem em que chegaria à clínica. Cada ordem desenha uma figura diferente (são 5.040 ordens). No sétimo ponto a figura gira e some, e o símbolo aprovado (três círculos entrelaçados num círculo maior) se desenha no lugar. O botão "chegar de outro jeito" recomeça.
- O símbolo da Seven Glow foi vetorizado a partir do arquivo "Artboard 1v2.png". A primeira versão usava a espiral da proposta não aprovada e foi trocada a pedido do Pedro. As cores foram tiradas das peças aprovadas.
- Novo `makeDeck(secId, deckId)`: pilha de cartões que sai um a um na medida da rolagem, usada nas construções e aplicações das duas páginas.
- Moov&Go agora vira a página para Laura Figueredo, e Seven Glow vira para Sobre. O caderno da capa ganhou as páginas 04 e 05.
- Mídia nova em `assets/caderno/laura-*.webp` e `seven-*.webp` (cerca de 1,2 MB). A recepção e os cartazes da Seven Glow vieram de imagens em resolução menor.
- Fontes novas no link do Google Fonts: DM Serif Display (Laura) e Cormorant Garamond (nomes da paleta e do anel).
- Verificado no computador (1440×900) e no celular (390×664): rolagem das duas páginas, anel com sete toques, símbolo da Laura e folhas que viram, sem erros.

## 28/11/2026 — Topo: "PEDRO.FM" antes do símbolo

- Pedido: voltar ao estilo anterior do topo (PEDRO.FM em letra mono, maiúscula e cinza), mas com o nome antes do símbolo fm.
- No celular o nome fica menor (8,5 px) e o símbolo com 30 px, para caber na primeira coluna sem cortar.

## 28/11/2026 — Ícone para o Google

- Problema relatado: o resultado do Google aparecia sem o ícone do site.
- Causa provável: o site só tinha o ícone em SVG, com o "fm" escrito como texto que depende da fonte. O Google procura também /favicon.ico e prefere imagens em tamanhos múltiplos de 48 px.
- Novos arquivos na raiz, desenhados a partir do favicon.svg: favicon.ico (16, 32 e 48 px), icon-48.png, icon-96.png, icon-192.png, icon-512.png e apple-touch-icon.png (180 px). O index.html aponta para eles; o SVG continua para os navegadores.
- O Google só troca o ícone quando volta a visitar o site, o que pode levar de alguns dias a algumas semanas. Pedir nova indexação no Search Console acelera.

## 28/11/2026 — Marte Um entra como projeto 01

- Pedido: o cartaz tipográfico de Marte Um vira o primeiro projeto, em contraponto ao cartaz original e à cena original do filme. Uma viagem passa a 02 e Moov&Go a 03 (menu, caderno da capa, títulos, folhas que viram e botões "voltar ao caderno").
- Comparação com lupa (`#mtlens`): o cartaz original fica embaixo; cada passada do mouse (ou do dedo) pinta o cartaz novo por cima, como spray. Com mais da metade revelada, o resto se completa em 0,45 s; um clique ou toque abre tudo em 0,65 s. Antes da primeira passada, uma lupa passeia mostrando o cartaz novo. No teste, 4 passadas rápidas revelaram tudo em 1,4 s. O botão "ver o original" volta ao começo.
- Fig. 2: o recorte vertical se fecha sobre o menino na cena do filme e o cartaz aparece dentro dele, na medida da rolagem.
- Fig. 3: as páginas do processo (filme, pixo na rua, esboços, letra em vetor, versões à noite) saem uma a uma com a rolagem.
- Seis post-its da história (makeStory), formulário, pilha final e folha que vira para Uma viagem.
- Mídia nova em `assets/caderno/marte-*.webp` (cerca de 790 KB).
- Verificado no computador (1440×900) e no celular (390×664): lupa, rolagem pelos três projetos, caderno da capa e botões, sem erros.

## 28/11/2026 — Trocas mais lentas e tela de carregamento sempre

- Pedido: as transições ainda pareciam rápidas; carregar tudo antes ao entrar e ao trocar de projeto.
- Entrada e saída laterais passaram de 45 vh para 75 vh de rolagem cada. Entre a saída de uma parte e a entrada da próxima há 20 vh de pausa (margem -80vh). Alturas das partes presas aumentadas na mesma medida.
- Tela de carregamento em toda entrada no site e em toda troca de página: no mínimo 1,4 s, espera imagens e vídeos da página, no máximo 8 s.
- Teste: rolagem inteira no computador e no celular sem nada se mexer depois de parar; sem erros.

## 28/11/2026 — Rolagem presa ao dedo nos projetos

- Problema relatado: a rolagem "travava e parava tudo". A página segurava a rolagem, suavizava com atraso, limitava a velocidade dos post-its, do carrossel e da agenda e puxava a página sozinha até o próximo post-it. Isso é scrolljacking (Nielsen Norman Group).
- Pesquisa e plano: doc "Rolagem fluida no pedrofm.com" (NN/g, Chrome, Mozilla, WebKit, Motion, Cloudflare).
- Uma viagem e Moov&Go agora usam a classe `flow`. Cada parte fica presa na tela (`position: sticky`) e a próxima é puxada por cima dela (margem negativa). Na troca, as colunas saem pela esquerda e as da próxima chegam pela direita. A segunda coluna anda 1,7 vez mais. Isso roda em CSS (`animation-timeline`), fora do JavaScript; no Firefox os blocos só aparecem.
- Tudo anda na mesma medida da rolagem e para quando ela para: sem suavização, sem limite de velocidade, sem puxão automático. O carrossel, as cenas, a foto que gira e os post-its só começam depois da entrada lateral (`progressOf`).
- Post-its: cerca de 140 vh por post-it, com pausa antes de subir e depois de cair.
- Moov&Go: carrossel menor e alinhado com o título. Post-it aberto sempre na frente da pilha no celular.
- Cenas sem filtro de cinza (pesava no vídeo). Desenhos p5 só trabalham quando a parte está na tela.
- Topo: "Pedro." e o símbolo fm. Novo favicon.svg (fm com a onda).
- Sobre: sai "Ferramentas", entra "Também: criações e inovações para a web". Contato com oi@pedrofm.com e link "ir para o formulário". Formulário ganhou a opção "outra ideia".
- Cache: `_headers` mantém a página sempre conferida e guarda assets/ e vendor/ por 1 ano. Cada mídia tem `?v=<impressão digital>` no endereço, então uma troca de arquivo chega na hora.
- Teste: rolagem pela página inteira no computador e no celular, 2 projetos. Em 256 paradas, nada se mexeu depois de parar e a página nunca andou sozinha. Nenhum quadro passou de 16,7 ms. Sem erros.

## 28/11/2026 — Navegação mais leve

- Problema relatado: a navegação ainda parecia estranha, com piscadas e travadas.
- Medição feita durante a rolagem, quadro a quadro, com o perfil de desempenho do Chrome, em cada página.
- Capa: o caderno 3D reenviava as 9 páginas (desenhadas em p5.Graphics) para a placa de vídeo a cada quadro. Era quase todo o trabalho da capa. Agora cada página é desenhada uma vez e guardada como imagem fixa. Tempo de script na rolagem: de 37,9 s para 0,4 s no teste.
- Uma viagem: as 5 cenas eram WebP animados (5 MB, pesados de decodificar). Viraram vídeos mp4 mudos em loop (1,3 MB), e só a cena da frente toca. O vídeo principal foi de 4,1 MB para 3,1 MB. As letras do verso da foto desenham a 15 quadros/s e só quando aparecem; o desenho da distância, a 30 quadros/s. Tempo de script: de 2,1 s para 0,65 s, sem tarefas longas.
- Pontos do fundo: canvas 2D simples, a 30 quadros/s, sem p5.
- O conteúdo acompanha a rolagem mais de perto: o atraso caiu de 600 ms para 260 ms.
- O menu do topo perdeu o desfoque de fundo, que pesava em toda a rolagem.
- A mídia do site foi de cerca de 12 MB para 6,6 MB.

## 28/11/2026 — Rolagem da Moov&Go sem idas e voltas

- Problema relatado: na página da Moov&Go a rolagem parecia travada; as imagens passavam rápido demais ou era preciso rolar para frente e para trás até funcionar.
- Causa: a parada automática nos post-its (e no carrossel) levava a página ao passo MAIS PRÓXIMO 240 ms depois de cada pausa. Quem rolava devagar era puxado de volta ao post-it anterior a cada pausa.
- Agora a parada segue o sentido da rolagem: rolar um pouco para baixo já leva ao próximo post-it ou quadro, e rolar para cima leva ao anterior. Ela nunca puxa de volta. Vale também para Uma viagem.
- O carrossel do ritual troca no máximo um quadro a cada 0,9 s, e a agenda desliza a até cerca de 1.100 px/s, mesmo com a rolagem rápida.
- Tela de carregamento ao abrir um projeto: mostra o ícone fm e "x de y imagens" até as imagens dele estarem prontas, por no máximo 8 s. As imagens não usam mais carregamento preguiçoso (lazy).
- Verificado com rolagem contínua por roda do mouse no computador e no celular, com rede lenta simulada, além dos testes de cliques dos projetos 01 e 02.

## 28/11/2026 — Moov&Go entra como projeto 02

- O caderno agora mostra só os projetos com conteúdo: capa, 01 Uma viagem, 02 Moov&Go e Sobre. Os projetos 03 a 07, que estavam vazios, saíram do caderno 3D, do menu de post-its e dos pontos de navegação. O número de folhas segue a lista `projects`.
- Página nova da Moov&Go (`#moov-go`): vídeo de abertura com botão de som, carrossel do ritual de 1h30 com linha do tempo nas cores dos três mercados, os três destaques, seis post-its da história, agenda das ativações que anda com a rolagem, placa e vouchers, formulário, pilha final e folha que vira para Sobre.
- A pilha de post-its virou uma função (`makeStory`), usada pelos dois projetos. A folha que vira também vale para qualquer projeto.
- Mídia nova em `assets/caderno/moov-*` (imagens em WebP e vídeo recomprimido, cerca de 1,9 MB no total).
- Verificado no computador e no celular: cliques, vídeo, som, pilha final, menu e formulário nos projetos 01 e 02, sem erros.

## 28/11/2026 — Post-its com ritmo próprio

- Antes, a animação da história seguia a rolagem ao pé da letra: um giro rápido da roda do mouse (ou a parada automática) trocava o post-it quase na hora.
- Agora a rolagem só diz para qual post-it ir. A animação chega lá com velocidade máxima de meio post-it por segundo, então cada troca (subir, ficar, cair) leva cerca de 2,5 s, rolando rápido ou devagar. Pulos grandes, como os do menu, continuam imediatos.
- Verificado com medição do tempo da troca no computador e no celular, além do teste completo de cliques.

## 28/11/2026 — Caderno sem o quadrado de sombra e post-its mais calmos

- Saiu o retângulo cinza de sombra desenhado atrás do caderno 3D. Ele aparecia como um quadrado ao virar a página. A sombra agora segue o contorno do caderno (drop-shadow no canvas).

- Post-its da história mais calmos: cada post-it ganhou 60% mais rolagem (160vh em vez de 100vh). A subida e a queda usam curva suave em vez de cair de repente.
- A rolagem para em cada post-it: quando a pessoa para de rolar, a página desliza até o post-it mais próximo aberto para leitura. Na entrada e na saída da história a rolagem fica livre.

## 28/11/2026 — Caderno em notebooks de 14 polegadas

- Margem lateral menor entre 1280 e 1536 px: a área do conteúdo vai até 1440 px (antes 1240) e a margem esquerda caiu de 88 para 64 px. O nome do projeto na margem fica mais perto do conteúdo.
- Caderno 3D da capa: lente mais fechada e câmera mais longe. A folha que vira não aumenta mais para fora do quadro e nada fica cortado ao virar ou arrastar.
- Verificado em 1280×720, 1366×768 e 1536×864, e no teste completo no computador e no celular.

## 28/11/2026 — Ajustes do caderno no ar

- As cinco cenas de Uma viagem agora usam os GIFs prontos do projeto (convertidos para WebP animado, mais leve): ônibus, passagem, cidade, corpo escrito e frase. As imagens da passagem e da cidade estavam trocadas.
- A cena da cidade usa o trecho inicial do GIF da transição, em que só aparece o horizonte de BH.
- Saiu a legenda "na pilha · lendo · caíram" da história e o botão "Ver a grade".
- No celular, o post-it lido sobe por cima da pilha e diminui para caber inteiro na tela.
- Verificado com teste automatizado no computador (1440×900) e num celular com tela baixa (390×664).

## 28/11/2026 — Nova identidade: caderno de ondas

### O que mudou

- `index.html` agora é o caderno de ondas (versão 14 do protótipo aprovado): capa com caderno 3D, página Uma viagem e página Sobre.
- p5.js 1.9.4 passou a ser servido pelo próprio site (`vendor/p5-1.9.4/`). Vídeo e imagens de Uma viagem estão em `assets/caderno/`.
- O formulário continua indo para o mesmo endereço do FormSubmit (envio em segundo plano, honeypot, aviso de falha sem apagar os campos). O e-mail traz a página de origem.
- Endereços antigos como `#projeto/uma-viagem` são levados para a página nova.
- O padrão para os próximos projetos está em `PADRAO-CADERNO.md`.

### O que saiu

A página inicial deixou de carregar app.js, conteudo.js, render-conteudo.js e os outros scripts da versão anterior. Os arquivos continuam no repositório como referência. Os testes da pasta `tests/` se referem à versão anterior.

### Como foi verificado

Teste automatizado no computador (1440 px) e no celular (390 px): 11 verificações de clique, envio simulado do formulário e redirecionamento do link antigo; sem erros no console e sem rolagem horizontal. O envio real pelo FormSubmit precisa ser conferido no site publicado.

## 13/10/2026 — Ativação do formulário e atualização sem limpeza recorrente de cache

### Problema

Pedro recebeu o e-mail de ativação do FormSubmit e relatou que precisava limpar
o cache para visualizar alterações. A inspeção HTTP mostrou:

- pedrofm.com/contact.js: public, max-age=14400, must-revalidate.
- pedrofm-portfolio.pages.dev/contact.js: public, max-age=0, must-revalidate.
- pedrofm.com/: public, max-age=0, must-revalidate.

14400 segundos correspondem a quatro horas. O navegador podia usar o JavaScript
guardado durante esse período. must-revalidate sozinho só exige validação após
o fim do tempo de validade. A diferença foi observada nas respostas; a regra
exata do painel da zona não foi inspecionada porque não há acesso autenticado.

### Alteração e motivo

1. Os endpoints de contact.js e render-conteudo.js agora usam o identificador
   público fornecido pelo FormSubmit, em vez do endereço de e-mail.
   O identificador serve para encaminhar a solicitação ao formulário correto;
   não substitui a ativação e não é senha. O contato mailto continua disponível.
2. Foi criado _headers com a regra:

       /*
         Cache-Control: public, no-cache, max-age=0, must-revalidate

   no-cache significa “valide antes de reutilizar”, não “nunca armazene”.
   Com validadores como ETag, arquivos inalterados podem ser reaproveitados
   após uma resposta 304. Arquivos que mudaram são baixados novamente.
   A regra abrange também imagens e JSON porque ainda têm nomes estáveis.
   Isso adiciona consultas de validação, mas evita conteúdo antigo. No futuro,
   mídia com nomes versionados por conteúdo poderá ter cache longo.
3. Scripts e estilos referenciados no HTML receberam ?v=20261013-cache1.
   O endereço novo contorna a cópia antiga já guardada antes da regra.
   Esta é uma migração pontual, não um horário aleatório a cada visita.
4. O histórico foi incluído no leitor de código e a documentação de contato
   passou a explicar a configuração de cache e a ativação.

### Fluxo de publicação

Editar no VS Code → salvar → testar → commit → enviar à main no GitHub →
Cloudflare publicar com sucesso → recarregar o site normalmente.

Salvar somente no computador não publica. A aba já aberta não substitui seu
JavaScript sozinha. Não foi adicionada recarga automática, para não interromper
leitura nem apagar uma solicitação que alguém esteja escrevendo.

Se regras do painel sobrescreverem a política da origem, será preciso corrigi-las
na Cloudflare. A documentação do Pages recomenda remover Cache Everything quando
essa regra causa conteúdo desatualizado no domínio personalizado.

### Verificação e pendências

- Atualizar testes para esperar o identificador nos dois endpoints.
- Executar tests/contact-ajax.cjs e tests/contact-sound.cjs.
- Após publicação, consultar os cabeçalhos de pedrofm.com e pages.dev.
- Pedro deve clicar em Activate Form e enviar uma nova solicitação de teste.
- Aceite da API não comprova chegada à caixa postal. Conferir o recebimento.
- Nenhum e-mail de teste foi enviado automaticamente por esta alteração.

## 13/10/2026 — Formulário com seleção de serviços e pop-up

Commit: 9e19efa — Add inline animated inquiry flow and service selection.

### Problema

O POST tradicional levava a pessoa para o site do FormSubmit. O formulário era
muito aberto e não orientava sobre quais serviços poderiam ser solicitados.

### Alteração

render-conteudo.js passou a criar oito opções com checkboxes nativos: redes
sociais, branding, identidade visual, editorial, cartazes e peças gráficas,
vídeos e motion, endomarketing e outro/orientação. É possível escolher várias.
Nome, e-mail e descrição continuam obrigatórios; empresa é opcional.

contact.js intercepta submit com preventDefault, valida os dados e usa fetch
para enviar JSON sem trocar de página. FormData coleta os campos. getAll
reúne todos os interesses, evitando perder seleções repetidas no mesmo nome.

O botão fica desativado durante a requisição. AbortController limita a espera
a 20 segundos. Apenas uma resposta HTTP válida com success positivo libera a
confirmação e limpa os campos. Em erro ou timeout, os dados permanecem.

O dialog nativo apresenta enviando, sucesso e falha. As ondas são CSS, sem
biblioteca adicional. O visitante pode fechar o pop-up enquanto aguarda.
prefers-reduced-motion desativa as animações para quem pede menos movimento.

O CAPTCHA foi desativado neste fluxo AJAX; há campo honeypot para filtrar
preenchimento automatizado básico. Isso não elimina todo spam.

### Testes

tests/contact-ajax.cjs simula sucesso, recusa, falha de rede, seleção obrigatória
e clique duplicado, sem enviar e-mails. tests/contact-sound.cjs verifica a
presença do formulário nos estudos e a continuidade do controle de som.
Ambos passaram. Arquivos novos foram confirmados no domínio publicado.
A aparência em navegador real e a entrega na caixa postal exigem teste próprio.

## 13/10/2026 — Contato, rodapé e controle de som

Commit: e5410a8 — Add project inquiries, responsive closing navigation and persistent audio preference.

- Formulário incluído no fim dos sete estudos; ausente no início e no perfil.
- Navegação final separada em “Voltar à capa” e “Próximo projeto”, com nome curto.
- Texto redundante “A seguir / Por trás da forma” removido.
- Composição adaptada para telas intermediárias e baixas.
- sound-controls.js separa desejo de ouvir, permissão do navegador e aba ativa.
- Pausa manual fica salva; sair da aba suspende o áudio; voltar tenta retomá-lo.
- Autoplay continua sujeito à permissão do navegador, com retomada por gesto.
- O envio tradicional desta versão foi substituído pelo AJAX no commit seguinte.

Motivo: melhorar leitura, fechamento dos estudos e previsibilidade do áudio.
Testes automatizados cobriram renderização e estados do som; não equivalem a
uma inspeção visual em vários dispositivos.

## Etapas anteriores confirmadas no Git

| Commit | Mudança registrada | Intenção |
| --- | --- | --- |
| 905dfc2 | Modelo de Experiência aplicado aos estudos | Padronizar as páginas em composição contínua |
| aefb85e | Vento e folhas estendidos à página de Experiência | Integrar o movimento ao conteúdo fora do quadro |
| 24f796c | Piloto com folha contínua, hover localizado e transição | Estabelecer a interação antes de replicá-la |

Essas entradas resumem os registros existentes. Datas e detalhes de testes não
foram reconstruídos sem evidência.

## Padrão para próximas mudanças

Antes de concluir uma alteração, acrescentar uma entrada com:

1. Pedido ou problema observado.
2. O que mudou e quais arquivos foram editados.
3. Como o código funciona e por que essa abordagem foi escolhida.
4. Testes realizados e limites da validação.
5. Commit, situação da publicação e qualquer ação pendente.

Nunca marcar como publicado apenas porque o arquivo foi salvo. Distinguir teste
local, envio ao GitHub, publicação na Cloudflare e conferência do domínio.

## Referências técnicas

- https://developers.cloudflare.com/pages/configuration/headers/
- https://developers.cloudflare.com/pages/configuration/debugging-pages/
- https://formsubmit.co/
- https://formsubmit.co/ajax-documentation

### Conferência após a publicação aa1d664

Os testes automatizados passaram. A leitura HTTP confirmou o identificador novo
no código publicado e a regra no Pages. Porém o JavaScript no domínio personalizado
continuou com max-age=14400; portanto a correção de cache ainda depende do painel.

No painel Cloudflare, selecionar pedrofm.com → Caching → Configuration →
Browser Cache TTL → Respect Existing Headers. Se houver Cache Rule específica
sobrescrevendo o TTL do navegador, configurá-la para respeitar a origem também.
Não foi realizada alteração no painel por falta de acesso autenticado.

Referência: https://developers.cloudflare.com/cache/how-to/edge-browser-cache-ttl/set-browser-ttl/

Após o ajuste, confirmar novamente o cabeçalho de /contact.js. O resultado esperado
é public, no-cache, max-age=0, must-revalidate, como já observado no Pages.

## 13/10/2026 — Contato nas capas e no Sobre mim; download do histórico

### Pedido

Disponibilizar o histórico por um endereço que funcione fora do computador,
incluir o formulário no perfil e oferecer contato antes de entrar nos estudos.

### O que mudou e como funciona

- render-conteudo.js reutiliza projectContact também no Sobre mim. Há exatamente
  um formulário por página e o campo de origem identifica o projeto ou perfil.
  O perfil ganhou ainda um atalho de contato logo após sua apresentação.
- index.html ganhou Entrar em contato na barra superior das capas.
- app.js atualiza o endereço desse atalho ao trocar de capa. A rota
  #projeto/ID/contato abre o conteúdo e calcula o deslocamento até o formulário,
  usando a posição do elemento em relação ao contêiner que realmente rola.
  requestAnimationFrame espera a montagem antes da medição. A seção recebe foco
  sem outro salto, permitindo continuar pelo teclado. Movimento reduzido troca
  a rolagem suave por deslocamento imediato. Conteúdo já aberto é reutilizado,
  preservando campos preenchidos ao usar o atalho dentro do próprio perfil.
- contact.css dá ao atalho altura mínima de 48px, borda, contraste e foco.
  No perfil, o formulário ocupa a largura disponível e empilha no celular.
- _headers acrescenta Content-Disposition: attachment ao histórico.
  O link público /HISTORICO-DE-MUDANCAS.md passa a solicitar download, enquanto
  codigo.html ainda permite ler o documento via fetch.
- O sufixo dos scripts/estilos foi atualizado para evitar cópias antigas enquanto
  a configuração de cache do domínio ainda não tiver sido confirmada.

### Decisões de UX

Reconhecimento em vez de memorização: o rótulo Entrar em contato é explícito.
A pessoa não precisa descobrir que o formulário só aparece após uma longa leitura.

Lei de Fitts: uma área de clique maior reduz a precisão necessária para atingir
o controle. Os 48px são uma decisão de implementação, não uma medida prescrita
pela lei. O alvo fica estável, sem flutuar durante o clique.

Consistência: mesma posição e nome ao mudar de projeto. O formulário permanece
ligado à capa escolhida, evitando uma mudança inesperada para outra página.

Esses princípios orientam o desenho; não demonstram aumento de conversão.
Uma avaliação visual e testes com visitantes ainda são necessários.

Referências:
- https://www.nngroup.com/articles/recognition-and-recall/
- https://www.nngroup.com/articles/fitts-law/

### Verificação

Teste automatizado verifica exatamente um formulário em cada projeto e no
Sobre mim. Testes de sucesso, erro de envio, interesses e som continuam válidos.
Não foi enviado e-mail real nem realizada validação visual em vários dispositivos.
O link de download e os arquivos publicados devem ser conferidos após o deploy.

## 13/10/2026 — Galeria contextual e revisão da rolagem

Pedido: tornar a exploração interna funcional e avaliar as tecnologias sugeridas.

render-conteudo.js agora deriva miniaturas dos blocos existentes e identifica
cada capítulo. project-gallery.js controla setas, teclado e o deslocamento ao
conteúdo escolhido, sem interceptar a roda vertical. experience.css apresenta
a galeria, mantém as imagens inteiras e reduz a abertura de 270svh para 220svh.
sequence.js e experience.js usam os limites responsivos do CSS e liberam as
malhas ao entrar em leitura simplificada.

Não houve migração de framework nem inclusão de biblioteca de animação.
A análise dos relacionamentos, alternativas e limitações está em
ANALISE-UX-E-TECNOLOGIAS.md, também disponível no leitor de código.

Testes automatizados cobrem renderização, destinos, contato e recursos da
experiência. Composição visual, FPS e usabilidade com visitantes seguem pendentes.

## 13/10/2026 — Hierarquia dos controles nas capas

Problema: navegação, contato e leitura tinham aparência e destaque semelhantes.

hierarchy.css, carregado após os estilos existentes, separa três níveis:
Saiba mais com fundo roxo #563393 e texto branco; contato com contorno e fundo
claro; Ver todos como texto sublinhado. O título principal e a imagem continuam
dominantes. Categoria, selo provisório e contador têm menor escala tipográfica.

Anterior/próximo viraram chevrons laterais com nomes acessíveis, área de 48x56px
e foco de teclado. O controle de som ficou visualmente menor, preservando sua
área de toque de 44px e o estado textual.

hierarchy.js mostra uma dica junto ao cursor sobre a capa ou título. A dica é
decorativa, não intercepta cliques e não substitui Saiba mais em dispositivos
de toque. A instrução dupla no rodapé foi removida. Uma indicação vertical
lateral apresenta uma breve onda a cada mudança de capa, respeitando movimento
reduzido. A dica é ocultada ao rolar, sair da capa ou trocar de rota.

Decisão: diferenciação por preenchimento, escala e posição, sem depender
exclusivamente de cores. Não foram inseridas fotos novas: as capas existentes
permanecem provisórias até o envio de imagens autorizadas.

Verificação: sintaxe JavaScript e estrutura dos controles; confirmação dos
arquivos após publicação. Não houve validação visual em navegador nesta execução.

## 13/10/2026 — Galeria flutuante conduzida pela página

Correção da interpretação anterior: as miniaturas com setas foram substituídas
por um percurso horizontal ligado ao scroll vertical. Não existe repetição infinita.

- A seção usa uma área sticky cuja duração depende da largura real das peças.
- project-gallery.js mede a extensão lateral e converte a posição da página
  em um progresso entre zero e um. Rolar para cima percorre o mesmo caminho ao
  contrário. Não há temporizador de avanço, captura de wheel nem snap obrigatório.
- As peças alternam largura e deslocamento vertical; crescem de 82% a 100% de
  sua dimensão-base quando passam pelo centro e oscilam com o progresso.
- Dimensões e proporções originais são preservadas com object-fit: contain.
  Os materiais provisórios atuais têm proporções semelhantes; a estrutura aceita
  imagens verticais, quadradas e horizontais quando forem cadastradas.
- Barra e setas removidas. Espaços amplos limitam as peças visíveis por vez.
- Ao fim, uma mensagem introduz a continuação vertical. “Continuar leitura”
  permite pular a sequência sem precisar percorrer todas as imagens.
- Clique na imagem abre uma ampliação limitada a 1,4 vezes o tamanho exibido
  e à área disponível da tela, sem ocupar a tela toda. Fechar, Escape e clique
  externo permitem retornar. Também vale para imagens maiores no corpo do estudo.
- O trackpad usa rolagem vertical nativa com dois dedos, preservando inércia.
  Gestos exclusivamente horizontais não são convertidos em rolagem vertical.
- Movimento reduzido ou tela muito baixa: composição estática com todas as peças,
  sem fixação de scroll. Teclado traz cada peça focada para a região visível.
- RAF só é agendado por eventos; listeners e observador são removidos na troca
  de rota. Nenhum WebGL adicional foi criado para a galeria.

Validação: sintaxe, renderização dos sete estudos, formatos variados e testes
existentes de experiência, sequência e contato. A sensibilidade real de trackpad,
toque, zoom e composição visual ainda precisa de validação em dispositivos.
Esta entrada substitui o comportamento da galeria descrito na entrada anterior.

## 14/10/2026 — Entrada das capas e assinatura da marca

- Problema: a grade mudava de opacidade zero para um no primeiro movimento. Deslocamentos fixos podiam deixar cards dentro da tela antes de entrar.
- zoom.js agora calcula a distância de entrada pela posição e dimensão real de cada card. Cada um parte de uma das bordas, com margem externa, e chega ao destino por uma curva progressiva ligada à rolagem. A opacidade cresce junto; a expansão posterior da primeira capa continua funcionando.
- brand-intro.js e brand-intro.css mostram a assinatura Pedro.fm com uma onda desenhada em SVG por 300 ms antes da home. Não aparecem nos links diretos de projetos. A abertura não captura cliques e é omitida com movimento reduzido.
- loading.js permanece responsável pela espera real por arquivos. A assinatura não informa progresso nem promete que tudo foi carregado em 300 ms.
- index.html inclui os novos arquivos e atualiza suas versões. codigo.html permite ler e baixar os arquivos da abertura.

### Psicologia e UX: justificativas e limites

O Limiar de Doherty orienta respostas rápidas (referência de 400 ms); não exige uma tela de espera de 280–300 ms. Aqui 300 ms é uma escolha de direção de movimento. A abertura é breve para não transformar a identidade em obstáculo. Referência: https://lawsofux.com/doherty-threshold/

Os limites de resposta de Nielsen distinguem reação percebida como imediata, continuidade de pensamento e espera prolongada. Por isso, a resposta ao scroll começa no próximo frame; não aguarda o fim de um temporizador. A indicação de carregamento real é independente da assinatura. Referência: https://www.nngroup.com/articles/response-times-3-important-limits/

A entrada espacial mantém uma trajetória entre origem e destino, em vez de fazer objetos aparecerem instantaneamente. Esta é uma decisão de design para dar orientação; não é prova de melhora de conversão ou resultado de teste com usuários.

### Verificação

Verificação de sintaxe, testes de comportamento da abertura e regressões existentes. Não houve inspeção visual em navegador nesta atualização: suavidade percebida e composição em dispositivos reais ainda precisam de avaliação visual.

## 14/10/2026 — Revisão da abertura e consistência da marca

O retorno de Pedro indicou que 300 ms parecia um erro visual. A abertura agora dura 1.100 ms: a assinatura entra ao longo de 600 ms, permanece reconhecível e a tela desaparece gradualmente nos últimos 352 ms. Esse tempo é uma decisão visual, não uma regra de UX. Links diretos e movimento reduzido continuam sem abertura.

brand.css centraliza a marca Pedro.fm: mesma grafia, família Arial/Helvetica, peso 900, espaçamento de -.075em e cor base #181818. Os tamanhos variam conforme a hierarquia. A home mantém sua interação de cor. Abertura, pop-up do formulário, carregamento global e página de código usam essa classe. No pop-up, a onda SVG substitui os círculos, mantendo a assinatura estável enquanto a onda comunica o envio. Estados de sucesso e erro continuam explícitos em texto.

Não há mudança no serviço de envio ou destinatário. Testes de abertura e formulário usam simulações, sem enviar mensagens reais. Não foi feita inspeção visual no navegador; a percepção de fluidez depende de avaliação em dispositivos reais.

## 14/10/2026 — Continuidade do zoom e da rolagem das capas

O zoom esperava a diferença chegar a 0,001, embora a capa já parecesse completa. A entrega à galeria passa a ocorrer nos últimos 3,5% da expansão, completando o quadro antes de trocar a rota. Uma indicação discreta aparece no trecho final para explicar a continuação lateral.

Em app.js, a chegada marcava o gesto como consumido e impunha 980 ms de bloqueio. Eventos contínuos renovavam o bloqueio até haver uma pausa de 180 ms, causando a sensação de travamento. Removemos esse bloqueio persistente. A galeria continua protegida por trackBusy durante a transição; eventos desse período são descartados sem acumular saltos. Ao terminar, novos deltas podem avançar, mesmo sem uma pausa no gesto. Mantidos limiar de 60 px, reversão e normalização de mouse/trackpad.

Testes simulados verificam chegada, rolagem contínua, bloqueio durante animação, reversão e zoom de navegador. Não houve validação visual de fluidez nem medição de FPS em dispositivos reais.

## 27/10/2026 — Conclusão automática da aproximação

zoom.js passa a concluir a expansão ao atingir 80% do trecho de aproximação da capa (valor 1,8 no percurso de 0 a 2). Os últimos 20% usam 420 ms, com desaceleração cúbica. Rolagem contrária cancela a conclusão e retoma a posição atual; sair da home cancela o ciclo. Movimento reduzido realiza a passagem sem essa animação adicional.

app.js distingue a cauda decrescente do gesto de chegada de uma nova intenção de avançar. A proteção é restrita à chegada: libera em pausa maior que 120 ms, impulso novo mais forte, direção contrária ou limite de 450 ms. É uma heurística para mouse e trackpad, a validar em dispositivos reais; não garante identificar todo hardware. Não há avanço automático dentro dos estudos.

## 18/11/2026 — Ritmo das capas e espaço do carrossel

- Problema relatado: capas rápidas demais e carrossel inadequado em computadores com janelas menores.
- `app.js`: limiar de troca passa de 60 para 140 unidades normalizadas, com contribuição limitada por evento. A cauda do gesto é filtrada nos dois sentidos por uma janela limitada; um novo impulso, pausa ou inversão libera a navegação. Cliques e teclado continuam disponíveis.
- `white.css`: transição de 980 ms para 1.250 ms, com aceleração mais gradual. O temporizador de segurança em `app.js` acompanha essa duração.
- `project-gallery.js`: calcula o orçamento de altura descontando a legenda e uma margem de segurança; limita flutuação e rotação para manter a peça visível. Centraliza a primeira e a última peça e mede a largura sem transformações. Recalcula ao redimensionar e carregar imagens.
- `experience.css`: largura limitada à janela; altura das imagens respeita o orçamento calculado; textos longos quebram linha. Até 560 px de altura, usa grade vertical sem trecho fixo lateral. Movimento reduzido continua com alternativa estática.
- `index.html` e `codigo.html`: nova versão dos recursos para evitar reaproveitar CSS/JS anterior em cache.
- Validação: testes automatizados de navegação, inércia, retorno, entrada pela home, contato e geração da galeria. Teste matemático de limites em 1440×900, 1280×720, 1024×600, 800×600 e 390×844. Validação visual real não concluída: navegador bloqueado pelo ambiente. Os testes de geometria não substituem conferir a composição no dispositivo.

## 18/11/2026 — A posição das capas acompanha o gesto

A versão anterior ainda trocava a capa inteira ao cruzar um limiar e retirava o carrossel de janelas de notebook mais baixas. Agora a pessoa controla a posição entre duas capas, inclusive ao parar e voltar. A galeria dos estudos tem um trilho finito mais espaçado, com saída para leitura vertical e percurso reversível. O texto, a imagem e a ampliação continuam no HTML.

Confira as fórmulas, os controles de ritmo e as responsabilidades de cada arquivo em [Como a rolagem funciona](LEIA-A-ROLAGEM.md). Validação: testes automatizados do repositório, gesto parcial em uma capa e galeria de Identidade no navegador. Em uma janela de 1024 × 540, a segunda imagem com legenda ficou dentro do palco, o foco voltou à primeira e o atalho levou à leitura seguinte.

## 18/11/2026 — Arrastar com o mouse no mapa, nas capas e na galeria

O arrasto de um dedo já existia nas capas. O desktop tratava a roda e o clique, mas não o gesto equivalente com o botão principal pressionado. Agora há distinção entre clicar e arrastar, inclusive sobre as imagens. O trackpad horizontal também controla o mapa inicial, e inverter a roda descarta o movimento de capa ainda pendente.

O ruído do p5.js 2.4.0 modula a onda existente ao mover o mouse. Só o módulo matemático é carregado, sob demanda; não há segundo canvas. O toque e a preferência de movimento reduzido não precisam baixar esse recurso.

Na prévia de desktop no Chrome, o arrasto revelou o mapa e deslocou a capa sem abrir o estudo. Na galeria de Identidade, um arrasto de aproximadamente 300 px deslocou o trilho em cerca de 299 px sem disparar o zoom. O clique seguinte abriu o diálogo. A documentação técnica está em LEIA-A-ROLAGEM.md.
