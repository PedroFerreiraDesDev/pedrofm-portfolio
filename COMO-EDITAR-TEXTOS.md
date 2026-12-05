# Como editar os textos do fichário sem mexer no layout

Todo o texto do site está no `index.html`. Cada página do fichário é um bloco
`<article class="pg" data-sec="NOME-DO-PROJETO"> … </article>`. Para achar um projeto,
procure (Ctrl+F) por `data-sec="mi-lud"`, `data-sec="seven-glow"` e assim por diante.

## A regra de ouro

Mude **só o texto entre as tags**. Não apague nem altere nada que esteja dentro de `< >`:
`class="…"`, `data-pin="…"`, `data-sec="…"`, `style="…"`, `<mark …>`, `<span class="k">`.

```html
<p class="hand">Uma doceria de Michelle e Ludmila. O nome junta as duas.</p>
                └────────────── pode trocar só isto ──────────────┘
```

## O que é cada peça de texto

| No código | O que aparece | Tamanho que cabe sem quebrar a página |
|---|---|---|
| `<h2>` | nome do projeto | até ~22 caracteres |
| `<p class="hand big">` | frase de abertura, roxa | até ~60 caracteres |
| `<dl class="ficha">` com `<dt>`/`<dd>` | ficha (Tipo, Onde…) | `dt` 1 palavra; `dd` até ~45 caracteres. Até 4 linhas |
| `<p class="lbl">` | rótulo pequeno ("Ponto de partida") | 1 a 3 palavras |
| `<p class="hand">` | parágrafo escrito à mão | até ~140 caracteres cada; no máximo 3 por página |
| `<div class="dd">` | um par "Pista / Escolha" | cada frase até ~110 caracteres; até 3 pares por página |
| `<figcaption>` | legenda da foto | até ~30 caracteres |
| `alt="…"` | descrição da imagem para leitores de tela e Google | uma frase simples do que se vê |
| `<span class="stg">` | selo de etapa | só: referência, esboço, teste, versão, peça final |

Se passar desses tamanhos, o texto não some, mas a página fica maior que a folha e, no celular,
rola por dentro dela. Prefira cortar a frase.

## Marca-texto e peças que entram com o texto

`<mark class="hl" …>palavra</mark>` pinta a palavra quando ela é escrita. Pode trocar a palavra de
dentro, mas mantenha o `<mark …>` e o `</mark>`.

Uma `Escolha` (o `<p class="hand dec">`) com `data-pin="m1"` faz entrar as fotos que têm o mesmo `data-pin="m1"`. Se trocar a
frase, mantenha o atributo.

## Textos que ficam no script (no fim do arquivo)

Alguns textos das interações estão em listas no `<script>`. Troque só o que estiver entre aspas simples:

- **Mi&Lud:** `const BOC=[['Desejo', …, '“Se não for pra me iludir, nem me dá um doce.”', …], …]`
  O 1º texto é o nome do botão e o texto longo é a frase que aparece embaixo da boca.
- **Seven Glow:** `const PIL=['saúde','autoestima', …]`, os sete pilares.
- **Uma viagem:** `const STG=[[185,'cena-1-onibus','O ônibus'], …]`. Mude só o 3º item de cada par.
- **Abas:** `const SECS=[[…,'Mi&Lud','#EF6C84',0,'Mi&Lud'], …]`. O 2º item é o nome da aba.

## Índice e capa

- A lista do índice está em `data-sec="indice"`: `<strong>` é o nome e `<small>` é o tipo e o ano.
- A frase da capa é a `<p class="hand big">` dentro de `data-sec="capa"`.

## Depois de editar

1. Abra o site no navegador para conferir (ou peça ao Claude para testar no computador e no celular).
2. Grave e envie: `git add index.html`, `git commit -m "Textos: …"` e `git push origin main`.
   A Cloudflare publica em 1 a 2 minutos.
3. Só os textos mudaram, então não precisa trocar o `?v=` das imagens.
