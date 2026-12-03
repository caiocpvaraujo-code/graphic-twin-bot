import { Link } from "react-router-dom";
import PageLayout from "@/components/PageLayout";
import FadeIn from "@/components/FadeIn";
import CustomCursor from "@/components/CustomCursor";
import { TITULOS } from "@/data/cases";

const Titulos = () => (
  <>
    <CustomCursor />
    <PageLayout
      eyebrow="Só texto"
      title="Títulos"
      subtitle="Frases que eu escrevi, sem imagem para ajudar. Se alguma te fizer clicar, o trabalho inteiro está do lado."
    >
      <div className="max-w-[980px]">
        {TITULOS.map((g, gi) => (
          <FadeIn key={g.from} delay={0.04 * gi}>
            <section className="grid md:grid-cols-[220px_1fr] gap-4 md:gap-12 py-12 border-b border-border">
              <div>
                <p className="text-[0.65rem] tracking-[0.2em] uppercase text-primary">{g.from}</p>
                {g.slug && (
                  <Link
                    to={`/trabalhos/${g.slug}`}
                    className="inline-block mt-3 text-[0.68rem] tracking-[0.14em] uppercase text-muted-foreground hover:text-primary transition-colors"
                  >
                    Ver o trabalho →
                  </Link>
                )}
                {g.from.startsWith("Sebrae") && (
                  <Link
                    to="/nova"
                    className="inline-block mt-3 text-[0.68rem] tracking-[0.14em] uppercase text-muted-foreground hover:text-primary transition-colors"
                  >
                    Ver a campanha →
                  </Link>
                )}
              </div>
              <ul className="space-y-6">
                {g.lines.map((l) => (
                  <li key={l} className="font-serif text-[clamp(1.5rem,3.2vw,2.4rem)] leading-[1.2] text-cream">
                    {l}
                  </li>
                ))}
              </ul>
            </section>
          </FadeIn>
        ))}
      </div>
    </PageLayout>
  </>
);

export default Titulos;
