import { Link } from "react-router-dom";
import FadeIn from "./FadeIn";
import { CASES } from "@/data/cases";

/* Índice de trabalhos. Cada case é uma página do caderno:
   capa colada de um lado, título que já é a copy do outro, nota de revisão na margem. */
const CaseList = () => (
  <section id="trabalhos" className="px-5 md:px-12 pt-24 pb-10 max-w-[1440px] mx-auto scroll-mt-16">
    <FadeIn>
      <header className="grid md:grid-cols-[1fr_auto] items-end gap-6 border-b border-foreground pb-5 mb-6">
        <h2 className="font-ed text-[clamp(2.6rem,6vw,5.2rem)] leading-[0.95] tracking-[-0.02em]">
          Trabalhos<span className="text-primary">.</span>
        </h2>
        <p className="font-mono text-[0.72rem] text-muted-foreground max-w-[380px]">
          {CASES.length} cases. O que foi para a rua, o que ficou na gaveta e o que é exercício está escrito em cada um.
        </p>
      </header>
    </FadeIn>

    <ol className="divide-y divide-border">
      {CASES.map((c, i) => {
        const flip = i % 2 === 1;
        const spec = /especulativo|escola|faculdade|não produzido|autoral|estágio/i.test(c.label);
        return (
          <li key={c.slug}>
            <FadeIn>
              <Link
                to={c.external || `/trabalhos/${c.slug}`}
                className="group grid grid-cols-1 md:grid-cols-12 gap-x-10 gap-y-7 py-12 md:py-16 items-center"
              >
                <div className={`md:col-span-5 relative ${flip ? "md:order-2 md:col-start-8" : ""}`}>
                  <div
                    className={`relative bg-[#fbf8f1] p-2.5 paper-shadow transition-transform duration-500 ease-out group-hover:rotate-0 ${
                      flip ? "rotate-[1.4deg]" : "-rotate-[1.4deg]"
                    }`}
                  >
                    <div className="overflow-hidden bg-bg3 aspect-[4/3]">
                      <img
                        src={c.cover.src}
                        alt={c.cover.alt}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                      />
                    </div>
                  </div>
                  <p
                    className={`absolute -bottom-7 ${flip ? "left-2" : "right-2"} font-pen text-[1.35rem] leading-none text-primary ${
                      flip ? "-rotate-3" : "rotate-2"
                    }`}
                  >
                    {c.note}
                  </p>
                </div>

                <div className={`md:col-span-7 ${flip ? "md:order-1 md:col-start-1" : ""}`}>
                  <p className="font-mono text-[0.72rem] text-muted-foreground mb-5 flex gap-4">
                    <span className="text-foreground">{String(i + 1).padStart(2, "0")}</span>
                    <span>{c.client}</span>
                  </p>
                  <h3 className="font-ed text-[clamp(2.4rem,5.6vw,5.4rem)] leading-[0.98] tracking-[-0.02em] text-foreground group-hover:text-primary transition-colors duration-300 max-w-[14ch]">
                    {c.title}
                  </h3>
                  <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[0.72rem]">
                    <span className="text-warm">{c.kind}</span>
                    <span
                      className={`px-2 py-0.5 border ${
                        spec ? "border-primary/60 text-primary" : "border-foreground/40 text-foreground"
                      }`}
                    >
                      {c.label}
                    </span>
                    <span className="text-foreground group-hover:translate-x-1 transition-transform">ler o case →</span>
                  </div>
                </div>
              </Link>
            </FadeIn>
          </li>
        );
      })}
    </ol>
  </section>
);

export default CaseList;
