import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { useWipe } from "./Wipe";
import aboutPhoto from "@/assets/about-photo.jpg";

/* Topo da home: o nome leva ao começo, o ≠ abre o menu.
   No hover a barra diagonal do ≠ balança; aberto, o sinal vira um X. */

const LINKS: { label: string; to: string; note: string }[] = [
  { label: "Trabalhos", to: "#trabalhos", note: "redação" },
  { label: "Playground", to: "#playground", note: "o que fiz brincando" },
  { label: "Sobre", to: "/sobre", note: "eu, em mais linhas" },
  { label: "Currículo", to: "/curriculo", note: "onde já trabalhei" },
  { label: "Social media", to: "/social", note: "bônus" },
  { label: "Arte / design", to: "/design", note: "bônus" },
  { label: "Vídeo", to: "/video", note: "bônus" },
  { label: "Storymaker", to: "/storymaker", note: "bônus" },
  { label: "Contato", to: "#contato", note: "vamos dar match" },
];

export const NeMark = ({ open, hover }: { open: boolean; hover: boolean }) => (
  <svg viewBox="0 0 40 40" className="w-9 h-9 overflow-visible" fill="none" stroke="currentColor" strokeWidth="4.2" strokeLinecap="butt">
    {/* as duas barras do = se cruzam e viram X; a diagonal laranja sai de cena */}
    <motion.g
      animate={open ? { y: 5, rotate: 45 } : { y: 0, rotate: 0 }}
      style={{ transformBox: "view-box", transformOrigin: "20px 15px" }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    >
      <line x1="6" y1="15" x2="34" y2="15" />
    </motion.g>
    <motion.g
      animate={open ? { y: -5, rotate: -45 } : { y: 0, rotate: 0 }}
      style={{ transformBox: "view-box", transformOrigin: "20px 25px" }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    >
      <line x1="6" y1="25" x2="34" y2="25" />
    </motion.g>
    <motion.g
      animate={open ? { opacity: 0, rotate: 0 } : { opacity: 1, rotate: hover ? [0, -18, 12, -6, 0] : 0 }}
      style={{ transformBox: "view-box", transformOrigin: "20px 20px" }}
      transition={{ duration: hover ? 0.6 : 0.25 }}
    >
      <line x1="25" y1="5" x2="15" y2="35" stroke="var(--pen)" />
    </motion.g>
  </svg>
);

const TopBar = () => {
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(false);
  const [solid, setSolid] = useState(false);
  const go = useWipe();

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 30);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const { pathname } = useLocation();
  const follow = (to: string, label: string) => {
    setOpen(false);
    if (to.startsWith("#") && pathname !== "/") {
      go("/" + to, label);
    } else if (to.startsWith("#")) {
      window.setTimeout(() => document.querySelector(to)?.scrollIntoView({ behavior: "smooth" }), 450);
    } else {
      go(to, label);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-[800] h-16 md:h-20 px-5 md:px-12 flex items-center justify-between transition-colors duration-300 ${
          solid && !open ? "bg-[#0d0b09]/90" : ""
        }`}
        style={{ color: open ? "var(--ink)" : "var(--bone)" }}
      >
        <a
          href="/"
          data-cursor="home"
          className="font-tank uppercase text-[1.45rem] md:text-[1.7rem] leading-none tracking-[0.01em]"
          onClick={(e) => {
            e.preventDefault();
            setOpen(false);
            if (pathname === "/") window.scrollTo({ top: 0, behavior: "smooth" });
            else go("/", "Home");
          }}
        >
          Caio Vinícios
        </a>
        <button
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          data-cursor={open ? "fecha" : "menu"}
          onClick={() => setOpen((o) => !o)}
          onPointerEnter={() => setHover(true)}
          onPointerLeave={() => setHover(false)}
          className="w-12 h-12 -mr-1.5 flex items-center justify-center"
        >
          <NeMark open={open} hover={hover} />
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="ne-menu fixed inset-0 z-[790] grid md:grid-cols-[1fr_auto] gap-10 px-5 md:px-12 pt-24 md:pt-28 pb-8 overflow-y-auto"
            style={{ background: "var(--pen)", color: "var(--ink)" }}
            initial={{ clipPath: "circle(0% at calc(100% - 48px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 48px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 48px) 40px)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="self-end">
              {LINKS.map((l, i) => (
                <li key={l.label} className="overflow-hidden">
                  <motion.button
                    onClick={() => follow(l.to, l.label)}
                    data-cursor={l.note}
                    className="group flex items-baseline gap-4 text-left py-0.5"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "110%" }}
                    transition={{ delay: 0.18 + i * 0.04, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <span className="font-tank uppercase leading-[0.9] text-[clamp(2.6rem,7vw,5.6rem)] transition-transform duration-300 group-hover:translate-x-3">
                      {l.label}
                    </span>
                    <span className="font-sw italic text-[0.95rem] opacity-0 group-hover:opacity-100 transition-opacity">
                      {l.note}
                    </span>
                  </motion.button>
                </li>
              ))}
            </ul>
            <motion.figure
              className="hidden md:block self-end w-[clamp(220px,24vw,360px)]"
              initial={{ rotate: -8, y: 80, opacity: 0 }}
              animate={{ rotate: -3, y: 0, opacity: 1 }}
              exit={{ y: 80, opacity: 0 }}
              transition={{ delay: 0.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <img src={aboutPhoto} alt="Caio Vinícios" className="w-full block" style={{ filter: "grayscale(1) contrast(1.1)" }} />
              <figcaption className="font-sw italic text-[0.95rem] mt-3">pra onde a gente vai?</figcaption>
            </motion.figure>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
};

export default TopBar;
