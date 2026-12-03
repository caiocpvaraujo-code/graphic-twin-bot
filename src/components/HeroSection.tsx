import { Link } from "react-router-dom";
import FadeIn from "./FadeIn";
import heroPhoto from "@/assets/hero-photo.jpg";

/* Abertura em forma de rascunho revisado: a palavra bonita sai, a que fica na memória entra. */
const HeroSection = () => {
  return (
    <section className="relative px-5 md:px-12 pt-[110px] md:pt-[130px] pb-16 md:pb-24 max-w-[1440px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-12 lg:gap-16 items-end">
        <div>
          <FadeIn>
            <p className="font-mono text-[0.72rem] text-muted-foreground mb-8 md:mb-12">
              <span className="text-primary">●</span> redator publicitário · brasília, df · disponível
            </p>
          </FadeIn>
          <FadeIn delay={0.08}>
            <h1 className="font-ed text-[clamp(3.6rem,10.5vw,10.5rem)] leading-[0.9] tracking-[-0.025em] text-foreground">
              Escrevo pra
              <br />
              ficar{" "}
              <span className="relative inline-block">
                <span className="pen-strike italic">bonito</span>
                <span
                  aria-hidden
                  className="absolute left-[4%] -top-[0.62em] font-pen text-primary text-[0.36em] leading-none -rotate-6 whitespace-nowrap"
                >
                  corta isso
                </span>
              </span>
              <br />
              <span className="italic pen-underline">na cabeça.</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.16}>
            <div className="mt-12 md:mt-16 grid md:grid-cols-[minmax(0,520px)_auto] gap-8 md:gap-12 items-end">
              <p className="text-[1.08rem] md:text-[1.16rem] leading-[1.6] text-warm">
                Sou o Caio, formando em Publicidade pela UnB. Meu plano é um pouco mórbido: continuar na memória das
                pessoas muito depois de bater as botas. Enquanto isso não acontece, escrevo título, roteiro e a ideia
                que vem antes dos dois.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#trabalhos"
                  className="font-mono text-[0.74rem] bg-foreground text-background px-6 py-3.5 hover:bg-primary transition-colors"
                >
                  ver os trabalhos ↓
                </a>
                <Link
                  to="/titulos"
                  className="font-mono text-[0.74rem] border border-foreground/70 text-foreground px-6 py-3.5 hover:border-primary hover:text-primary transition-colors"
                >
                  ler só os títulos
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.24}>
          <figure className="relative mx-auto lg:mx-0 w-[240px] md:w-[300px] lg:w-full rotate-[2.2deg]">
            <div className="tape bg-[#fbf8f1] p-3 pb-12 paper-shadow">
              <img
                src={heroPhoto}
                alt="Caio Vinícios"
                className="w-full aspect-[4/5] object-cover object-top grayscale contrast-[1.05]"
              />
              <figcaption className="absolute bottom-3 left-4 right-4 font-pen text-[1.25rem] leading-none text-foreground/80">
                eu, antes do primeiro café
              </figcaption>
            </div>
          </figure>
        </FadeIn>
      </div>
    </section>
  );
};

export default HeroSection;
