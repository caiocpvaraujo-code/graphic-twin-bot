import { Link } from "react-router-dom";
import FadeIn from "./FadeIn";

/* O resto do repertório, como bônus de quem divide a mesa com o diretor de arte. */
const ITEMS = [
  { to: "/design", title: "Direção de arte", note: "Vivo, Vice-Governadoria do DF, Belavia" },
  { to: "/video", title: "Edição de vídeo", note: "70 peças em 53 dias na campanha da Dayse" },
  { to: "/storymaker", title: "Storymaker", note: "Cobertura em tempo real, celular na mão" },
  { to: "/curriculo", title: "Currículo", note: "Vivo, GDF, Incine, Qu4tro, Tarea" },
];

const AlsoSection = () => (
  <section className="px-7 md:px-[60px] py-20 max-w-[1300px] mx-auto border-t border-border">
    <FadeIn>
      <div className="grid md:grid-cols-[1fr_1.6fr] gap-10 md:gap-16">
        <div>
          <p className="text-[0.65rem] tracking-[0.22em] uppercase text-primary flex items-center gap-2.5 mb-5">
            <span className="w-6 h-px bg-primary inline-block" />
            De bônus
          </p>
          <p className="font-serif text-[clamp(1.6rem,3vw,2.3rem)] leading-[1.2] text-cream">
            Escrevo sabendo o que o diretor de arte vai fazer com o texto. Fui dupla de mim mesmo por muito tempo.
          </p>
        </div>
        <ul className="grid sm:grid-cols-2 gap-px bg-border border border-border self-start">
          {ITEMS.map((it) => (
            <li key={it.to} className="bg-background">
              <Link to={it.to} className="group block p-6 h-full hover:bg-bg2 transition-colors">
                <p className="font-display text-[1.35rem] tracking-[0.04em] text-foreground group-hover:text-primary transition-colors">
                  {it.title} <span className="inline-block group-hover:translate-x-1 transition-transform">→</span>
                </p>
                <p className="text-[0.78rem] text-muted-foreground mt-1.5 leading-[1.6]">{it.note}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </FadeIn>
  </section>
);

export default AlsoSection;
