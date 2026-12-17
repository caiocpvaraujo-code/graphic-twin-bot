import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue } from "framer-motion";
import aboutPhoto from "@/assets/about-photo.jpg";
import heroPhoto from "@/assets/hero-photo.jpg";

export const CONTATOS = [
  { label: "E-mail", value: "caio-cpv.araujo@hotmail.com", href: "mailto:caio-cpv.araujo@hotmail.com" },
  { label: "WhatsApp", value: "(61) 98280-1908", href: "https://wa.me/5561982801908" },
  { label: "LinkedIn", value: "Caio Vinícios de Araújo", href: "https://www.linkedin.com/in/caio-vin%C3%ADcios-de-ara%C3%BAjo/" },
];

const Heart = ({ className = "", fill = "none" }: { className?: string; fill?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill={fill} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" aria-hidden>
    <path d="M12 20 C 5 15, 2 11, 2 7.5 A4.8 4.8 0 0 1 12 5.6 A4.8 4.8 0 0 1 22 7.5 C 22 11, 19 15, 12 20 Z" />
  </svg>
);
const Cross = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden>
    <path d="M6 6 L18 18 M18 6 L6 18" />
  </svg>
);

/* Card de match no jeito do Tinder: foto cheia, nome por cima, toque na foto passa para a próxima,
   o coração dá o match e o X foge do mouse. */
const FOTOS = [
  { src: aboutPhoto, alt: "Caio Vinícios sorrindo, de óculos" },
  { src: heroPhoto, alt: "Caio Vinícios de perfil em luz quente" },
];

