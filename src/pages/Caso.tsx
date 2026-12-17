import { useEffect, useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import "@/home/home.css";
import PenCursor from "@/home/PenCursor";
import TopBar from "@/home/TopBar";
import { Rodape, Risco, Mosaico, useVisor } from "@/home/aba/Kit";
import { useWipe } from "@/home/Wipe";
import { CASES, getCase } from "@/data/cases";

/* Página de case contada em capítulos: o problema, o que eu fiz, o texto, as peças.
   Abre com a capa crescendo de uma janela pequena até virar a página. */

const EASE = [0.16, 1, 0.3, 1] as const;

const Capitulo = ({ n, nome, children }: { n: number; nome: string; children: React.ReactNode }) => (
  <section className="px-5 md:px-12 py-16 md:py-24 border-t grid lg:grid-cols-[260px_1fr] gap-6 lg:gap-12" style={{ borderColor: "var(--line)" }}>
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.6, ease: EASE }}
      className="lg:sticky lg:top-28 self-start"
    >
      <span className="font-tank text-[clamp(3.6rem,7vw,6rem)] leading-none block" style={{ color: "var(--pen)" }}>
        {String(n).padStart(2, "0")}
      </span>
      <span className="italic text-[1.2rem] block mt-1">{nome}</span>
    </motion.div>
    <div className="min-w-0">{children}</div>
  </section>
);

