import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import "@/home/home.css";
import PenCursor from "@/home/PenCursor";
import TopBar from "@/home/TopBar";
import { CONTATOS, Walker } from "@/home/Contato";
import { useWipe } from "@/home/Wipe";

/* Kit das abas: a mesma ID da home (tinta, osso, caneta laranja, Tanker e Switzer)
   aplicada a páginas que mostram trabalho. Imagem na frente, texto curto,
   a história completa guardada atrás de um clique. */

const EASE = [0.16, 1, 0.3, 1] as const;

/* ─── rabisco de caneta que se desenha quando entra na tela ─── */
export const Risco = ({ className = "", d = "M3 10 C 70 3, 160 14, 297 5", w = 5 }: { className?: string; d?: string; w?: number }) => (
  <svg viewBox="0 0 300 16" preserveAspectRatio="none" className={`overflow-visible ${className}`} fill="none" aria-hidden>
    <motion.path
      d={d}
      stroke="var(--pen)"
      strokeWidth={w}
      strokeLinecap="round"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
    />
  </svg>
);

/* ─── mouse normalizado, para colagens e notas que se mexem ─── */
const useMouse = () => {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  useEffect(() => {
    const on = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", on);
    return () => window.removeEventListener("pointermove", on);
  }, [mx, my]);
  return { sx: useSpring(mx, { stiffness: 60, damping: 18 }), sy: useSpring(my, { stiffness: 60, damping: 18 }) };
};

/* ─── colagem da abertura: fotos jogadas na mesa que fogem do mouse ─── */
const SPOTS = [
  { l: "4%", t: "6%", w: "44%", r: -6, d: 30 },
  { l: "50%", t: "0%", w: "40%", r: 5, d: 18 },
  { l: "28%", t: "38%", w: "42%", r: -2, d: 40 },
  { l: "62%", t: "46%", w: "34%", r: 8, d: 24 },
  { l: "0%", t: "58%", w: "32%", r: 4, d: 34 },
];

const Foto = ({ src, i, sx, sy }: { src: string; i: number; sx: MotionValue<number>; sy: MotionValue<number> }) => {
  const s = SPOTS[i % SPOTS.length];
  const x = useTransform(sx, (v) => v * -s.d);
  const y = useTransform(sy, (v) => v * -s.d);
  return (
    <motion.div
      className="absolute"
      style={{ left: s.l, top: s.t, width: s.w, x, y }}
      initial={{ opacity: 0, y: 40, rotate: 0 }}
      animate={{ opacity: 1, y: 0, rotate: s.r }}
      transition={{ duration: 0.9, delay: 0.15 + i * 0.09, ease: EASE }}
      whileHover={{ scale: 1.06, rotate: 0, zIndex: 10 }}
    >
      <img
        src={src}
        alt=""
        loading="eager"
        className="block w-auto max-w-full h-auto"
        style={{ outline: "6px solid #f3efe6", maxHeight: `calc(${(100 - parseFloat(s.t)) / 100} * var(--ch) - 14px)` }}
      />
    </motion.div>
  );
};

/* ─── a página inteira ─── */
export const Aba = ({
  title,
  sub,
  fotos = [],
  children,
}: {
  title: string;
  sub?: React.ReactNode;
  fotos?: string[];
  children: React.ReactNode;
}) => {
  const { sx, sy } = useMouse();
  const temFotos = fotos.length > 0;
  return (
    <div className="home min-h-screen">
      <PenCursor />
      <TopBar />
      <main>
        <header className={`relative px-5 md:px-12 pt-28 md:pt-36 pb-16 md:pb-24 ${temFotos ? "grid lg:grid-cols-[1fr_1.05fr] gap-12 lg:gap-6 items-center lg:min-h-[92svh]" : ""}`}>
          <div className="relative z-[2]">
            <motion.h1
              className="font-tank uppercase leading-[0.9] text-[clamp(3.4rem,10vw,9rem)]"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              {title}
            </motion.h1>
            <Risco className="block w-[min(420px,70%)] h-4 mt-2" w={7} />
            {sub && (
              <motion.div
                className="mt-6 max-w-[40ch] text-[1.15rem] md:text-[1.35rem] leading-[1.45]"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.25, ease: EASE }}
              >
                {sub}
              </motion.div>
            )}
          </div>
          {temFotos && (
            <div className="relative h-[var(--ch)] [--ch:min(62vw,640px)] lg:[--ch:min(72svh,640px)]">
              {fotos.slice(0, 5).map((f, i) => (
                <Foto key={f} src={f} i={i} sx={sx} sy={sy} />
              ))}
            </div>
          )}
        </header>
        {children}
      </main>
      <Rodape />
    </div>
  );
};

