import { motion } from "framer-motion";
import { Aba, Risco } from "@/home/aba/Kit";
import { DAYSE_VIDEOS, GDF_FEED, VIVO_PUB, TAREA_REDES } from "@/data/pecas";
import aboutPhoto from "@/assets/about-photo.jpg";
import guardiao from "@/assets/work-guardiao-3.jpg";

const EASE = [0.16, 1, 0.3, 1] as const;

/* cada parágrafo vem com as peças de onde ele aconteceu, jogadas na margem */
const TRECHOS: { texto: React.ReactNode; imgs: string[]; nota: string }[] = [
  {
    texto: (
      <>
        Formado em <b>Publicidade e Propaganda na UnB</b>, nascido no meio do caminho entre a redação e a direção de arte. Nunca consegui escolher um lado, e virou vantagem: entrego o conceito e também a peça pronta no mesmo pacote.
      </>
    ),
    imgs: [VIVO_PUB[0], TAREA_REDES[0]],
    nota: "texto e arte na mesma mão",
  },
  {
    texto: (
      <>
        Acabei de sair da <b>campanha da Dayse Amarilio (PSB), eleita deputada distrital</b>, onde fui editor de vídeo e redator. Antes, na <b>Incine Comunicação</b>, escrevi e editei para três pré-candidatos do DF. Estou disponível para começar agora.
      </>
    ),
    imgs: [DAYSE_VIDEOS[3].poster, DAYSE_VIDEOS[0].poster],
    nota: "53 dias, terminou eleita",
  },
  {
    texto: (
      <>
        Na <b>Vice-Governadoria do Distrito Federal</b> criei peças institucionais e a logo da VGDF a partir da nova identidade do GDF. Passei também pela <b>Vivo</b>, onde participei da campanha "Coração do Brasil" com a Ana Castela, e pela <b>Tarea</b>, com endomarketing e marca empregadora.
      </>
    ),
    imgs: [GDF_FEED[0], VIVO_PUB[3]],
    nota: "de governo a telecom",
  },
  {
    texto: (
      <>
        Estudo redação publicitária na <b>Redhook School</b>. Hoje faço parte da <b>Redhook Creative Community (RCC)</b> e sou mentorado por{" "}<a href="https://www.linkedin.com/in/jwresende/" target="_blank" rel="noreferrer" data-cursor="linkedin" className="font-bold underline decoration-[var(--pen)] decoration-2 underline-offset-4">João Resende</a>, redator e diretor de criação com passagens por WMcCann, Artplan, F/Nazca e DPZ.
      </>
    ),
    imgs: ["/img/redhook/redhook-card.webp"],
    nota: "minha escola de redação",
  },
  {
    texto: (
      <>
        Produzo audiovisual <b>desde 2016</b>. Comecei fazendo conteúdo curto no celular e nunca parei. Como voluntário no Jovens Líderes pela Paz, fiz criação e mídia em um projeto que <b>venceu o Prêmio LED, da TV Globo</b>.
      </>
    ),
    imgs: [guardiao],
    nota: "câmera na mão há dez anos",
  },
];

const NUMEROS = [
  { n: "10", l: "anos de audiovisual" },
  { n: "20+", l: "projetos entregues" },
  { n: "5", l: "empresas" },
];

const Sobre = () => (
  <Aba title="Quem é Caio?" sub={<p>Redator e diretor de arte. Escrevo, dirijo e edito. Geralmente a mesma peça.</p>}>
    <section className="px-5 md:px-12 pb-20 grid lg:grid-cols-[minmax(0,0.8fr)_1.2fr] gap-12 lg:gap-20 items-start">
      <motion.figure
        className="lg:sticky lg:top-28 relative"
        initial={{ opacity: 0, rotate: 0, y: 30 }}
        animate={{ opacity: 1, rotate: -2, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
        whileHover={{ rotate: 0 }}
      >
        <img src={aboutPhoto} alt="Caio Vinícios" className="block w-full h-auto object-contain" style={{ outline: "8px solid var(--bone)" }} />
        <figcaption className="absolute -bottom-9 right-2 italic text-[1.2rem] rotate-[-3deg]" style={{ color: "var(--pen)" }}>
          oi de novo.
        </figcaption>
      </motion.figure>

      <div className="space-y-20 md:space-y-28 pt-6">
        {TRECHOS.map((t, i) => (
          <motion.div
            key={i}
            className="grid md:grid-cols-[1fr_200px] gap-8 items-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <p className="text-[1.15rem] md:text-[1.3rem] leading-[1.6] [&_b]:font-semibold [&_b]:text-[var(--bone)]" style={{ color: "rgba(243,239,230,0.82)" }}>
              {t.texto}
            </p>
            <div className="relative h-[200px] md:h-[240px]">
              {t.imgs.map((src, k) => (
                <motion.img
                  key={src}
                  src={src}
                  alt=""
                  loading="lazy"
                  className="absolute w-[62%] md:w-[70%] h-auto"
                  style={{ left: k ? "34%" : "0%", top: k ? "22%" : "0%", outline: "4px solid var(--bone)" }}
                  initial={{ rotate: 0 }}
                  whileInView={{ rotate: k ? 6 : -5 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  whileHover={{ rotate: 0, scale: 1.08, zIndex: 5 }}
                />
              ))}
              <span className="absolute -bottom-6 left-0 italic text-[0.98rem] whitespace-nowrap" style={{ color: "var(--pen)" }}>
                {t.nota}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>

    <section className="px-5 md:px-12 py-20 border-t" style={{ borderColor: "var(--line)" }}>
      <blockquote className="font-tank uppercase text-[clamp(2.2rem,5.4vw,5rem)] leading-[0.95] max-w-[20ch]">
        Inspiração sem pesquisa é palpite. Pesquisa sem inspiração é planilha.
      </blockquote>
      <p className="italic text-[1.3rem] mt-4" style={{ color: "var(--pen)" }}>
        meu eureka acontece quando os dois param de brigar.
      </p>
      <Risco className="block w-[min(300px,50%)] h-4 mt-2" />
      <ul className="mt-16 grid grid-cols-3 gap-6 max-w-[900px]">
        {NUMEROS.map((x) => (
          <li key={x.l}>
            <span className="font-tank text-[clamp(3.4rem,8vw,7rem)] leading-none block" style={{ color: "var(--pen)" }}>{x.n}</span>
            <span className="text-[1rem] block mt-1">{x.l}</span>
          </li>
        ))}
      </ul>
    </section>
  </Aba>
);

export default Sobre;
