import { CASES } from "@/data/cases";

/* Faixa corrida com os títulos: o book apresentado só pela copy. */
const items = CASES.map((c) => c.title);

const MarqueeSection = () => (
  <div className="overflow-hidden border-y border-foreground py-4 bg-foreground text-background">
    <div className="marquee-track" style={{ animationDuration: "48s" }}>
      {[...items, ...items].map((item, i) => (
        <span key={i} className="inline-flex items-center gap-8 px-8 font-ed italic text-[1.6rem] md:text-[1.9rem] leading-none">
          {item}
          <span className="text-primary not-italic font-mono text-[1rem]">✕</span>
        </span>
      ))}
    </div>
  </div>
);

export default MarqueeSection;
