---
name: Caio Vinícios, redator
description: Portfólio de redator em que tudo começa igual e a caneta laranja quebra o igual.
colors:
  pen: "#ff5b14"
  pen-deep: "#a83203"
  ink: "#0d0b09"
  bone: "#f3efe6"
  bone-soft: "rgba(243, 239, 230, 0.78)"
  ash: "#8b8378"
  ash-on-bone: "#5d564c"
  line: "rgba(243, 239, 230, 0.14)"
typography:
  display:
    fontFamily: "Tanker, Switzer, sans-serif"
    fontSize: "clamp(3.6rem, 10.5vw, 9.6rem)"
    fontWeight: 400
    lineHeight: 0.84
    letterSpacing: "-0.005em"
  headline:
    fontFamily: "Tanker, Switzer, sans-serif"
    fontSize: "clamp(3rem, 8vw, 7rem)"
    fontWeight: 400
    lineHeight: 0.86
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Tanker, Switzer, sans-serif"
    fontSize: "clamp(2rem, 5vw, 4.4rem)"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "-0.01em"
  title-sm:
    fontFamily: "Tanker, Switzer, sans-serif"
    fontSize: "clamp(1.6rem, 2.6vw, 2.3rem)"
    fontWeight: 400
    lineHeight: 0.92
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Switzer, system-ui, sans-serif"
    fontSize: "1.1rem"
    fontWeight: 400
    lineHeight: 1.55
  annotation:
    fontFamily: "Switzer, system-ui, sans-serif"
    fontSize: "clamp(1.1rem, 2vw, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.25
  label:
    fontFamily: "Switzer, system-ui, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 500
    lineHeight: 1.2
rounded:
  none: "0px"
  full: "9999px"
spacing:
  gutter: "20px"
  gutter-md: "48px"
  section: "96px"
  section-md: "128px"
  row: "24px"
  row-md: "32px"
components:
  button-bone:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "6px 12px"
  button-pen:
    backgroundColor: "{colors.pen}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "14px 24px"
  balloon:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "12px 16px"
  cursor-tag:
    backgroundColor: "{colors.pen}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "4px 8px"
  cursor-dot:
    backgroundColor: "{colors.pen}"
    rounded: "{rounded.full}"
    size: "10px"
  case-row:
    textColor: "{colors.bone}"
    typography: "{typography.title}"
    padding: "32px 0"
  case-row-open:
    textColor: "{colors.pen}"
  panel-pen:
    backgroundColor: "{colors.pen}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  panel-bone:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "36px 28px"
  match-like:
    backgroundColor: "{colors.pen}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    size: "64px"
---

# Design System: Caio Vinícios, redator

## Overview

**Creative North Star: "A Caneta que Quebra o Igual"**

A casa do redator é uma folha de tinta preta quente onde uma caneta laranja passa corrigindo. Tudo que entra na tela chega com cara de igual (duas barras brancas, um título em caixa alta, uma lista de linhas) e a caneta interfere: risca a palavra fraca, circula a boa, escreve na margem, pinta a tela inteira quando é hora de mudar de página. O sinal ≠ é a forma desse gesto e aparece como marca, como menu, como personagem e como selo de transição.

A densidade é baixa e o ritmo é de revisão de texto. Uma frase grande por tela, o comentário dele em itálico ao lado, o resto apagado em cinza. A interação fala: o cursor é a ponta da caneta e diz em voz baixa o que vai acontecer em cada clique. O material é plano, sem sombra, sem canto arredondado em superfície, com um grão leve de papel por cima do preto para ele não ficar chapado.

Rejeições confirmadas pelo Caio e pelo contrato de direção: fundo escuro com brilho neon, glassmorphism, gradiente como preenchimento, roxo ou índigo genérico, cards arredondados iguais em grade, emoji decorativo e fonte cursiva fazendo papel de rabisco.

**Key Characteristics:**
- Chão preto quente, barra e janela em branco osso, um único laranja de caneta.
- Tanker em caixa alta para o que se lê de longe; Switzer para o texto, em itálico quando é anotação.
- Rabisco sempre desenhado em SVG com ponta redonda, animado como traço sendo feito.
- Superfícies planas, cantos retos, nenhuma sombra.
- Campos inteiros de laranja (menu, transição, match) quando a caneta toma a tela.
- Cursor de caneta que narra a ação em minúsculas.

## Colors