/* ─── bloco de projeto ─── */
export const Projeto = ({
  id,
  nome,
  meta,
  quando,
  nota,
  historia = [],
  tags = [],
  boneco,
  children,
}: {
  boneco?: { pose: string; fala: string };
  id?: string;
  nome: string;
  meta: string;
  quando?: string;
  nota?: string;
  historia?: string[];
  tags?: string[];
  children: React.ReactNode;
}) => {
  const [aberto, setAberto] = useState(false);
  return (
    <section id={id} className="relative px-5 md:px-12 py-16 md:py-24 border-t scroll-mt-16" style={{ borderColor: "var(--line)" }}>
      <div className="grid lg:grid-cols-[1fr_auto] gap-x-10 gap-y-3 items-end mb-8 md:mb-12">
        <div>
          <motion.h2
            className="font-tank uppercase leading-[0.88] text-[clamp(3rem,9vw,8.5rem)]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            {nome}
          </motion.h2>
          {nota && (
            <p className="italic text-[clamp(1.15rem,2vw,1.55rem)] mt-2 max-w-[46ch]" style={{ color: "var(--pen)" }}>
              {nota}
            </p>
          )}
        </div>
        <div className="lg:text-right text-[0.95rem] flex flex-col lg:items-end" style={{ color: "var(--ash)" }}>
          {boneco && <Boneco {...boneco} />}
          <p>{meta}</p>
          {quando && <p className="italic">{quando}</p>}
        </div>
      </div>

      {children}

      {(historia.length > 0 || tags.length > 0) && (
        <div className="mt-10 grid lg:grid-cols-[1fr_1fr] gap-8 items-start">
          {historia.length > 0 ? (
            <div>
              <button
                type="button"
                aria-expanded={aberto}
                onClick={() => setAberto((a) => !a)}
                data-cursor={aberto ? "fechar" : "ler"}
                className="inline-flex items-center gap-3 font-medium text-[1.05rem]"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="var(--pen)" strokeWidth="2.6" aria-hidden>
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <motion.line x1="12" y1="4" x2="12" y2="20" animate={{ scaleY: aberto ? 0 : 1 }} style={{ originY: "12px" }} />
                </svg>
                {aberto ? "fechar a história" : "ler a história"}
              </button>
              <AnimatePresence initial={false}>
                {aberto && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <div className="pt-5 space-y-4 max-w-[62ch] text-[1.02rem] leading-[1.7]" style={{ color: "rgba(243,239,230,0.8)" }}>
                      {historia.map((p) => (
                        <p key={p.slice(0, 24)}>{p}</p>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <span />
          )}
          {tags.length > 0 && (
            <p className="lg:text-right text-[0.9rem] italic" style={{ color: "var(--ash)" }}>
              {tags.join(" · ")}
            </p>
          )}
        </div>
      )}
    </section>
  );
};

/* ─── o mascote filmando, de canto, com o nome do plano ─── */
export const Boneco = ({ pose, fala }: { pose: string; fala: string }) => (
  <motion.div
    className="flex items-end gap-2 mb-3 self-end lg:self-auto order-first"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, ease: EASE }}
  >
    <span className="italic text-[0.95rem] mb-6 whitespace-nowrap" style={{ color: "var(--pen)" }}>{fala}</span>
    <motion.img
      src={`/img/boneco/${pose}.webp`}
      alt=""
      draggable={false}
      className="h-[110px] md:h-[160px] w-auto select-none"
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      whileHover={{ rotate: -6, scale: 1.08 }}
      data-cursor="ação!"
    />
  </motion.div>
);

/* ─── rótulo pequeno de grupo de peças ─── */
export const Grupo = ({ children }: { children: React.ReactNode }) => (
  <p className="mt-12 first:mt-0 mb-4 text-[0.95rem] font-medium flex items-center gap-3">
    <span className="inline-block w-6 h-[3px]" style={{ background: "var(--pen)" }} />
    {children}
  </p>
);

/* ─── peça clicável que mexe no hover ─── */
const Peca = ({ src, alt, onClick, className = "", i }: { src: string; alt: string; onClick: () => void; className?: string; i: number }) => (
  <motion.button
    type="button"
    onClick={onClick}
    data-cursor="ampliar"
    className={`block relative ${className}`}
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-5% 0px" }}
    transition={{ duration: 0.6, delay: (i % 6) * 0.05, ease: EASE }}
    whileHover={{ y: -10, rotate: i % 2 ? 1.6 : -1.6, scale: 1.03, zIndex: 5 }}
  >
    <img src={src} alt={alt} loading="lazy" draggable={false} className="block w-full h-full object-cover" />
  </motion.button>
);

/* ─── faixa horizontal: arrasta com o mouse ou rola com o dedo ─── */
export const Faixa = ({
  imgs,
  alt,
  altura = "h-[340px] md:h-[440px]",
  onOpen,
}: {
  imgs: string[];
  alt: string;
  altura?: string;
  onOpen: (imgs: string[], i: number) => void;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef({ on: false, x: 0, left: 0, moved: false });
  return (
    <div
      ref={ref}
      className="-mx-5 md:-mx-12 px-5 md:px-12 overflow-x-auto overflow-y-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden cursor-grab active:cursor-grabbing"
      data-cursor="arrasta"
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        drag.current = { on: true, x: e.clientX, left: ref.current.scrollLeft, moved: false };
      }}
      onPointerMove={(e) => {
        const d = drag.current;
        if (!d.on || !ref.current) return;
        const dx = e.clientX - d.x;
        if (Math.abs(dx) > 4) d.moved = true;
        ref.current.scrollLeft = d.left - dx;
      }}
      onPointerUp={() => (drag.current.on = false)}
      onPointerLeave={() => (drag.current.on = false)}
      onClickCapture={(e) => {
        if (drag.current.moved) {
          e.stopPropagation();
          drag.current.moved = false;
        }
      }}
    >
      <div className="flex gap-4 md:gap-6 py-4 w-max">
        {imgs.map((src, i) => (
          <Peca key={src + i} src={src} alt={`${alt} ${i + 1}`} i={i} onClick={() => onOpen(imgs, i)} className={`${altura} w-auto [&>img]:w-auto`} />
        ))}
      </div>
    </div>
  );
};

/* ─── mosaico em colunas ─── */
export const Mosaico = ({
  imgs,
  alt,
  cols = "columns-2 md:columns-3 lg:columns-4",
  onOpen,
}: {
  imgs: string[];
  alt: string;
  cols?: string;
  onOpen: (imgs: string[], i: number) => void;
}) => (
  <div className={`${cols} gap-3 md:gap-5 [&>*]:mb-3 md:[&>*]:mb-5`}>
    {imgs.map((src, i) => (
      <Peca key={src + i} src={src} alt={`${alt} ${i + 1}`} i={i} onClick={() => onOpen(imgs, i)} className="w-full break-inside-avoid [&>img]:h-auto" />
    ))}
  </div>
);

/* ─── stories dentro de moldura de celular ─── */
export const Telas = ({ imgs, alt, onOpen }: { imgs: string[]; alt: string; onOpen: (imgs: string[], i: number) => void }) => (
  <div className="-mx-5 md:-mx-12 px-5 md:px-12 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
    <div className="flex gap-4 md:gap-6 py-6 w-max">
      {imgs.map((src, i) => (
        <motion.button
          key={src + i}
          type="button"
          onClick={() => onOpen(imgs, i)}
          data-cursor="ampliar"
          className="relative w-[150px] md:w-[200px] aspect-[9/19] rounded-[26px] p-[7px] shrink-0"
          style={{ background: "#1d1915", boxShadow: "inset 0 0 0 1px rgba(243,239,230,0.16)" }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: (i % 6) * 0.06, ease: EASE }}
          whileHover={{ y: -14, rotate: i % 2 ? 2 : -2 }}
        >
          <span className="absolute top-[13px] left-1/2 -translate-x-1/2 w-[34%] h-[14px] rounded-full z-[2]" style={{ background: "#0d0b09" }} />
          <img src={src} alt={`${alt} ${i + 1}`} loading="lazy" className="w-full h-full object-cover rounded-[20px]" />
        </motion.button>
      ))}
    </div>
  </div>
);

