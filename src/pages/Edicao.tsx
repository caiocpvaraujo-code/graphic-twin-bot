import { Aba, Projeto, Filmes } from "@/home/aba/Kit";
import { EN_VIDEOS } from "@/data/pecas";
import { CONTATOS } from "@/home/Contato";

/* Página em inglês para cliente de fora: cortes verticais de entrevista longa. */
const CONCEITOS = [
  {
    src: "/thumbs/sweetfish-podcast-cost.jpg",
    alt: "One podcast microphone with two price tags hanging from it: $300 and $30K.",
    video: "How Much Does a Video Podcast Cost?",
    canal: "Sweet Fish Media",
    nota: "One microphone, two price tags. Two numbers are all the text it needs, so it still reads at phone size.",
  },
  {
    src: "/thumbs/stef747-long-haul.jpg",
    alt: "Airliner seen from above, stopped at the start of a long dotted route. Label: Lands here. Built for 14,000 km.",
    video: "The Long-Haul Aircraft that lands after 2 hours",
    canal: "stef747",
    nota: "The odd part of this story is the distance, so the picture is the distance: a plane built for 14,000 km, parked at the start of the line.",
  },
  {
    src: "/thumbs/stef747-qantas-nonstop.jpg",
    alt: "Three cabin windows showing sunrise, night and sunrise again. Label: Same flight.",
    video: "Will Qantas' Nonstop Gamble Actually Work?",
    canal: "stef747",
    nota: "Two sunrises from one seat. You feel how long the flight is before you read the title.",
  },
  {
    src: "/thumbs/tenhundred-white-pens.jpg",
    alt: "The word white painted three times on black, from faint and streaky to fully opaque.",
    video: "I bought Every White Paint Pen to find the BEST one!",
    canal: "Ten Hundred",
    nota: "The test is the design. Same word, three pens, and you can already see which one covers.",
  },
];

const THUMBS = [
  { src: "/thumbs/cal.jpg", alt: "Thumbnail: Cal Newport beside the words Do fewer things", nota: "Cal Newport · one idea, three words" },
  { src: "/thumbs/felix.jpg", alt: "Thumbnail: Ben Felix with a rising curve and the words Regret compounds", nota: "Ben Felix · the curve is the argument" },
  { src: "/thumbs/altman.jpg", alt: "Thumbnail: The best ideas look Terrible, stamped in red", nota: "Sam Altman · no face, just the claim" },
];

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
    corte: "Do fewer things",
    titulo: "The Art of Slow Productivity | Cal Newport | Art of Charm",
    canal: "Art of Charm",
    trecho: "33:04 to 33:50",
    href: "https://www.youtube.com/watch?v=znUrz5SipM0",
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

    <Projeto
      id="concepts"
      nome="Channel concepts"
      nota="one video, one idea, before anyone asked."
      meta="Unsolicited concepts · 1280×720"
      quando="Brasília, Dec 2026"
      tags={["Concept", "Illustration", "A/B option"]}
    >
      <ul className="grid md:grid-cols-2 gap-6 md:gap-8">
        {CONCEITOS.map((t) => (
          <li key={t.src}>
            <img src={t.src} alt={t.alt} loading="lazy" width={1280} height={720} className="w-full h-auto block" />
            <p className="mt-3 text-[1rem]">For "{t.video}", {t.canal}</p>
            <p className="mt-1 text-[0.95rem] italic" style={{ color: "var(--ash)" }}>{t.nota}</p>
          </li>
        ))}
      </ul>
      <p className="mt-6 max-w-[60ch] text-[0.95rem]" style={{ color: "var(--ash)" }}>
        Drawn from scratch as sketches. These channels are not clients and did not commission or endorse them. A final version would use the channel's own photos.
      </p>
    </Projeto>

    <Projeto
      id="thumbnails"
      nome="Thumbnails"
      nota="the title is the hook, the picture proves it."
      meta="Spec samples · 1280×720"
      quando="Brasília, Dec 2026"
      tags={["Concept", "Cutout", "Type", "Readable at 320px"]}
    >
      <ul className="grid md:grid-cols-2 gap-6 md:gap-8">
        {THUMBS.map((t, i) => (
          <li key={t.src} className={i === 0 ? "md:col-span-2" : ""}>
            <img src={t.src} alt={t.alt} loading="lazy" width={1280} height={720} className="w-full h-auto block" />
            <p className="mt-2 text-[0.95rem] italic" style={{ color: "var(--ash)" }}>{t.nota}</p>
          </li>
        ))}
      </ul>
    </Projeto>

    <section className="relative px-5 md:px-12 py-16 md:py-24 border-t" style={{ borderColor: "var(--line)" }}>
      <h2 className="font-tank uppercase leading-[0.9] text-[clamp(2.2rem,5vw,4rem)]">Sources</h2>
      <p className="mt-4 max-w-[60ch] text-[1.05rem] leading-[1.6]" style={{ color: "var(--ash)" }}>
        These are spec edits, made to show how I work. Each source video is published under a Creative Commons Attribution
        license (CC BY). I changed them by trimming, reframing to 9:16 and adding captions and an opening line; the thumbnails use single frames from the same videos. None of the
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