Duas cores de papel e uma de caneta: o laranja só aparece quando alguém está corrigindo, apontando ou chamando.

### Primary
- **Laranja Caneta** (pen): o traço que risca, circula e sublinha; a anotação em itálico ao lado da frase; o título da linha aberta; a ponta do cursor; o foco de teclado; a seleção de texto; o fundo inteiro do menu, da transição entre páginas e do cartão de match. Sobre ele o texto é sempre ink.
- **Laranja Queimado** (pen-deep): o laranja da caneta quando escreve em cima do branco osso, em que o laranja vivo perderia força. Contraste de 4,4:1 sobre bone, por isso serve para texto a partir de 24px; abaixo disso, usar ash-on-bone.

### Neutral
- **Tinta Quente** (ink): o chão da casa inteira e a cor do texto sobre bone e sobre pen. Puxa para o marrom, nunca o preto neutro.
- **Branco Osso** (bone): o texto principal sobre ink, as barras do ≠, o balão da capa, o painel de assinatura, o cartão de match e a linha do chão onde o bonequinho anda.
- **Osso Suave** (bone-soft): o parágrafo corrido sobre ink, um degrau abaixo do título para a frase grande mandar.
- **Cinza de Anotação** (ash): o que foi apagado ou fica em segundo plano. A palavra riscada, o rascunho que a caneta corta, o cliente e o rótulo de origem de cada case, o rodapé.
- **Cinza sobre Osso** (ash-on-bone): o comentário miúdo em itálico dentro de painéis bone.
- **Linha de Pauta** (line): o fio entre linhas da lista de trabalhos e das perguntas. Única divisória do sistema.

### Named Rules
**The One Pen Rule.** Existe um só acento cromático e ele é a caneta. Nada de segundo destaque, nada de laranja em ícone de enfeite. Se o laranja aparece, alguém está corrigindo, apontando ou chamando.

**The Full Field Rule.** Quando a caneta toma a tela, toma inteira: menu, transição e match são campos chapados de pen com texto ink. Laranja em faixa estreita ou degradê não existe aqui.

## Typography

**Display Font:** Tanker (com Switzer e sans-serif de reserva), via Fontshare
**Body Font:** Switzer (com system-ui de reserva), via Fontshare

**Character:** Tanker é o letreiro de pincel condensado que grita em caixa alta; Switzer é a letra limpa de quem anota na margem. O itálico de Switzer é a voz do redator comentando o próprio texto.

### Hierarchy
- **Display** (Tanker 400, clamp de 3,6 a 9,6rem, entrelinha 0,84, caixa alta): a frase-tese da capa e o "Vamos dar match?" do rodapé. Uma por tela.
- **Headline** (Tanker 400, clamp de 3 a 8rem, entrelinha 0,86, caixa alta): título de seção, frases do scroll de apresentação, rótulo grande da transição.
- **Title** (Tanker 400, clamp de 2 a 4,4rem, entrelinha 0,9, caixa alta): nome de cada case na lista e itens do menu.
- **Title pequeno** (Tanker 400, clamp de 1,6 a 2,3rem, entrelinha 0,92, caixa alta): nome de peça no Playground e nas outras faces.
- **Body** (Switzer 400, 1,05 a 1,1rem, entrelinha 1,55, de 38 a 44ch): o parágrafo que explica, sempre em bone-soft sobre ink.
- **Annotation** (Switzer 400 itálico, clamp de 1,1 a 1,5rem, em pen): a frase de margem que responde ao título. Em tamanho menor (0,82 a 0,95rem) vira a nota que passa atrás ou o rótulo de origem em ash.
- **Label** (Switzer 500, 0,78 a 0,85rem): botão pequeno, etiqueta do cursor, fala do bonequinho.

### Named Rules
**The Tanker Shouts Uppercase Rule.** Tanker só existe em caixa alta e só para o que se lê de longe. Texto corrido, pergunta e resposta ficam em Switzer.

**The Margin Voice Rule.** Itálico é a voz do redator comentando. Quando uma frase em itálico aparece ao lado de um título, ela é comentário, nunca subtítulo neutro.

## Layout

Página única em coluna cheia, com respiro lateral de 20px no celular e 48px a partir de 768px. Seções separadas por 96px de espaço vertical no celular e 128px no desktop, sem fio nem fundo diferente entre elas. A capa ocupa 100svh e se divide em duas colunas a partir de 1024px (texto à esquerda em 1,05fr, foto à direita em 1fr); no celular a foto sobe e o texto desce.

