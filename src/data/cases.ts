/* Cases do portfólio de redator.
   Cada case: título que já é copy, capa, nota de margem (a "caneta vermelha"),
   contexto curto e o texto em si. Ordem do array = ordem da home. */

export type CaseImage = { src: string; alt: string };
export type CaseVideo = { src: string; poster: string; title: string; note: string };

export interface Case {
  slug: string;
  title: string;
  client: string;
  kind: string;
  year?: string;
  label: string;
  cover: CaseImage;
  /* Anotação curta à mão, como revisão de redator na margem. */
  note: string;
  lead: string[];
  lines?: string[];
  linesTitle?: string;
  script?: { title: string; lines: string[] };
  images?: CaseImage[];
  videos?: CaseVideo[];
  link?: { href: string; label: string };
  credits: [string, string][];
  external?: string;
}

const mira = (n: number) => `/docs/mira/${String(n).padStart(2, "0")}.jpg`;

export const CASES: Case[] = [
  {
    slug: "mira",
    title: "Não basta amar, tem que Mirá.",
    client: "Mirá Pet & Co",
    kind: "Posicionamento, slogan e campanha",
    year: "2026",
    label: "Projeto de escola · Bluehook #45",
    cover: { src: mira(1), alt: "Capa da apresentação Mirá Pet & Co" },
    note: "o slogan é meu",
    lead: [
      "A Mirá faz coleira de miçanga com o nome do pet. Bonita, e copiável em uma tarde por qualquer loja de bairro. O briefing pedia um lugar onde a concorrência não alcançasse.",
      "Achei esse lugar em uma pergunta. Se a aliança guarda uma história e a fotografia guarda uma memória, por que a joia do pet não pode guardar um vínculo? A assinatura saiu dali, com uma cutucada carinhosa no tutor que jura amor e compra qualquer coisa.",
      "O slogan é meu, e as ideias em volta dele também: a revista proprietária ÚNICO. e a ação de adoção Mirá Quem Falta?, que usa a coleira vazia como convite.",
    ],
    linesTitle: "O texto",
    lines: [
      "Não basta amar, tem que Mirá.",
      "Tem nome, tem história. Tem Mirá.",
      "Uma aliança representa uma história. Uma fotografia representa uma memória. Por que uma joia também não pode representar um vínculo?",
      "Mirá Quem Falta?",
    ],
    images: [
      { src: mira(1), alt: "Capa da apresentação Mirá Pet & Co" },
      { src: mira(5), alt: "Pergunta central do projeto Mirá" },
      { src: mira(8), alt: "Slide sobre joias que representam vínculos" },
      { src: mira(12), alt: "Peça com a assinatura Tem nome, tem história. Tem Mirá." },
    ],
    link: { href: "/docs/mira-pet-co.pdf", label: "Ver a apresentação completa (PDF)" },
    credits: [
      ["Ideia, slogan e redação", "Caio Vinícios"],
      ["Direção de arte", "Em dupla, time 07"],
      ["Contexto", "Bluehook #45, Redhook School"],
    ],
  },
  {
    slug: "sebrae",
    title: "A prova mais difícil de Brasília não tem edital.",
    client: "Sebrae DF",
    kind: "Guerrilha de baixo orçamento",
    year: "2026",
    label: "Projeto especulativo · não veiculado",
    cover: { src: "/img/sebrae/cover.jpg", alt: "Edital do Sebrae DF colado em um poste entre cartazes de cursinho" },
    note: "feito para a NOVA",
    lead: ["Campanha fantasma para a vaga de redação da NOVA em Brasília."],
    external: "/nova",
    credits: [["Ideia e redação", "Caio Vinícios"]],
  },
  {
    slug: "monte-sua-colinha",
    title: "Monte sua colinha.",
    client: "Dayse Amarilio · PSB 40222",
    kind: "Colinha digital de campanha",
    year: "2026",
    label: "Veiculado · campanha eleita",
    cover: { src: "/img/web/colinha-1.jpg", alt: "Tela da colinha digital 40222" },
    note: "+3 mil compartilhamentos",
    lead: [
      "Toda eleição, a timeline vira um mural de colinha. Print do bloco de notas, foto do papelzinho, lista no story. Em 2026 a urna do DF pedia seis votos, e o eleitor já estava fazendo propaganda de graça. Faltava entregar a ferramenta na mão dele.",
      "A colinha digital rodou nos grupos de apoiadores da Dayse Amarilio, com a cara do site dela. A vaga de distrital já vem preenchida com a 40222, em destaque. As outras cinco ficam livres: digitou o número, aparecem foto, nome e partido, puxados dos dados públicos do TSE.",
      "O botão de compartilhar faz o resto. Ele gera um link, e quem recebe vê a colinha pronta e monta a própria, com a Dayse já no lugar dela. Ou gera uma imagem no tamanho de stories e de WhatsApp. Pelo que acompanhei, passou de 3 mil compartilhamentos.",
      "A Dayse foi eleita deputada distrital.",
    ],
    linesTitle: "O texto da ferramenta",
    lines: [
      "Monte sua colinha.",
      "A urna pede seis votos, nesta ordem. Toque no cargo para buscar.",
      "Já está na sua colinha. Na urna, digite 40222 e aperte CONFIRMA.",
      "Recorte na linha tracejada. Duas cópias: uma para você, outra para passar a cola.",
      "Suas escolhas ficam só neste aparelho.",
    ],
    images: [
      { src: "/img/web/colinha-1.jpg", alt: "Tela da colinha digital 40222" },
      { src: "/img/web/colinha-2.jpg", alt: "Simulador de urna da colinha 40222" },
    ],
    link: { href: "/colinha", label: "Abrir a colinha" },
    credits: [
      ["Ideia e texto", "Caio Vinícios"],
      ["Campanha", "Dayse Amarilio, deputada distrital (PSB)"],
    ],
  },
  {
    slug: "patifaria",
    title: "Patifaria.",
    client: "Vivo · Regional Centro-Oeste",
    kind: "Endomarketing · novelinha em vídeo",
    year: "2025",
    label: "Ideia criada no estágio",
    cover: { src: "/img/vivo/vivo-13.jpg", alt: "Mascote 3D da Pathy Faria com camiseta da Vivo" },
    note: "o sobrenome virou formato",
    lead: [
      "Na Vivo Centro-Oeste, treinamento de compliance era live de duas horas com a câmera fechada. O vendedor entrava, marcava presença e voltava para o balcão. Quando alguém pisava na bola na loja, a conta caía no marketing: ninguém tinha avisado.",
      "A regional já tinha uma pessoa que todo vendedor conhecia, a Pathy Faria, instrutora que roda o Centro-Oeste inteiro. Virei a Pathy mascote 3D e o sobrenome dela, formato. Patifaria é uma novelinha no jeito das que bombam no TikTok: episódio curto, em 9:16, mandado no WhatsApp das lojas.",
      "Cada capítulo mostra uma patifaria que alguém quase comete. A regra de compliance chega no desfecho, junto com a Pathy.",
    ],
    images: [{ src: "/img/vivo/vivo-13.jpg", alt: "Mascote 3D da Pathy Faria com camiseta da Vivo" }],
    credits: [
      ["Ideia, roteiro e mascote", "Caio Vinícios"],
      ["Onde", "Marketing da Vivo, regional Centro-Oeste"],
    ],
  },
  {
    slug: "co-em-1-minuto",
    title: "CO em 1 minuto.",
    client: "Vivo · Regional Centro-Oeste",
    kind: "Endomarketing · formato de vídeo",
    year: "2025",
    label: "Veiculado internamente",
    cover: { src: "/img/vivo/vivo-08.jpg", alt: "Logo do formato CO em 1 minuto" },
    note: "as notas subiram",
    lead: [
      "A regional queria o primeiro lugar no ranking nacional das provas de vendedor. O vendedor queria vender. Aulão ninguém assistia, o PDF só abria quando a dúvida aparecia no balcão e a aula gravada rodava sozinha enquanto ele atendia cliente.",
      "Criei um formato que cabe na pausa do café. Um minuto, quatro blocos de 15 segundos com cara de stories, barra de progresso no topo, mandado no WhatsApp das lojas. A pauta de cada edição saía das questões que a turma mais errava nos simulados.",
      "Escrevi com humor e editei no exagero. O vídeo virou print, virou figurinha e circulou sem a gente empurrar. Depois que o formato entrou, as notas dos simulados subiram.",
    ],
    images: [{ src: "/img/vivo/vivo-08.jpg", alt: "Logo do formato CO em 1 minuto" }],
    credits: [
      ["Ideia, roteiro, identidade e edição", "Caio Vinícios"],
      ["Onde", "Marketing da Vivo, regional Centro-Oeste"],
    ],
  },
  {
    slug: "tule",
    title: "Você cresce e a Tule acompanha.",
    client: "Tule Moda Infantil · RN",
    kind: "Pitch · conceito, produto e rua",
    year: "2026",
    label: "Projeto de escola · Bluehook",
    cover: { src: "/img/tule/18.jpg", alt: "Menina sorrindo com a frase Você cresce. A Tule acompanha." },
    note: "o tamanho que acaba vira volta à loja",
    lead: [
      "A Tule vende roupa infantil em Parnamirim e Santa Cruz, no Rio Grande do Norte. Roupa de criança tem validade curta: dura até a próxima marquinha de caneta no batente da porta. O pitch pega esse problema e transforma em motivo para voltar à loja.",
      "A ALTULE é uma régua de altura em que 1 cm vale 1 tule, e cada marca avisa que chegou a hora da próxima fase. Na etiqueta moram os TULETULES, Tutu, Lele e Lute, bonequinhos que se soltam da roupa e ficam com a criança. A tag tem QR e um pedido: quando eu ficar apertadinha, me escaneie.",
      "Na rua, a AMARelinha: uma amarelinha gigante pintada de madrugada que termina na porta da loja, com desconto para quem posta a foto. E faixas no estilo recado de bairro, com o Pai do Heitor sendo cobrado em público.",
    ],
    linesTitle: "O texto",
    lines: [
      "Você cresce e a Tule acompanha.",
      "Tule a tule. 1 cm = 1 tule.",
      "Cresceu? É hora da próxima fase.",
      "Quando eu ficar apertadinha, me escaneie. Não me jogue fora, ainda vou ser útil.",
      "Pai do Heitor, comprar roupa nova pro seu filho. Nada tá servindo mais.",
      "Essa criança não para de crescer também. Já comprei a roupa na Tule Modas, lá tem desconto cada vez que ele cresce.",
    ],
    images: [
      { src: "/img/tule/01.jpg", alt: "Capa do pitch: crescer vai muito além de mudar de tamanho" },
      { src: "/img/tule/05.jpg", alt: "Régua de altura ALTULE" },
      { src: "/img/tule/10.jpg", alt: "Bonequinhos TULETULES" },
      { src: "/img/tule/12.jpg", alt: "Tag com QR: quando eu apertar, chama a Tule" },
      { src: "/img/tule/13.jpg", alt: "AMARelinha gigante na rua" },
      { src: "/img/tule/15.jpg", alt: "Faixa Pai do Heitor" },
    ],
    credits: [
      ["Ideias e redação", "Caio Vinícios"],
      ["Contexto", "Pitch em equipe, Bluehook, Redhook School"],
    ],
  },
  {
    slug: "padaria-das-familias",
    title: "Passa a manteiga aí, Dona Dalvo.",
    client: "Padaria das Famílias",
    kind: "Filme, rádio e mídia exterior",
    label: "Trabalho de faculdade · UnB",
    cover: { src: "/img/padaria/17.jpg", alt: "Van da padaria com a frase Sente o cheirinho" },
    note: "a piada segura a emoção",
    lead: [
      "Trabalho de Redação Publicitária na UnB, em trio com João Veloso e Felipe Augusto. Pão e café, qualquer padaria tem. A gente decidiu vender a lembrança que vem junto com o cheiro.",
      "O filme acompanha a Dona Dalva e chega em uma frase que dá vontade de ligar para a avó. Logo depois, o padeiro troca o nome dela e a sala ri. A piada segura a emoção para ela não virar novela.",
      "Em volta do filme, uma carta escrita pela própria memória do leitor, um abrigo de ônibus que abre as portas para um café e vans que rodam a cidade espalhando cheiro de pão. Teve rádio e Spotify também.",
    ],
    linesTitle: "O texto",
    lines: [
      "Dona Dalva... esse cheirinho de boas lembranças nunca deixa ninguém sozinho. Né?",
      "Passa a manteiga aí, Dona Dalvo.",
      "Oi! Lembra de mim? Sou um cantinho da sua cabeça onde guardamos as lembranças...",
      "Abrimos as portas! Entre! Vamos tomar um café?",
      "Sente o cheirinho.",
      "Levando boas lembranças.",
    ],
    images: [
      { src: "/img/padaria/01.jpg", alt: "Capa do trabalho Padaria das Famílias" },
      { src: "/img/padaria/15.jpg", alt: "Carta verbovisual da memória" },
      { src: "/img/padaria/16.jpg", alt: "Abrigo de ônibus com a porta aberta" },
      { src: "/img/padaria/18.jpg", alt: "Van com a frase Levando boas lembranças" },
    ],
    link: { href: "/docs/padaria-familias.pdf", label: "Ver a apresentação completa (PDF)" },
    credits: [
      ["Redação", "Caio Vinícios, João Veloso e Felipe Augusto"],
      ["Contexto", "Disciplina de Redação Publicitária, FAC/UnB"],
    ],
  },
  {
    slug: "saving-our-planet",
    title: "AHHH! Eu não tinha te visto aí!",
    client: "Saving Our Planet",
    kind: "Livro infantil · texto e arte",
    label: "Projeto autoral",
    cover: { src: "/img/saving/s13.jpg", alt: "A Lua assustada gritando AHHH! Eu não tinha te visto aí!" },
    note: "o leitor entra na história",
    lead: [
      "Livro infantil sobre lixo e reciclagem, com texto e arte meus. A Terra fica doente, o Sol percebe, a Lua tem uma ideia. Até aí, mais uma fábula de planeta triste.",
      "A virada vem quando a Lua olha para fora da página e descobre que tem uma criança lendo. Leva um susto, pede ajuda e passa a tarefa: separar o lixinho de casa e mandar a história para os amiguinhos. O pedido sai da boca de uma personagem que acabou de conhecer quem lê, e criança atende amigo mais rápido do que atende adulto.",
    ],
    linesTitle: "O texto",
    lines: [
      "No meio do espaço sideral, existia um planetinha azul muito legal. O nome dela era Terra...",
      "Tá dormindo, Lua? Tem um amiguinho nos vendo agora...",
      "AHHH! Eu não tinha te visto aí!",
      "Amiguinho... pode nos ajudar a deixar a Terra mais feliz?",
      "Comece separando o lixinho da sua casa e compartilhe essa história para seus amiguinhos!",
    ],
    images: [
      { src: "/img/saving/s1.jpg", alt: "A Terra no espaço, primeira página do livro" },
      { src: "/img/saving/s4.jpg", alt: "A Terra doente" },
      { src: "/img/saving/s10.jpg", alt: "O Sol avisa a Lua que tem alguém lendo" },
      { src: "/img/saving/s13.jpg", alt: "A Lua percebe o leitor" },
      { src: "/img/saving/s14.jpg", alt: "Página final com o pedido ao leitor" },
    ],
    link: { href: "/docs/saving-our-planet.pdf", label: "Ler o livro inteiro (PDF)" },
    credits: [["Texto e arte", "Caio Vinícios"]],
  },
  {
    slug: "a-cruz",
    title: "A cruz era de cenário.",
    client: "Pré-candidato a deputado distrital",
    kind: "Roteiros · filme e tráfego pago",
    year: "2026",
    label: "Roteiro não produzido · peças curtas veiculadas",
    cover: { src: "/videos/poster-ad-caixa.jpg", alt: "Quadro da peça A caixa" },
    note: "ficou na gaveta, por enquanto",
    lead: [
      "Durante onze anos, o pré-candidato interpretou Jesus na maior Via Sacra do Distrito Federal. O roteiro parte dessa imagem e troca de lado: a cruz que ele carregava morro acima era de cenário, e a de quem assistia lá embaixo pesava de verdade.",
      "A anáfora “briguei pra tirar a cruz de quem” organiza três frentes de mandato sem transformar o texto em prestação de contas. O filme ficou na gaveta porque o deputado não conseguiu gravar a narração. As duas peças curtas da mesma conta, A caixa e O concurso, foram ao ar.",
    ],
    script: {
      title: "Roteiro · filme de apresentação (não produzido)",
      lines: [
        "Durante onze anos eu subi o morro carregando uma cruz nas costas, na frente de quase 100 mil pessoas.",
        "Eu era o Jesus da maior Via Sacra do Distrito Federal.",
        "Lá em cima, quando eu olhava pra baixo, eu não enxergava só a plateia. Eu imaginava as cruzes que eles carregavam também.",
        "A minha era leve, de cenário. As deles eram de verdade, do dia a dia.",
        "Eu não nasci aqui. Vim do sertão do Nordeste, ainda criança, com a mesma história de milhares de famílias que construíram essa cidade.",
        "Fui criado e formado na periferia de Brasília. Foi lá que essa terra me adotou e eu adotei ela de volta.",
        "Como manda o padrão brasiliense, o meu sonho era um concurso público. Passei, virei policial civil, e aquilo transformou a condição da minha vida.",
        "Mas aquela visão do morro me fazia sonhar em mudar outras vidas também.",
        "Na Polícia Civil, eu briguei contra o crime.",
        "Como deputado distrital, por quatro mandatos, eu escolhi brigar contra o atraso na vida do meu povo.",
        "Briguei pra tirar a cruz de quem mora vinte anos em uma terra sem escritura.",
        "Briguei pra tirar a cruz de quem virou noite estudando, passou no concurso e envelheceu dentro de uma fila.",
        "Briguei pra tirar a cruz de quem faz cultura na quadra e nunca viu a cor de um edital.",
        "Eu tenho orgulho do que a gente já mudou. Mas o meu sonho ainda não acabou.",
        "Porque aquela cruz cinematográfica, eu devolvia no final do dia.",
        "Mas a cruz da realidade, tem gente nessa cidade que carrega ela a vida inteira.",
        "Eu posso até ter descido daquele morro. Meus olhos e meu coração nunca saíram de lá.",
      ],
    },
    videos: [
      {
        src: "/videos/incine-ad-caixa.mp4",
        poster: "/videos/poster-ad-caixa.jpg",
        title: "A caixa · veiculada",
        note: "Peça de tráfego pago. Abre em uma caixa velha embaixo da cama, sem apresentar o candidato: quem abre se apresentando perde o polegar nos três primeiros segundos.",
      },
      {
        src: "/videos/incine-ad-concurso.mp4",
        poster: "/videos/poster-ad-concurso.jpg",
        title: "O concurso · veiculada",
        note: "Um gesto só, o dedo correndo a lista de aprovados. Frases curtas, com o anticlímax guardado para a última.",
      },
    ],
    credits: [
      ["Roteiro", "Caio Vinícios"],
      ["Agência", "Incine Comunicação"],
    ],
  },
];

