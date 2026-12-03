/* Cases do portfólio de redator.
   Cada case: título que já é copy, um parágrafo de contexto e o texto em si.
   Ordem do array = ordem da home. */

export type CaseImage = { src: string; alt: string };
export type CaseVideo = { src: string; poster: string; title: string; note: string };

export interface Case {
  slug: string;
  title: string;
  client: string;
  kind: string;
  year: string;
  label: string;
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
    kind: "Posicionamento e campanha",
    year: "2026",
    label: "Projeto de escola · Bluehook #45",
    lead: [
      "A Mirá vende coleira de miçanga com o nome do pet. Produto bonito e fácil de copiar: qualquer loja de bairro faz igual em uma tarde. O briefing pedia um posicionamento que a concorrência não conseguisse imitar.",
      "A resposta veio de uma pergunta. Uma aliança guarda uma história, uma fotografia guarda uma memória, uma medalha guarda um momento. Por que a joia do pet não pode guardar um vínculo? A Mirá deixa de vender acessório e passa a dar forma a uma relação. A assinatura cutuca o tutor que ama muito e compra qualquer coisa.",
      "Em volta dela, a revista proprietária ÚNICO. e a ação de adoção Mirá Quem Falta?, que usa a coleira vazia como convite.",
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
      ["Redação", "Caio Vinícios"],
      ["Direção de arte", "Em dupla, time 07"],
      ["Contexto", "Bluehook #45, Redhook School"],
    ],
  },
  {
    slug: "sebrae",
    title: "Volto já.",
    client: "Sebrae",
    kind: "Campanha integrada",
    year: "2026",
    label: "Projeto especulativo · não veiculado",
    lead: [
      "Campanha fantasma, feita para a vaga de redação da NOVA em Brasília. A ideia parte das plaquinhas escritas à mão no comércio de bairro.",
    ],
    external: "/nova",
    credits: [["Redação e ideia", "Caio Vinícios"]],
  },
  {
    slug: "patifaria",
    title: "Patifaria.",
    client: "Vivo · Regional Centro-Oeste",
    kind: "Endomarketing · série em vídeo",
    year: "2025",
    label: "Ideia criada no estágio",
    lead: [
      "Na Vivo Centro-Oeste, treinamento de compliance era live de duas horas com câmera fechada. O vendedor entrava, assinava a presença e voltava para o balcão. Quando alguém errava na loja, a conta caía no marketing: ninguém tinha avisado.",
      "A regional já tinha uma pessoa que todo vendedor conhecia: a Pathy Faria, instrutora que roda o Centro-Oeste inteiro dando treinamento. Transformei a Pathy em mascote 3D e o sobrenome dela em formato. Patifaria virou uma novelinha no jeito das que fazem sucesso no TikTok: episódios curtos, em 9:16, mandados pelo WhatsApp das lojas.",
      "Cada episódio mostra uma patifaria que alguém quase comete. A regra de compliance aparece no desfecho, quando a Pathy chega.",
    ],
    images: [{ src: "/img/vivo/vivo-08.jpg", alt: "Mascote 3D da Pathy Faria com camiseta da Vivo" }],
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
    lead: [
      "A regional queria o primeiro lugar no ranking nacional das provas de vendedor. O vendedor queria vender. Ninguém assistia aulão, o PDF só abria quando aparecia uma dúvida no balcão e a aula gravada rodava sozinha enquanto ele atendia cliente.",
      "Criei um formato que cabe na pausa do café. Um minuto, quatro blocos de 15 segundos com cara de stories, barra de progresso no topo, mandado no WhatsApp das lojas. A pauta de cada edição saía das questões que a turma mais errava nos simulados: preço, regra, fluxo de loja, compliance.",
      "Escrevi com humor e editei no exagero. O vídeo virou print, virou figurinha e circulou sem a gente empurrar. As notas dos simulados subiram depois que o formato entrou.",
    ],
    images: [{ src: "/img/vivo/vivo-09.jpg", alt: "Logo do formato CO em 1 minuto" }],
    credits: [
      ["Ideia, roteiro, identidade e edição", "Caio Vinícios"],
      ["Onde", "Marketing da Vivo, regional Centro-Oeste"],
    ],
  },
  {
    slug: "passa-a-cola",
    title: "Passa a cola.",
    client: "Dayse Amarilio · PSB 40222",
    kind: "Ferramenta digital de campanha",
    year: "2026",
    label: "Veiculado · campanha eleita",
    lead: [
      "Na eleição de 2026, o eleitor do DF digitou seis votos na urna. Muita gente chega na cabine sem nenhum número decorado, e a colinha de papel morre no bolso da calça.",
      "Fiz uma colinha que nasce no celular, na ordem exata da urna, com a Dayse já no lugar de distrital. O botão principal tem o nome do gesto que a gente quer provocar: passar cola. Quem monta a sua manda o link para o grupo da família, e a 40222 vai junto. Para quem tem medo da urna, um simulador com o som do CONFIRMA.",
      "A Dayse Amarilio foi eleita deputada distrital.",
    ],
    linesTitle: "O texto da ferramenta",
    lines: [
      "Monte sua colinha.",
      "A urna pede seis votos, nesta ordem.",
      "Passar cola.",
      "Já está na sua colinha. Na urna, digite 40222 e aperte CONFIRMA.",
      "Suas escolhas ficam só neste aparelho.",
    ],
    images: [
      { src: "/img/web/colinha-1.jpg", alt: "Tela da colinha digital 40222" },
      { src: "/img/web/colinha-2.jpg", alt: "Simulador de urna da colinha 40222" },
    ],
    link: { href: "/colinha", label: "Abrir a colinha" },
    credits: [
      ["Ideia, texto e produto", "Caio Vinícios"],
      ["Campanha", "Dayse Amarilio, deputada distrital (PSB)"],
    ],
  },
  {
    slug: "a-cruz",
    title: "A cruz era de cenário.",
    client: "Pré-candidato a deputado distrital",
    kind: "Roteiros · filme e tráfego pago",
    year: "2026",
    label: "Veiculado · Incine Comunicação",
    lead: [
      "Durante onze anos, o pré-candidato interpretou Jesus na maior Via Sacra do Distrito Federal. O filme de apresentação parte dessa imagem e muda de lado: a cruz que ele carregava morro acima era de cenário, e a de quem assistia lá embaixo pesava de verdade.",
      "A anáfora “briguei pra tirar a cruz de quem” organiza três frentes de mandato sem transformar o texto em prestação de contas. Abaixo, o roteiro inteiro e duas peças curtas da mesma conta.",
    ],
    script: {
      title: "Roteiro · filme de apresentação",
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
        title: "A caixa",
        note: "Peça de tráfego pago. Abre em uma caixa velha embaixo da cama, sem apresentar o candidato: quem abre se apresentando perde o polegar nos três primeiros segundos.",
      },
      {
        src: "/videos/incine-ad-concurso.mp4",
        poster: "/videos/poster-ad-concurso.jpg",
        title: "O concurso",
        note: "Um gesto só, o dedo correndo a lista de aprovados. Frases curtas, com o anticlímax guardado para a última.",
      },
    ],
    credits: [
      ["Roteiro", "Caio Vinícios"],
      ["Agência", "Incine Comunicação"],
    ],
  },
];

export const getCase = (slug?: string) => CASES.find((c) => c.slug === slug);

/* Títulos soltos, agrupados por trabalho. Só frase escrita por mim. */
export const TITULOS: { from: string; slug?: string; lines: string[] }[] = [
  {
    from: "Mirá Pet & Co",
    slug: "mira",
    lines: ["Não basta amar, tem que Mirá.", "Tem nome, tem história. Tem Mirá.", "Mirá Quem Falta?"],
  },
  {
    from: "Sebrae · especulativo",
    lines: [
      "Volto em 5 minutos. Se a loja não anda sem você, ela tem um problema de cinco minutos.",
      "Fiado só amanhã. O caixa organizado pode ser hoje.",
      "Sebrae. A gente lê o que o seu negócio escreve.",
    ],
  },
  {
    from: "Vivo",
    slug: "patifaria",
    lines: ["Patifaria.", "CO em 1 minuto."],
  },
  {
    from: "Colinha 40222",
    slug: "passa-a-cola",
    lines: ["Passar cola.", "A urna pede seis votos, nesta ordem."],
  },
  {
    from: "Filme de apresentação",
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
      "A régua já existe. O resto é ideia.",
    ],
  },
];
