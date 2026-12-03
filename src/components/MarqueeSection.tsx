const items = [
  "Não basta amar, tem que Mirá.", "Volto já.", "Patifaria.", "Passa a cola.",
  "A cruz era de cenário.", "CO em 1 minuto.", "A gente lê o que o seu negócio escreve.",
];

const MarqueeSection = () => {
  return (
    <div className="overflow-hidden border-y border-border py-[18px] bg-bg2">
      <div className="marquee-track">
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-6 px-8 font-serif italic text-[1.35rem] text-muted-foreground"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

export default MarqueeSection;
