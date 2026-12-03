import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import CustomCursor from "@/components/CustomCursor";
import { CASES, getCase } from "@/data/cases";

const Divider = ({ children }: { children: React.ReactNode }) => (
  <div className="flex items-baseline gap-4 mb-10 border-b border-foreground pb-3">
    <p className="font-mono text-[0.72rem] text-primary">{children}</p>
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

  if (slug === "sebrae") return <Navigate to="/nova" replace />;
  if (!c) return <Navigate to="/" replace />;
  if (c.external) return <Navigate to={c.external} replace />;

  const idx = CASES.findIndex((x) => x.slug === c.slug);
  const next = CASES[(idx + 1) % CASES.length];

  return (
    <>
      <CustomCursor />
      <Navbar />
      <main className="pt-[64px] min-h-screen">
        <header className="px-5 md:px-12 pt-12 md:pt-16 pb-14 max-w-[1440px] mx-auto">
          <Link
            to="/#trabalhos"
            className="inline-flex items-center gap-2 font-mono text-[0.72rem] text-muted-foreground hover:text-primary transition-colors mb-10 group"
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span> todos os trabalhos
          </Link>
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-end">
            <div className="lg:col-span-7">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="font-mono text-[0.74rem] text-muted-foreground mb-6"
              >
                <span className="text-foreground">{String(idx + 1).padStart(2, "0")}</span> · {c.client}
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="font-ed text-[clamp(3rem,7.6vw,7.4rem)] leading-[0.94] tracking-[-0.025em]"
              >
                {c.title}
              </motion.h1>
              <dl className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-5 border-t border-foreground pt-5 font-mono text-[0.74rem]">
                <div>
                  <dt className="text-muted-foreground mb-1">formato</dt>
                  <dd>{c.kind}</dd>
                </div>
                {c.year && (
                  <div>
                    <dt className="text-muted-foreground mb-1">ano</dt>
                    <dd>{c.year}</dd>
                  </div>
                )}
                <div className="col-span-2 md:col-span-1">
                  <dt className="text-muted-foreground mb-1">status</dt>
                  <dd className="text-primary">{c.label}</dd>
                </div>
              </dl>
            </div>
            <motion.figure
              initial={{ opacity: 0, rotate: 0 }}
              animate={{ opacity: 1, rotate: 1.6 }}
              transition={{ duration: 0.9, delay: 0.15 }}
              className="lg:col-span-5 relative"
            >
              <button
                onClick={() => setOpen(c.cover)}
                aria-label={`Ampliar: ${c.cover.alt}`}
                className="tape block w-full bg-[#fbf8f1] p-3 paper-shadow"
              >
                <img src={c.cover.src} alt={c.cover.alt} className="block w-full h-auto max-h-[620px] object-contain" />
              </button>
              <figcaption className="absolute -bottom-8 right-3 font-pen text-[1.45rem] leading-none text-primary -rotate-2">
                {c.note}
              </figcaption>
            </motion.figure>
          </div>
        </header>

        <div className="px-5 md:px-12 pb-24 max-w-[1440px] mx-auto">
          <FadeIn>
            <div className="grid lg:grid-cols-12 gap-10 mb-24 mt-6">
              <p className="lg:col-span-3 font-mono text-[0.72rem] text-primary pt-2">o contexto</p>
              <div className="lg:col-span-8 space-y-6">
                {c.lead.map((p, i) => (
                  <p
                    key={i}
                    className={
                      i === 0
                        ? "font-ed text-[clamp(1.6rem,2.6vw,2.3rem)] leading-[1.22] tracking-[-0.005em]"
                        : "text-[1.05rem] leading-[1.75] text-warm max-w-[62ch]"
                    }
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </FadeIn>

          {c.lines && (
            <FadeIn>
              <section className="mb-24">
                <Divider>{(c.linesTitle || "O texto").toLowerCase()}</Divider>
                <ol className="space-y-8 md:space-y-10">
                  {c.lines.map((l, i) => (
                    <li key={i} className="grid grid-cols-[2.6rem_1fr] md:grid-cols-[5rem_1fr] items-baseline">
                      <span className="font-pen text-[1.6rem] text-primary leading-none">{i + 1}.</span>
                      <span className="font-ed text-[clamp(1.7rem,3.6vw,3.1rem)] leading-[1.1] tracking-[-0.01em] max-w-[26ch]">
                        {l}
                      </span>
                    </li>
                  ))}
                </ol>
              </section>
            </FadeIn>
          )}

          {c.script && (
            <FadeIn>
              <section className="mb-24">
                <Divider>{c.script.title.toLowerCase()}</Divider>
                <div className="relative max-w-[820px] mx-auto bg-[#fbf8f1] paper-shadow px-7 py-10 md:px-16 md:py-16 -rotate-[0.4deg]">
                  <span className="absolute top-6 right-6 font-mono text-[0.68rem] border border-primary text-primary px-2 py-1 rotate-3">
                    não produzido
                  </span>
                  <p className="font-mono text-[0.72rem] text-muted-foreground mb-8">LOC. OFF · VOZ DO CANDIDATO</p>
                  <div className="space-y-4 font-mono text-[0.92rem] md:text-[0.98rem] leading-[1.75]">
                    {c.script.lines.map((l, i) => (
                      <p key={i}>{l}</p>
                    ))}
                  </div>
                  <p className="font-mono text-[0.72rem] text-muted-foreground mt-10">ASSINATURA COM NOME E NÚMERO DO CANDIDATO.</p>
                </div>
              </section>
            </FadeIn>
          )}

          {c.images && c.images.length > 1 && (
            <FadeIn>
              <section className="mb-24">
                <Divider>as peças</Divider>
                <div className="columns-1 md:columns-2 gap-6 [&>*]:mb-6">
                  {c.images.map((img) => (
                    <button
                      key={img.src}
                      onClick={() => setOpen(img)}
                      className="block w-full bg-[#fbf8f1] p-2 paper-shadow break-inside-avoid hover:-translate-y-0.5 transition-transform"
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
              <section className="mb-24">
                <Divider>da mesma conta, foram ao ar</Divider>
                <div className="grid md:grid-cols-2 gap-10">
                  {c.videos.map((v) => (
                    <div key={v.src}>
                      <video src={v.src} poster={v.poster} controls preload="none" playsInline className="w-full max-h-[600px] bg-black" />
                      <h3 className="font-ed text-[2rem] mt-5 leading-none">{v.title}</h3>
                      <p className="text-[0.95rem] leading-[1.7] text-warm mt-3">{v.note}</p>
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
              className="inline-flex items-center gap-3 font-mono text-[0.76rem] bg-foreground text-background px-7 py-4 hover:bg-primary transition-colors mb-24"
            >
              {c.link.label} <span>↗</span>
            </a>
          )}

          <section className="border-t border-foreground pt-6 mb-24 grid lg:grid-cols-12 gap-6">
            <p className="lg:col-span-3 font-mono text-[0.72rem] text-primary">ficha</p>
            <dl className="lg:col-span-9 grid md:grid-cols-3 gap-6 font-mono text-[0.76rem]">
              {c.credits.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-muted-foreground mb-1">{k.toLowerCase()}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </section>

          <Link to={next.external || `/trabalhos/${next.slug}`} className="group grid md:grid-cols-[1fr_260px] gap-8 items-end border-t border-foreground pt-8">
            <div>
              <p className="font-mono text-[0.72rem] text-muted-foreground mb-4">próximo trabalho →</p>
              <p className="font-ed text-[clamp(2.2rem,5vw,4.4rem)] leading-[0.98] tracking-[-0.02em] group-hover:text-primary transition-colors">
                {next.title}
              </p>
            </div>
            <img src={next.cover.src} alt="" className="hidden md:block w-full h-auto max-h-[220px] object-contain bg-[#fbf8f1] p-1.5 paper-shadow rotate-2 group-hover:rotate-0 transition-transform" />
          </Link>
        </div>
      </main>
      <Footer />
      {open && <Lightbox src={open.src} alt={open.alt} onClose={() => setOpen(null)} />}
    </>
  );
};

export default Caso;
