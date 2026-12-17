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
    title: "Você cresce. A Tule acompanha.",
    client: "Tule Moda Infantil · Santa Cruz, RN",
    kind: "Pitch · conceito, produto e rua",
    year: "2026",
    label: "2º lugar no Bluehook Creative Hackathon #49 · Redhook School",
    cover: { src: "/img/tule/v2/19.jpg", alt: "Crianças brincando de bambolê com a marca Tule" },
    note: "o tamanho que acaba vira volta à loja",
    lead: [
      "A Tule veste a infância potiguar há nove anos, em Parnamirim e Santa Cruz, com orçamento baixinho. O varejo infantil vive de data e de desconto, e a loja aparecia nas datas e sumia entre elas. Só que criança não espera o Dia das Crianças para crescer: o tamanho 2 mal estreou e já ficou pequeno.",
      "A virada foi trocar o calendário do varejo pelo calendário do crescimento. Daí saiu a assinatura, e em volta dela as ideias que bolei com o time: a Minha Altule, régua em que cada 10 cm crescidos valem 5% de desconto e um carimbo no passaporte da infância; os Tuletules, ursinhos feitos com os retalhos das roupas que ficaram pequenas; o Amarelinhão, uma amarelinha gigante pela cidade que termina na porta da loja.",
      "Na rua, faixas no estilo recado de bairro, com o Pai do Heitor sendo cobrado em público. Nas redes, a Iza, que passa na casa de quem trocou de tamanho levando bolo e roupa nova. O pitch ficou em segundo lugar no hackathon, entre equipes do Brasil e de fora.",
    ],
    linesTitle: "O texto",
    lines: [
      "Você cresce. A Tule acompanha.",
      "O tamanho 2 mal estreou e já ficou pequeno.",
      "E se a Tule seguisse o calendário do crescimento, e não o calendário do varejo?",
      "Cresceu 10 cm? Ganhou 5%.",
      "A roupa parou de ser roupa? Mas ninguém consegue parar a brincadeira.",
      "O caminho até a Tule agora é brincando.",
      "Pai do Heitor, compra roupa nova pro seu filho. Nada tá servindo mais!",
      "A roupa para de servir. A Tule continua servindo.",
    ],
    images: [
      { src: "/img/tule/v2/01.jpg", alt: "Capa do pitch da Tule Moda Infantil" },
      { src: "/img/tule/v2/07.jpg", alt: "E se a Tule seguisse o calendário do crescimento" },
      { src: "/img/tule/v2/10.jpg", alt: "Assinatura Você cresce. A Tule acompanha." },
      { src: "/img/tule/v2/11.jpg", alt: "Cada tamanho guarda uma primeira vez" },
      { src: "/img/tule/v2/13.jpg", alt: "Manifesto escrito na parede, ao lado da régua de altura" },
      { src: "/img/tule/v2/25.jpg", alt: "Minha Altule: cresceu 10 cm, ganhou 5%" },
      { src: "/img/tule/v2/26.jpg", alt: "Tuletules, ursinhos feitos de retalhos" },
      { src: "/img/tule/v2/21.jpg", alt: "Faixas de rua cobrando o Pai do Heitor" },
      { src: "/img/tule/v2/22.jpg", alt: "Amarelinhão, o caminho até a loja brincando" },
      { src: "/img/tule/v2/24.jpg", alt: "Achou? Pula. Mapa do Amarelinhão pela cidade" },
      { src: "/img/tule/v2/28.jpg", alt: "Conteúdo Primeiras vezes para as redes" },
      { src: "/img/tule/v2/31.jpg", alt: "A roupa para de servir. A Tule continua servindo." },
    ],
    credits: [
      ["Ideias e redação", "Caio Vinícios"],
      ["Contexto", "Pitch em equipe, Bluehook #49, Redhook School"],
      ["Direção", "Gabriel Lima"],
    ],
  },
  {
    slug: "padaria-das-familias",
    title: "Hoje, só tem eu no café.",
    client: "Padaria das Famílias",
    kind: "Filme de 30\" · rádio · mídia exterior",
    label: "Trabalho de faculdade · UnB",
    cover: { src: "/img/padaria/filme-2.jpg", alt: "Dona Dalva sozinha na cozinha, na abertura do comercial" },
    note: "o comercial é o coração",
    lead: [
      "O Cheiro das Boas Lembranças é um filme de 30 segundos. Dona Dalva passa o café da manhã sozinha, coado no pano, e três batidas na porta interrompem a rotina. É o entregador da Padaria das Famílias, com uma sacola de papel pardo e um cartão escrito Bom dia, Dona Dalva.",
      "Ela acha que é engano: “Eii, mocinho! Errou de porta. Hoje, só tem eu no café...”. Ele chega mais perto e responde baixinho: “Dona Dalva... esse cheirinho de boas lembranças nunca deixa ninguém sozinho. Né?”. Ela se vira, e a família inteira grita SURPRESA da mesa. No último plano, o entregador já tirou o boné e come pão de queijo no meio deles.",
      "Trabalho de Redação Publicitária na UnB, em trio com João Veloso e Felipe Augusto. Pão e café, qualquer padaria tem. A gente vendeu a lembrança que vem junto com o cheiro, e a campanha se espalha a partir do filme: uma carta escrita pela memória do leitor, um abrigo de ônibus que abre as portas, vans que rodam a cidade espalhando cheiro de pão, rádio e Spotify.",
    ],
    linesTitle: "O texto",
    lines: [
      "Eii, mocinho! Errou de porta. Hoje, só tem eu no café...",
      "Dona Dalva... esse cheirinho de boas lembranças nunca deixa ninguém sozinho. Né?",
      "Passa a manteiga aí, Dona Dalvo.",
      "Padaria das Famílias. Onde o aroma traz quem você ama.",
      "Oi! Lembra de mim? Sou um cantinho da sua cabeça onde guardamos as lembranças...",
      "Abrimos as portas! Entre! Vamos tomar um café?",
      "Sente o cheirinho. Levando boas lembranças.",
    ],
    images: [
      { src: "/img/padaria/filme-1.jpg", alt: "Café coado no pano, primeiro plano do comercial" },
      { src: "/img/padaria/filme-2.jpg", alt: "Dona Dalva sozinha na cozinha" },
      { src: "/img/padaria/filme-3.jpg", alt: "A família grita surpresa em volta da mesa" },
      { src: "/img/padaria/15.jpg", alt: "Carta verbovisual da memória" },
      { src: "/img/padaria/16.jpg", alt: "Abrigo de ônibus com a porta aberta" },
      { src: "/img/padaria/17.jpg", alt: "Van com a frase Sente o cheirinho" },
      { src: "/img/padaria/18.jpg", alt: "Van com a frase Levando boas lembranças" },
    ],
    link: { href: "/docs/padaria-familias.pdf", label: "Ler o roteiro técnico do filme (PDF)" },
    credits: [
      ["Redação e roteiro", "Caio Vinícios, João Veloso e Felipe Augusto"],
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
      "Hoje, só tem eu no café...",
      "Esse cheirinho de boas lembranças nunca deixa ninguém sozinho. Né?",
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
