import { Link } from "react-router-dom";
import FadeIn from "./FadeIn";
import { CASES } from "@/data/cases";

/* Lista de trabalhos da home: o título de cada case já é a copy. */
const CaseList = () => (
  <section id="trabalhos" className="px-7 md:px-[60px] py-24 max-w-[1300px] mx-auto scroll-mt-20">
    <FadeIn>
      <div className="flex items-center gap-4 mb-6">
        <p className="text-[0.65rem] tracking-[0.22em] uppercase text-primary flex items-center gap-2.5">
          <span className="w-6 h-px bg-primary inline-block" />
          Trabalhos
        </p>
        <div className="flex-1 h-px bg-border" />
      </div>
    </FadeIn>
    <ol>
      {CASES.map((c, i) => (
        <FadeIn key={c.slug} delay={0.04 * i}>
          <li className="border-b border-border">
            <Link
              to={c.external || `/trabalhos/${c.slug}`}
              className="group grid grid-cols-[2.2rem_1fr] md:grid-cols-[3.5rem_1fr_260px_2rem] gap-x-4 items-baseline py-8 md:py-10"
            >
              <span className="font-serif italic text-[1.3rem] text-primary/30 group-hover:text-primary/70 transition-colors">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-serif text-[clamp(1.9rem,4.6vw,3.9rem)] leading-[1.05] text-cream group-hover:text-primary transition-colors duration-300">
                {c.title}
              </span>
              <span className="col-start-2 md:col-start-3 mt-3 md:mt-0 text-[0.78rem] leading-[1.6] text-muted-foreground">
                <span className="text-warm">{c.client}</span>
                <br />
                {c.kind}
                <br />
                <span className={c.label.includes("especulativo") || c.label.includes("escola") ? "text-amber" : ""}>
                  {c.label}
                </span>
              </span>
              <span className="hidden md:block text-primary opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                →
              </span>
            </Link>
          </li>
        </FadeIn>
      ))}
    </ol>
  </section>
);

export default CaseList;
