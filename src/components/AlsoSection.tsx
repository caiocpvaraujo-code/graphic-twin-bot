import { Link } from "react-router-dom";
import FadeIn from "./FadeIn";

/* O resto do repertório: quem escreve sabendo o que o diretor de arte vai fazer com o texto. */
const ITEMS = [
  { to: "/social", title: "Social media", note: "Belavia, Vice-Governadoria do DF, Tarea" },
  { to: "/design", title: "Direção de arte / design", note: "Vivo, Vice-Governadoria do DF, Belavia" },
  { to: "/video", title: "Edição de vídeo", note: "70 peças em 53 dias na campanha da Dayse" },
  { to: "/storymaker", title: "Storymaker", note: "Cobertura em tempo real, celular na mão" },
  { to: "/curriculo", title: "Currículo", note: "Vivo, GDF, Incine, Qu4tro, Tarea" },
];

const AlsoSection = () => (
  <section className="px-5 md:px-12 py-24 max-w-[1440px] mx-auto">
    <FadeIn>
      <div className="grid lg:grid-cols-12 gap-10 border-t border-foreground pt-10">
        <div className="lg:col-span-5">
          <p className="font-mono text-[0.72rem] text-primary mb-5">de bônus</p>
          <p className="font-ed text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.05] tracking-[-0.01em]">
            Fui dupla de mim mesmo por muito tempo. Escrevo sabendo o que o diretor de arte vai fazer com o texto.
          </p>
        </div>
        <ul className="lg:col-span-6 lg:col-start-7 divide-y divide-border border-y border-border self-start">
          {ITEMS.map((it) => (
            <li key={it.to}>
              <Link to={it.to} className="group grid grid-cols-[1fr_auto] items-baseline gap-4 py-5">
                <span>
                  <span className="font-ed text-[1.8rem] leading-none group-hover:text-primary transition-colors">{it.title}</span>
                  <span className="block font-mono text-[0.7rem] text-muted-foreground mt-2">{it.note}</span>
                </span>
                <span className="font-mono text-[0.9rem] group-hover:translate-x-1 group-hover:text-primary transition-all">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </FadeIn>
  </section>
);

export default AlsoSection;
