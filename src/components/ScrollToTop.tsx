import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/* Sobe ao topo a cada rota. Se vier com âncora (/#trabalhos), rola até ela. */
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      /* a home monta as seções depois da capa: tenta algumas vezes até a âncora existir */
      let n = 0;
      const t = setInterval(() => {
        const el = document.getElementById(hash.slice(1));
        if (el || ++n > 20) {
          clearInterval(t);
          el?.scrollIntoView({ behavior: "smooth" });
        }
      }, 150);
      return () => clearInterval(t);
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);
  return null;
};

export default ScrollToTop;
