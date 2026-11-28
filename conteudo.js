/* Projetos editáveis. Consulte PADRAO-DOS-PROJETOS.md antes de duplicar. */
const portfolioData = {
  "projects": [
    {
      "id": "uma-viagem",
      "summary": "Instalação interativa: letras formam um ônibus, BH passa pela janela e o público vira texto.",
      "word": "UMA\nVIAGEM.",
      "title": "Uma viagem",
      "category": "INSTALAÇÃO INTERATIVA",
      "color": "#e8c872",
      "cover": "assets/onibus-capa.gif",
      "dark": true,
      "lens": "A cidade escrita no corpo",
      "provisional": false,
      "metadata": [
        {
          "label": "Natureza",
          "value": "Instalação audiovisual interativa"
        },
        {
          "label": "Ferramentas",
          "value": "TouchDesigner, MediaPipe e webcam"
        },
        {
          "label": "Ano e local",
          "value": "2026 · Belo Horizonte"
        }
      ],
      "lead": "Uma viagem de ônibus por Belo Horizonte contada só com letras. A imagem é feita de texto, reage à presença de quem se aproxima e termina escrevendo a pessoa dentro da cidade.",
      "sequenceTitle": [
        "A cidade",
        "mora em mim."
      ],
      "sections": [
        {
          "type": "pair",
          "title": "O ponto de partida.",
          "pending": false,
          "imageSide": "right",
          "paragraphs": [
            "O trajeto de ônibus é uma das formas mais comuns de ver Belo Horizonte: pela janela, em movimento, entre uma parada e outra.",
            "A instalação parte dessa experiência. Milhares de letras desenham o interior de um ônibus e, pela janela, a paisagem da cidade vai passando."
          ],
          "image": {
            "src": "assets/onibus-01-janela.gif",
            "alt": "Interior de um ônibus desenhado com letras luminosas sobre fundo preto, com a cidade e uma silhueta vistas pela janela",
            "caption": "01 / O ÔNIBUS E A JANELA · REGISTRO DA INSTALAÇÃO",
            "width": 640,
            "height": 360
          }
        },
        {
          "type": "video",
          "video": {
            "youtube": "Nzzh81aGCPQ",
            "alt": "Vídeo de 45 segundos da instalação Uma viagem, com som",
            "caption": "VÍDEO · 45 S COM SOM · A TRILHA MUDA CONFORME A DISTÂNCIA DO PÚBLICO",
            "width": 1280,
            "height": 720
          }
        },
        {
          "type": "pair",
          "title": "Por trás da forma.",
          "pending": false,
          "imageSide": "left",
          "paragraphs": [
            "Tudo é gerado em tempo real no TouchDesigner. Um motor tipográfico posiciona cada letra a partir de máscaras: o ônibus, a janela, o horizonte da cidade e o corpo de quem está na frente da tela.",
            "Uma webcam com MediaPipe recorta a silhueta do público e mede a distância pelo rosto. Quanto mais perto a pessoa chega, mais a cena sai do ônibus e entra na cidade."
          ],
          "image": {
            "src": "assets/onibus-02-transicao.gif",
            "alt": "Letras se espalham em partículas na passagem entre cenas, enquanto a silhueta de uma pessoa surge diante da cidade",
            "caption": "02 / TRANSIÇÃO ENTRE CENAS · LETRAS EM MOVIMENTO",
            "width": 640,
            "height": 360
          }
        },
        {
          "type": "text",
          "title": "A cidade mora em mim.",
          "pending": false,
          "paragraphs": [
            "No fim da viagem, o corpo do visitante passa a ser escrito com a frase “A CIDADE MORA EM MIM”. A pessoa deixa de olhar a cidade pela janela e passa a fazer parte dela."
          ]
        },
        {
          "type": "pair",
          "title": "Como a interação funciona.",
          "pending": false,
          "imageSide": "right",
          "paragraphs": [
            "Não há botão, toque ou instrução. A webcam acompanha o rosto de quem está diante da tela e a distância do corpo conduz a viagem, a imagem e o som ao mesmo tempo.",
            "Quando a pessoa se mexe, a frase acende exatamente onde houve movimento. Se ela recua, a viagem volta para dentro do ônibus."
          ],
          "image": {
            "src": "assets/onibus-06-interacao.gif",
            "alt": "Uma pessoa vista pela janela do ônibus se aproxima e, perto da tela, vira uma silhueta de letras diante da cidade",
            "caption": "03 / EXEMPLO DE INTERAÇÃO · A PESSOA SE APROXIMA E ENTRA NA CIDADE",
            "width": 560,
            "height": 315
          }
        },
        {
          "type": "text",
          "title": "Um exemplo: chegar perto.",
          "pending": false,
          "paragraphs": [
            "A webcam mede a distância da pessoa pelos olhos, com o MediaPipe. Essa distância conduz a viagem: ela começa a 2 metros da tela e termina a 1 metro.",
            "A 2 metros, a pessoa vê o interior do ônibus feito de letras e ouve “Tambolelê” inteira, com as vozes.",
            "Nos primeiros passos, a imagem vai para a janela e a cidade toma a tela. “Tambolelê” fica mais baixa e distante, com eco.",
            "Perto da metade do caminho, entra o baixo da BaianaSystem e a silhueta da pessoa aparece diante da cidade. A bateria, que de longe soa com eco, fica seca e próxima.",
            "Perto de 1 metro, “Tambolelê” some, entra a voz da BaianaSystem e o corpo passa a ser escrito com a frase “A CIDADE MORA EM MIM”. Se a pessoa recua, a viagem volta."
          ]
        },
        {
          "type": "text",
          "title": "Por que essa trilha.",
          "pending": false,
          "paragraphs": [
            "O som conta a mesma viagem que a imagem. “Tambolelê”, de Carijós com Paraná, acompanha quem ainda está longe, dentro do ônibus. BaianaSystem chega com a cidade: mais urbana, coletiva, de rua.",
            "A passagem de uma para a outra não é uma edição fixa. Quem mistura é o público, com o próprio corpo, como se a distância fosse o controle de um DJ. As letras também respondem aos graves, médios e agudos da música, então som e tipografia se movem juntos."
          ]
        },
        {
          "type": "text",
          "title": "Por que a distância.",
          "pending": false,
          "paragraphs": [
            "A interação usa só o gesto de se aproximar, sem botão, toque ou instrução. É o mesmo gesto de chegar perto da janela do ônibus para ver a cidade: quanto mais perto, mais a pessoa entra na paisagem, até ser escrita por ela."
          ]
        },
        {
          "type": "image",
          "image": {
            "src": "assets/onibus-04-corpo-frase.gif",
            "alt": "Corpo de uma pessoa preenchido por letras, com a frase A CIDADE MORA EM MIM aparecendo em destaque dourado",
            "caption": "04 / O CORPO ESCRITO · A CIDADE MORA EM MIM",
            "width": 640,
            "height": 360
          }
        },
        {
          "type": "pair",
          "title": "De perto, a frase.",
          "pending": false,
          "imageSide": "left",
          "paragraphs": [
            "O destaque não é uma camada por cima da imagem. A frase acende nas próprias letras que formam o corpo, no mesmo tamanho e no mesmo alinhamento da grade.",
            "Ela nasce onde a pessoa se mexe e percorre o corpo na horizontal, na vertical ou em diagonal, enquanto o resto do texto escurece um pouco."
          ],
          "image": {
            "src": "assets/onibus-05-detalhe-frase.gif",
            "alt": "Detalhe do peito de uma silhueta escrita com letras coloridas, onde as palavras A CIDADE MORA acendem em branco",
            "caption": "05 / DETALHE · O DESTAQUE DENTRO DA GRADE",
            "width": 400,
            "height": 500
          }
        },
        {
          "type": "text",
          "title": "Créditos.",
          "pending": false,
          "paragraphs": [
            "Concepção, design e programação: Pedro.fm.",
            "Trilha: “Tambolelê”, Carijós com Paraná; BaianaSystem."
          ]
        }
      ]
    },
    {
      "id": "identidade",
      "summary": "Projeto de identidade — conteúdo em preparação.",
      "word": "IDENTI\nDADE.",
      "title": "Espaço para projeto de identidade",
      "category": "BRANDING",
      "color": "#e5ff54",
      "lens": "Da ideia ao sistema",
      "provisional": true,
      "metadata": [
        {
          "label": "Natureza",
          "value": "A confirmar"
        },
        {
          "label": "Participação de Pedro",
          "value": "A documentar"
        },
        {
          "label": "Ano e equipe",
          "value": "A confirmar"
        }
      ],
      "sections": [
        {
          "type": "pair",
          "title": "O ponto de partida.",
          "pending": true,
          "paragraphs": [
            "Apresentar a marca, seu público e a necessidade que motivou o trabalho de identidade.",
            "Documentar o contexto, os objetivos e as restrições com informações verificáveis."
          ],
          "imageSide": "right",
          "image": {
            "src": "assets/estudo-identidade-1.svg",
            "alt": "Composição provisória reservada para uma imagem autorizada do projeto",
            "caption": "01 / RESULTADO VISUAL · COMPOSIÇÃO PROVISÓRIA · IMAGEM DO TRABALHO PENDENTE",
            "width": 720,
            "height": 900
          }
        },
        {
          "type": "pair",
          "title": "Por trás da forma.",
          "pending": true,
          "paragraphs": [
            "Relacionar as escolhas de tipografia, cor e construção gráfica ao posicionamento pretendido.",
            "Inserir registros de processo que permitam relacionar o raciocínio à solução visual."
          ],
          "imageSide": "left",
          "image": {
            "src": "assets/estudo-identidade-2.svg",
            "alt": "Composição provisória reservada para um registro autorizado do processo",
            "caption": "02 / REGISTRO DO PROCESSO · COMPOSIÇÃO PROVISÓRIA · IMAGEM DO TRABALHO PENDENTE",
            "width": 720,
            "height": 900
          }
        },
        {
          "type": "text",
          "title": "Reconhecer antes de explicar.",
          "pending": true,
          "paragraphs": [
            "Esta pausa receberá a ideia central do projeto, explicada em poucas frases e ligada ao desafio apresentado.",
            "A intenção é revelar uma escolha concreta, acompanhada da evidência que a sustenta."
          ]
        },
        {
          "type": "pair",
          "title": "Uma identidade que se conecta.",
          "pending": true,
          "paragraphs": [
            "Relacionar as escolhas de tipografia, cor e construção gráfica ao posicionamento pretendido.",
            "Mostrar a relação entre os elementos do sistema e o uso previsto para cada um."
          ],
          "imageSide": "right",
          "image": {
            "src": "assets/identidade-estudo-3.svg",
            "alt": "Composição abstrata provisória para branding, sem representar um trabalho realizado",
            "caption": "03 / MATERIAL PROVISÓRIO — IMAGEM REAL A INSERIR",
            "width": 900,
            "height": 1100
          }
        },
        {
          "type": "image",
          "image": {
            "src": "assets/identidade-estudo-4.svg",
            "alt": "Composição abstrata provisória para branding, sem representar um trabalho realizado",
            "caption": "04 / MATERIAL PROVISÓRIO — IMAGEM REAL A INSERIR",
            "width": 1200,
            "height": 800
          }
        },
        {
          "type": "pair",
          "title": "O detalhe também identifica.",
          "pending": true,
          "paragraphs": [
            "Apresentar aplicações autorizadas da identidade em diferentes pontos de contato.",
            "Aproximar um detalhe que ajude a compreender uma decisão importante do trabalho."
          ],
          "imageSide": "left",
          "image": {
            "src": "assets/identidade-estudo-5.svg",
            "alt": "Composição abstrata provisória para branding, sem representar um trabalho realizado",
            "caption": "05 / MATERIAL PROVISÓRIO — IMAGEM REAL A INSERIR",
            "width": 900,
            "height": 1100
          }
        },
        {
          "type": "text",
          "title": "Resultado e aprendizado.",
          "pending": true,
          "paragraphs": [
            "Apresentar resultados comprovados e aprendizados. Quando não houver métricas disponíveis, registrar observações documentadas, sem inventar desempenho."
          ]
        },
        {
          "type": "text",
          "title": "Autoria e créditos.",
          "pending": true,
          "paragraphs": [
            "Confirmar o papel de Pedro, a equipe, os colaboradores e as autorizações dos materiais apresentados."
          ]
        }
      ],
      "sequenceTitle": [
        "Uma ideia,",
        "muitas formas."
      ],
      "lead": "Estudo em preparação. Apresentar a marca, seu público e a necessidade que motivou o trabalho de identidade. Os materiais abaixo são composições provisórias e serão substituídos por registros reais e autorizados."
    },
    {
      "id": "direcao",
      "summary": "Direção criativa — conteúdo em preparação.",
      "word": "DIRE\nÇÃO.",
      "title": "Espaço para projeto de direção",
      "category": "DIREÇÃO CRIATIVA",
      "color": "#c6b8ed",
      "lens": "A escolha de uma linguagem",
      "provisional": true,
      "metadata": [
        {
          "label": "Natureza",
          "value": "A confirmar"
        },
        {
          "label": "Participação de Pedro",
          "value": "A documentar"
        },
        {
          "label": "Ano e equipe",
          "value": "A confirmar"
        }
      ],
      "sections": [
        {
          "type": "pair",
          "title": "O ponto de partida.",
          "pending": true,
          "paragraphs": [
            "Explicar o objetivo da produção, a mensagem e a responsabilidade de Pedro na direção criativa.",
            "Documentar o contexto, os objetivos e as restrições com informações verificáveis."
          ],
          "imageSide": "right",
          "image": {
            "src": "assets/estudo-direcao-1.svg",
            "alt": "Composição provisória reservada para uma imagem autorizada do projeto",
            "caption": "01 / RESULTADO VISUAL · COMPOSIÇÃO PROVISÓRIA · IMAGEM DO TRABALHO PENDENTE",
            "width": 720,
            "height": 900
          }
        },
        {
          "type": "pair",
          "title": "Por trás da forma.",
          "pending": true,
          "paragraphs": [
            "Mostrar referências, alternativas de linguagem e decisões de composição, luz ou narrativa.",
            "Inserir registros de processo que permitam relacionar o raciocínio à solução visual."
          ],
          "imageSide": "left",
          "image": {
            "src": "assets/estudo-direcao-2.svg",
            "alt": "Composição provisória reservada para um registro autorizado do processo",
            "caption": "02 / REGISTRO DO PROCESSO · COMPOSIÇÃO PROVISÓRIA · IMAGEM DO TRABALHO PENDENTE",
            "width": 720,
            "height": 900
          }
        },
        {
          "type": "text",
          "title": "A intenção conduz a imagem.",
          "pending": true,
          "paragraphs": [
            "Esta pausa receberá a ideia central do projeto, explicada em poucas frases e ligada ao desafio apresentado.",
            "A intenção é revelar uma escolha concreta, acompanhada da evidência que a sustenta."
          ]
        },
        {
          "type": "pair",
          "title": "Uma direção compartilhada.",
          "pending": true,
          "paragraphs": [
            "Mostrar referências, alternativas de linguagem e decisões de composição, luz ou narrativa.",
            "Mostrar a relação entre os elementos do sistema e o uso previsto para cada um."
          ],
          "imageSide": "right",
          "image": {
            "src": "assets/direcao-estudo-3.svg",
            "alt": "Composição abstrata provisória para direção criativa, sem representar um trabalho realizado",
            "caption": "03 / MATERIAL PROVISÓRIO — IMAGEM REAL A INSERIR",
            "width": 900,
            "height": 1100
          }
        },
        {
          "type": "image",
          "image": {
            "src": "assets/direcao-estudo-4.svg",
            "alt": "Composição abstrata provisória para direção criativa, sem representar um trabalho realizado",
            "caption": "04 / MATERIAL PROVISÓRIO — IMAGEM REAL A INSERIR",
            "width": 1200,
            "height": 800
          }
        },
        {
          "type": "pair",
          "title": "Dentro de cada enquadramento.",
          "pending": true,
          "paragraphs": [
            "Apresentar peças finais e bastidores autorizados, identificando a contribuição da equipe.",
            "Aproximar um detalhe que ajude a compreender uma decisão importante do trabalho."
          ],
          "imageSide": "left",
          "image": {
            "src": "assets/direcao-estudo-5.svg",
            "alt": "Composição abstrata provisória para direção criativa, sem representar um trabalho realizado",
            "caption": "05 / MATERIAL PROVISÓRIO — IMAGEM REAL A INSERIR",
            "width": 900,
            "height": 1100
          }
        },
        {
          "type": "text",
          "title": "Resultado e aprendizado.",
          "pending": true,
          "paragraphs": [
            "Apresentar resultados comprovados e aprendizados. Quando não houver métricas disponíveis, registrar observações documentadas, sem inventar desempenho."
          ]
        },
        {
          "type": "text",
          "title": "Autoria e créditos.",
          "pending": true,
          "paragraphs": [
            "Confirmar o papel de Pedro, a equipe, os colaboradores e as autorizações dos materiais apresentados."
          ]
        }
      ],
      "sequenceTitle": [
        "Uma visão,",
        "muitas escolhas."
      ],
      "lead": "Estudo em preparação. Explicar o objetivo da produção, a mensagem e a responsabilidade de Pedro na direção criativa. Os materiais abaixo são composições provisórias e serão substituídos por registros reais e autorizados."
    },
    {
      "id": "editorial",
      "summary": "Projeto editorial — conteúdo em preparação.",
      "word": "NARRA\nTIVA.",
      "title": "Espaço para projeto editorial",
      "category": "DESIGN EDITORIAL",
      "color": "#ef795b",
      "lens": "Ritmo, leitura e hierarquia",
      "provisional": true,
      "metadata": [
        {
          "label": "Natureza",
          "value": "A confirmar"
        },
        {
          "label": "Participação de Pedro",
          "value": "A documentar"
        },
        {
          "label": "Ano e equipe",
          "value": "A confirmar"
        }
      ],
      "sections": [
        {
          "type": "pair",
          "title": "O ponto de partida.",
          "pending": true,
          "paragraphs": [
            "Apresentar a publicação, o público leitor, o conteúdo e as restrições de formato.",
            "Documentar o contexto, os objetivos e as restrições com informações verificáveis."
          ],
          "imageSide": "right",
          "image": {
            "src": "assets/estudo-editorial-1.svg",
            "alt": "Composição provisória reservada para uma imagem autorizada do projeto",
            "caption": "01 / RESULTADO VISUAL · COMPOSIÇÃO PROVISÓRIA · IMAGEM DO TRABALHO PENDENTE",
            "width": 720,
            "height": 900
          }
        },
        {
          "type": "pair",
          "title": "Por trás da forma.",
          "pending": true,
          "paragraphs": [
            "Explicar como tipografia, hierarquia, grid e sequência de páginas orientam a leitura.",
            "Inserir registros de processo que permitam relacionar o raciocínio à solução visual."
          ],
          "imageSide": "left",
          "image": {
            "src": "assets/estudo-editorial-2.svg",
            "alt": "Composição provisória reservada para um registro autorizado do processo",
            "caption": "02 / REGISTRO DO PROCESSO · COMPOSIÇÃO PROVISÓRIA · IMAGEM DO TRABALHO PENDENTE",
            "width": 720,
            "height": 900
          }
        },
        {
          "type": "text",
          "title": "A leitura também tem ritmo.",
          "pending": true,
          "paragraphs": [
            "Esta pausa receberá a ideia central do projeto, explicada em poucas frases e ligada ao desafio apresentado.",
            "A intenção é revelar uma escolha concreta, acompanhada da evidência que a sustenta."
          ]
        },
        {
          "type": "pair",
          "title": "Um sistema para a leitura.",
          "pending": true,
          "paragraphs": [
            "Explicar como tipografia, hierarquia, grid e sequência de páginas orientam a leitura.",
            "Mostrar a relação entre os elementos do sistema e o uso previsto para cada um."
          ],
          "imageSide": "right",
          "image": {
            "src": "assets/editorial-estudo-3.svg",
            "alt": "Composição abstrata provisória para design editorial, sem representar um trabalho realizado",
            "caption": "03 / MATERIAL PROVISÓRIO — IMAGEM REAL A INSERIR",
            "width": 900,
            "height": 1100
          }
        },
        {
          "type": "image",
          "image": {
            "src": "assets/editorial-estudo-4.svg",
            "alt": "Composição abstrata provisória para design editorial, sem representar um trabalho realizado",
            "caption": "04 / MATERIAL PROVISÓRIO — IMAGEM REAL A INSERIR",
            "width": 1200,
            "height": 800
          }
        },
        {
          "type": "pair",
          "title": "Aproximar para compreender.",
          "pending": true,
          "paragraphs": [
            "Apresentar capa, aberturas e páginas em sequência, preservando a legibilidade.",
            "Aproximar um detalhe que ajude a compreender uma decisão importante do trabalho."
          ],
          "imageSide": "left",
          "image": {
            "src": "assets/editorial-estudo-5.svg",
            "alt": "Composição abstrata provisória para design editorial, sem representar um trabalho realizado",
            "caption": "05 / MATERIAL PROVISÓRIO — IMAGEM REAL A INSERIR",
            "width": 900,
            "height": 1100
          }
        },
        {
          "type": "text",
          "title": "Resultado e aprendizado.",
          "pending": true,
          "paragraphs": [
            "Apresentar resultados comprovados e aprendizados. Quando não houver métricas disponíveis, registrar observações documentadas, sem inventar desempenho."
          ]
        },
        {
          "type": "text",
          "title": "Autoria e créditos.",
          "pending": true,
          "paragraphs": [
            "Confirmar o papel de Pedro, a equipe, os colaboradores e as autorizações dos materiais apresentados."
          ]
        }
      ],
      "sequenceTitle": [
        "Entre páginas,",
        "uma narrativa."
      ],
      "lead": "Estudo em preparação. Apresentar a publicação, o público leitor, o conteúdo e as restrições de formato. Os materiais abaixo são composições provisórias e serão substituídos por registros reais e autorizados."
    },
    {
      "id": "experiencia",
      "summary": "Design de experiência — conteúdo em preparação.",
      "word": "EXPERI\nÊNCIA.",
      "title": "Espaço para projeto de experiência",
      "category": "DESIGN",
      "color": "#c9dbe3",
      "lens": "Forma, uso e intenção",
      "provisional": true,
      "metadata": [
        {
          "label": "Natureza",
          "value": "A confirmar"
        },
        {
          "label": "Participação de Pedro",
          "value": "A documentar"
        },
        {
          "label": "Ano e equipe",
          "value": "A confirmar"
        }
      ],
      "sections": [
        {
          "type": "pair",
          "title": "O ponto de partida.",
          "pending": true,
          "paragraphs": [
            "Toda experiência começa com uma pergunta. Neste espaço, vamos apresentar o contexto, as pessoas envolvidas e o problema que orientou o projeto.",
            "O conteúdo definitivo deve mostrar quais necessidades foram identificadas e quais restrições influenciaram as primeiras decisões."
          ],
          "imageSide": "right",
          "image": {
            "src": "assets/estudo-experiencia-1.svg",
            "alt": "Composição provisória reservada para uma imagem autorizada do projeto",
            "caption": "01 / RESULTADO VISUAL · COMPOSIÇÃO PROVISÓRIA · IMAGEM DO TRABALHO PENDENTE",
            "width": 720,
            "height": 900
          }
        },
        {
          "type": "pair",
          "title": "Por trás da forma.",
          "pending": true,
          "paragraphs": [
            "Aqui entram as alternativas consideradas: esboços, referências, tentativas e caminhos que foram deixados para trás.",
            "Os registros reais ajudarão a explicar por que uma direção foi escolhida e como ela responde ao desafio inicial."
          ],
          "imageSide": "left",
          "image": {
            "src": "assets/estudo-experiencia-2.svg",
            "alt": "Composição provisória reservada para um registro autorizado do processo",
            "caption": "02 / REGISTRO DO PROCESSO · COMPOSIÇÃO PROVISÓRIA · IMAGEM DO TRABALHO PENDENTE",
            "width": 720,
            "height": 900
          }
        },
        {
          "type": "text",
          "title": "Uma decisão muda o conjunto.",
          "pending": true,
          "paragraphs": [
            "O processo será apresentado como uma sequência de relações: o que mudou, por que mudou e o que essa mudança tornou possível.",
            "Este trecho receberá uma decisão central do projeto, acompanhada de uma evidência visual e de uma explicação direta."
          ]
        },
        {
          "type": "pair",
          "title": "Um sistema que se conecta.",
          "pending": true,
          "imageSide": "right",
          "paragraphs": [
            "Tipografia, cor, imagem e movimento precisam compartilhar uma intenção. Aqui será explicado como esses elementos se relacionam no sistema desenvolvido.",
            "As composições desta página são estudos visuais provisórios. Serão substituídas por aplicações autorizadas, com legendas que expliquem as escolhas."
          ],
          "image": {
            "src": "assets/experiencia-sistema.svg",
            "alt": "Estudo gráfico abstrato provisório, não representa um trabalho concluído",
            "caption": "03 / RELAÇÕES VISUAIS / MATERIAL PROVISÓRIO",
            "width": 1200,
            "height": 900
          }
        },
        {
          "type": "image",
          "image": {
            "src": "assets/experiencia-aplicacao.svg",
            "alt": "Estudo gráfico abstrato provisório, não representa um trabalho concluído",
            "caption": "04 / APLICAÇÃO / MATERIAL PROVISÓRIO",
            "width": 1200,
            "height": 900
          }
        },
        {
          "type": "pair",
          "title": "De perto, outras escolhas.",
          "pending": true,
          "imageSide": "left",
          "paragraphs": [
            "Uma imagem geral apresenta o resultado. Um detalhe pode revelar proporção, ritmo, material ou comportamento que passaria despercebido.",
            "Este espaço será usado para aproximar uma parte importante do trabalho e relacioná-la ao objetivo do projeto."
          ],
          "image": {
            "src": "assets/experiencia-detalhe.svg",
            "alt": "Estudo gráfico abstrato provisório, não representa um trabalho concluído",
            "caption": "05 / DETALHE / MATERIAL PROVISÓRIO",
            "width": 1200,
            "height": 900
          }
        },
        {
          "type": "text",
          "title": "Resultado e aprendizado.",
          "pending": true,
          "paragraphs": [
            "Incluir aplicações reais, evidências e aprendizados. Não serão inventados resultados comerciais."
          ]
        },
        {
          "type": "text",
          "title": "Créditos.",
          "pending": true,
          "paragraphs": [
            "Confirmar autoria, equipe, fontes e autorização de exposição."
          ]
        }
      ],
      "lead": "Um espaço para revelar o resultado e as escolhas que o tornaram possível. Este estudo está em preparação: imagens, contexto e evidências serão substituídos pelos materiais reais do projeto.",
      "sequenceTitle": [
        "O invisível",
        "move a forma."
      ]
    },
    {
      "id": "social-identidade",
      "word": "SOCIAL\nMARCA.",
      "title": "Identidade para redes sociais",
      "category": "REDES SOCIAIS",
      "summary": "Sistema visual para os canais digitais — projeto a selecionar.",
      "color": "#e5ff54",
      "lens": "Da identidade ao sistema de conteúdo",
      "provisional": true,
      "metadata": [
        {
          "label": "Projeto e cliente",
          "value": "A confirmar"
        },
        {
          "label": "Participação de Pedro",
          "value": "A documentar"
        },
        {
          "label": "Ano e equipe",
          "value": "A confirmar"
        }
      ],
      "lead": "Estudo em preparação. Identificar a marca, o público e os canais envolvidos no projeto de identidade para redes sociais. Os materiais abaixo são composições provisórias e serão substituídos por registros reais e autorizados.",
      "sections": [
        {
          "type": "pair",
          "title": "O ponto de partida.",
          "pending": true,
          "paragraphs": [
            "Identificar a marca, o público e os canais envolvidos no projeto de identidade para redes sociais.",
            "Documentar o contexto, os objetivos e as restrições com informações verificáveis."
          ],
          "imageSide": "right",
          "image": {
            "src": "assets/social-identidade-estudo-1.svg",
            "alt": "Composição abstrata provisória para redes sociais, sem representar um trabalho realizado",
            "caption": "01 / MATERIAL PROVISÓRIO — IMAGEM REAL A INSERIR",
            "width": 900,
            "height": 1100
          }
        },
        {
          "type": "pair",
          "title": "Por trás da forma.",
          "pending": true,
          "paragraphs": [
            "Mostrar como o sistema adapta tipografia, imagem e hierarquia aos diferentes formatos.",
            "Inserir registros de processo que permitam relacionar o raciocínio à solução visual."
          ],
          "imageSide": "left",
          "image": {
            "src": "assets/social-identidade-estudo-2.svg",
            "alt": "Composição abstrata provisória para redes sociais, sem representar um trabalho realizado",
            "caption": "02 / MATERIAL PROVISÓRIO — IMAGEM REAL A INSERIR",
            "width": 900,
            "height": 1100
          }
        },
        {
          "type": "text",
          "title": "Consistência em movimento.",
          "pending": true,
          "paragraphs": [
            "Esta pausa receberá a ideia central do projeto, explicada em poucas frases e ligada ao desafio apresentado.",
            "A intenção é revelar uma escolha concreta, acompanhada da evidência que a sustenta."
          ]
        },
        {
          "type": "pair",
          "title": "Um sistema para os canais.",
          "pending": true,
          "paragraphs": [
            "Mostrar como o sistema adapta tipografia, imagem e hierarquia aos diferentes formatos.",
            "Mostrar a relação entre os elementos do sistema e o uso previsto para cada um."
          ],
          "imageSide": "right",
          "image": {
            "src": "assets/social-identidade-estudo-3.svg",
            "alt": "Composição abstrata provisória para redes sociais, sem representar um trabalho realizado",
            "caption": "03 / MATERIAL PROVISÓRIO — IMAGEM REAL A INSERIR",
            "width": 900,
            "height": 1100
          }
        },
        {
          "type": "image",
          "image": {
            "src": "assets/social-identidade-estudo-4.svg",
            "alt": "Composição abstrata provisória para redes sociais, sem representar um trabalho realizado",
            "caption": "04 / MATERIAL PROVISÓRIO — IMAGEM REAL A INSERIR",
            "width": 1200,
            "height": 800
          }
        },
        {
          "type": "pair",
          "title": "O formato muda a leitura.",
          "pending": true,
          "paragraphs": [
            "Apresentar um conjunto real de peças, com formatos e funções editoriais identificados.",
            "Aproximar um detalhe que ajude a compreender uma decisão importante do trabalho."
          ],
          "imageSide": "left",
          "image": {
            "src": "assets/social-identidade-estudo-5.svg",
            "alt": "Composição abstrata provisória para redes sociais, sem representar um trabalho realizado",
            "caption": "05 / MATERIAL PROVISÓRIO — IMAGEM REAL A INSERIR",
            "width": 900,
            "height": 1100
          }
        },
        {
          "type": "text",
          "title": "Resultado e aprendizado.",
          "pending": true,
          "paragraphs": [
            "Apresentar resultados comprovados e aprendizados. Quando não houver métricas disponíveis, registrar observações documentadas, sem inventar desempenho."
          ]
        },
        {
          "type": "text",
          "title": "Autoria e créditos.",
          "pending": true,
          "paragraphs": [
            "Confirmar o papel de Pedro, a equipe, os colaboradores e as autorizações dos materiais apresentados."
          ]
        }
      ],
      "sequenceTitle": [
        "Uma marca,",
        "muitas conversas."
      ]
    },
    {
      "id": "social-campanha",
      "word": "SOCIAL\nCONTEÚDO.",
      "title": "Campanha e conteúdo para redes sociais",
      "category": "REDES SOCIAIS",
      "summary": "Estratégia, narrativa e desdobramentos — projeto a selecionar.",
      "color": "#d9c5ef",
      "lens": "Do objetivo à narrativa",
      "provisional": true,
      "metadata": [
        {
          "label": "Projeto e cliente",
          "value": "A confirmar"
        },
        {
          "label": "Participação de Pedro",
          "value": "A documentar"
        },
        {
          "label": "Ano e equipe",
          "value": "A confirmar"
        }
      ],
      "lead": "Estudo em preparação. Apresentar o objetivo da campanha, o público, o período e a participação de Pedro. Os materiais abaixo são composições provisórias e serão substituídos por registros reais e autorizados.",
      "sections": [
        {
          "type": "pair",
          "title": "O ponto de partida.",
          "pending": true,
          "paragraphs": [
            "Apresentar o objetivo da campanha, o público, o período e a participação de Pedro.",
            "Documentar o contexto, os objetivos e as restrições com informações verificáveis."
          ],
          "imageSide": "right",
          "image": {
            "src": "assets/social-campanha-estudo-1.svg",
            "alt": "Composição abstrata provisória para redes sociais, sem representar um trabalho realizado",
            "caption": "01 / MATERIAL PROVISÓRIO — IMAGEM REAL A INSERIR",
            "width": 900,
            "height": 1100
          }
        },
        {
          "type": "pair",
          "title": "Por trás da forma.",
          "pending": true,
          "paragraphs": [
            "Explicar a ideia central, o encadeamento das mensagens e a função de cada peça.",
            "Inserir registros de processo que permitam relacionar o raciocínio à solução visual."
          ],
          "imageSide": "left",
          "image": {
            "src": "assets/social-campanha-estudo-2.svg",
            "alt": "Composição abstrata provisória para redes sociais, sem representar um trabalho realizado",
            "caption": "02 / MATERIAL PROVISÓRIO — IMAGEM REAL A INSERIR",
            "width": 900,
            "height": 1100
          }
        },
        {
          "type": "text",
          "title": "Cada peça abre uma conversa.",
          "pending": true,
          "paragraphs": [
            "Esta pausa receberá a ideia central do projeto, explicada em poucas frases e ligada ao desafio apresentado.",
            "A intenção é revelar uma escolha concreta, acompanhada da evidência que a sustenta."
          ]
        },
        {
          "type": "pair",
          "title": "Uma narrativa em sequência.",
          "pending": true,
          "paragraphs": [
            "Explicar a ideia central, o encadeamento das mensagens e a função de cada peça.",
            "Mostrar a relação entre os elementos do sistema e o uso previsto para cada um."
          ],
          "imageSide": "right",
          "image": {
            "src": "assets/social-campanha-estudo-3.svg",
            "alt": "Composição abstrata provisória para redes sociais, sem representar um trabalho realizado",
            "caption": "03 / MATERIAL PROVISÓRIO — IMAGEM REAL A INSERIR",
            "width": 900,
            "height": 1100
          }
        },
        {
          "type": "image",
          "image": {
            "src": "assets/social-campanha-estudo-4.svg",
            "alt": "Composição abstrata provisória para redes sociais, sem representar um trabalho realizado",
            "caption": "04 / MATERIAL PROVISÓRIO — IMAGEM REAL A INSERIR",
            "width": 1200,
            "height": 800
          }
        },
        {
          "type": "pair",
          "title": "Do primeiro contato à ação.",
          "pending": true,
          "paragraphs": [
            "Mostrar os desdobramentos autorizados da campanha e seus formatos de publicação.",
            "Aproximar um detalhe que ajude a compreender uma decisão importante do trabalho."
          ],
          "imageSide": "left",
          "image": {
            "src": "assets/social-campanha-estudo-5.svg",
            "alt": "Composição abstrata provisória para redes sociais, sem representar um trabalho realizado",
            "caption": "05 / MATERIAL PROVISÓRIO — IMAGEM REAL A INSERIR",
            "width": 900,
            "height": 1100
          }
        },
        {
          "type": "text",
          "title": "Resultado e aprendizado.",
          "pending": true,
          "paragraphs": [
            "Apresentar resultados comprovados e aprendizados. Quando não houver métricas disponíveis, registrar observações documentadas, sem inventar desempenho."
          ]
        },
        {
          "type": "text",
          "title": "Autoria e créditos.",
          "pending": true,
          "paragraphs": [
            "Confirmar o papel de Pedro, a equipe, os colaboradores e as autorizações dos materiais apresentados."
          ]
        }
      ],
      "sequenceTitle": [
        "Uma mensagem,",
        "novos encontros."
      ]
    },
    {
      "id": "endomarketing",
      "word": "ENDO\nMARCA.",
      "title": "Endomarketing e comunicação interna",
      "category": "ENDOMARKETING",
      "summary": "Comunicação que conecta pessoas e cultura — projeto a selecionar.",
      "color": "#bce5de",
      "lens": "Da cultura à experiência das pessoas",
      "provisional": true,
      "metadata": [
        {
          "label": "Projeto e cliente",
          "value": "A confirmar"
        },
        {
          "label": "Participação de Pedro",
          "value": "A documentar"
        },
        {
          "label": "Ano e equipe",
          "value": "A confirmar"
        }
      ],
      "lead": "Estudo em preparação. Descrever o desafio de comunicação interna e as necessidades das pessoas, sem expor informações confidenciais. Os materiais abaixo são composições provisórias e serão substituídos por registros reais e autorizados.",
      "sections": [
        {
          "type": "pair",
          "title": "O ponto de partida.",
          "pending": true,
          "paragraphs": [
            "Descrever o desafio de comunicação interna e as necessidades das pessoas, sem expor informações confidenciais.",
            "Documentar o contexto, os objetivos e as restrições com informações verificáveis."
          ],
          "imageSide": "right",
          "image": {
            "src": "assets/endomarketing-estudo-1.svg",
            "alt": "Composição abstrata provisória para endomarketing, sem representar um trabalho realizado",
            "caption": "01 / MATERIAL PROVISÓRIO — IMAGEM REAL A INSERIR",
            "width": 900,
            "height": 1100
          }
        },
        {
          "type": "pair",
          "title": "Por trás da forma.",
          "pending": true,
          "paragraphs": [
            "Explicar o conceito, a linguagem e a escolha dos pontos de contato com o público interno.",
            "Inserir registros de processo que permitam relacionar o raciocínio à solução visual."
          ],
          "imageSide": "left",
          "image": {
            "src": "assets/endomarketing-estudo-2.svg",
            "alt": "Composição abstrata provisória para endomarketing, sem representar um trabalho realizado",
            "caption": "02 / MATERIAL PROVISÓRIO — IMAGEM REAL A INSERIR",
            "width": 900,
            "height": 1100
          }
        },
        {
          "type": "text",
          "title": "Comunicar começa por ouvir.",
          "pending": true,
          "paragraphs": [
            "Esta pausa receberá a ideia central do projeto, explicada em poucas frases e ligada ao desafio apresentado.",
            "A intenção é revelar uma escolha concreta, acompanhada da evidência que a sustenta."
          ]
        },
        {
          "type": "pair",
          "title": "Pontos de contato que conectam.",
          "pending": true,
          "paragraphs": [
            "Explicar o conceito, a linguagem e a escolha dos pontos de contato com o público interno.",
            "Mostrar a relação entre os elementos do sistema e o uso previsto para cada um."
          ],
          "imageSide": "right",
          "image": {
            "src": "assets/endomarketing-estudo-3.svg",
            "alt": "Composição abstrata provisória para endomarketing, sem representar um trabalho realizado",
            "caption": "03 / MATERIAL PROVISÓRIO — IMAGEM REAL A INSERIR",
            "width": 900,
            "height": 1100
          }
        },
        {
          "type": "image",
          "image": {
            "src": "assets/endomarketing-estudo-4.svg",
            "alt": "Composição abstrata provisória para endomarketing, sem representar um trabalho realizado",
            "caption": "04 / MATERIAL PROVISÓRIO — IMAGEM REAL A INSERIR",
            "width": 1200,
            "height": 800
          }
        },
        {
          "type": "pair",
          "title": "Uma mensagem no cotidiano.",
          "pending": true,
          "paragraphs": [
            "Apresentar somente materiais autorizados ou versões anonimizadas, sem dados internos da agência ou do cliente.",
            "Aproximar um detalhe que ajude a compreender uma decisão importante do trabalho."
          ],
          "imageSide": "left",
          "image": {
            "src": "assets/endomarketing-estudo-5.svg",
            "alt": "Composição abstrata provisória para endomarketing, sem representar um trabalho realizado",
            "caption": "05 / MATERIAL PROVISÓRIO — IMAGEM REAL A INSERIR",
            "width": 900,
            "height": 1100
          }
        },
        {
          "type": "text",
          "title": "Resultado e aprendizado.",
          "pending": true,
          "paragraphs": [
            "Apresentar resultados comprovados e aprendizados. Quando não houver métricas disponíveis, registrar observações documentadas, sem inventar desempenho."
          ]
        },
        {
          "type": "text",
          "title": "Autoria e créditos.",
          "pending": true,
          "paragraphs": [
            "Confirmar o papel de Pedro, a equipe, os colaboradores e as autorizações dos materiais apresentados."
          ]
        }
      ],
      "sequenceTitle": [
        "Uma cultura,",
        "muitas pessoas."
      ]
    },
    {
      "id": "sobre",
      "word": "SOBRE\nMIM.",
      "title": "Pedro.fm",
      "category": "QUEM ESTÁ POR TRÁS",
      "color": "#f4f4ec",
      "lens": "Uma direção em construção",
      "about": true,
      "provisional": true,
      "lead": "O resultado é o começo. As escolhas contam o resto.",
      "sections": [
        {
          "type": "text",
          "title": "Uma direção em construção.",
          "paragraphs": [
            "Este portfólio reúne resultado e raciocínio: o que foi feito, por que foi feito e qual foi a contribuição de Pedro.",
            "Design, branding e direção criativa são o foco inicial, ainda como hipótese de posicionamento."
          ]
        },
        {
          "type": "text",
          "title": "Trajetória e repertório.",
          "pending": true,
          "paragraphs": [
            "Biografia, experiências verificáveis e informações de contato serão preenchidas após confirmação. Intenção profissional será identificada separadamente da experiência comprovada."
          ]
        }
      ]
    }
  ]
};
