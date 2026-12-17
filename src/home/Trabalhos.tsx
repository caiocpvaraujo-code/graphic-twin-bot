import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CASES, type Case } from "@/data/cases";
import { useWipe } from "./Wipe";
import curtaCover from "@/assets/work-freela-1.jpg";

/* Trabalhos de redação como lista de linhas. Passou o mouse, a linha abre e mostra a peça.
   Clicou, a tinta laranja leva para o case sem cara de página recarregando.
   O que foi feito na faculdade ou por conta própria vai para o Playground. */

const isPlay = (c: Case) => /faculdade|autoral/i.test(c.label);
const MAIN = CASES.filter((c) => !isPlay(c));
type PlayItem = Pick<Case, "slug" | "title" | "label" | "cover" | "external">;
const PLAY: PlayItem[] = [
  ...CASES.filter(isPlay),
  {
    slug: "luz-da-meia-noite",
    title: "Luz da Meia Noite",
    label: "Curta-metragem · Trabalho de faculdade · UnB",
    cover: { src: curtaCover, alt: "Cena do curta Luz da Meia Noite" },
    external: "https://caio-portifolio.my.canva.site/freela-1",
  },
];
const hoverable = () => window.matchMedia("(hover: hover)").matches;

const Row = ({ c, open, setOpen }: { c: Case; open: boolean; setOpen: (s: string | null) => void }) => {
  const go = useWipe();
  const target = c.external || `/trabalhos/${c.slug}`;
  const click = () => {
    if (!hoverable() && !open) {
      setOpen(c.slug);
      return;
    }
    if (c.external) window.location.href = c.external;
    else go(target, c.title);
  };
  return (
    <li className="border-t" style={{ borderColor: "var(--line)" }} onPointerEnter={() => hoverable() && setOpen(c.slug)}>
      <a
        href={target}
        onClick={(e) => {
          e.preventDefault();
          click();
        }}
        data-cursor="abrir o case"
        className="w-full text-left py-6 md:py-8 block"
      >
        <div className="grid md:grid-cols-[1fr_auto] gap-x-10 gap-y-2 items-baseline">
          <h3
            className="font-tank uppercase leading-[0.9] text-[clamp(2rem,5vw,4.4rem)] transition-colors duration-300"
            style={{ color: open ? "var(--pen)" : "var(--bone)" }}
          >
            {c.title}
          </h3>
          <p className="text-[0.9rem] md:text-right" style={{ color: "var(--ash)" }}>
            {c.client}
            <span className="block italic">{c.label}</span>
          </p>
        </div>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="grid md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] gap-6 md:gap-12 pt-7 items-end">
                <motion.img
                  src={c.cover.src}
                  alt={c.cover.alt}
                  loading="lazy"
                  className="block w-auto max-w-full max-h-[52vh]"
                  initial={{ y: 40, rotate: -2, scale: 0.96 }}
                  animate={{ y: 0, rotate: -1, scale: 1 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                />
                <div className="pb-2">
                  <p className="italic text-[1.15rem] md:text-[1.3rem] leading-snug" style={{ color: "var(--pen)" }}>
                    {c.note}
                  </p>
                  <p className="mt-3 text-[0.98rem] leading-relaxed max-w-[42ch]" style={{ color: "rgba(243,239,230,0.75)" }}>
                    {c.lead[0]}
                  </p>
                  <p className="mt-5 font-medium inline-flex items-center gap-2">
                    {hoverable() ? "clica pra ler o case" : "toca de novo pra abrir"}
                    <svg viewBox="0 0 30 12" className="w-7 h-3" fill="none" aria-hidden>
                      <path d="M1 6 H27 M21 1 L28 6 L21 11" stroke="var(--pen)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </a>
    </li>
  );
};

export const Trabalhos = () => {
  const [open, setOpen] = useState<string | null>(MAIN[0]?.slug ?? null);
  return (
    <section id="trabalhos" className="relative z-[2] px-5 md:px-12 pt-24 md:pt-36 pb-16 scroll-mt-16">
      <header className="relative mb-10 md:mb-14">
        <div className="max-w-[1100px]">
          <h2 className="font-tank uppercase leading-[0.86] text-[clamp(3.4rem,9vw,8rem)]">Eu amo criar.</h2>
          <p className="mt-3 italic text-[clamp(1.2rem,2.4vw,1.9rem)]" style={{ color: "var(--pen)" }}>
            Mas o que me tira da cama é resolver problema.
          </p>
        </div>
        {/* bilhete torto na margem: a escola e o mentor */}
        <div className="mt-8 lg:mt-0 lg:absolute lg:right-[8%] lg:top-1/2 lg:-translate-y-1/2 w-fit">
        <motion.div
          initial={{ opacity: 0, rotate: 0, y: 20 }}
          whileInView={{ opacity: 1, rotate: 6, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="relative px-4 py-3.5 md:px-5 md:py-4" style={{ border: "1.5px solid var(--pen)" }}>
            <p className="italic text-[0.8rem] md:text-[0.88rem]" style={{ color: "var(--pen)" }}>
              aluno de redação da
            </p>
            <img src="/img/redhook/redhook-branca.webp" alt="Redhook" className="mt-1.5 h-[20px] md:h-[24px] w-auto" />
            <p className="mt-2 text-[0.8rem] md:text-[0.88rem]" style={{ color: "rgba(243,239,230,0.8)" }}>
              <span className="italic" style={{ color: "var(--pen)" }}>mentorado por </span>
              <a
                href="https://www.linkedin.com/in/jwresende/"
                target="_blank"
                rel="noreferrer"
                data-cursor="linkedin"
                className="font-medium underline decoration-[var(--pen)] decoration-2 underline-offset-4"
                style={{ color: "var(--bone)" }}
              >
                João Resende
              </a>
            </p>
            {/* risco de caneta grifando a escola */}
            <svg viewBox="0 0 200 20" preserveAspectRatio="none" className="absolute left-4 md:left-5 top-[57%] w-[70%] h-2.5 overflow-visible pointer-events-none" fill="none" aria-hidden>
              <path d="M2 12 C 50 4, 120 16, 198 6" stroke="var(--pen)" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>
        </motion.div>
        </div>
      </header>
      <ul onPointerLeave={() => hoverable() && setOpen(null)} className="border-b" style={{ borderColor: "var(--line)" }}>
        {MAIN.map((c) => (
          <Row key={c.slug} c={c} open={open === c.slug} setOpen={setOpen} />
        ))}
      </ul>
    </section>
  );
};

/* Playground: trabalho de faculdade e coisa feita por conta própria. Mexe quando o mouse passa. */
export const Playground = () => {
  const go = useWipe();
  if (!PLAY.length) return null;
  return (
    <section id="playground" className="relative z-[2] px-5 md:px-12 py-24 md:py-32 scroll-mt-16">
      <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16 items-start">
        <div className="lg:sticky lg:top-28">
          <h2 className="font-tank uppercase leading-[0.86] text-[clamp(3.2rem,8vw,7rem)]">Playground</h2>
          <p className="mt-4 text-[1.05rem] leading-relaxed max-w-[38ch]" style={{ color: "rgba(243,239,230,0.75)" }}>
            O que eu fiz na faculdade ou porque deu vontade. Ninguém pediu, e é exatamente por isso que tem a minha cara.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-14 pt-4">
          {PLAY.map((c, i) => (
            <motion.a
              key={c.slug}
              href={c.external || `/trabalhos/${c.slug}`}
              onClick={(e) => {
                if (c.external) return;
                e.preventDefault();
                go(`/trabalhos/${c.slug}`, c.title);
              }}
              data-cursor="brincar"
              className="text-left group block"
              style={{ ["--r" as string]: `${i % 2 ? 2.5 : -2.5}deg` }}
              whileHover={{ rotate: i % 2 ? -3 : 3, y: -10, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 220, damping: 12 }}
            >
              <img
                src={c.cover.src}
                alt={c.cover.alt}
                loading="lazy"
                className="block w-full h-auto"
                style={{ transform: `rotate(${i % 2 ? 1.5 : -1.5}deg)` }}
              />
              <h3 className="font-tank uppercase leading-[0.92] text-[clamp(1.6rem,2.6vw,2.3rem)] mt-5 group-hover:text-[var(--pen)] transition-colors">
                {c.title}
              </h3>
              <p className="text-[0.9rem] mt-1 italic" style={{ color: "var(--ash)" }}>
                {c.label}
              </p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
