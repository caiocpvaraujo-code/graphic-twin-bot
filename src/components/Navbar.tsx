import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

/* Menu do book de redator. O link da vaga é o próprio logo da NOVA. */
const NAV_ITEMS = [
  { label: "Trabalhos", kind: "anchor", target: "trabalhos" },
  { label: "Títulos", kind: "route", target: "/titulos" },
  { label: "Sobre", kind: "route", target: "/sobre" },
  { label: "Currículo", kind: "route", target: "/curriculo" },
] as const;

const NovaMark = ({ className = "" }: { className?: string }) => (
  <Link
    to="/nova"
    aria-label="Ideia especulativa feita para a NOVA"
    title="Feito para a NOVA"
    className={`group relative inline-flex items-center gap-2 ${className}`}
  >
    <span className="font-pen text-[1.05rem] leading-none text-primary -rotate-3 hidden sm:inline">para a</span>
    <img
      src="/img/nova/nova-smile.png"
      alt="NOVA"
      width={300}
      height={110}
      className="nova-logo h-[22px] w-auto transition-transform duration-300 group-hover:-rotate-3"
    />
  </Link>
);

const Navbar = () => {
  const [solid, setSolid] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const anchorHref = (id: string) => (isHome ? `#${id}` : `/#${id}`);

  const linkClass =
    "font-mono text-[0.7rem] tracking-[0.04em] lowercase text-muted-foreground hover:text-primary transition-colors duration-200";

  return (
    <nav
      className={`fixed top-0 w-full z-[500] px-5 md:px-12 h-[64px] flex items-center justify-between gap-4 transition-colors duration-300 ${
        solid ? "bg-background/95 backdrop-blur-sm border-b border-border" : ""
      }`}
    >
      <Link
        to="/"
        onClick={() => {
          if (isHome) window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        aria-label="Voltar para a página inicial"
        className="font-ed whitespace-nowrap text-[1.35rem] leading-none text-foreground hover:text-primary transition-colors"
      >
        Caio Vinícios<span className="text-primary">.</span>
      </Link>

      <ul className="hidden md:flex gap-8 list-none">
        {NAV_ITEMS.map((item) => (
          <li key={item.label}>
            {item.kind === "route" ? (
              <Link to={item.target} className={linkClass}>
                {item.label}
              </Link>
            ) : (
              <a href={anchorHref(item.target)} className={linkClass}>
                {item.label}
              </a>
            )}
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-5 md:gap-7">
        <a href={anchorHref("trabalhos")} className={`${linkClass} md:hidden`}>
          trabalhos
        </a>
        <NovaMark />
        <a
          href={anchorHref("contato")}
          className="hidden md:inline-block font-mono text-[0.7rem] lowercase border border-foreground text-foreground px-4 py-2 hover:bg-foreground hover:text-background transition-colors"
        >
          fale comigo
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
