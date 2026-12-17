import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import "@/home/home.css";
import Intro from "@/home/Intro";
import PenCursor from "@/home/PenCursor";
import TopBar from "@/home/TopBar";
import Capa from "@/home/Capa";
import Atomos from "@/home/Atomos";
import { Trabalhos, Playground } from "@/home/Trabalhos";
import { Perguntas, Bonus } from "@/home/Extras";
import Contato from "@/home/Contato";

/* Home do redator. A abertura roda uma vez por visita; quem volta de um case cai direto na capa. */
const seen = () => {
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
    return sessionStorage.getItem("cv-intro") === "1";
  } catch {
    return true;
  }
};

const Index = () => {
  const [intro, setIntro] = useState(() => !seen());
  const [ready, setReady] = useState(() => seen());
  // no desktop a capa entra deslocada para o rosto cair dentro da janela da barra
  const [wide] = useState(() => window.matchMedia("(min-width: 1024px)").matches);

  const onZoom = useCallback(() => setReady(true), []);
  const onDone = useCallback(() => {
    setIntro(false);
    try {
      sessionStorage.setItem("cv-intro", "1");
    } catch {
      /* sem storage */
    }
  }, []);

  return (
    <div className="home min-h-screen">
      <PenCursor />
      {intro && <Intro onZoom={onZoom} onDone={onDone} />}
      <motion.main
        initial={false}
        animate={{ scale: ready ? 1 : 1.18, x: ready || !wide ? 0 : "-22vw" }}
        transition={{ duration: 1.05, ease: [0.7, 0, 0.2, 1] }}
        style={{ transformOrigin: wide ? "72% 40vh" : "50% 40vh" }}
      >
        <TopBar />
        <Capa ready={ready} />
        <Atomos />
        <Trabalhos />
        <Playground />
        <Perguntas />
        <Bonus />
        <Contato />
      </motion.main>
    </div>
  );
};

export default Index;