const Caso = () => {
  const { slug } = useParams();
  const c = getCase(slug);
  const go = useWipe();
  const { abrir, visor } = useVisor();
  const [calmo, setCalmo] = useState(false);
  useEffect(() => setCalmo(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);

  if (!c) return <Navigate to="/" replace />;
  if (c.external) return <Navigate to={c.external} replace />;

  const idx = CASES.findIndex((x) => x.slug === c.slug);
  const next = CASES[(idx + 1) % CASES.length];
  const [problema, ...feito] = c.lead;
  const pecas = (c.images ?? []).map((i) => i.src);
  let cap = 0;

  return (
    <div className="home min-h-screen">
      <PenCursor />
      <TopBar />
      <main>
        {/* abertura */}
        <header className="relative px-5 md:px-12 pt-28 md:pt-32 pb-12">
          <motion.p
            className="italic text-[1.05rem] mb-4"
            style={{ color: "var(--pen)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: calmo ? 0 : 0.9 }}
          >
            {c.client} · {c.kind}
            {c.year ? ` · ${c.year}` : ""}
          </motion.p>
          <h1 className="font-tank uppercase leading-[0.9] text-[clamp(2.8rem,8.4vw,8.6rem)] max-w-[16ch]">
            {c.title.split(" ").map((w, i) => (
              <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.06em] mr-[0.22em]">
                <motion.span
                  className="inline-block"
                  initial={calmo ? false : { y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.7, delay: 0.55 + i * 0.05, ease: EASE }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>
          <Risco className="block w-[min(360px,60%)] h-4 mt-3" w={7} />
        </header>

        <motion.section
          className="relative mx-5 md:mx-12 flex items-center justify-center overflow-hidden py-10 md:py-16"
          style={{ background: "var(--pen)" }}
          initial={calmo ? false : { clipPath: "inset(38% 42% 38% 42%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.button
            type="button"
            onClick={() => abrir([c.cover.src], 0)}
            data-cursor="ampliar"
            aria-label={`Ampliar: ${c.cover.alt}`}
            className="relative block"
            initial={calmo ? false : { scale: 1.25, rotate: 0 }}
            animate={{ scale: 1, rotate: -1.5 }}
            transition={{ duration: 1.3, ease: EASE }}
            whileHover={{ rotate: 0, scale: 1.02 }}
          >
            <img src={c.cover.src} alt={c.cover.alt} className="block max-h-[68svh] w-auto max-w-[86vw] md:max-w-[70vw] object-contain" />
          </motion.button>
          <motion.span
            className="absolute right-5 bottom-4 md:right-10 md:bottom-6 italic text-[1.15rem] md:text-[1.4rem]"
            style={{ color: "var(--ink)" }}
            initial={{ opacity: 0, rotate: -4 }}
            animate={{ opacity: 1, rotate: -3 }}
            transition={{ delay: calmo ? 0 : 1.4 }}
          >
            {c.note}
          </motion.span>
        </motion.section>

        <p className="px-5 md:px-12 pt-5 text-[0.95rem]" style={{ color: "var(--ash)" }}>{c.label}</p>

        <div className="mt-14">
          <Capitulo n={++cap} nome="o problema">
            <p className="text-[clamp(1.4rem,2.6vw,2.2rem)] leading-[1.3] max-w-[34ch] font-medium">{problema}</p>
          </Capitulo>

          {feito.length > 0 && (
            <Capitulo n={++cap} nome="o que eu fiz">
              <div className="space-y-5 max-w-[60ch] text-[1.1rem] leading-[1.7]" style={{ color: "rgba(243,239,230,0.85)" }}>
                {feito.map((p) => (
                  <p key={p.slice(0, 20)}>{p}</p>
                ))}
              </div>
            </Capitulo>
          )}

          {c.lines && (
            <Capitulo n={++cap} nome={(c.linesTitle || "o texto").toLowerCase()}>
              <ol className="space-y-8 md:space-y-12">
                {c.lines.map((l, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10% 0px" }}
                    transition={{ duration: 0.6, ease: EASE }}
                    className={l.length > 60 ? "max-w-[40ch]" : "max-w-[22ch]"}
                  >
                    <span className={`font-tank uppercase leading-[0.98] block ${l.length > 60 ? "text-[clamp(1.5rem,2.6vw,2.4rem)]" : "text-[clamp(1.9rem,4vw,3.6rem)]"}`}>{l}</span>
                    <Risco className="block w-[40%] h-3 mt-2" d="M3 9 C 90 4, 200 13, 297 6" w={4} />
                  </motion.li>
                ))}
              </ol>
            </Capitulo>
          )}

          {c.script && (
            <Capitulo n={++cap} nome="o roteiro">
              <div className="relative max-w-[760px] p-7 md:p-12" style={{ background: "#1a1612", boxShadow: "inset 0 0 0 1px var(--line)" }}>
                <span className="absolute -top-4 right-6 px-3 py-1 rotate-3 font-medium text-[0.9rem]" style={{ background: "var(--pen)", color: "var(--ink)" }}>
                  não produzido
                </span>
                <p className="italic mb-6" style={{ color: "var(--pen)" }}>loc. off, voz do candidato</p>
                <div className="space-y-4 text-[1.05rem] leading-[1.7]">
                  {c.script.lines.map((l) => (
                    <p key={l.slice(0, 24)}>{l}</p>
                  ))}
                </div>
                <p className="italic mt-8" style={{ color: "var(--ash)" }}>assinatura com nome e número do candidato</p>
              </div>
            </Capitulo>
          )}

          {pecas.length > 1 && (
            <Capitulo n={++cap} nome="as peças">
              <Mosaico imgs={pecas} alt={c.client} cols="columns-1 md:columns-2" onOpen={abrir} />
            </Capitulo>
          )}

          {c.videos && (
            <Capitulo n={++cap} nome="foi ao ar">
              <div className="grid md:grid-cols-2 gap-10">
                {c.videos.map((v) => (
                  <div key={v.src}>
                    <video src={v.src} poster={v.poster} controls preload="none" playsInline className="w-full max-h-[620px] bg-black" />
                    <p className="font-tank uppercase text-[1.9rem] leading-none mt-5">{v.title}</p>
                    <p className="text-[1rem] leading-[1.65] mt-3" style={{ color: "rgba(243,239,230,0.8)" }}>{v.note}</p>
                  </div>
                ))}
              </div>
            </Capitulo>
          )}

          <section className="px-5 md:px-12 py-12 border-t flex flex-col md:flex-row md:items-end md:justify-between gap-8" style={{ borderColor: "var(--line)" }}>
            <dl className="flex flex-wrap gap-x-12 gap-y-4">
              {c.credits.map(([k, v]) => (
                <div key={k}>
                  <dt className="italic text-[0.95rem]" style={{ color: "var(--pen)" }}>{k.toLowerCase()}</dt>
                  <dd className="text-[1.05rem]">{v}</dd>
                </div>
              ))}
            </dl>
            {c.link && (
              <a href={c.link.href} target="_blank" rel="noopener noreferrer" data-cursor="abrir" className="inline-flex items-center gap-2 px-5 py-3 font-medium self-start" style={{ background: "var(--pen)", color: "var(--ink)" }}>
                {c.link.label}
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden><path d="M7 17 L17 7 M9 7 H17 V15" /></svg>
              </a>
            )}
          </section>

          <a
            href={next.external || `/trabalhos/${next.slug}`}
            onClick={(e) => {
              if (next.external) return;
              e.preventDefault();
              go(`/trabalhos/${next.slug}`, next.title);
            }}
            data-cursor="próximo"
            className="group grid md:grid-cols-[1fr_300px] gap-8 items-end px-5 md:px-12 py-16 border-t"
            style={{ borderColor: "var(--line)" }}
          >
            <div>
              <p className="italic text-[1.1rem] mb-3" style={{ color: "var(--pen)" }}>próximo trabalho</p>
              <p className="font-tank uppercase text-[clamp(2.4rem,6vw,5.6rem)] leading-[0.9] group-hover:text-[var(--pen)] transition-colors">{next.title}</p>
            </div>
            <img src={next.cover.src} alt="" className="hidden md:block w-full h-auto max-h-[240px] object-contain rotate-2 group-hover:rotate-0 transition-transform duration-500" />
          </a>
        </div>
      </main>
      <Rodape />
      {visor}
    </div>
  );
};

export default Caso;
