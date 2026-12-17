import { useEffect, useState } from "react";
import { motion, useAnimate } from "framer-motion";

/* Abertura: "Portfólio" e "Caio Vinícios" viram as duas linhas do "=".
   Uma barra laranja entra na diagonal, quebra o igual em ≠ com um estouro laranja,
   o ≠ inteiro fica vazado e a câmera entra por ele até a capa. */

const BURST = [-160, -128, -100, -70, -38, -12, 16, 44, 72, 104, 136, 168, 198, 232].map((a, i) => {
  const r = (a * Math.PI) / 180;
  const inner = 70;
  const outer = 230 + (i % 4) * 60;
  return {
    x1: 500 + Math.cos(r) * inner,
    y1: 500 + Math.sin(r) * inner,
    x2: 500 + Math.cos(r) * outer,
    y2: 500 + Math.sin(r) * outer,
    w: 9 + (i % 3) * 5,
  };
});

const SLASH = { x: 455, y: 240, w: 90, h: 520, rot: 28 };

type Props = { onZoom: () => void; onDone: () => void };

const Intro = ({ onZoom, onDone }: Props) => {
  const [scope, animate] = useAnimate();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let alive = true;
    const run = async () => {
      const ease = [0.16, 1, 0.3, 1] as const;
      animate("#t1", { opacity: [0, 1], y: [40, 0] }, { duration: 0.6, ease });
      await animate("#t2", { opacity: [0, 1], y: [40, 0] }, { duration: 0.6, ease, delay: 0.18 });
      await new Promise((r) => setTimeout(r, 380));
      if (!alive) return;
      // as linhas engolem as palavras
      animate("#b1", { scaleX: [0, 1] }, { duration: 0.42, ease: [0.7, 0, 0.3, 1] });
      await animate("#b2", { scaleX: [0, 1] }, { duration: 0.42, ease: [0.7, 0, 0.3, 1], delay: 0.08 });
      animate(".itx", { opacity: 0 }, { duration: 0.05 });
      animate("#b1", { y: [0, 22], scaleY: [1, 0.58] }, { duration: 0.32, ease: [0.7, 0, 0.3, 1] });
      await animate("#b2", { y: [0, -22], scaleY: [1, 0.58] }, { duration: 0.32, ease: [0.7, 0, 0.3, 1] });
      await new Promise((r) => setTimeout(r, 260));
      if (!alive) return;
      // a barra laranja vem da diagonal, com rastro, e acerta o =
      const voo = { duration: 0.5, ease: [0.5, 0, 0.9, 0.35] as const };
      // a barra já nasce acesa, fora da tela; aqui ela só voa no próprio eixo, como flecha vinda de cima à direita
      animate("#trail2", { y: [-1500, 0] }, { ...voo, delay: 0.09 });
      animate("#trail1", { y: [-1500, 0] }, { ...voo, delay: 0.045 });
      await animate("#slash", { y: [-1500, 0] }, voo);
      animate("#trail1", { opacity: [0.35, 0] }, { duration: 0.15 });
      animate("#trail2", { opacity: [0.18, 0] }, { duration: 0.15 });
      // impacto: o = afunda, a tela treme, a tinta estoura
      animate("#flash", { opacity: [0, 0.45, 0] }, { duration: 0.16 });
      animate("#b1", { y: [22, 34, 22] }, { duration: 0.28, ease: "easeOut" });
      animate("#b2", { y: [-22, -10, -22] }, { duration: 0.28, ease: "easeOut" });
      animate("#cam", { x: [0, -16, 12, -6, 0], y: [0, 10, -10, 4, 0] }, { duration: 0.36 });
      animate(".burst", { pathLength: [0, 1], opacity: [0, 1, 1, 0] }, { duration: 0.8, ease: [0.16, 1, 0.3, 1] });
      await new Promise((r) => setTimeout(r, 650));
      if (!alive) return;
      // o ≠ inteiro vira janela: as duas barras e a diagonal ficam vazadas
      animate(".hole", { opacity: [0, 1] }, { duration: 0.35 });
      animate("#b1", { opacity: [1, 0] }, { duration: 0.35 });
      animate("#b2", { opacity: [1, 0] }, { duration: 0.35 });
      await animate("#slashG", { opacity: [1, 0] }, { duration: 0.35 });
      await new Promise((r) => setTimeout(r, 300));
      if (!alive) return;
      onZoom();
      await animate("#cam", { scale: [1, 16] }, { duration: 1.05, ease: [0.7, 0, 0.2, 1] });
      if (!alive) return;
      setHidden(true);
      onDone();
    };
    run();
    return () => {
      alive = false;
    };
  }, [animate, onDone, onZoom]);

  const skip = () => {
    onZoom();
    setHidden(true);
    onDone();
  };

  if (hidden) return null;

  return (
    <div ref={scope} className="fixed inset-0 z-[900] overflow-hidden" aria-label="Abertura do portfólio">
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="xMidYMid meet"
        style={{ overflow: "visible" }}
      >
        <defs>
          <mask id="intro-hole" maskUnits="userSpaceOnUse" x="-6000" y="-6000" width="13000" height="13000">
            <rect x="-6000" y="-6000" width="13000" height="13000" fill="white" />
            {/* barras do = na posição final, depois de comprimidas */}
            <rect className="hole" x="170" y="419.5" width="660" height="65" fill="black" opacity="0" />
            <rect className="hole" x="170" y="515.5" width="660" height="65" fill="black" opacity="0" />
            <rect
              id="holeR"
              className="hole"
              x={SLASH.x}
              y={SLASH.y}
              width={SLASH.w}
              height={SLASH.h}
              fill="black"
              opacity="0"
              transform={`rotate(${SLASH.rot} 500 500)`}
            />
          </mask>
        </defs>
        <motion.g id="cam" style={{ originX: "500px", originY: "500px", transformBox: "view-box" }}>
          <g mask="url(#intro-hole)">
            <rect x="-6000" y="-6000" width="13000" height="13000" fill="#0d0b09" />
          </g>
          <motion.text
            id="t1"
            className="itx font-tank"
            x="500"
            y="482"
            textAnchor="middle"
            fontSize="150"
            fill="#f3efe6"
            style={{ opacity: 0 }}
          >
            PORTFÓLIO
          </motion.text>
          <motion.text
            id="t2"
            className="itx font-tank"
            x="500"
            y="622"
            textAnchor="middle"
            fontSize="150"
            fill="#f3efe6"
            style={{ opacity: 0 }}
          >
            CAIO VINÍCIOS
          </motion.text>
          <motion.rect
            id="b1"
            x="170"
            y="374"
            width="660"
            height="112"
            fill="#f3efe6"
            style={{ scaleX: 0, originX: "170px", originY: "430px", transformBox: "view-box" }}
          />
          <motion.rect
            id="b2"
            x="170"
            y="514"
            width="660"
            height="112"
            fill="#f3efe6"
            style={{ scaleX: 0, originX: "170px", originY: "570px", transformBox: "view-box" }}
          />
          {BURST.map((b, i) => (
            <motion.line
              key={i}
              className="burst"
              x1={b.x1}
              y1={b.y1}
              x2={b.x2}
              y2={b.y2}
              stroke="#ff5b14"
              strokeWidth={b.w}
              strokeLinecap="round"
              style={{ pathLength: 0, opacity: 0 }}
            />
          ))}
          <motion.g id="slashG" transform={`rotate(${SLASH.rot} 500 500)`}>
            {(
              [
                ["trail2", 0.18],
                ["trail1", 0.35],
                ["slash", 1],
              ] as const
            ).map(([id, op]) => (
              <motion.rect key={id} id={id} x={SLASH.x} y={SLASH.y} width={SLASH.w} height={SLASH.h} fill="#ff5b14" style={{ opacity: op, y: -1500 }} />
            ))}
          </motion.g>
        </motion.g>
      </svg>
      <div id="flash" className="absolute inset-0 pointer-events-none" style={{ background: "#f3efe6", opacity: 0 }} />
      <button
        onClick={skip}
        className="font-sw absolute bottom-5 right-5 md:bottom-8 md:right-10 text-[0.8rem] tracking-[0.02em] px-4 py-2.5"
        style={{ color: "#8b8378" }}
      >
        pular abertura
      </button>
    </div>
  );
};

export default Intro;
