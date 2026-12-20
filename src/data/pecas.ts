/* Peças usadas pelas abas. Ficam aqui para as páginas não importarem umas das outras. */
export { default as GDF_LOGO } from "@/assets/work-gdf-logo.jpg";

// GDF Feed
import feed1  from "@/assets/gdf-feed/feed-1.png";
import feed2  from "@/assets/gdf-feed/feed-2.png";
import feed3  from "@/assets/gdf-feed/feed-3.png";
import feed4  from "@/assets/gdf-feed/feed-4.png";
import feed5  from "@/assets/gdf-feed/feed-5.png";
import feed6  from "@/assets/gdf-feed/feed-6.png";
import feed7  from "@/assets/gdf-feed/feed-7.png";
import feed8  from "@/assets/gdf-feed/feed-8.jpg";
import feed9  from "@/assets/gdf-feed/feed-9.jpg";
import feed10 from "@/assets/gdf-feed/feed-10.jpg";
import feed11 from "@/assets/gdf-feed/feed-11.jpg";
import feed12 from "@/assets/gdf-feed/feed-12.png";
import feed13 from "@/assets/gdf-feed/feed-13.png";
import feed14 from "@/assets/gdf-feed/feed-14.jpg";
import feed15 from "@/assets/gdf-feed/feed-15.png";

// GDF Stories
import story1  from "@/assets/gdf-story/story-1.jpg";
import story2  from "@/assets/gdf-story/story-2.jpg";
import story3  from "@/assets/gdf-story/story-3.jpg";
import story4  from "@/assets/gdf-story/story-4.jpg";
import story5  from "@/assets/gdf-story/story-5.png";
import story6  from "@/assets/gdf-story/story-6.jpg";
import story7  from "@/assets/gdf-story/story-7.jpg";
import story8  from "@/assets/gdf-story/story-8.jpg";
import story9  from "@/assets/gdf-story/story-9.jpg";
import story10 from "@/assets/gdf-story/story-10.jpg";
import story11 from "@/assets/gdf-story/story-11.png";
import story12 from "@/assets/gdf-story/story-12.jpg";
import story13 from "@/assets/gdf-story/story-13.jpg";
import story14 from "@/assets/gdf-story/story-14.png";
import story15 from "@/assets/gdf-story/story-15.jpg";

// ABPC
import abpc1 from "@/assets/abpc/abpc-1.jpg";
import abpc2 from "@/assets/abpc/abpc-2.png";
import abpc3 from "@/assets/abpc/abpc-3.png";
import abpc4 from "@/assets/abpc/abpc-4.png";
import abpc5 from "@/assets/abpc/abpc-5.jpeg";

export const GDF_FEED   = [feed1,feed2,feed3,feed4,feed5,feed6,feed7,feed8,feed9,feed10,feed11,feed12,feed13,feed14,feed15];
export const GDF_STORY  = [story1,story2,story3,story4,story5,story6,story7,story8,story9,story10,story11,story12,story13,story14,story15];
export const ABPC_IMGS  = [abpc1,abpc2,abpc5];

export const BELAVIA_IMGS = [
  "/img/belavia/belavia-1.jpg",
  "/img/belavia/belavia-2.jpg",
  "/img/belavia/belavia-3.jpg",
  "/img/belavia/belavia-4.jpg",
  "/img/belavia/belavia-5.jpg",
  "/img/belavia/belavia-6.jpg",
  "/img/belavia/belavia-7.jpg",
  "/img/belavia/belavia-8.jpg",
  "/img/belavia/belavia-9.jpg",
];

export const BELAVIA_STORIES = [
  "/img/belavia/story-1.jpg",
  "/img/belavia/story-2.jpg",
  "/img/belavia/story-3.jpg",
  "/img/belavia/story-4.jpg",
  "/img/belavia/story-5.jpg",
  "/img/belavia/story-6.jpg",
];

export const VIVO_PUB = [1, 4, 5, 17, 18, 2].map((n) => `/img/vivo/vivo-${String(n).padStart(2, "0")}.jpg`);
export const VIVO_ENDO = [10, 11, 16, 19, 8, 13, 14, 3, 9, 15, 6, 7].map((n) => `/img/vivo/vivo-${String(n).padStart(2, "0")}.jpg`);
export const TAREA_REDES = [2, 6, 3, 7, 13, 12, 5, 11, 10, 8, 15, 9].map((n) => `/img/tarea/tarea-${String(n).padStart(2, "0")}.jpg`);
export const TAREA_KIT = [16, 14, 9].map((n) => `/img/tarea/tarea-${String(n).padStart(2, "0")}.jpg`);

