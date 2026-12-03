import { Link } from "react-router-dom";
import FadeIn from "./FadeIn";
import { CASES } from "@/data/cases";

/* Índice de trabalhos. Cada case vira uma colagem: a capa inteira (sem corte),
   duas peças do mesmo trabalho coladas atrás, título que já é a copy e uma nota de caneta. */
const CaseList = () => (
  <section id="trabalhos" className="px-5 md:px-12 pt-20 pb-6 max-w-[1440px] mx-auto scroll-mt-16">
    <FadeIn>
      <header className="grid md:grid-cols-[1fr_auto] items-end gap-6 border-b border-foreground/80 pb-5 mb-2">
        <h2 className="font-ed text-[clamp(2.8rem,6.4vw,5.8rem)] leading-[0.92] tracking-[-0.02em]">
          Trabalhos<span className="text-primary">.</span>
        </h2>
        <p className="font-mono text-[0.72rem] text-muted-foreground max-w-[380px]">
          {CASES.length} cases. O que foi para a rua, o que ficou na gaveta e o que é exercício de escola está escrito em
          cada um.
        </p>
      </header>
    </FadeIn>

    <ol className="divide-y divide-border">
      {CASES.map((c, i) => {
        const flip = i % 2 === 1;
        const spec = /especulativo|escola|faculdade|não produzido|autoral|estágio/i.test(c.label);
        const extras = (c.images || []).filter((im) => im.src !== c.cover.src).slice(0, 2);
        const quote = (c.lines || []).find((l) => l !== c.title && l.length < 120);
        return (
          <li key={c.slug}>
            <FadeIn>
              <Link
                to={c.external || `/trabalhos/${c.slug}`}
                className="group grid grid-cols-1 md:grid-cols-12 gap-x-10 gap-y-10 py-12 md:py-14 items-center"
              >
                {/* colagem */}
                <div className={`md:col-span-6 relative flex justify-center ${flip ? "md:order-2 md:col-start-7" : ""}`}>
                  {extras.map((im, k) => (
                    <div
                      key={im.src}
                      className={`floaty hidden sm:block absolute w-[40%] bg-[#fbf8f1] p-1.5 paper-shadow transition-transform duration-500 ${
                        k === 0 ? (flip ? "-right-2 -top-6" : "-left-2 -top-6") : flip ? "-left-3 -bottom-8" : "-right-3 -bottom-8"
                      }`}
                      style={{ ["--r" as string]: `${k === 0 ? -6 : 5}deg`, animationDelay: `${k * 1.4 + i * 0.3}s` }}
                    >
                      <img src={im.src} alt="" loading="lazy" className="w-full h-auto block" />
                    </div>
                  ))}
                  <div
                    className={`relative z-[2] inline-block bg-[#fbf8f1] p-2.5 paper-shadow transition-transform duration-500 ease-out group-hover:rotate-0 group-hover:scale-[1.015] ${
                      flip ? "rotate-[1.2deg]" : "-rotate-[1.2deg]"
                    }`}
                  >
                    <img
                      src={c.cover.src}
                      alt={c.cover.alt}
                      loading="lazy"
                      className="block w-auto h-auto max-w-full max-h-[460px] md:max-h-[500px]"
                    />
                    <p
                      className={`absolute -bottom-8 ${flip ? "left-1" : "right-1"} font-pen text-[1.45rem] leading-none text-primary whitespace-nowrap ${
                        flip ? "-rotate-3" : "rotate-2"
                      }`}
                    >
                      {c.note}
                    </p>
                  </div>
                </div>

                {/* texto */}
                <div className={`md:col-span-6 ${flip ? "md:order-1 md:col-start-1" : ""}`}>
                  <p className="font-mono text-[0.72rem] text-muted-foreground mb-4 flex gap-4">
                    <span className="text-primary">{String(i + 1).padStart(2, "0")}</span>
                    <span>{c.client}</span>
                  </p>
                  <h3 className="font-ed text-[clamp(2.4rem,5vw,4.9rem)] leading-[0.98] tracking-[-0.02em] text-foreground group-hover:text-primary transition-colors duration-300 max-w-[14ch]">
                    {c.title}
                  </h3>
                  {quote && (
                    <p className="mt-6 font-ed italic text-[1.25rem] md:text-[1.4rem] leading-[1.3] text-warm max-w-[34ch]">
                      <span className="text-primary not-italic font-pen text-[1.8rem] leading-none mr-1">“</span>
                      {quote}
                    </p>
                  )}
                  <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[0.72rem]">
                    <span className="text-warm">{c.kind}</span>
                    <span
                      className={`px-2 py-0.5 border ${spec ? "border-primary/70 text-primary" : "border-foreground/50 text-foreground"}`}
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
