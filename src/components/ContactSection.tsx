import FadeIn from "./FadeIn";

const ContactSection = () => (
  <section id="contato" className="px-5 md:px-12 py-24 md:py-36 max-w-[1440px] mx-auto">
    <FadeIn>
      <p className="font-mono text-[0.72rem] text-primary mb-8">contato</p>
      <h2 className="font-ed text-[clamp(3.2rem,9vw,9rem)] leading-[0.92] tracking-[-0.025em] max-w-[13ch]">
        Esse portfólio foi nosso primeiro encontro.
      </h2>
      <p className="font-ed italic text-[clamp(1.5rem,2.6vw,2.2rem)] leading-[1.2] text-warm mt-8 max-w-[30ch]">
        Vamos marcar o segundo antes que a concorrência flerte na minha DM.
      </p>
    </FadeIn>
    <FadeIn delay={0.1}>
      <div className="mt-14 flex flex-wrap gap-3 font-mono text-[0.76rem]">
        <a
          href="mailto:caio-cpv.araujo@hotmail.com"
          className="bg-foreground text-background px-7 py-4 hover:bg-primary transition-colors"
        >
          caio-cpv.araujo@hotmail.com
        </a>
        <a
          href="https://wa.me/5561982801908"
          target="_blank"
          rel="noopener noreferrer"
          className="border border-foreground/70 px-7 py-4 hover:border-primary hover:text-primary transition-colors"
        >
          whatsapp ↗
        </a>
        <a
          href="https://www.linkedin.com/in/caio-vin%C3%ADcios-de-ara%C3%BAjo/"
          target="_blank"
          rel="noopener noreferrer"
          className="border border-foreground/70 px-7 py-4 hover:border-primary hover:text-primary transition-colors"
        >
          linkedin ↗
        </a>
      </div>
    </FadeIn>
  </section>
);

export default ContactSection;