A lista de trabalhos é uma pauta de linhas de largura total: título à esquerda, cliente e origem alinhados à direita, 24px a 32px de respiro por linha. A linha aberta divide em peça (1,4fr) e comentário (1fr). O Playground usa título fixo à esquerda (0,8fr) e grade de duas colunas solta à direita, com peças levemente giradas. A apresentação "Sou o Caio" é um trecho de 420vh com uma janela grudada de 100svh, em que as frases trocam pelo scroll.

Pontos de quebra observados: 640px, 768px e 1024px. Em tela sem hover, o cursor de caneta some e a lista de trabalhos abre no primeiro toque e navega no segundo.

## Elevation & Depth

O sistema é plano. Nenhum box-shadow em lugar nenhum. A profundidade vem de três coisas: ordem de camadas (anotações atrás, átomos e foto no meio, texto na frente), perspectiva real na foto da capa (giro de até 9 graus seguindo o mouse, perspectiva de 1200px) e paralaxe nas notas de fundo. Um grão de ruído fixo a 7% de opacidade cobre a página inteira e treme em quatro passos por 1,2s.

### Named Rules
**The No Shadow Rule.** Painel bone sobre ink se separa pelo contraste de cor e por nada mais. Sombra, brilho e desfoque de fundo não entram. O único desfoque permitido é o da vitrine trancada das outras faces, que é conteúdo escondido e some ao destrancar.

## Shapes

Cantos retos em tudo que é superfície: botão, balão, painel, foto, cartão, etiqueta do cursor. O círculo aparece só no que é redondo por natureza: a ponta da caneta, os pontos dos átomos e os dois botões do cartão de match. O balão da capa tem um bico triangular desenhado em SVG.

O traço é a forma mais importante do sistema. Rabiscos usam caminho curvo com ponta redonda, em espessura proporcional ao texto que corrigem (9 no risco sobre o display, 5 no círculo e no risco da resposta, 2 nos sublinhados finos). O ≠ usa barras de ponta reta com espessura 4,2 em uma caixa de 40, duas horizontais em bone e a diagonal em pen.

### Named Rules
**The Drawn Scribble Rule.** Todo rabisco é caminho SVG com ponta redonda, revelado de 0 a 100% do comprimento como caneta escrevendo. Fonte cursiva fazendo papel de letra à mão é proibida.

**The Straight Corner Rule.** Raio zero em superfície. Se algo pede canto arredondado, provavelmente pede ser um círculo de verdade ou um retângulo de verdade.

## Components

### Buttons
Diretos e de papel, como etiqueta colada.
- **Shape:** cantos retos (0px).
- **Bone:** fundo bone, texto ink, Switzer 500 em 0,85rem, 6px por 12px. Usado em ação curta sobre ink ("sou eu").
- **Pen:** fundo pen, texto ink, Switzer 500 em 1rem, 14px por 24px. A ação principal dentro de painel bone ("Assinar de graça").
- **Hover / Focus:** foco de teclado com contorno pen de 2px afastado 4px. O cursor de caneta anuncia a ação; o botão em si não muda de cor.
- **Link de texto:** sublinhado de 1px afastado 4px, que vira pen no hover (rodapé) ou engrossa para 2px (contatos do match).

### Cards / Containers
- **Corner Style:** reto (0px).
- **Background:** bone com texto ink, ou pen com texto ink. Nunca ink sobre ink com borda.
- **Shadow Strategy:** nenhuma (ver Elevation & Depth).
- **Border:** nenhuma; o contraste de cor separa.
- **Internal Padding:** de 16px a 36px conforme o tamanho; o painel de assinatura usa 36px por 28px.

### Inputs / Fields
- **Style:** campo sem caixa, texto em pen, com um sublinhado desenhado à mão em SVG por baixo. Placeholder em itálico. Cursor de digitação em pen.
- **Focus:** contorno pen de 2px afastado 4px.

### Navigation
- **Barra de topo:** fixa, 64px no celular e 80px no desktop. Nome em Tanker caixa alta à esquerda, ≠ à direita. Transparente no topo; depois de 30px de rolagem ganha fundo ink a 90%.
- **Menu:** abre como círculo de pen que cresce a partir do ≠ em 0,7s. Itens em Tanker caixa alta grande, texto ink, que entram de baixo um atrás do outro (40ms entre eles). No hover o item anda 12px e mostra uma nota em itálico. Ao lado, foto dele em preto e branco girada -3 graus com legenda em itálico. Esc fecha.
- **≠ animado:** a diagonal pen balança no hover; aberto, as duas barras se cruzam em X e a diagonal some.