const ALIASES: Record<string, string> = { "passa-a-cola": "monte-sua-colinha" };

export const getCase = (slug?: string) => {
  const s = slug && ALIASES[slug] ? ALIASES[slug] : slug;
  return CASES.find((c) => c.slug === s);
};

/* Títulos soltos, agrupados por trabalho. Só frase escrita por mim. */
export const TITULOS: { from: string; slug?: string; lines: string[] }[] = [
  {
    from: "Mirá Pet & Co",
    slug: "mira",
    lines: ["Não basta amar, tem que Mirá.", "Tem nome, tem história. Tem Mirá.", "Mirá Quem Falta?"],
  },
  {
    from: "Sebrae DF · especulativo",
    slug: "sebrae",
    lines: [
      "A prova mais difícil de Brasília não tem edital.",
      "Sebrae DF. Cursinho de dono.",
      "Da jornada: não há. Férias, só no edital dos outros.",
      "Parabéns, Dona Cida! Aprovada no estágio probatório: 2 anos de salão aberto.",
    ],
  },
  {
    from: "Colinha 40222",
    slug: "monte-sua-colinha",
    lines: ["Monte sua colinha.", "Duas cópias: uma para você, outra para passar a cola."],
  },
  {
    from: "Vivo",
    slug: "patifaria",
    lines: ["Patifaria.", "CO em 1 minuto."],
  },
  {
    from: "Tule Moda Infantil",
    slug: "tule",
    lines: [
      "Você cresce e a Tule acompanha.",
      "Cresceu? É hora da próxima fase.",
      "Quando eu ficar apertadinha, me escaneie.",
      "Pai do Heitor, comprar roupa nova pro seu filho. Nada tá servindo mais.",
    ],
  },
  {
    from: "Padaria das Famílias",
    slug: "padaria-das-familias",
    lines: [
      "Esse cheirinho de boas lembranças nunca deixa ninguém sozinho.",
      "Passa a manteiga aí, Dona Dalvo.",
      "Sente o cheirinho.",
    ],
  },
  {
    from: "Saving Our Planet",
    slug: "saving-our-planet",
    lines: ["AHHH! Eu não tinha te visto aí!", "Amiguinho... pode nos ajudar a deixar a Terra mais feliz?"],
  },
  {
    from: "Filme de apresentação · não produzido",
    slug: "a-cruz",
    lines: [
      "A minha era leve, de cenário. As deles eram de verdade.",
      "Briguei pra tirar a cruz de quem virou noite estudando, passou no concurso e envelheceu dentro de uma fila.",
      "Porque aquela cruz cinematográfica, eu devolvia no final do dia.",
    ],
  },
  {
    from: "Meu próprio currículo",
    lines: [
      "Olá. Esse CV é nosso primeiro encontro. Vamos marcar o segundo antes que a concorrência flerte na minha DM.",
      "Inspiração sem pesquisa é palpite. Pesquisa sem inspiração é planilha.",
      "Aquela criança curiosa que vivia na diretoria porque conversava demais pegou um foguete e chegou até aqui.",
    ],
  },
];
