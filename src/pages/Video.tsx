import { motion } from "framer-motion";
import { Aba, Projeto, Filmes } from "@/home/aba/Kit";
import { DAYSE_VIDEOS, ALINE_VIDEOS, CLARA_VIDEOS } from "@/data/pecas";
import workFreela1 from "@/assets/work-freela-1.jpg";
import workFreela3 from "@/assets/work-freela-3.jpg";
import videoRedesSociais from "@/assets/video-redes-sociais.jpeg";

/* Trabalho que ainda não tem arquivo de vídeo no site abre fora, em uma capa grande. */
const Fora = ({ src, alt, href, rotulo }: { src: string; alt: string; href: string; rotulo: string }) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    data-cursor="assistir"
    className="group relative block overflow-hidden aspect-video max-w-[780px]"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7 }}
    whileHover={{ rotate: -0.8, scale: 1.01 }}
  >
    <img src={src} alt={alt} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
    <span className="absolute left-4 bottom-4 md:left-6 md:bottom-6 inline-flex items-center gap-3 pl-2 pr-5 py-2 font-medium" style={{ background: "var(--pen)", color: "var(--ink)" }}>
      <span className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: "var(--ink)" }}>
        <svg viewBox="0 0 24 24" className="w-4 h-4 ml-0.5" fill="var(--pen)" aria-hidden><path d="M7 4.5v15l12.5-7.5z" /></svg>
      </span>
      {rotulo}
    </span>
  </motion.a>
);

const Video = () => (
  <Aba
    title="Vídeo"
    sub={<p>Escrevo o que vou filmar. Depois corto o que filmei.</p>}
    fotos={[DAYSE_VIDEOS[2].poster, CLARA_VIDEOS[0].poster, DAYSE_VIDEOS[3].poster, ALINE_VIDEOS[1].poster, DAYSE_VIDEOS[0].poster]}
  >
    <Projeto
      nome="Campanha 40222"
      nota="53 dias, mais de 70 peças. terminou eleita."
      meta="Dayse Amarilio, eleita deputada distrital · editor de vídeo e redator"
      quando="Brasília, ago a out 2026"
      tags={["Motion", "Humor", "Reel editorial", "Corte vertical"]}
      boneco={{ pose: "tracking", fala: "travelling" }}
      historia={[
        "Foram 53 dias e mais de 70 peças, de corte de discurso a meme, para uma campanha que terminou eleita.",
        "Aqui estão seis, escolhidas para mostrar o alcance: motion, humor, reel editorial e corte de entrevista. Cada uma abre com o que eu fiz nela.",
      ]}
    >
      <Filmes filmes={DAYSE_VIDEOS} />
    </Projeto>

    <Projeto
      nome="Mente Sabotadora"
      nota="um episódio atrás do outro. respiro nenhum."
      meta="Série Mente Sabotadora e Conta Vazia · Aline Teotonio, educação financeira"
      quando="freela, nov 2026"
      tags={["Edição", "Texto na tela", "Meme", "Trilha"]}
      boneco={{ pose: "agachado", fala: "plano baixo" }}
      historia={[
        "A Aline grava uma série de episódios sobre dinheiro e autossabotagem. O bruto chega com a vinheta pronta e o resto é comigo: cortar cada respiro entre as palavras, que a cliente final não perdoa, e decidir quais frases merecem ir para a tela.",
        "Texto só nas frases-chave, meme de verdade no lugar de emoji, trilha lo-fi quase sem bateria lá no fundo e uma regra fixa: nada cobre o rosto dela.",
      ]}
    >
      <Filmes filmes={ALINE_VIDEOS} />
    </Projeto>

    <Projeto
      nome="Clara Wellness"
      nota="gravado na cobertura. cortado colado na fala."
      meta="Clara Wellness · Reels de saúde feminina"
      quando="freela, dez 2026"
      tags={["Edição", "Corte", "Trilha", "Legenda"]}
      boneco={{ pose: "panoramica", fala: "panorâmica" }}
      historia={[
        "Os vídeos da Clara Wellness foram gravados em uma cobertura, de blazer e com o céu atrás. Para escolher os takes, montei uma página onde eu marcava os trechos bons, e a edição saía dali.",
        "Cada corte entra colado no começo da fala, sem respiro e sem o prompter vazando. Trilha house lenta cheia desde o primeiro quadro, zoom só nas trocas de take e legenda conferida palavra por palavra.",
      ]}
    >
      <Filmes filmes={CLARA_VIDEOS} />
    </Projeto>

    <Projeto
      nome="Luz da Meia Noite"
      nota="a decisão mais cara de uma cena costuma ser o que fica de fora."
      meta="Curta-metragem · 12 minutos · UnB"
      tags={["Roteiro", "Direção de cena", "Edição", "Color grading"]}
      boneco={{ pose: "plongee", fala: "plongée" }}
      historia={[
        "Luz da Meia Noite tem 12 minutos e foi rodado na UnB. Foi ali que eu aprendi que a decisão mais cara de uma cena costuma ser o que fica de fora dela: o silêncio que você não corta, a luz que você recusa.",
        "Do curta ao vídeo do KickOff 2024, eu pego o projeto no roteiro e só largo no color grading.",
      ]}
    >
      <Fora src={workFreela1} alt="Luz da Meia Noite" href="https://caio-portifolio.my.canva.site/freela-1" rotulo="assistir o curta" />
    </Projeto>

    <Projeto
      nome="Ao vivo"
      nota="câmera, switcher, mesa de som e luz. e ninguém pode errar."
      meta="Transmissão ao vivo · OBS · StreamYard"
      tags={["Live", "Direção técnica", "Som e luz"]}
      boneco={{ pose: "rasteiro", fala: "take rasteiro" }}
      historia={[
        "Estruturei transmissões do zero: câmera, switcher, OBS e StreamYard, mesa de som e iluminação.",
        "Do talk show \"Culto On Us\" a eventos completos ao vivo, com direção técnica e criativa de ponta a ponta.",
      ]}
    >
      <Fora src={workFreela3} alt="Transmissão ao vivo" href="https://caio-portifolio.my.canva.site/freela-2" rotulo="ver as transmissões" />
    </Projeto>

    <Projeto
      nome="Redes"
      nota="os três primeiros segundos decidem tudo."
      meta="CapCut Pro · Reels · TikTok · Stories"
      tags={["CapCut Pro", "Reels", "TikTok", "Edição mobile"]}
      boneco={{ pose: "detalhe", fala: "close-up" }}
      historia={[
        "Vídeo nas redes não tem pausa. O corte, a trilha entrando junto com a virada, o texto aparecendo no frame exato.",
        "Edito no CapCut Pro para Reels, TikTok e Stories. Se uma transição não tiver motivo pra existir, ela sai.",
      ]}
    >
      <Fora src={videoRedesSociais} alt="Edição de vídeo para redes sociais" href="https://drive.google.com/drive/folders/1rfZfoMhUr2QhpgjHAUXOGXVlk7IfSaDT?usp=sharing" rotulo="ver a pasta de edições" />
    </Projeto>
  </Aba>
);

export default Video;