### Case Row (assinatura)
Linha de pauta que abre como gaveta. Título em Title bone; no hover vira pen e a linha expande em 0,5s mostrando a peça girada -1 grau, o comentário em itálico pen, o primeiro parágrafo em bone-soft e "clica pra ler o case" com seta desenhada.

### Page Wipe (assinatura)
Troca de página sem recarregar. Um campo de pen sobe de baixo em 0,62s com o nome do destino em Headline ink no canto inferior esquerdo e o ≠ em ink desenhando a diagonal no canto superior direito; a rota muda por baixo e o campo sai pelo topo.

### Pen Cursor (assinatura)
Ponto pen de 10px que substitui o cursor do sistema em telas com hover, seguido por uma etiqueta pen com texto ink em Label. Cada elemento clicável declara o que vai acontecer em minúsculas e na voz dele ("abrir o case", "responde", "match!"). No topo da página, sem nada embaixo, pede "rola pra baixo".

### Balloon (assinatura)
Balão bone com texto ink em Switzer 500 e bico triangular, levemente girado (-2 graus). Troca de fala a cada clique e mostra o contador em itálico pequeno.

### Struck Draft (assinatura)
A resposta começa com um rascunho em itálico ash que a caneta risca em 0,35s; só então a resposta de verdade aparece. Usado nas perguntas e no "bonito" da capa, com "corta isso" escrito na margem.

## Do's and Don'ts

### Do:
- **Do** usar pen como único acento e sempre com texto ink por cima quando vira fundo.
- **Do** desenhar todo rabisco, sublinhado, círculo e seta como caminho SVG de ponta redonda, revelado como traço sendo escrito.
- **Do** manter Tanker em caixa alta, entrelinha entre 0,84 e 0,92, e deixar o texto corrido em Switzer bone-soft com até 44ch.
- **Do** dar a cada elemento clicável uma fala curta para o cursor de caneta, em minúsculas e na primeira pessoa dele.
- **Do** usar o ≠ (duas barras bone, diagonal pen, espessura 4,2 em caixa de 40) como marca, menu e selo de transição.
- **Do** respeitar movimento reduzido: grão parado, abertura pulada, transição direta.

### Don't:
- **Don't** usar sombra, brilho, glassmorphism ou gradiente como preenchimento. O fade de máscara na borda da foto é o único degradê do sistema.
- **Don't** arredondar canto de superfície; círculo só no que é redondo por natureza.
- **Don't** usar fonte cursiva ou script para imitar letra à mão.
- **Don't** usar ícone de fonte ou emoji; ícone, quando existe, é SVG de traço desenhado no mesmo peso da caneta.
- **Don't** colocar pen-deep em texto menor que 24px sobre bone.
- **Don't** abrir um segundo acento de cor nem usar roxo, índigo ou neon.

## Abas internas (kit em `src/home/aba/Kit.tsx`)

Toda aba usa `Aba`: TopBar, cursor de caneta, título em Tanker com risco laranja, colagem de cinco peças que fogem do mouse e o rodapé com o mascote andando. Cada trabalho é um `Projeto`: nome grande, nota em itálico laranja, ficha à direita e a história completa guardada atrás de "ler a história".

- `Faixa`: peças em fila horizontal, arrasta com o mouse.
- `Mosaico`: colunas soltas, cada peça sobe e gira no hover.
- `Telas`: stories dentro de moldura de celular (o único cantos arredondados além do card do match).
- `Filmes` e `Cinema`: vídeo vertical com prévia muda no hover; o clique abre com som e o "o que eu fiz".
- `Boneco`: o mascote em pose de filmagem (travelling, plongée, panorâmica, close-up) apoiado no cabeçalho do projeto.
- `useVisor`: visualizador de imagem em tela cheia, setas laranja, z-index acima do header.
- Página de case: capa cresce de uma janela pequena dentro de um campo laranja, título sobe palavra por palavra, capítulos numerados (o problema, o que eu fiz, o texto, as peças, foi ao ar).
- Currículo e Redação mantêm o conteúdo antigo; o escopo `.aba-legado` em home.css traduz as classes antigas para Tanker, Switzer e a caneta laranja.
