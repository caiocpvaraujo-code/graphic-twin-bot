import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/* Trilha do site: três beats livres em sequência, voltando ao primeiro no fim.
   Tenta tocar assim que o site abre. Quando o navegador bloqueia som automático
   (Chrome e Safari fazem isso na primeira visita), começa no primeiro toque,
   clique ou tecla. O botão fica em todas as páginas e a escolha de silenciar
   fica salva. Vídeo com som tem prioridade: a trilha sai e volta depois. */

const FAIXAS = ["/audio/faixa-1.mp3", "/audio/faixa-2.mp3", "/audio/faixa-3.mp3"];
const VOL = 0.28;
const GESTOS = ["pointerdown", "keydown", "touchstart"] as const;

const Trilha = () => {
  const audio = useRef<HTMLAudioElement>(null);
  const [faixa, setFaixa] = useState(0);
  const [tocando, setTocando] = useState(false);
  const querSom = useRef(localStorage.getItem("cv-som") !== "0");
  const [, refresh] = useState(0);
  const pausadoPorVideo = useRef(false);
  const [noTopo, setNoTopo] = useState(true);

  /* a nota de caneta só aparece no topo da página, para não ficar por cima do conteúdo */
  useEffect(() => {
    const ver = () => setNoTopo(window.scrollY < 120);
    ver();
    window.addEventListener("scroll", ver, { passive: true });
    return () => window.removeEventListener("scroll", ver);
  }, []);

  const fade = (alvo: number, fim?: () => void) => {
    const a = audio.current;
    if (!a) return;
    const passo = (alvo - a.volume) / 10;
    let n = 0;
    const t = setInterval(() => {
      n++;
      a.volume = Math.min(1, Math.max(0, a.volume + passo));
      if (n >= 10) {
        clearInterval(t);
        a.volume = alvo;
        fim?.();
      }
    }, 35);
  };

  const tocar = () => {
    const a = audio.current;
    if (!a || !a.paused) return Promise.resolve();
    a.volume = 0;
    return a.play().then(() => fade(VOL));
  };
  const parar = () => fade(0, () => audio.current?.pause());

  /* abre tocando; se o navegador barrar, entra no primeiro gesto */
  useEffect(() => {
    if (!querSom.current) return;
    const go = () => {
      off();
      if (querSom.current && !pausadoPorVideo.current) tocar().catch(() => {});
    };
    const off = () => GESTOS.forEach((e) => window.removeEventListener(e, go, true));
    tocar().catch(() => GESTOS.forEach((e) => window.addEventListener(e, go, true)));
    return off;
  }, []);

  /* fim da faixa: próxima, e a terceira volta para a primeira */
  const avancou = useRef(false);
  useEffect(() => {
    if (!avancou.current) return;
    avancou.current = false;
    if (querSom.current && !pausadoPorVideo.current) tocar().catch(() => {});
  }, [faixa]);

  /* vídeo com som tem prioridade */
  useEffect(() => {
    const onPlay = (e: Event) => {
      const v = e.target;
      if (!(v instanceof HTMLVideoElement) || v.muted) return;
      if (audio.current && !audio.current.paused) {
        pausadoPorVideo.current = true;
        parar();
      }
    };
    const onStop = (e: Event) => {
      if (!(e.target instanceof HTMLVideoElement) || !pausadoPorVideo.current) return;
      const outro = Array.from(document.querySelectorAll("video")).some((v) => !v.paused && !v.muted);
      if (outro) return;
      pausadoPorVideo.current = false;
      if (querSom.current) tocar().catch(() => {});
    };
    const evs = ["pause", "ended", "emptied"];
    document.addEventListener("play", onPlay, true);
    evs.forEach((e) => document.addEventListener(e, onStop, true));
    return () => {
      document.removeEventListener("play", onPlay, true);
      evs.forEach((e) => document.removeEventListener(e, onStop, true));
    };
  }, []);

  const alternar = (e: React.MouseEvent) => {
    e.stopPropagation();
    const ligar = !tocando;
    querSom.current = ligar;
    localStorage.setItem("cv-som", ligar ? "1" : "0");
    pausadoPorVideo.current = false;
    if (ligar) tocar().catch(() => {});
    else parar();
    refresh((n) => n + 1);
  };

  return (
    <>
      <audio
        ref={audio}
        src={FAIXAS[faixa]}
        preload="auto"
        onPlay={() => setTocando(true)}
        onPause={() => setTocando(false)}
        onEnded={() => {
          avancou.current = true;
          setFaixa((f) => (f + 1) % FAIXAS.length);
        }}
      />
      <div className="fixed z-[850] top-3 right-[66px] md:top-5 md:right-[96px]">
      <button
          type="button"
          onClick={alternar}
          onPointerDown={(e) => e.stopPropagation()}
          aria-pressed={!tocando}
          aria-label={tocando ? "Silenciar a música do site" : "Ligar a música do site"}
          title={tocando ? "Silenciar" : "Ligar o som"}
          className="trilha-btn w-10 h-10 flex items-center justify-center"
          style={{ color: "#f3efe6" }}
        >
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" />
            {tocando ? (
              <>
                <path className="trilha-onda" d="M15.5 9.2a4 4 0 0 1 0 5.6" stroke="#ff5b14" />
                <path className="trilha-onda trilha-onda2" d="M18.3 6.6a7.6 7.6 0 0 1 0 10.8" stroke="#ff5b14" />
              </>
            ) : (
              <path d="M16 9.5l5 5M21 9.5l-5 5" strokeWidth="2.4" />
            )}
          </svg>
        </button>
        <AnimatePresence>
          {!tocando && noTopo && (
            <motion.div
              key="nota"
              aria-hidden
              className="trilha-nota absolute top-full right-3 mt-1 pointer-events-none flex flex-col items-end"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.8, duration: 0.4 }}
            >
              <svg viewBox="0 0 60 46" className="w-[38px] h-[28px] md:w-[46px] md:h-[36px] mr-1" fill="none" stroke="#ff5b14" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <motion.path
                  d="M8 42 C 14 26, 30 18, 44 8"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 1, duration: 0.5 }}
                />
                <motion.path
                  d="M34 7 L 45 7 L 43 18"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 1.45, duration: 0.25 }}
                />
              </svg>
              <span
                className="block whitespace-nowrap italic text-[0.85rem] md:text-[1.05rem] leading-tight -mt-0.5 mr-5"
                style={{ color: "#ff5b14", fontFamily: "Switzer, system-ui, sans-serif", transform: "rotate(-3deg)" }}
              >
                bota um somzinho de cria, maninho
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <style>{`
        .trilha-btn{opacity:.6;transition:opacity .25s}
        .trilha-btn:hover,.trilha-btn:focus-visible{opacity:1}
        .trilha-btn:focus{outline:none}
        .trilha-btn:focus-visible{outline:2px solid #ff5b14;outline-offset:2px}
        .trilha-onda{animation:trilha-onda 1.1s ease-in-out infinite alternate}
        .trilha-onda2{animation-delay:.25s}
        @keyframes trilha-onda{from{opacity:.25}to{opacity:1}}
        @media (prefers-reduced-motion: reduce){.trilha-onda{animation:none}}
      `}</style>
    </>
  );
};

export default Trilha;
