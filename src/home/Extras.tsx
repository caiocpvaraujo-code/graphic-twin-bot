import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useWipe } from "./Wipe";
import storyImg from "@/assets/work-pizzamar-1.jpg";

/* Antes que você pergunte: cada resposta começa com um rascunho que a caneta risca. */
const FAQ: { q: string; draft: string; a: string }[] = [
  {
    q: "Você é redator ou diretor de arte?",
    draft: "os dois.",
    a: "Redator. Os outros lados da minha criação eu fui desenvolvendo ao longo do tempo, e o que me faz ser um excelente redator é ser um bom diretor de arte.",
  },
  {
    q: "Topa freela?",
    draft: "depende.",
    a: "Topo. Manda o briefing que eu respondo agora mesmo.",
  },
  {
    q: "Usa IA?",
    draft: "nunca.",
    a: "Uso. Já disseram em Cannes Lions que a melhor dupla de criação hoje é um brasileiro e uma inteligência artificial. Só que a minha criatividade não vai ser substituída: nem por uma IA, nem pelo outro redator que você tá pensando em contratar.",
  },
  {
    q: "Por que eu deveria te chamar?",
    draft: "porque sim.",
    a: "Porque você leu até aqui. No mínimo, eu sou alguém interessante.",
  },
  {
    q: "Sabe fazer café?",
    draft: "não.",
    a: "Sei. E sei marcar um também.",
  },
];

export const Perguntas = () => {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="perguntas" className="relative z-[2] px-5 md:px-12 py-24 md:py-32">
      <h2 className="font-tank uppercase leading-[0.86] text-[clamp(3rem,8vw,7rem)] max-w-[12ch]">Antes que você pergunte</h2>
      <ul className="mt-12 border-b" style={{ borderColor: "var(--line)" }}>
        {FAQ.map((f, i) => {
          const on = open === i;
          return (
            <li key={f.q} className="border-t" style={{ borderColor: "var(--line)" }}>
              <button
                type="button"
                aria-expanded={on}
                onClick={() => setOpen(on ? null : i)}
                data-cursor={on ? "fechar" : "responde"}
                className="w-full flex items-center justify-between gap-6 py-6 text-left"
              >
                <span className="text-[clamp(1.25rem,2.4vw,1.9rem)] font-medium leading-tight">{f.q}</span>
                <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="none" stroke="var(--pen)" strokeWidth="2.4" aria-hidden>
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <motion.line x1="12" y1="4" x2="12" y2="20" animate={{ scaleY: on ? 0 : 1 }} style={{ originY: "12px" }} />
                </svg>
              </button>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: "auto" }}
                    exit={{ height: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pb-8 max-w-[62ch] text-[1.05rem] md:text-[1.15rem] leading-relaxed">
                      <span className="relative inline-block mr-3 italic" style={{ color: "var(--ash)" }}>
                        {f.draft}
                        <svg viewBox="0 0 100 20" preserveAspectRatio="none" className="absolute inset-x-[-6%] top-[30%] w-[112%] h-[45%]" aria-hidden>
                          <motion.path
                            d="M2 12 C 30 6, 60 16, 98 8"
                            stroke="var(--pen)"
                            strokeWidth="5"
                            fill="none"
                            strokeLinecap="round"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ delay: 0.25, duration: 0.35 }}
                          />
                        </svg>
                      </span>
                      <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }}>
                        {f.a}
                      </motion.span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

/* Outras faces como conteúdo de assinante: a vitrine fica borrada até a pessoa "assinar" de graça. */
const DOORS = [
  { to: "/social", t: "Social media", n: "Belavia, VGDF, Tarea, campanha 40222", img: "/img/belavia/belavia-4.jpg" },
  { to: "/design", t: "Direção de arte / design", n: "Vivo, Vice-Governadoria do DF, Belavia", img: "/img/vivo/vivo-01.jpg" },
  { to: "/video", t: "Edição de vídeo", n: "70 peças em 53 dias na campanha da Dayse", img: "/videos/poster-dayse-carreata.jpg" },
  { to: "/storymaker", t: "Storymaker", n: "cobertura em tempo real, celular na mão", img: storyImg },
];

export const Bonus = () => {
  const [unlocked, setUnlocked] = useState(false);
  const go = useWipe();
  return (
    <section id="bonus" className="relative z-[2] px-5 md:px-12 py-24 md:py-32">
      <h2 className="font-tank uppercase leading-[0.86] text-[clamp(3rem,8vw,7rem)] mb-10 md:mb-14">As outras faces</h2>
      <div className="relative min-h-[460px]">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-8 md:gap-6">
        {DOORS.map((d, i) => (
          <motion.a
            key={d.to}
            href={d.to}
            onClick={(e) => {
              e.preventDefault();
              if (unlocked) go(d.to, d.t);
            }}
            tabIndex={unlocked ? 0 : -1}
            aria-hidden={!unlocked}
            data-cursor={unlocked ? "entrar" : undefined}
            className="group block"
            animate={{ filter: unlocked ? "blur(0px)" : "blur(14px)", opacity: unlocked ? 1 : 0.55 }}
            transition={{ delay: unlocked ? i * 0.08 : 0, duration: 0.7 }}
          >
            <div className="overflow-hidden aspect-[4/5]">
              <img src={d.img} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]" />
            </div>
            <h3 className="font-tank uppercase text-[clamp(1.3rem,2.4vw,2.2rem)] leading-[0.92] mt-3 md:mt-4 group-hover:text-[var(--pen)] transition-colors">
              {d.t}
            </h3>
            <p className="text-[0.9rem] mt-1" style={{ color: "var(--ash)" }}>
              {d.n}
            </p>
          </motion.a>
        ))}
      </div>

      <AnimatePresence>
        {!unlocked && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.4 }}
          >
            <div className="max-w-[460px] text-center px-7 py-9" style={{ background: "var(--bone)", color: "var(--ink)" }}>
              <svg viewBox="0 0 40 40" className="w-10 h-10 mx-auto" fill="none" aria-hidden>
                <rect x="8" y="18" width="24" height="17" stroke="var(--ink)" strokeWidth="3" />
                <path d="M13 18 V12 a7 7 0 0 1 14 0 V18" stroke="var(--ink)" strokeWidth="3" />
              </svg>
              <p className="font-tank uppercase text-[2.2rem] leading-[0.95] mt-4">Conteúdo exclusivo para assinantes</p>
              <p className="mt-3 text-[1rem] leading-snug">
                As outras faces do Caio: social media, arte, vídeo e storymaker. Plano Premium por R$ 0,00 ao mês, sem fidelidade.
              </p>
              <button
                type="button"
                onClick={() => setUnlocked(true)}
                data-cursor="assinar"
                className="mt-6 px-6 py-3.5 font-medium text-[1rem]"
                style={{ background: "var(--pen)", color: "var(--ink)" }}
              >
                Assinar de graça
              </button>
              <p className="mt-3 text-[0.78rem] italic" style={{ color: "#5d564c" }}>
                cancela quando quiser, em um clique. Juro.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </section>
  );
};
