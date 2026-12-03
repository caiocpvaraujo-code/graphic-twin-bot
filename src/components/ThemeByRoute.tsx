import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

/* As páginas de redação usam o tema de papel; design e vídeo seguem no escuro. */
const PAPER = [/^\/$/, /^\/trabalhos\//, /^\/titulos/, /^\/nova/];

const ThemeByRoute = () => {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    document.documentElement.classList.toggle("paper", PAPER.some((r) => r.test(pathname)));
  }, [pathname]);
  return null;
};

export default ThemeByRoute;