export const COLINHA_IMGS = ["/img/web/colinha-1.jpg", "/img/web/colinha-2.jpg"];
export const PORTFOLIO_IMGS = ["/img/web/portfolio-1.jpg", "/img/web/portfolio-2.jpg"];

/* ─── Campanha Dayse Amarilio 40222 ─── */
export const DAYSE_VIDEOS = [
  {
    key: "carreata",
    kind: "Motion",
    title: "Vem pra carreata",
    subtitle: "Texto que acompanha o movimento da câmera e a candidata passando na frente dos grafismos.",
    tags: ["Motion", "Rastreamento", "Recorte"],
    src: "/videos/dayse-carreata.mp4",
    poster: "/videos/poster-dayse-carreata.jpg",
    what: "Recriei a linguagem de um reel de referência sem After Effects. Converti o vídeo do iPhone de HDR para SDR, recortei a Dayse quadro a quadro com IA para ela passar na frente do texto e rastreei o movimento da câmera para os grafismos ficarem presos à cena. Tudo na paleta oficial da campanha.",
  },
  {
    key: "urna",
    kind: "Motion",
    title: "Urna 40222",
    subtitle: "A urna digitando o número, com o bipe real. Peça curta para a reta final.",
    tags: ["Motion Design", "Som", "Mobilização"],
    src: "/videos/dayse-urna.mp4",
    poster: "/videos/poster-dayse-urna.jpg",
    what: "Animei a urna eletrônica digitando 40222, quadro a quadro, e exportei também com fundo transparente para a equipe aplicar por cima de qualquer vídeo. O som é o bipe real da urna, sincronizado com cada tecla e com o CONFIRMA.",
  },
  {
    key: "outofcontext",
    kind: "Humor",
    title: "Out of Context 40222",
    subtitle: "Bastidor fora de contexto, no formato que a internet já sabe ler.",
    tags: ["Humor", "Decupagem", "Ritmo"],
    src: "/videos/dayse-out-of-context.mp4",
    poster: "/videos/poster-dayse-out-of-context.jpg",
    what: "Decupei o bastidor da campanha atrás dos momentos que funcionam sem explicação e montei no ritmo do formato, com abertura e cartela 40222 próprias. Troquei a música de terceiros dos clipes por um trecho do jingle da campanha.",
  },
  {
    key: "lapadas",
    kind: "Humor",
    title: "Top 8 lapadas da Dayse",
    subtitle: "As falas mais afiadas dela na Câmara Legislativa, em formato de ranking.",
    tags: ["Meme", "Roteiro", "Edição"],
    src: "/videos/dayse-8-lapadas.mp4",
    poster: "/videos/poster-dayse-8-lapadas.jpg",
    what: "Selecionei e ordenei as falas da Dayse no plenário da CLDF do menor para o maior impacto, intercaladas com reações no formato de meme. Capa, legenda dinâmica e tarja legal exigida pela lei eleitoral.",
  },
  {
    key: "minhaluta",
    kind: "Reel editorial",
    title: "Essa é a minha luta",
    subtitle: "Entrevista em duas câmeras, arquivo de TV e uma homenagem no fim.",
    tags: ["Narrativa", "Montagem", "Legenda"],
    src: "/videos/dayse-minha-luta.mp4",
    poster: "/videos/poster-dayse-minha-luta.jpg",
    what: "Montei a entrevista alternando as duas câmeras, entrei com arquivo de telejornal no ponto em que a fala pede prova e fechei com a homenagem aos mais de 4.500 profissionais de saúde mortos na pandemia. A legenda segura quase dois minutos de feed.",
  },
  {
    key: "concursos",
    kind: "Corte vertical",
    title: "Concursos no DF",
    subtitle: "A live sobre concursos reeditada para o celular: entrevistador em cima, Dayse embaixo.",
    tags: ["Corte", "Formato 9:16", "Entrevista"],
    src: "/videos/dayse-concursos.mp4",
    poster: "/videos/poster-dayse-concursos.jpg",
    what: "Transcrevi a live inteira e escolhi os trechos que se sustentam sozinhos. Depois reeditei a conversa em 9:16, empilhando os dois rostos, para que funcionasse no feed sem perder nem a pergunta nem a resposta. Da mesma transcrição saíram ainda dez cortes temáticos.",
  },
];

