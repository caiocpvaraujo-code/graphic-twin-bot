import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import FadeIn from "./FadeIn";
import heroPhoto from "@/assets/hero-photo.jpg";

/* Abertura em forma de rascunho revisado: a palavra bonita sai, a que fica na memória entra.
   A caneta risca e sublinha na frente de quem lê (keyframes em index.css). */
const HeroSection = () => {
  return (
    <section className="relative min-h-[92vh] grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] overflow-hidden">
      <div className="relative z-[2] flex flex-col justify-end px-5 md:px-12 pt-[110px] pb-14 md:pb-20">
        <FadeIn>
          <p className="font-mono text-[0.72rem] text-muted-foreground mb-8 md:mb-10">
            <span className="text-primary animate-pulse">●</span> redator publicitário · brasília, df · disponível
          </p>
        </FadeIn>
        <FadeIn delay={0.04}>
          <Link
            to="/nova"
            aria-label="Abrir o presente feito para a NOVA"
            className="group relative mb-10 md:mb-12 inline-flex max-w-[560px] items-center gap-4 -rotate-[1.5deg] bg-primary text-primary-foreground px-5 py-4 md:px-6 md:py-5 shadow-[0_10px_30px_rgba(0,0,0,.45)] transition-transform duration-300 hover:rotate-0 hover:scale-[1.02]"
          >
            <span aria-hidden className="text-[2rem] md:text-[2.4rem] leading-none animate-bounce">🎁</span>
            <span className="flex flex-col">
              <span className="font-pen text-[1.5rem] md:text-[1.8rem] leading-none">Ei, NOVA: tem um presente pra vocês aqui.</span>
              <span className="mt-2 font-mono text-[0.7rem] tracking-[0.04em] lowercase opacity-90">
                uma campanha que fiz só pra nova · abrir o presente →
              </span>
            </span>
          </Link>
        </FadeIn>
        <FadeIn delay={0.08}>
          <h1 className="font-ed text-[clamp(3.6rem,9.6vw,10rem)] leading-[0.9] tracking-[-0.025em] text-foreground">
            Escrevo pra
            <br />
            ficar{" "}
            <span className="relative inline-block">
              <span className="pen-strike italic">bonito</span>
              <span
                aria-hidden
                className="note-in absolute left-[4%] -top-[0.62em] font-pen text-primary text-[0.36em] leading-none -rotate-6 whitespace-nowrap"
              >
                corta isso
              </span>
            </span>
            <br />
            <span className="italic pen-underline">na cabeça.</span>
          </h1>
        </FadeIn>
        <FadeIn delay={0.16}>
          <p className="mt-10 md:mt-12 text-[1.06rem] md:text-[1.14rem] leading-[1.6] text-warm max-w-[540px]">
            Sou o Caio, formando em Publicidade pela UnB. Meu plano é um pouco mórbido: continuar na memória das pessoas
            muito depois de bater as botas. Enquanto isso não acontece, escrevo título, roteiro e a ideia que vem antes
            dos dois.
          </p>
        </FadeIn>
        <FadeIn delay={0.22}>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#trabalhos"
              className="font-mono text-[0.74rem] bg-primary text-primary-foreground px-6 py-3.5 hover:bg-foreground hover:text-background transition-colors"
            >
              ver os trabalhos ↓
            </a>
            <Link
              to="/titulos"
              className="font-mono text-[0.74rem] border border-foreground/50 text-foreground px-6 py-3.5 hover:border-primary hover:text-primary transition-colors"
            >
              ler só os títulos
            </Link>
          </div>
        </FadeIn>
      </div>

      <div className="relative h-[52vh] lg:h-auto order-first lg:order-none">
        <motion.img
          src={heroPhoto}
          alt="Caio Vinícios"
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-full object-cover object-top grayscale-[30%] contrast-[1.08] brightness-[0.9]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, hsl(var(--background)) 0%, transparent 38%), linear-gradient(to top, hsl(var(--background)) 0%, transparent 32%)",
          }}
        />
        {/* anotação à mão sobre a foto */}
        <div className="note-in absolute right-[8%] bottom-[14%] lg:bottom-[22%] flex items-end gap-1 text-primary -rotate-6">
          <svg width="64" height="46" viewBox="0 0 64 46" fill="none" aria-hidden className="mb-4">
            <path d="M60 40 C 44 38, 22 30, 10 8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M4 16 L10 6 L19 12" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="font-pen text-[1.6rem] md:text-[1.9rem] leading-none">eu, antes do primeiro café</span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
