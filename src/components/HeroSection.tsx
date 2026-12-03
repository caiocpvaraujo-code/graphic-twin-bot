import { Link } from "react-router-dom";
import FadeIn from "./FadeIn";
import heroPhoto from "@/assets/hero-photo.jpg";

const HeroSection = () => {
  return (
    <section className="min-h-[88vh] grid grid-cols-1 md:grid-cols-[1.25fr_1fr] relative overflow-hidden">
      <div className="flex flex-col justify-end p-[110px_28px_56px] md:p-[140px_60px_72px] relative z-[2]">
        <FadeIn>
          <p className="text-[0.68rem] tracking-[0.22em] uppercase text-primary mb-8 flex items-center gap-3">
            Redator publicitário
            <span className="w-8 h-px bg-primary inline-block" />
            Brasília
          </p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h1 className="font-serif text-[clamp(3.2rem,7.4vw,7.6rem)] leading-[0.98] tracking-[-0.015em] text-cream mb-10">
            Escrevo
            <br />
            pra ficar
            <br />
            <span className="italic text-primary">na cabeça.</span>
          </h1>
        </FadeIn>
        <FadeIn delay={0.2}>
          <p className="text-[1.02rem] text-warm leading-[1.75] max-w-[470px] mb-10">
            Sou o Caio, formando em Publicidade pela UnB. Meu plano é um pouco mórbido: continuar na memória das
            pessoas muito depois de bater as botas. Enquanto isso não acontece, escrevo título, roteiro e a ideia
            que vem antes dos dois.
          </p>
        </FadeIn>
        <FadeIn delay={0.3}>
          <div className="flex flex-wrap gap-3">
            <a
              href="#trabalhos"
              className="bg-primary text-primary-foreground px-8 py-3.5 text-[0.72rem] tracking-[0.15em] uppercase hover:bg-accent transition-colors duration-300"
            >
              Ver os trabalhos
            </a>
            <Link
              to="/titulos"
              className="border border-border text-foreground px-8 py-3.5 text-[0.72rem] tracking-[0.15em] uppercase hover:border-primary hover:text-primary transition-colors duration-300"
            >
              Ler só os títulos
            </Link>
          </div>
        </FadeIn>
      </div>
      <div className="relative overflow-hidden h-[46vh] md:h-auto">
        <img
          src={heroPhoto}
          alt="Caio Vinícios"
          className="w-full h-full object-cover object-top brightness-[0.9] contrast-[1.08] grayscale-[25%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, hsl(var(--background)) 0%, transparent 35%), linear-gradient(to top, hsl(var(--background)) 0%, transparent 30%)",
          }}
        />
      </div>
    </section>
  );
};

export default HeroSection;
