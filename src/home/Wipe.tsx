import { createContext, useCallback, useContext, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import "./home.css";

/* Troca de página sem cara de recarregar: a tinta laranja sobe com o título do destino,
   a rota muda por baixo e a tinta sai pelo topo. */
type Go = (to: string, label?: string) => void;
const WipeCtx = createContext<Go>(() => {});
export const useWipe = () => useContext(WipeCtx);

const EASE = [0.76, 0, 0.24, 1] as const;

export const WipeProvider = ({ children }: { children: React.ReactNode }) => {
  const navigate = useNavigate();
  const [label, setLabel] = useState<string | null>(null);
  const busy = useRef(false);

  const go: Go = useCallback(
    (to, text) => {
      if (busy.current) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        navigate(to);
        return;
      }
      busy.current = true;
      setLabel(text || "");
      window.setTimeout(() => {
        navigate(to);
        window.scrollTo(0, 0);
      }, 720);
      window.setTimeout(() => {
        setLabel(null);
        busy.current = false;
      }, 1150);
    },
    [navigate],
  );

  return (
    <WipeCtx.Provider value={go}>
      {children}
      <AnimatePresence>
        {label !== null && (
          <motion.div
            key="wipe"
            className="wipe-layer fixed inset-0 z-[950] flex items-end px-5 md:px-12 pb-10 md:pb-14"
            style={{ background: "var(--pen)", color: "var(--ink)" }}
            initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.62, ease: EASE }}
          >
            <motion.p
              className="font-tank uppercase leading-[0.86] text-[clamp(3rem,9vw,8.5rem)] max-w-[16ch]"
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.22, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              {label}
            </motion.p>
            <svg
              aria-hidden
              viewBox="0 0 100 100"
              className="absolute right-6 top-6 md:right-12 md:top-10 w-16 md:w-24"
              fill="none"
              stroke="var(--ink)"
              strokeWidth="11"
            >
              <line x1="10" y1="38" x2="90" y2="38" />
              <line x1="10" y1="64" x2="90" y2="64" />
              <motion.line
                x1="68"
                y1="8"
                x2="32"
                y2="92"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.3, duration: 0.35, ease: "easeOut" }}
              />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>
    </WipeCtx.Provider>
  );
};
