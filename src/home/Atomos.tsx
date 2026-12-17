import { useEffect, useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";

/* Sobre em scroll: ele se apresenta, depois mostra que ideia é feita dos mesmos neurônios
   (referências soltas na cabeça) e que o trabalho é ligar dois que ninguém ligou.
   Cada ponto dá para puxar com o mouse; ele volta para o lugar. */

const ATOMS: { t: string; x: number; y: number }[] = [
  { t: "Her, o filme", x: 18, y: 14 },
  { t: "Clarice Lispector", x: 60, y: 10 },
  { t: "Djavan", x: 84, y: 30 },
  { t: "meme de ontem", x: 20, y: 32 },
  { t: "grupo da família", x: 80, y: 50 },
  { t: "Eixão no domingo", x: 78, y: 68 },
  { t: "Olivetto", x: 80, y: 86 },
  { t: "bula de remédio", x: 34, y: 90 },
  { t: "Ogilvy", x: 64, y: 92 },
  { t: "papo de ônibus", x: 22, y: 70 },
  { t: "margarina", x: 18, y: 52 },
];

const Atom = ({ a, i, p }: { a: (typeof ATOMS)[number]; i: number; p: MotionValue<number> }) => {
  const ang = (i / ATOMS.length) * Math.PI * 2;
  const rx = 50 + Math.cos(ang) * 34;
  const ry = 50 + Math.sin(ang) * 32;
  const left = useTransform(p, [0.3, 0.42, 0.55, 0.7], [`${a.x}%`, `${a.x}%`, `${a.x}%`, `${rx}%`]);
  const top = useTransform(p, [0.3, 0.42, 0.55, 0.7], [`${a.y}%`, `${a.y}%`, `${a.y}%`, `${ry}%`]);
  const opacity = useTransform(p, [0.26 + i * 0.012, 0.34 + i * 0.012, 0.81, 0.87], [0, 1, 1, 0.12]);
  const color = useTransform(p, [0.62, 0.72], ["#f3efe6", "#ff5b14"]);
  return (
    <motion.span className="absolute z-[3]" style={{ left, top, opacity }}>
      <motion.span
        className="block -translate-x-1/2 -translate-y-1/2 font-sw italic text-[0.85rem] md:text-[1.2rem] whitespace-nowrap select-none touch-none"
        style={{ color }}
        drag
        dragSnapToOrigin
        dragElastic={0.5}
        dragTransition={{ bounceStiffness: 260, bounceDamping: 14 }}
        whileHover={{ scale: 1.22 }}
        whileDrag={{ scale: 1.3 }}
        data-cursor="puxa"
      >
        <motion.span
          className="inline-block w-2 h-2 rounded-full mr-2 align-middle"
          style={{ background: "currentColor" }}
          animate={{ scale: [1, 1.6, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.23 }}
        />
        {a.t}
      </motion.span>
    </motion.span>
  );
};

/* Anotações de redator nas bordas, ao redor das duas primeiras frases e nunca atrás delas.
   Se mexem com o mouse e somem quando os neurônios chegam. */
const NOTES = [
  { t: "título bom cabe em um ponto de ônibus", x: "5%", y: "14%", d: 22, r: -4 },
  { t: "corta o adjetivo", x: "74%", y: "12%", d: 14, r: 3 },
  { t: "lê em voz alta antes de mandar", x: "68%", y: "84%", d: 30, r: -2 },
  { t: "isso já foi feito? então faz diferente", x: "5%", y: "82%", d: 18, r: 2 },
  { t: "3 segundos pra prender", x: "80%", y: "36%", d: 26, r: -6 },
  { t: "a frase tem que caber na boca", x: "4%", y: "60%", d: 34, r: -3 },
];

const Nota = ({ n, mx, my, p }: { n: (typeof NOTES)[number]; mx: MotionValue<number>; my: MotionValue<number>; p: MotionValue<number> }) => {
  const x = useTransform(mx, (v) => v * n.d);
  const y = useTransform(my, (v) => v * n.d);
  const opacity = useTransform(p, (v) => (v < 0.22 ? 1 : v < 0.27 ? 1 - (v - 0.22) / 0.05 : 0));
  return (
    <motion.p
      aria-hidden
      className="absolute font-sw italic text-[0.85rem] md:text-[0.95rem] whitespace-nowrap select-none pointer-events-none"
      style={{ left: n.x, top: n.y, x, y, rotate: n.r, opacity, color: "rgba(243,239,230,0.45)" }}
    >
      {n.t}
      <svg viewBox="0 0 120 10" className="block w-full h-2 mt-0.5" preserveAspectRatio="none" fill="none">
        <path d="M2 6 C 30 2, 60 9, 118 4" stroke="rgba(255,91,20,0.7)" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </motion.p>
  );
};

const Notas = ({ p }: { p: MotionValue<number> }) => {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  useEffect(() => {
    const on = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", on);
    return () => window.removeEventListener("pointermove", on);
  }, [mx, my]);
  return (
    <div className="absolute inset-0 hidden md:block">
      {NOTES.map((n) => (
        <Nota key={n.t} n={n} mx={sx} my={sy} p={p} />
      ))}
    </div>
  );
};

const Phrase = ({ p, range, children, big = true, first = false }: { p: MotionValue<number>; range: [number, number, number, number]; children: React.ReactNode; big?: boolean; first?: boolean }) => {
  // a primeira frase já está na tela quando a seção chega
  // curva calculada à mão: com faixa fixa o framer acelera pelo navegador e deixa resto de opacidade
  const [a, b, c, d] = range;
  const k = (v: number) => (v <= a ? (first ? 1 : 0) : v < b ? (first ? 1 : (v - a) / (b - a)) : v <= c ? 1 : v < d ? 1 - (v - c) / (d - c) : 0);
  const opacity = useTransform(p, k);
  const y = useTransform(p, (v) => (v < b ? (first ? 0 : 40 * (1 - k(v))) : v > c ? -40 * (1 - k(v)) : 0));
  return (
    // o contêiner centraliza nos dois eixos; o movimento fica só no miolo, para não brigar com a centralização
    <div className="absolute inset-0 flex items-center justify-center px-5 md:px-12 text-center pointer-events-none">
      <motion.div style={{ opacity, y }} className="w-full">
        <div className={big ? "font-tank uppercase leading-[1.04] text-[clamp(2.8rem,8vw,6rem)] max-w-[14ch] mx-auto" : ""}>{children}</div>
      </motion.div>
    </div>
  );
};

const Atomos = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const lines = useTransform(p, [0.66, 0.78, 0.82, 0.87], [0, 1, 1, 0.15]);
  const ne = useTransform(p, [0.64, 0.74, 0.8, 0.85], [0, 1, 1, 0]);
  const neScale = useTransform(p, [0.64, 0.74], [0.4, 1]);

  return (
    <section ref={ref} id="sobre" className="relative h-[420vh]" aria-label="Quem é o Caio">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <Phrase p={p} range={[0, 0.04, 0.12, 0.17]} first>
          Sou o Caio Vinícios.
        </Phrase>
        <Phrase p={p} range={[0.14, 0.18, 0.24, 0.28]} big={false}>
          <p className="text-[clamp(1.3rem,2.6vw,2rem)] leading-[1.35] max-w-[30ch] mx-auto">
            Publicitário formado pela UnB, redator em Brasília que também faz design, edita vídeo e filma o mundo.
          </p>
        </Phrase>
        <Phrase p={p} range={[0.27, 0.31, 0.5, 0.56]}>
          Tudo é feito dos mesmos neurônios.
          <span className="block font-sw normal-case italic text-[clamp(1.1rem,2vw,1.5rem)] mt-5 tracking-normal" style={{ color: "var(--pen)" }}>
            ideia também.
          </span>
        </Phrase>

        <Notas p={p} />

        {ATOMS.map((a, i) => (
          <Atom key={a.t} a={a} i={i} p={p} />
        ))}

        {/* as ligações e o ≠ no centro */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          {ATOMS.map((_, i) => {
            const ang = (i / ATOMS.length) * Math.PI * 2;
            return (
              <motion.line
                key={i}
                x1="50"
                y1="50"
                x2={50 + Math.cos(ang) * 31}
                y2={50 + Math.sin(ang) * 29}
                stroke="#ff5b14"
                strokeWidth="0.25"
                vectorEffect="non-scaling-stroke"
                style={{ pathLength: lines, opacity: lines }}
              />
            );
          })}
        </svg>
        <motion.svg
          viewBox="0 0 40 40"
          className="absolute left-1/2 top-1/2 w-[18vmin] h-[18vmin] -ml-[9vmin] -mt-[9vmin]"
          style={{ opacity: ne, scale: neScale }}
          aria-hidden
        >
          <rect x="0" y="0" width="40" height="40" fill="#0d0b09" />
          <line x1="6" y1="15" x2="34" y2="15" stroke="#f3efe6" strokeWidth="4.2" />
          <line x1="6" y1="25" x2="34" y2="25" stroke="#f3efe6" strokeWidth="4.2" />
          <line x1="25" y1="5" x2="15" y2="35" stroke="#ff5b14" strokeWidth="4.2" />
        </motion.svg>

        <Phrase p={p} range={[0.82, 0.87, 0.96, 0.999]}>
          Criar é ligar dois neurônios que ninguém tinha ligado.
          <span className="block font-sw normal-case italic text-[clamp(1.1rem,2vw,1.5rem)] mt-5 tracking-normal" style={{ color: "var(--pen)" }}>
            e fazer isso ficar na cabeça de quem viu.
          </span>
        </Phrase>
      </div>
    </section>
  );
};

export default Atomos;
