import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import CustomCursor from "@/components/CustomCursor";
import { CASES, getCase } from "@/data/cases";

const Divider = ({ children }: { children: React.ReactNode }) => (
  <div className="flex items-center gap-4 mb-8">
    <p className="text-[0.65rem] tracking-[0.22em] uppercase text-primary flex items-center gap-2.5">
      <span className="w-6 h-px bg-primary inline-block" />
      {children}
    </p>
    <div className="flex-1 h-px bg-border" />
  </div>
);

const Lightbox = ({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[600] bg-background/95 flex items-center justify-center p-4 md:p-10" onClick={onClose}>
      <button
        aria-label="Fechar imagem"
        onClick={onClose}
        className="absolute top-4 right-4 w-11 h-11 flex items-center justify-center text-foreground text-2xl hover:text-primary"
      >
        ×
      </button>
      <img src={src} alt={alt} className="max-w-full max-h-full object-contain" onClick={(e) => e.stopPropagation()} />
    </div>
  );
};

const Caso = () => {
  const { slug } = useParams();
  const c = getCase(slug);
  const [open, setOpen] = useState<{ src: string; alt: string } | null>(null);

  if (!c) return <Navigate to="/" replace />;
  if (c.external) return <Navigate to={c.external} replace />;

  const idx = CASES.findIndex((x) => x.slug === c.slug);
  const next = CASES[(idx + 1) % CASES.length];

  return (
    <>
      <CustomCursor />
      <Navbar />
      <main className="pt-[100px] min-h-screen">
        <header className="px-7 md:px-[60px] pt-14 pb-12 max-w-[1100px] mx-auto">
          <Link
            to="/#trabalhos"
            className="inline-flex items-center gap-2 text-[0.68rem] tracking-[0.18em] uppercase text-muted-foreground hover:text-primary transition-colors duration-300 mb-10 group"
          >
            <span className="group-hover:-translate-x-1 transition-transform duration-300">←</span>
            Todos os trabalhos
          </Link>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-[0.68rem] tracking-[0.2em] uppercase text-primary mb-6"
          >
            {c.client}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[clamp(2.6rem,6.5vw,5.6rem)] leading-[1.02] tracking-[-0.01em] text-cream max-w-[16ch]"
          >
            {c.title}
          </motion.h1>
          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-4 border-t border-border pt-6 text-[0.8rem]"
          >
            <div>
              <dt className="text-[0.6rem] tracking-[0.18em] uppercase text-muted-foreground mb-1">Formato</dt>
              <dd className="text-warm">{c.kind}</dd>
            </div>
            <div>
              <dt className="text-[0.6rem] tracking-[0.18em] uppercase text-muted-foreground mb-1">Ano</dt>
              <dd className="text-warm">{c.year}</dd>
            </div>
            <div className="col-span-2 md:col-span-1">
              <dt className="text-[0.6rem] tracking-[0.18em] uppercase text-muted-foreground mb-1">Status</dt>
              <dd className="text-amber">{c.label}</dd>
            </div>
          </motion.dl>
        </header>

        <div className="px-7 md:px-[60px] pb-24 max-w-[1100px] mx-auto">
          <FadeIn>
            <div className="max-w-[640px] space-y-5 mb-20">
              {c.lead.map((p, i) => (
                <p key={i} className={i === 0 ? "text-[1.12rem] leading-[1.75] text-cream" : "text-[0.98rem] leading-[1.85] text-warm"}>
                  {p}
                </p>
              ))}
            </div>
          </FadeIn>

          {c.lines && (
            <FadeIn>
              <section className="mb-20">
                <Divider>{c.linesTitle || "O texto"}</Divider>
                <ul className="space-y-7">
                  {c.lines.map((l, i) => (
                    <li key={i} className="flex gap-5 items-baseline">
                      <span className="font-serif italic text-[1.1rem] text-primary/40 w-7 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                      <span className="font-serif text-[clamp(1.4rem,3vw,2.2rem)] leading-[1.25] text-cream">{l}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </FadeIn>
          )}

          {c.script && (
            <FadeIn>
              <section className="mb-20">
                <Divider>{c.script.title}</Divider>
                <div className="bg-bg2 border border-border p-7 md:p-12 max-w-[760px]">
                  <p className="text-[0.6rem] tracking-[0.2em] uppercase text-muted-foreground mb-6">Loc. off · voz do candidato</p>
                  <div className="space-y-4">
                    {c.script.lines.map((l, i) => (
                      <p key={i} className="font-serif text-[1.15rem] md:text-[1.28rem] leading-[1.55] text-cream">
                        {l}
                      </p>
                    ))}
                  </div>
                  <p className="text-[0.6rem] tracking-[0.2em] uppercase text-muted-foreground mt-8">Assinatura com nome e número do candidato</p>
                </div>
              </section>
            </FadeIn>
          )}

          {c.images && (
            <FadeIn>
              <section className="mb-20">
                <Divider>Peças</Divider>
                <div className={`grid gap-4 ${c.images.length > 1 ? "md:grid-cols-2" : "max-w-[560px]"}`}>
                  {c.images.map((img) => (
                    <button
                      key={img.src}
                      onClick={() => setOpen(img)}
                      className="block bg-bg2 border border-border overflow-hidden hover:border-primary/60 transition-colors"
                      aria-label={`Ampliar: ${img.alt}`}
                    >
                      <img src={img.src} alt={img.alt} loading="lazy" className="w-full h-auto block" />
                    </button>
                  ))}
                </div>
              </section>
            </FadeIn>
          )}

          {c.videos && (
            <FadeIn>
              <section className="mb-20">
                <Divider>Da mesma conta</Divider>
                <div className="grid md:grid-cols-2 gap-8">
                  {c.videos.map((v) => (
                    <div key={v.src}>
                      <video src={v.src} poster={v.poster} controls preload="none" playsInline className="w-full max-h-[560px] bg-black" />
                      <h3 className="font-serif text-[1.5rem] text-cream mt-4">{v.title}</h3>
                      <p className="text-[0.88rem] leading-[1.75] text-warm mt-1">{v.note}</p>
                    </div>
                  ))}
                </div>
              </section>
            </FadeIn>
          )}

          {c.link && (
            <a
              href={c.link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 border border-primary text-primary px-7 py-3.5 text-[0.72rem] tracking-[0.15em] uppercase hover:bg-primary hover:text-primary-foreground transition-colors mb-20"
            >
              {c.link.label} <span>↗</span>
            </a>
          )}

          <section className="border-t border-border pt-8 mb-24">
            <p className="text-[0.6rem] tracking-[0.2em] uppercase text-muted-foreground mb-4">Ficha</p>
            <dl className="grid md:grid-cols-3 gap-4 text-[0.85rem]">
              {c.credits.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="text-cream">{v}</dd>
                </div>
              ))}
            </dl>
          </section>

          <Link to={next.external || `/trabalhos/${next.slug}`} className="group block border-t border-border pt-8">
            <p className="text-[0.62rem] tracking-[0.2em] uppercase text-muted-foreground mb-3">Próximo trabalho</p>
            <p className="font-serif text-[clamp(1.8rem,4vw,3.2rem)] leading-[1.1] text-cream group-hover:text-primary transition-colors">
              {next.title} <span className="inline-block group-hover:translate-x-2 transition-transform">→</span>
            </p>
          </Link>
        </div>
      </main>
      <Footer />
      {open && <Lightbox src={open.src} alt={open.alt} onClose={() => setOpen(null)} />}
    </>
  );
};

export default Caso;
