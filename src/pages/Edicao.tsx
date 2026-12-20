import { Aba, Projeto, Filmes } from "@/home/aba/Kit";
import { EN_VIDEOS } from "@/data/pecas";
import { CONTATOS } from "@/home/Contato";

/* Página em inglês para cliente de fora: cortes verticais de entrevista longa. */
const FONTES = [
  {
    corte: "Smart founders",
    titulo: "Jason Freedman: Why VCs Overrate Smart Founders",
    canal: "How I Invest Podcast",
    trecho: "4:14 to 4:55",
    href: "https://www.youtube.com/watch?v=KvA9QByIuf8",
  },
  {
    corte: "Terrible ideas",
    titulo: "Lecture 1, How to Start a Startup (Sam Altman, Dustin Moskovitz)",
    canal: "YC Root Access",
    trecho: "8:18 to 8:52",
    href: "https://www.youtube.com/watch?v=CBYhVcO4WgI",
  },
  {
    corte: "Regret",
    titulo: "The Power of Simplicity in Investing with Ben Felix",
    canal: "Bogleheads",
    trecho: "23:59 to 24:32",
    href: "https://www.youtube.com/watch?v=rywxlgFq-Ac",
  },
];

const Edicao = () => (
  <Aba
    title="Editing"
    sub={<p>I take a long interview, find the 40 seconds worth sharing and cut them for vertical, with captions that read without sound.</p>}
    fotos={EN_VIDEOS.map((v) => v.poster)}
  >
    <Projeto
      nome="Short-form"
      nota="three long talks, three vertical cuts."
      meta="Spec samples · Reels, Shorts, TikTok"
      quando="Brasília, Dec 2026"
      tags={["Clip selection", "Vertical reframe", "Captions", "Hook"]}
    >
      <Filmes filmes={EN_VIDEOS} />
    </Projeto>

    <section className="relative px-5 md:px-12 py-16 md:py-24 border-t" style={{ borderColor: "var(--line)" }}>
      <h2 className="font-tank uppercase leading-[0.9] text-[clamp(2.2rem,5vw,4rem)]">Sources</h2>
      <p className="mt-4 max-w-[60ch] text-[1.05rem] leading-[1.6]" style={{ color: "var(--ash)" }}>
        These are spec edits, made to show how I work. Each source video is published under a Creative Commons Attribution
        license (CC BY). I changed them by trimming, reframing to 9:16 and adding captions and an opening line. None of the
        speakers or channels endorse this portfolio.
      </p>
      <ul className="mt-10 grid gap-6 max-w-[860px]">
        {FONTES.map((f) => (
          <li key={f.href} className="grid md:grid-cols-[200px_1fr] gap-1 md:gap-6 border-t pt-5" style={{ borderColor: "var(--line)" }}>
            <p className="font-tank uppercase text-[1.4rem] leading-none">{f.corte}</p>
            <p className="text-[1rem] leading-[1.6]">
              <a href={f.href} target="_blank" rel="noopener noreferrer" data-cursor="abrir" className="underline underline-offset-4">
                {f.titulo}
              </a>
              <span style={{ color: "var(--ash)" }}>
                {" "}· {f.canal} · {f.trecho} · CC BY
              </span>
            </p>
          </li>
        ))}
      </ul>
    </section>

    <section className="relative px-5 md:px-12 py-16 md:py-24 border-t" style={{ borderColor: "var(--line)" }}>
      <h2 className="font-tank uppercase leading-[0.9] text-[clamp(2.2rem,5vw,4rem)]">Send me your footage</h2>
      <p className="mt-4 max-w-[52ch] text-[1.05rem] leading-[1.6]" style={{ color: "var(--ash)" }}>
        I'm based in Brasília (UTC−3), which overlaps most of the US workday. Write in English, I'll answer in English.
      </p>
      <ul className="mt-8 flex flex-wrap gap-x-10 gap-y-4 text-[1.1rem]">
        {CONTATOS.filter((c) => c.label !== "WhatsApp").map((c) => (
          <li key={c.label}>
            <span className="block text-[0.85rem] italic" style={{ color: "var(--pen)" }}>{c.label === "E-mail" ? "email" : c.label.toLowerCase()}</span>
            <a href={c.href} target="_blank" rel="noopener noreferrer" data-cursor="abrir" className="underline underline-offset-4">{c.value}</a>
          </li>
        ))}
      </ul>
    </section>
  </Aba>
);

export default Edicao;