/* ─── Mente Sabotadora e Conta Vazia (Aline Teotonio, educação financeira) ─── */
export const ALINE_VIDEOS = [27, 28, 29].map((n) => ({
  key: `aline-${n}`,
  kind: `Episódio #${n}`,
  title: `Mente Sabotadora #${n}`,
  subtitle: "Série semanal de educação financeira.",
  src: `/videos/aline-ep${n}.mp4`,
  poster: `/videos/poster-aline-ep${n}.jpg`,
  what: "O bruto chega com a vinheta pronta. Corto os respiros entre as palavras, ponho texto só nas frases-chave, meme de verdade onde a fala pede e uma trilha lo-fi bem de fundo, sem nada cobrindo o rosto dela. Cada episódio segue o padrão que a cliente aprovou no #28.",
}));

/* ─── Clara Wellness (gravado na cobertura) ─── */
export const CLARA_VIDEOS = [
  { key: "clara-protocolos", title: "Protocolos", src: "/videos/clara-protocolos.mp4", poster: "/videos/poster-clara-protocolos.jpg" },
  { key: "clara-plano", title: "Plano de saúde", src: "/videos/clara-plano.mp4", poster: "/videos/poster-clara-plano.jpg" },
  { key: "clara-perimenopausa", title: "Perimenopausa", src: "/videos/clara-perimenopausa.mp4", poster: "/videos/poster-clara-perimenopausa.jpg" },
].map((v) => ({
  ...v,
  kind: "Reel",
  subtitle: "Gravado na cobertura, editado para o feed.",
  what: "Marquei os trechos bons em uma ferramenta que montei para isso e cortei colado no começo de cada fala, sem respiro nem prompter vazando. Trilha cheia desde o primeiro quadro, legenda conferida contra a fala e transição com zoom só nas trocas de take.",
}));

/* ─── Método DPP (assessoria de imigração para Portugal) ─── */
export const DPP_VIDEOS = [
  { key: "dpp-treinamento", title: "Treinamento time DPP", src: "/videos/dpp-treinamento.mp4", poster: "/videos/poster-dpp-treinamento.jpg" },
  { key: "dpp-sua-ida", title: "Sua ida para Portugal", src: "/videos/dpp-sua-ida.mp4", poster: "/videos/poster-dpp-sua-ida.jpg" },
  { key: "dpp-sonho", title: "O sonho vira plano", src: "/videos/dpp-sonho-portugal.mp4", poster: "/videos/poster-dpp-sonho-portugal.jpg" },
].map((v) => ({
  ...v,
  kind: "Storymaker",
  subtitle: "Treinamento da equipe de vendas, Brasília.",
  what: "Antes do evento montei o mapa da sala com os cinco pontos de câmera, o roteiro de cada story e as perguntas dos depoimentos. No dia, gravei no celular e editei com texto na tela no padrão do perfil: título curto em caixa alta e a frase dita em caixa branca.",
}));

/* ─── Amostras em inglês (spec, fontes em Creative Commons Attribution) ─── */
export const EN_VIDEOS = [
  {
    key: "en-freedman",
    title: "Smart founders",
    src: "/videos/en-freedman-smart-founders.mp4",
    poster: "/videos/poster-en-freedman-smart-founders.jpg",
    subtitle: "How I Invest Podcast, with Jason Freedman.",
    what: "I opened on the claim that flips what founders believe about themselves, so the twist lands before the viewer can scroll. Then the list he gives (Google, Tesla, SpaceX, OpenAI) carries the middle, and the cut ends on his answer, grit. Vertical reframe that follows the speaker, including the reaction shot of the host.",
  },
  {
    key: "en-altman",
    title: "Terrible ideas",
    src: "/videos/en-altman-terrible-ideas.mp4",
    poster: "/videos/poster-en-altman-terrible-ideas.jpg",
    subtitle: "How to Start a Startup, lecture 1, with Sam Altman.",
    what: "A 45 minute lecture filmed wide, with one speaker reading from paper. I cut the 34 seconds where he describes Google, Facebook and Airbnb as ideas nobody wanted, and named them in the hook because he never says the names out loud.",
  },
  {
    key: "en-felix",
    title: "Regret",
    src: "/videos/en-felix-regret.mp4",
    poster: "/videos/poster-en-felix-regret.jpg",
    subtitle: "Bogleheads, with Ben Felix.",
    what: "An hour about investing, and the part that travels outside the finance audience is about regret. I started the cut on the research finding and stopped right after the line about missed chances getting heavier with time.",
  },
].map((v) => ({
  ...v,
  kind: "Short",
  rotuloWhat: "what I did",
}));
