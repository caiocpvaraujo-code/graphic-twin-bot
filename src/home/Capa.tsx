import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import heroPhoto from "@/assets/hero-photo.jpg";

/* Capa: a frase com a caneta laranja, a foto que reage ao mouse com átomos em volta,
   o balão que responde a cada clique e o nome de quem chegou. */

/* Átomos: cada ponto é uma referência solta. Fogem da caneta e acendem perto dela. */
const Atoms = ({ box }: { box: React.RefObject<HTMLDivElement> }) => {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = canvas.current;
    const host = box.current;
    if (!c || !host) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0,
      h = 0,
      raf = 0,
      t = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: -999, y: -999 };
    type P = { hx: number; hy: number; x: number; y: number; vx: number; vy: number; s: number; ph: number; ring: boolean };
    let ps: P[] = [];
    const seed = () => {
      const r = host.getBoundingClientRect();
      w = r.width;
      h = r.height;
      c.width = w * dpr;
      c.height = h * dpr;
      c.style.width = w + "px";
      c.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = w < 500 ? 55 : 110;
      ps = Array.from({ length: n }, (_, i) => {
        // mais denso em volta da cabeça (terço de cima, à direita)
        const ang = Math.random() * Math.PI * 2;
        const rad = Math.sqrt(Math.random()) * Math.min(w, h) * 0.55;
        const hx = w * 0.52 + Math.cos(ang) * rad;
        const hy = h * 0.38 + Math.sin(ang) * rad * 0.9;
        return { hx, hy, x: hx, y: hy, vx: 0, vy: 0, s: 1 + Math.random() * 2.2, ph: Math.random() * 6.28, ring: i % 9 === 0 };
      });
    };
    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = -999;
      mouse.y = -999;
    };
    const draw = () => {
      t += 0.012;
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        const tx = p.hx + Math.sin(t + p.ph) * 6;
        const ty = p.hy + Math.cos(t * 0.8 + p.ph) * 6;
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d = Math.hypot(dx, dy);
        if (d < 120 && d > 0.1) {
          const f = (1 - d / 120) * 2.4;
          p.vx += (dx / d) * f;
          p.vy += (dy / d) * f;
        }
        p.vx += (tx - p.x) * 0.02;
        p.vy += (ty - p.y) * 0.02;
        p.vx *= 0.86;
        p.vy *= 0.86;
        p.x += p.vx;
        p.y += p.vy;
        const near = d < 160;
        ctx.globalAlpha = near ? 0.95 : 0.32;
        ctx.fillStyle = near ? "#ff5b14" : "#f3efe6";
        ctx.strokeStyle = ctx.fillStyle;
        if (p.ring) {
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.ellipse(p.x, p.y, p.s * 4, p.s * 1.6, t + p.ph, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.s, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    seed();
    draw();
    const ro = new ResizeObserver(seed);
    ro.observe(host);
    window.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, [box]);
  return <canvas ref={canvas} aria-hidden className="absolute inset-0 pointer-events-none z-[3]" />;
};

const useVisitor = () => {
  const [name, setName] = useState(() => {
    try {
      return localStorage.getItem("cv-visitante") || "";
    } catch {
      return "";
    }
  });
  const save = (n: string) => {
    const clean = n.trim().split(/\s+/)[0]?.slice(0, 18) || "";
    setName(clean);
    try {
      localStorage.setItem("cv-visitante", clean);
    } catch {
      /* navegador sem storage */
    }
  };
  return [name, save] as const;
};

const Capa = ({ ready }: { ready: boolean }) => {
  const [name, saveName] = useVisitor();
  const [draft, setDraft] = useState("");
  const [line, setLine] = useState(0);
  const photoBox = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const rotY = useTransform(sx, (v) => v * 9);
  const rotX = useTransform(sy, (v) => v * -7);
  const photoX = useTransform(sx, (v) => v * -14);

  useEffect(() => {
    const on = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", on);
    return () => window.removeEventListener("pointermove", on);
  }, [mx, my]);

  const quem = name ? `, ${name}` : "";
  const LINES = [
    `Oi${quem}! Eu sou o Caio.`,
    "Sim, eu sou o redator que você estava procurando.",
    "Claro que dá pra gente marcar um café.",
    "Você não vai acreditar, mas um passarinho me contou que eu sou a sua próxima solução criativa.",
    "Já tô com a minha máquina aqui. Posso começar agora?",
  ];
  const last = line === LINES.length - 1;

  return (
    <section id="topo" className="relative min-h-[100svh] overflow-hidden">
      <div className="relative z-[2] grid lg:grid-cols-[1.05fr_1fr] min-h-[100svh]">
        {/* texto */}
        <div className="relative z-[4] flex flex-col justify-end px-5 md:px-12 pt-4 lg:pt-24 pb-12 md:pb-16 order-2 lg:order-1">
          <form
            className="mb-8 md:mb-10 flex items-baseline gap-2 flex-wrap text-[1.05rem] md:text-[1.15rem]"
            onSubmit={(e) => {
              e.preventDefault();
              if (draft.trim()) saveName(draft);
            }}
          >
            {name ? (
              <p>
                Oi, <span style={{ color: "var(--pen)" }}>{name}</span>. Eu sabia que você ia vir aqui.{" "}
                <button
                  type="button"
                  data-cursor="trocar nome"
                  onClick={() => {
                    saveName("");
                    setDraft("");
                  }}
                  className="italic underline underline-offset-4 decoration-1"
                  style={{ color: "var(--ash)" }}
                >
                  não é você?
                </button>
              </p>
            ) : (
              <>
                <label htmlFor="visitante">Oi,</label>
                <span className="relative inline-block">
                  <input
                    id="visitante"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder="seu nome aqui"
                    autoComplete="given-name"
                    data-cursor="escreve aqui"
                    className="bg-transparent outline-none w-[11ch] placeholder:italic"
                    style={{ color: "var(--pen)" }}
                  />
                  <svg viewBox="0 0 120 8" preserveAspectRatio="none" className="absolute left-0 -bottom-1 w-full h-2" fill="none" aria-hidden>
                    <path d="M1 5 C 30 2, 70 7, 119 3" stroke="var(--pen)" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </span>
                <button
                  type="submit"
                  data-cursor="prazer!"
                  className="text-[0.85rem] font-medium px-3 py-1.5 ml-1"
                  style={{ background: "var(--bone)", color: "var(--ink)" }}
                >
                  sou eu
                </button>
              </>
            )}
          </form>

          <h1 className="font-tank uppercase leading-[0.84] text-[clamp(3.6rem,10.5vw,9.6rem)] tracking-[-0.005em]">
            <span className="block">Escrevo pra ficar</span>
            <span className="relative inline-block">
              <motion.span
                initial={{ color: "#f3efe6" }}
                animate={{ color: ready ? "#8b8378" : "#f3efe6" }}
                transition={{ delay: ready ? 1.15 : 0, duration: 0.5 }}
              >
                bonito
              </motion.span>
              <svg viewBox="0 0 300 60" preserveAspectRatio="none" className="absolute left-[-4%] top-[34%] w-[108%] h-[34%] overflow-visible" fill="none" aria-hidden>
                <motion.path
                  d="M4 38 C 60 30, 120 44, 180 26 S 270 30, 296 18"
                  stroke="var(--pen)"
                  strokeWidth="9"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: ready ? 1 : 0 }}
                  transition={{ delay: 0.7, duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
                />
              </svg>
              <motion.span
                aria-hidden
                className="absolute left-[102%] top-[4%] font-sw normal-case italic text-[clamp(0.95rem,1.5vw,1.25rem)] leading-tight whitespace-nowrap tracking-normal"
                style={{ color: "var(--pen)", rotate: -4 }}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: ready ? 1 : 0, x: 0 }}
                transition={{ delay: 1.25, duration: 0.4 }}
              >
                corta isso
              </motion.span>
            </span>
            <span className="relative block">
              na{" "}
              <span className="relative inline-block">
                cabeça.
                <svg viewBox="0 0 400 160" preserveAspectRatio="none" className="absolute -inset-x-[8%] -inset-y-[22%] w-[116%] h-[144%] overflow-visible" fill="none" aria-hidden>
                  <motion.path
                    d="M210 14 C 90 4, 14 40, 22 92 C 30 146, 300 156, 376 104 C 420 70, 360 10, 190 20"
                    stroke="var(--pen)"
                    strokeWidth="5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: ready ? 1 : 0 }}
                    transition={{ delay: 1.5, duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
                  />
                </svg>
              </span>
            </span>
          </h1>

          {/* o sonho escrito, riscado e corrigido, como revisão de texto */}
          <div className="mt-8 md:mt-10 text-[1.15rem] md:text-[1.35rem] leading-[1.45]">
            <p className="font-medium">Meu sonho?</p>
            <p className="relative inline-block mt-1" style={{ color: "var(--ash)" }}>
              é realizar o seu sonho.
              <svg viewBox="0 0 300 20" preserveAspectRatio="none" className="absolute left-[-3%] top-[38%] w-[106%] h-[38%] overflow-visible" fill="none" aria-hidden>
                <motion.path
                  d="M3 12 C 80 6, 170 16, 297 7"
                  stroke="var(--pen)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: ready ? 1 : 0 }}
                  transition={{ delay: 2.4, duration: 0.45, ease: [0.65, 0, 0.35, 1] }}
                />
              </svg>
              <motion.span
                aria-hidden
                className="absolute left-[102%] -top-[38%] font-sw italic text-[0.95rem] whitespace-nowrap"
                style={{ color: "var(--pen)", rotate: -5 }}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: ready ? 1 : 0, x: 0 }}
                transition={{ delay: 2.85, duration: 0.35 }}
              >
                too much
              </motion.span>
            </p>
            <motion.p
              className="font-medium"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: ready ? 1 : 0, y: 0 }}
              transition={{ delay: 3.2, duration: 0.45 }}
            >
              é mudar o mundo.
            </motion.p>
          </div>
        </div>

        {/* foto com perspectiva e átomos */}
        <div ref={photoBox} className="relative order-1 lg:order-2 h-[58svh] lg:h-auto" style={{ perspective: 1200 }}>
          <motion.div className="absolute inset-0 flex items-end justify-center lg:justify-end" style={{ rotateX: rotX, rotateY: rotY, x: photoX }}>
            <img
              src={heroPhoto}
              alt="Caio Vinícios de perfil, de óculos e barba, em luz quente"
              className="h-full lg:h-[100svh] w-auto max-w-none object-contain"
              style={{
                maskImage: "linear-gradient(to left, black 62%, transparent 100%), linear-gradient(to top, transparent 0%, black 18%)",
                maskComposite: "intersect",
                WebkitMaskImage: "linear-gradient(to left, black 62%, transparent 100%), linear-gradient(to top, transparent 0%, black 18%)",
                WebkitMaskComposite: "source-in",
              }}
            />
          </motion.div>
          <Atoms box={photoBox} />

          {/* balão clicável */}
          <motion.button
            type="button"
            onClick={() => setLine((l) => (l + 1) % LINES.length)}
            data-cursor={last ? "de novo" : "clica de novo"}
            className="absolute z-[5] right-[5%] top-[16%] lg:right-[7%] lg:top-[30%] max-w-[min(300px,62vw)] text-left px-4 py-3 text-[0.98rem] md:text-[1.05rem] font-medium leading-snug"
            style={{ background: "var(--bone)", color: "var(--ink)" }}
            initial={{ scale: 0.6, opacity: 0, rotate: -6 }}
            animate={ready ? { scale: 1, opacity: 1, rotate: -2 } : {}}
            transition={{ delay: 2.1, type: "spring", stiffness: 260, damping: 16 }}
            whileTap={{ scale: 0.94 }}
          >
            <motion.span key={line} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="block">
              {LINES[line]}
            </motion.span>
            <span className="block mt-1.5 text-[0.72rem] font-normal italic" style={{ color: "var(--pen-deep)" }}>
              {last ? "clica pra começar de novo" : `clica aqui · ${line + 1} de ${LINES.length}`}
            </span>
            <svg viewBox="0 0 30 20" className="absolute -left-[22px] bottom-3 w-[24px] h-[16px]" aria-hidden>
              <path d="M30 2 L2 10 L30 18 Z" fill="var(--bone)" />
            </svg>
          </motion.button>
        </div>
      </div>

      {/* rabisco pedindo para rolar */}
      <svg viewBox="0 0 40 90" className="absolute z-[4] left-1/2 bottom-4 w-6 h-14 -ml-3 hidden lg:block" fill="none" aria-hidden>
        <motion.path
          d="M20 4 C 14 30, 26 50, 20 82 M8 68 L20 84 L32 66"
          stroke="var(--pen)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: ready ? 1 : 0, y: ready ? [0, 6, 0] : 0 }}
          transition={{ pathLength: { delay: 2.6, duration: 0.7 }, y: { delay: 3.3, duration: 1.6, repeat: Infinity } }}
        />
      </svg>
    </section>
  );
};

export default Capa;
