import { CASES, TITULOS } from "@/data/cases";

/* Faixas corridas: uma com os títulos dos cases, outra (invertida) com frases soltas. */
const MarqueeSection = ({ variant = "titles" }: { variant?: "titles" | "lines" }) => {
  const items =
    variant === "titles" ? CASES.map((c) => c.title) : TITULOS.flatMap((g) => g.lines).filter((l) => l.length < 80);
  const red = variant === "titles";
  return (
    <div
      className={`overflow-hidden py-4 ${
        red ? "bg-primary text-primary-foreground" : "border-y border-border text-foreground/80"
      }`}
    >
      <div className={`marquee-track ${red ? "" : "marquee-rev"}`} style={{ animationDuration: red ? "52s" : "90s" }}>
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className={`inline-flex items-center gap-8 px-8 font-ed italic leading-none ${
              red ? "text-[1.7rem] md:text-[2rem]" : "text-[1.35rem] md:text-[1.5rem]"
            }`}
          >
            {item}
            <span className={`not-italic font-mono text-[0.9rem] ${red ? "text-background" : "text-primary"}`}>✕</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default MarqueeSection;
