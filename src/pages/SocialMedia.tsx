import { motion } from "framer-motion";
import { Aba, Projeto, Grupo, Telas, Filmes, Mosaico, useVisor } from "@/home/aba/Kit";
import { BELAVIA_IMGS, BELAVIA_STORIES, GDF_FEED, GDF_STORY, TAREA_REDES, VIVO_PUB, DAYSE_VIDEOS } from "@/data/pecas";

/* Social media: a mesma pessoa planeja a pauta, escreve, faz a arte e corta o vídeo.
   As peças são as mesmas de /design e /video, contadas pelo lado de quem cuida do perfil. */

const ROTINA = [
  { k: "Pauta", v: "o calendário e o assunto de cada post" },
  { k: "Texto", v: "legenda, carrossel, roteiro de Reels" },
  { k: "Arte", v: "feed e stories dentro da marca" },
  { k: "Vídeo", v: "corte, legenda na tela, trilha e capa" },
];

/* grade de perfil: o feed como o seguidor vê */
const Perfil = ({ nome, avatar, imgs, alt, onOpen }: { nome: string; avatar: string; imgs: string[]; alt: string; onOpen: (imgs: string[], i: number) => void }) => (
  <div className="max-w-[720px]">
    <div className="flex items-center gap-4 mb-5">
      <span className="w-14 h-14 rounded-full p-[3px] shrink-0" style={{ background: "var(--pen)" }}>
        <img src={avatar} alt={`Logo ${nome}`} className="w-full h-full rounded-full object-cover" style={{ outline: "3px solid var(--ink)" }} />
      </span>
      <div>
        <p className="font-medium text-[1.05rem]">{nome}</p>
        <p className="text-[0.9rem]" style={{ color: "var(--ash)" }}>{imgs.length} posts aqui, todos meus</p>
      </div>
    </div>
    <div className="grid grid-cols-3 gap-[3px]">
      {imgs.map((src, i) => (
        <motion.button
          key={src}
          type="button"
          onClick={() => onOpen(imgs, i)}
          data-cursor="ampliar"
          className="relative aspect-[4/5] overflow-hidden"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: (i % 9) * 0.04 }}
          whileHover="h"
        >
          <motion.img src={src} alt={`${alt} ${i + 1}`} loading="lazy" className="w-full h-full object-cover" variants={{ h: { scale: 1.08 } }} transition={{ duration: 0.5 }} />
        </motion.button>
      ))}
    </div>
  </div>
);

const SocialMedia = () => {
  const { abrir, visor } = useVisor();
  return (
    <Aba
      title="Social media"
      sub={<p>Escrevo a legenda, faço a arte e edito o vídeo. O post sai inteiro da mesma mão.</p>}
      fotos={[BELAVIA_STORIES[0], DAYSE_VIDEOS[0].poster, BELAVIA_IMGS[2], TAREA_REDES[1], GDF_STORY[1]]}
    >
      <section className="px-5 md:px-12 pb-20 md:pb-28">
        <ol className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6">
          {ROTINA.map((r, i) => (
            <motion.li
              key={r.k}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="relative"
            >
              <span className="font-tank uppercase text-[clamp(2.6rem,6vw,4.6rem)] leading-none block">{r.k}</span>
              <span className="italic text-[1.05rem] block mt-2 max-w-[22ch]" style={{ color: "var(--pen)" }}>{r.v}</span>
              {i < ROTINA.length - 1 && (
                <svg viewBox="0 0 60 20" className="hidden lg:block absolute top-6 -right-2 w-12 h-5" fill="none" stroke="var(--pen)" strokeWidth="2.6" strokeLinecap="round" aria-hidden>
                  <path d="M2 11 C 20 6, 36 15, 54 9 M46 3 L55 9 L47 16" />
                </svg>
              )}
            </motion.li>
          ))}
        </ol>
      </section>

      <Projeto
        nome="Bela Via"
        nota="assunto de obra explicado para quem só vê a rua pronta."
        meta="Construtora de pavimentação · freela pela Quatro Comunicação"
        quando="2026, em andamento"
        tags={["Feed", "Stories", "Série de conteúdo", "Construção civil"]}
        historia={[
          "Faço o feed e os stories da Bela Via. A série Engenharia Explica pega assunto de obra, como drenagem, inclinação da via e as camadas debaixo do asfalto, e explica para quem só vê a rua pronta.",
          "O sistema visual também é meu, então cada post novo já nasce dentro da marca.",
        ]}
      >
        <Perfil nome="Bela Via" avatar="/img/perfil/belavia.webp" imgs={BELAVIA_IMGS} alt="Bela Via, post" onOpen={abrir} />
        <Grupo>stories da série</Grupo>
        <Telas imgs={BELAVIA_STORIES} alt="Bela Via, story" onOpen={abrir} />
      </Projeto>

      <Projeto
        nome="Campanha 40222"
        nota="53 dias, mais de 70 peças. terminou eleita."
        meta="Dayse Amarilio, eleita deputada distrital · vídeo e redação"
        quando="ago a out 2026"
        tags={["Motion", "Humor", "Reel editorial", "Corte vertical"]}
      >
        <Filmes filmes={DAYSE_VIDEOS} />
      </Projeto>

      <Projeto
        nome="VGDF"
        nota="serviço público explicado em um quadrado, sem precisar abrir a legenda."
        meta="Vice-Governadoria do Distrito Federal · assessoria de comunicação"
        quando="abr a jun 2026"
        tags={["Comunicação pública", "Feed", "Stories", "Governo"]}
      >
        <Perfil nome="VGDF" avatar="/img/perfil/vgdf.webp" imgs={GDF_FEED} alt="Feed VGDF" onOpen={abrir} />
        <Grupo>stories</Grupo>
        <Telas imgs={GDF_STORY} alt="Story VGDF" onOpen={abrir} />
      </Projeto>

      <Projeto
        nome="Tarea"
        nota="perfil montado do zero, para quem trabalha lá e para quem ainda vai."
        meta="Tarea Management · estágio em marketing"
        quando="2023 a 2024"
        tags={["Perfil do zero", "Employer branding", "Feed"]}
      >
        <Perfil nome="Tarea" avatar="/img/perfil/tarea.webp" imgs={TAREA_REDES} alt="Tarea, post" onOpen={abrir} />
      </Projeto>

      <Projeto
        nome="Vivo"
        nota="tinha que parecer Vivo e falar com quem mora aqui."
        meta="Telefônica Brasil · estágio em marketing e comunicação"
        quando="2024 a 2026"
        tags={["Marca nacional", "Regional", "Post", "Story"]}
      >
        <Mosaico imgs={VIVO_PUB} alt="Vivo, peça" onOpen={abrir} />
      </Projeto>
      {visor}
    </Aba>
  );
};

export default SocialMedia;