/* ─── visualizador de imagens ─── */
export const useVisor = () => {
  const [v, setV] = useState<{ imgs: string[]; i: number } | null>(null);
  const abrir = useCallback((imgs: string[], i: number) => setV({ imgs, i }), []);
  const visor = (
    <AnimatePresence>{v && <Visor imgs={v.imgs} start={v.i} onClose={() => setV(null)} />}</AnimatePresence>
  );
  return { abrir, visor };
};

const Visor = ({ imgs, start, onClose }: { imgs: string[]; start: number; onClose: () => void }) => {
  const [i, setI] = useState(start);
  const prev = useCallback(() => setI((n) => (n - 1 + imgs.length) % imgs.length), [imgs.length]);
  const next = useCallback(() => setI((n) => (n + 1) % imgs.length), [imgs.length]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", k);
    const o = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", k);
      document.body.style.overflow = o;
    };
  }, [onClose, prev, next]);
  const Seta = ({ d, onClick, label, side }: { d: string; onClick: () => void; label: string; side: string }) => (
    <button
      type="button"
      aria-label={label}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className={`absolute ${side} top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center z-[2]`}
      style={{ background: "var(--pen)", color: "var(--ink)" }}
    >
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden>
        <path d={d} />
      </svg>
    </button>
  );
  return (
    <motion.div
      className="home fixed inset-0 z-[900] flex items-center justify-center"
      style={{ background: "rgba(13,11,9,0.96)" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
    >
      <button type="button" aria-label="Fechar" onClick={onClose} className="absolute top-5 right-5 w-12 h-12 flex items-center justify-center z-[2]" style={{ color: "var(--bone)" }}>
        <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
          <path d="M6 6 L18 18 M18 6 L6 18" />
        </svg>
      </button>
      {imgs.length > 1 && <Seta d="M15 5 L8 12 L15 19" onClick={prev} label="Anterior" side="left-3 md:left-6" />}
      <AnimatePresence mode="wait">
        <motion.img
          key={i}
          src={imgs[i]}
          alt={`Peça ${i + 1} de ${imgs.length}`}
          onClick={(e) => e.stopPropagation()}
          className="max-w-[86vw] max-h-[84vh] object-contain"
          initial={{ opacity: 0, scale: 0.96, rotate: -1 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.22 }}
        />
      </AnimatePresence>
      {imgs.length > 1 && <Seta d="M9 5 L16 12 L9 19" onClick={next} label="Próxima" side="right-3 md:right-6" />}
      <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-[0.9rem]" style={{ color: "var(--ash)" }}>
        {i + 1} de {imgs.length}
      </p>
    </motion.div>
  );
};

/* ─── rodapé comum: chamada para o match da home, mascote e contatos ─── */
export const Rodape = () => {
  const go = useWipe();
  return (
    <footer className="relative px-5 md:px-12 pt-24 pb-10 border-t" style={{ borderColor: "var(--line)" }}>
      <a
        href="/#contato"
        onClick={(e) => {
          e.preventDefault();
          go("/#contato", "Vamos dar match?");
        }}
        data-cursor="bora"
        className="group block"
      >
        <span className="font-tank uppercase leading-[0.86] text-[clamp(3rem,9vw,8rem)] block group-hover:text-[var(--pen)] transition-colors">
          Vamos dar match?
        </span>
        <span className="italic text-[1.1rem]" style={{ color: "var(--pen)" }}>
          o card tá lá na home esperando você
        </span>
      </a>
      <div className="mt-16">
        <Walker />
        <div className="pt-8 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <ul className="flex flex-col md:flex-row gap-3 md:gap-10 text-[1rem]">
            {CONTATOS.map((c) => (
              <li key={c.label}>
                <a href={c.href} target="_blank" rel="noopener noreferrer" data-cursor="chamar" className="underline underline-offset-4 decoration-1 hover:text-[var(--pen)] transition-colors">
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-[0.85rem]" style={{ color: "var(--ash)" }}>
            © 2026 Caio Vinícios. Feito à mão, com caneta laranja.
          </p>
        </div>
      </div>
    </footer>
  );
};

/* ─── vídeos: prévia muda no hover, clique abre o filme com som ─── */
export type Filme = { key: string; kind?: string; title: string; subtitle?: string; src: string; poster: string; what?: string; rotuloWhat?: string };

const Rolo = ({ f, i, onOpen, formato }: { f: Filme; i: number; onOpen: () => void; formato: string }) => {
  const ref = useRef<HTMLVideoElement>(null);
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      data-cursor="assistir"
      onPointerEnter={(e) => e.pointerType === "mouse" && ref.current?.play().catch(() => {})}
      onPointerLeave={() => ref.current?.pause()}
      className={`group relative shrink-0 text-left ${formato}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: (i % 6) * 0.06, ease: EASE }}
      whileHover={{ y: -10, rotate: i % 2 ? 1.4 : -1.4 }}
    >
      <div className="relative w-full h-full overflow-hidden" style={{ background: "#1d1915" }}>
        <video ref={ref} src={f.src} poster={f.poster} muted loop playsInline preload="none" className="w-full h-full object-cover" />
        <span className="absolute left-3 bottom-3 w-12 h-12 rounded-full flex items-center justify-center transition-transform group-hover:scale-110" style={{ background: "var(--pen)" }}>
          <svg viewBox="0 0 24 24" className="w-5 h-5 ml-0.5" fill="var(--ink)" aria-hidden>
            <path d="M7 4.5v15l12.5-7.5z" />
          </svg>
        </span>
      </div>
      <p className="font-tank uppercase text-[1.5rem] md:text-[1.8rem] leading-[0.95] mt-4">{f.title}</p>
      {f.kind && (
        <p className="italic text-[0.95rem] mt-1" style={{ color: "var(--pen)" }}>
          {f.kind.toLowerCase()}
        </p>
      )}
    </motion.button>
  );
};

export const Filmes = ({ filmes, formato = "w-[220px] md:w-[270px] [&>div]:aspect-[9/16]" }: { filmes: Filme[]; formato?: string }) => {
  const [aberto, setAberto] = useState<Filme | null>(null);
  return (
    <>
      <div className="-mx-5 md:-mx-12 px-5 md:px-12 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex gap-5 md:gap-8 py-4 w-max items-start">
          {filmes.map((f, i) => (
            <Rolo key={f.key} f={f} i={i} onOpen={() => setAberto(f)} formato={formato} />
          ))}
        </div>
      </div>
      <AnimatePresence>{aberto && <Cinema f={aberto} onClose={() => setAberto(null)} />}</AnimatePresence>
    </>
  );
};

const Cinema = ({ f, onClose }: { f: Filme; onClose: () => void }) => {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    const o = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", k);
      document.body.style.overflow = o;
    };
  }, [onClose]);
  return (
    <motion.div
      className="home fixed inset-0 z-[900] overflow-y-auto"
      style={{ background: "rgba(13,11,9,0.97)" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <button type="button" aria-label="Fechar" onClick={onClose} className="fixed top-5 right-5 w-12 h-12 flex items-center justify-center z-[2]" style={{ color: "var(--bone)" }}>
        <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
          <path d="M6 6 L18 18 M18 6 L6 18" />
        </svg>
      </button>
      <div className="min-h-full grid lg:grid-cols-[auto_minmax(0,440px)] gap-8 lg:gap-14 items-center justify-center px-5 py-20 md:px-12" onClick={(e) => e.stopPropagation()}>
        <video src={f.src} poster={f.poster} controls autoPlay playsInline className="max-h-[80vh] max-w-full mx-auto bg-black" />
        <div>
          <p className="font-tank uppercase text-[clamp(2.4rem,5vw,4rem)] leading-[0.9]">{f.title}</p>
          {f.subtitle && <p className="italic text-[1.15rem] mt-3" style={{ color: "var(--pen)" }}>{f.subtitle}</p>}
          {f.what && (
            <>
              <p className="mt-8 text-[0.95rem] font-medium flex items-center gap-3">
                <span className="inline-block w-6 h-[3px]" style={{ background: "var(--pen)" }} />{f.rotuloWhat ?? "o que eu fiz"}
              </p>
              <p className="mt-3 text-[1rem] leading-[1.7]" style={{ color: "rgba(243,239,230,0.82)" }}>{f.what}</p>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
};

/* ─── botão de saída para fora do site ─── */
export const Saida = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    data-cursor="abrir"
    className="inline-flex items-center gap-2 mt-6 px-5 py-3 font-medium transition-transform hover:-rotate-1"
    style={{ background: "var(--pen)", color: "var(--ink)" }}
  >
    {children}
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden>
      <path d="M7 17 L17 7 M9 7 H17 V15" />
    </svg>
  </a>
);
