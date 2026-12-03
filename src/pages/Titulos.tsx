import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import CustomCursor from "@/components/CustomCursor";
import { TITULOS, getCase } from "@/data/cases";

/* Só a copy, sem imagem para ajudar. */
const Titulos = () => (
  <>
    <CustomCursor />
    <Navbar />
    <main className="pt-[64px] min-h-screen px-5 md:px-12 max-w-[1440px] mx-auto">
      <header className="pt-14 md:pt-20 pb-10 border-b border-foreground grid lg:grid-cols-12 gap-8 items-end">
        <h1 className="lg:col-span-8 font-ed text-[clamp(3.6rem,11vw,10rem)] leading-[0.88] tracking-[-0.03em]">
          Só os títulos<span className="text-primary">.</span>
        </h1>
        <p className="lg:col-span-4 font-mono text-[0.76rem] leading-[1.7] text-muted-foreground">
          Frase que eu escrevi, sem imagem para segurar a mão. Se alguma fizer você clicar, o trabalho inteiro está do
          lado.
        </p>
      </header>
      {TITULOS.filter((g) => g.lines.length).map((g, gi) => {
        const c = g.slug ? getCase(g.slug) : undefined;
        const href = c ? c.external || `/trabalhos/${c.slug}` : undefined;
        return (
          <FadeIn key={g.from} delay={0.03 * gi}>
            <section className="grid lg:grid-cols-12 gap-6 lg:gap-10 py-14 border-b border-border">
              <div className="lg:col-span-3">
                <p className="font-mono text-[0.74rem] text-primary">{g.from}</p>
                {href && (
                  <Link to={href} className="inline-block mt-3 font-mono text-[0.72rem] text-muted-foreground hover:text-primary">
                    ver o trabalho →
                  </Link>
                )}
              </div>
              <ul className="lg:col-span-9 space-y-7">
                {g.lines.map((l) => (
                  <li key={l} className="font-ed text-[clamp(1.9rem,4vw,3.4rem)] leading-[1.06] tracking-[-0.015em] max-w-[24ch]">
                    {l}
                  </li>
                ))}
              </ul>
            </section>
          </FadeIn>
        );
      })}
    </main>
    <div className="mt-20">
      <Footer />
    </div>
  </>
);

export default Titulos;