const Match = () => {
  const [liked, setLiked] = useState(false);
  const [nope, setNope] = useState({ x: 0, y: 0 });
  const [tries, setTries] = useState(0);
  const [foto, setFoto] = useState(0);

  const flee = () => {
    // foge sempre para a esquerda, para nunca cobrir o coração
    setNope((n) => {
      let x = -(40 + Math.random() * 90);
      if (Math.abs(x - n.x) < 35) x = n.x < -80 ? -30 : -125;
      return { x, y: (Math.random() - 0.5) * 50 };
    });
    setTries((t) => t + 1);
  };
  const taunts = ["", "quase", "tenta de novo", "esse botão é tímido", "desiste, vai"];

  return (
    <div className="relative w-full max-w-[360px] mx-auto">
      <AnimatePresence mode="wait">
        {!liked ? (
          <motion.div key="deck" exit={{ opacity: 0 }} transition={{ duration: 0.2, delay: 0.3 }}>
            <div className="relative">
              {/* o próximo card do baralho, aparecendo por trás */}
              <div
                aria-hidden
                className="absolute inset-0 rounded-[18px] translate-y-3 scale-[0.95]"
                style={{ background: "#1d1915", border: "1px solid var(--line)" }}
              />
              <motion.div
                className="relative rounded-[18px] overflow-hidden select-none"
                style={{ background: "#16120e" }}
                exit={{ x: 420, rotate: 22, opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                <div className="relative aspect-square">
                  {FOTOS.map((f, i) => (
                    <img
                      key={f.src}
                      src={f.src}
                      alt={f.alt}
                      draggable={false}
                      className="absolute inset-0 w-full h-full object-contain pointer-events-none transition-opacity duration-300"
                      style={{ opacity: foto === i ? 1 : 0, background: "#0d0b09" }}
                    />
                  ))}
                  {/* indicador de fotos, como no app */}
                  <div className="absolute top-2.5 inset-x-3 flex gap-1.5">
                    {FOTOS.map((_, i) => (
                      <span key={i} className="h-[3px] flex-1 rounded-full" style={{ background: foto === i ? "#f3efe6" : "rgba(243,239,230,0.3)" }} />
                    ))}
                  </div>
                  <button
                    type="button"
                    aria-label="Ver a próxima foto"
                    data-cursor="próxima foto"
                    onClick={() => setFoto((f) => (f + 1) % FOTOS.length)}
                    className="absolute inset-y-0 right-0 w-1/2"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-1/2 pointer-events-none" style={{ background: "linear-gradient(to top, #16120e 8%, rgba(22,18,14,0))" }} />
                </div>
                <div className="relative -mt-16 px-5 pb-5">
                  <p className="font-tank uppercase text-[2.4rem] leading-none">
                    Caio <span className="font-sw normal-case text-[1.1rem] font-medium align-middle" style={{ color: "var(--pen)" }}>redator</span>
                  </p>
                  <p className="mt-1.5 text-[0.95rem]" style={{ color: "rgba(243,239,230,0.8)" }}>
                    Brasília · a uma mensagem de distância
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {["título curto", "ideia grande", "café"].map((t) => (
                      <span key={t} className="text-[0.8rem] px-2.5 py-1 rounded-full border" style={{ borderColor: "rgba(243,239,230,0.35)" }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="relative mt-6 flex items-center justify-center gap-8 h-[72px]">
              <motion.button
                type="button"
                aria-label="Não dar match (boa sorte)"
                onPointerEnter={flee}
                onFocus={flee}
                onClick={flee}
                animate={{ x: nope.x, y: nope.y }}
                transition={{ type: "spring", stiffness: 500, damping: 22 }}
                className="w-[60px] h-[60px] rounded-full flex items-center justify-center border-2"
                style={{ borderColor: "var(--bone)", color: "var(--bone)", background: "var(--ink)" }}
              >
                <Cross className="w-6 h-6" />
              </motion.button>
              <motion.button
                type="button"
                aria-label="Dar match e ver os contatos"
                data-cursor="match!"
                onClick={() => setLiked(true)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="relative z-[2] w-[72px] h-[72px] rounded-full flex items-center justify-center"
                style={{ background: "var(--pen)", color: "var(--ink)" }}
              >
                <Heart className="w-8 h-8" fill="var(--ink)" />
              </motion.button>
            </div>
            <p className="text-center text-[0.85rem] italic h-5 mt-1" style={{ color: "var(--pen)" }}>
              {taunts[Math.min(tries, taunts.length - 1)]}
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="match"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 240, damping: 18 }}
            className="relative px-6 py-8 rounded-[18px]"
            style={{ background: "var(--pen)", color: "var(--ink)" }}
          >
            {Array.from({ length: 10 }).map((_, i) => (
              <motion.span
                key={i}
                className="absolute left-1/2 top-10"
                initial={{ x: 0, y: 0, opacity: 1, scale: 0.6 }}
                animate={{ x: Math.cos(i * 0.63) * 150, y: Math.sin(i * 0.63) * 110 - 40, opacity: 0, scale: 1.2 }}
                transition={{ duration: 1.1, ease: "easeOut" }}
              >
                <Heart className="w-5 h-5" fill="var(--ink)" />
              </motion.span>
            ))}
            <p className="font-tank uppercase text-[2.6rem] leading-[0.9]">Deu match!</p>
            <p className="mt-2 text-[1rem]">Agora é com você. Me chama em qualquer um:</p>
            <ul className="mt-5 space-y-3">
              {CONTATOS.map((c) => (
                <li key={c.label}>
                  <a href={c.href} target="_blank" rel="noopener noreferrer" data-cursor="chamar" className="block group">
                    <span className="text-[0.8rem] font-medium uppercase tracking-[0.04em]">{c.label}</span>
                    <span className="block text-[1.05rem] underline underline-offset-4 decoration-1 group-hover:decoration-2 break-all">
                      {c.value}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* O mascote do rodapé: o bonequinho laranja de feltro com o ≠ no peito.
   Anda pelo rodapé, às vezes dispara correndo, faz shaka quando o mouse chega
   e pula comemorando no clique. Cada pose é um recorte da folha de personagem. */
const POSES = {
  andando: "/img/boneco/andando.webp",
  correndo: "/img/boneco/correndo.webp",
  shaka: "/img/boneco/shaka.webp",
  pulo: "/img/boneco/pulo.webp",
  celular: "/img/boneco/celular.webp",
  descontraido: "/img/boneco/descontraido.webp",
  foto: "/img/boneco/plongee.webp",
  rasteiro: "/img/boneco/rasteiro.webp",
  agachado: "/img/boneco/agachado.webp",
  tela: "/img/boneco/b-tela.webp",
  susto: "/img/boneco/b-susto.webp",
  mirando: "/img/boneco/b-mirando.webp",
  clique: "/img/boneco/b-clique.webp",
  squash: "/img/boneco/b-squash.webp",
  tropeco: "/img/boneco/b-tropeco.webp",
  espiando: "/img/boneco/b-espiando.webp",
  facepalm: "/img/boneco/b-facepalm.webp",
} as const;
type Pose = keyof typeof POSES;

/* cutucadas, nesta ordem; depois da quarta ele repete a última */
const CUTUCADAS = ["me contrata", "meu Deus, você faz cosquinha", "dá like no moço aqui de cima, por favor", "ok, pode parar de cutucar agora"];

/* cenas que acontecem sozinhas enquanto ele anda */
type Passo = { pose: Pose; fala?: string; ms: number; flash?: boolean };
const CENAS: Record<string, Passo[]> = {
  susto: [
    { pose: "susto", fala: "meu Deus, que pessoa bonita", ms: 1500 },
    { pose: "mirando", fala: "pera, deixa eu tirar uma foto", ms: 1300 },
    { pose: "clique", fala: "clic!", ms: 1000, flash: true },
  ],
  tropeco: [
    { pose: "tropeco", fala: "opa", ms: 900 },
    { pose: "facepalm", fala: "ninguém viu isso, tá?", ms: 2000 },
  ],
  espiando: [{ pose: "espiando", fala: "só vendo se tem vaga aberta aí", ms: 2600 }],
  wifi: [{ pose: "rasteiro", fala: "procurando sinal de Wi-Fi", ms: 2600 }],
  cliente: [{ pose: "tela", fala: "o cliente pediu pra aumentar a logo", ms: 2800 }],
  briefing: [{ pose: "agachado", fala: "achei um briefing no chão", ms: 2400 }],
};
const SORTEIO = ["correr", "susto", "tropeco", "espiando", "correr", "wifi", "susto", "cliente", "tropeco", "briefing"];

export const Walker = () => {
  const lane = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [dir, setDir] = useState(1);
  const [pose, setPose] = useState<Pose>("andando");
  const [say, setSay] = useState<string | null>(null);
  const [jump, setJump] = useState(0);
  const [encostado, setEncostado] = useState(0);
  const [flash, setFlash] = useState(0);
  const pos = useRef({ x: 0, dir: 1, corre: 0 });
  const parado = useRef(false);
  const emCena = useRef(false);
  const proxima = useRef(performance.now() + 5000);
  const ultimaParede = useRef(0);
  const sorteio = useRef(0);
  const timers = useRef<number[]>([]);
  const dirRef = useRef(1);
  // fuga: depois da última cutucada ele corre do mouse até o mouse ficar quieto
  const fugindo = useRef(false);
  const mouse = useRef({ x: -9999, quando: 0 });

  useEffect(() => {
    const mexeu = (e: PointerEvent) => {
      const r = lane.current?.getBoundingClientRect();
      if (!r) return;
      mouse.current = { x: e.clientX - r.left, quando: performance.now() };
    };
    window.addEventListener("pointermove", mexeu, { passive: true });
    return () => window.removeEventListener("pointermove", mexeu);
  }, []);

  const limpar = () => {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];
  };
  const depois = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));
  const fimDeCena = () => {
    emCena.current = false;
    setEncostado(0);
    setSay(null);
    setPose("andando");
    proxima.current = performance.now() + 6000 + Math.random() * 6000;
  };

  const rodar = (passos: Passo[]) => {
    emCena.current = true;
    let t = 0;
    passos.forEach((p) => {
      depois(t, () => {
        setPose(p.pose);
        setSay(p.fala ?? null);
        if (p.flash) setFlash((f) => f + 1);
      });
      t += p.ms;
    });
    depois(t, fimDeCena);
  };

  // carrega todas as poses de uma vez, para a troca não piscar
  useEffect(() => {
    Object.values(POSES).forEach((src) => {
      const i = new Image();
      i.src = src;
    });
    return limpar;
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPose("descontraido");
      return;
    }
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(48, now - last);
      last = now;
      const w = (lane.current?.clientWidth || 600) - 130;
      const P = pos.current;
      if (fugindo.current) {
        if (now - mouse.current.quando > 1400) {
          // o mouse sossegou: volta a andar e zera as cutucadas
          fugindo.current = false;
          setJump(0);
          setSay(null);
          setPose("andando");
          proxima.current = now + 6000;
        } else {
          const centro = P.x + 65;
          const longe = Math.abs(mouse.current.x - centro) > 320;
          let d = mouse.current.x < centro ? 1 : -1;
          // encurralado na parede: passa por baixo do mouse e foge para o outro lado
          if ((P.x >= w && d > 0) || (P.x <= 0 && d < 0)) d = -d;
          P.dir = d;
          P.x = Math.max(0, Math.min(w, P.x + d * dt * (longe ? 0.12 : 0.34)));
          x.set(P.x);
          setPose("correndo");
          if (P.dir !== dirRef.current) {
            dirRef.current = P.dir;
            setDir(P.dir);
          }
        }
      } else if (!parado.current && !emCena.current) {
        // hora de uma cena
        if (P.corre <= 0 && now > proxima.current) {
          const c = SORTEIO[sorteio.current++ % SORTEIO.length];
          if (c === "correr") {
            P.corre = 2200;
            setSay("desculpa, tô correndo de ansiedade");
            proxima.current = now + 8000 + Math.random() * 5000;
          } else {
            rodar(CENAS[c]);
          }
        }
        if (!emCena.current) {
          const correndo = P.corre > 0;
          if (correndo) {
            P.corre -= dt;
            if (P.corre <= 0) setSay(null);
          }
          P.x += P.dir * dt * (correndo ? 0.22 : 0.07);
          // chegou na parede: às vezes encosta e puxa assunto
          const bateu = P.x > w || P.x < 0;
          if (bateu) {
            P.x = Math.max(0, Math.min(w, P.x));
            const lado = P.x <= 0 ? -1 : 1;
            P.dir = -lado;
            if (!correndo && now - ultimaParede.current > 20000 && Math.random() < 0.6) {
              ultimaParede.current = now;
              setEncostado(lado);
              rodar([{ pose: "descontraido", fala: "ainda bem que você veio", ms: 3000 }]);
            }
          }
          x.set(P.x);
          setPose((p) => (emCena.current ? p : correndo ? "correndo" : "andando"));
          if (P.dir !== dirRef.current) {
            dirRef.current = P.dir;
            setDir(P.dir);
          }
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [x]);

  const andando = pose === "andando" || pose === "correndo";
  const espelha = andando ? dir : 1;
  // perto da borda, o balão encosta para dentro e não sai da tela
  const limite = (lane.current?.clientWidth || 600) - 130;
  const borda = encostado || (pos.current.x < 60 ? -1 : pos.current.x > limite - 60 ? 1 : 0);

  return (
    <div ref={lane} className="relative h-48 md:h-52 border-b" style={{ borderColor: "var(--bone)" }}>
      {/* flash da foto */}
      <AnimatePresence>
        {flash > 0 && (
          <motion.span
            key={flash}
            aria-hidden
            className="absolute inset-0 pointer-events-none"
            style={{ background: "var(--bone)" }}
            initial={{ opacity: 0.55 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
          />
        )}
      </AnimatePresence>
      <motion.button
        type="button"
        aria-label="Mascote do Caio, o bonequinho do sinal de diferente. Cutuca ele."
        data-cursor="cutuca"
        className="absolute bottom-0 w-[120px] md:w-[130px] h-[150px] md:h-[170px] focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--pen)]"
        style={{ x }}
        onPointerEnter={() => {
          if (fugindo.current) return;
          limpar();
          emCena.current = false;
          setEncostado(0);
          parado.current = true;
          setPose("shaka");
          setSay(jump === 0 ? "oi!" : null);
        }}
        onPointerLeave={() => {
          parado.current = false;
          if (fugindo.current) return;
          // tirou o mouse: as cutucadas recomeçam do zero
          setJump(0);
          fimDeCena();
        }}
        onClick={() => {
          if (fugindo.current) return;
          const n = jump + 1;
          setJump(n);
          const POSE_CUTUCADA: Pose[] = ["pulo", "squash", "susto", "facepalm"];
          setPose(POSE_CUTUCADA[Math.min(n, 4) - 1]);
          setSay(CUTUCADAS[Math.min(n, CUTUCADAS.length) - 1]);
          if (n < 4) {
            window.setTimeout(() => {
              if (parado.current) setPose("shaka");
            }, 900);
          } else {
            // última cutucada: põe a mão na cara e sai correndo do mouse
            window.setTimeout(() => {
              mouse.current.quando = performance.now();
              parado.current = false;
              fugindo.current = true;
            }, 700);
          }
        }}
      >
        <span
          className={`absolute flex pointer-events-none ${
            borda > 0 ? "right-0 justify-end" : borda < 0 ? "left-0 justify-start" : "left-1/2 -translate-x-1/2 justify-center"
          }`}
          style={{ bottom: pose === "pulo" ? "calc(100% + 52px)" : pose === "rasteiro" ? "62%" : "calc(100% + 6px)" }}
        >
          <AnimatePresence mode="wait">
            {say && (
              <motion.span
                key={say}
                initial={{ opacity: 0, y: 6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.1 } }}
                transition={{ duration: 0.18 }}
                className="balao block w-max max-w-[230px] text-center text-[0.85rem] leading-snug font-medium px-2.5 py-1"
                style={{ background: "var(--bone)", color: "var(--ink)" }}
              >
                {say}
              </motion.span>
            )}
          </AnimatePresence>
        </span>
        {/* sombra no chão */}
        <span aria-hidden className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[70%] h-2 rounded-[50%]" style={{ background: "rgba(0,0,0,0.6)", filter: "blur(3px)" }} />
        <motion.img
          key={`${pose}-${jump}`}
          src={POSES[pose]}
          alt=""
          draggable={false}
          className={`absolute inset-x-0 bottom-0 mx-auto w-auto max-w-none select-none pointer-events-none ${pose === "rasteiro" ? "h-[58%]" : pose === "tropeco" ? "h-[82%]" : "h-full"}`}
          style={{ scaleX: encostado ? -encostado : espelha, originY: 1 }}
          initial={pose === "pulo" ? { y: 0 } : false}
          animate={
            pose === "pulo"
              ? { y: [0, -46, 0], scaleY: [0.9, 1.06, 0.94, 1] }
              : pose === "squash"
                ? { y: 0, scaleY: [1, 0.78, 1.12, 0.94, 1], rotate: [0, -4, 4, -2, 0] }
                : pose === "tropeco"
                  ? { y: [0, -18, 6], rotate: [0, -10, -16] }
                  : andando
                ? { y: [0, -5, 0], rotate: pose === "correndo" ? [3 * dir, 6 * dir, 3 * dir] : [-2, 2, -2] }
                : encostado
                  ? { y: 0, rotate: 7 * encostado }
                  : pose === "foto"
                    ? { y: [0, -3, 0], rotate: 0 }
                    : { y: 0, rotate: 0 }
          }
          transition={
            pose === "pulo" || pose === "squash" || pose === "tropeco"
              ? { duration: 0.6, ease: "easeOut" }
              : andando
                ? { duration: pose === "correndo" ? 0.24 : 0.5, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0.35 }
          }
        />
      </motion.button>
    </div>
  );
};

const Contato = () => (
  <footer id="contato" className="relative z-[2] px-5 md:px-12 pt-24 md:pt-32 pb-10 scroll-mt-16">
    <div className="grid lg:grid-cols-[1.1fr_1fr] gap-14 items-center">
      <div>
        <h2 className="font-tank uppercase leading-[0.84] text-[clamp(3.6rem,10vw,9rem)]">Vamos dar match?</h2>
        <p className="mt-5 text-[1.1rem] leading-relaxed max-w-[40ch]" style={{ color: "rgba(243,239,230,0.78)" }}>
          Aperta o coração pra SIM e o X pra NOPE. Se preferir o caminho chato, os contatos estão aqui embaixo também.
        </p>
      </div>
      <Match />
    </div>

    <div className="mt-24">
      <Walker />
      <div className="pt-8 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <ul className="flex flex-col md:flex-row gap-3 md:gap-10 text-[1rem]">
          {CONTATOS.map((c) => (
            <li key={c.label}>
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="chamar"
                className="underline underline-offset-4 decoration-1 hover:text-[var(--pen)] transition-colors"
              >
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

export default Contato;
