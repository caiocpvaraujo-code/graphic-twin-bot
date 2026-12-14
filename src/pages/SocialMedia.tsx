import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import PageLayout from "@/components/PageLayout";
import FadeIn from "@/components/FadeIn";
import { VideoModal } from "@/components/PieceModals";
import {
  Lightbox,
  Thumb,
  GDF_FEED,
  GDF_STORY,
  BELAVIA_IMGS,
  BELAVIA_STORIES,
  VIVO_PUB,
  TAREA_REDES,
} from "./Design";
import { DAYSE_VIDEOS, VideoCard } from "./Video";

/* Social media: a mesma pessoa planeja a pauta, escreve, faz a arte e corta o vídeo.
   As peças são as mesmas de /design e /video, contadas pelo lado de quem cuida do perfil. */

const Tags = ({ items }: { items: string[] }) => (
  <div className="flex flex-wrap gap-2">
    {items.map((tag) => (
      <span
        key={tag}
        className="bg-primary/10 border border-primary/20 text-amber text-[0.62rem] tracking-[0.1em] uppercase px-2.5 py-1 rounded-sm"
      >
        {tag}
      </span>
    ))}
  </div>
);

const CaseHead = ({ num, name, role, when }: { num: string; name: string; role: string; when: string }) => (
  <div className="flex flex-col md:flex-row justify-between md:items-end border-b border-border pb-7 mb-10">
    <div>
      <span className="font-serif italic text-primary text-[0.95rem]">{num}</span>
      <h2 className="font-display text-[clamp(2.6rem,7vw,7rem)] leading-[0.88] text-foreground">{name}</h2>
      <p className="text-[0.8rem] text-muted-foreground tracking-[0.06em] mt-1.5">{role}</p>
    </div>
    <p className="font-serif italic text-[1.05rem] text-warm mt-4 md:mt-0">{when}</p>
  </div>
);

const Label = ({ children }: { children: React.ReactNode }) => (
  <p className="text-[0.65rem] tracking-[0.18em] uppercase text-muted-foreground mb-4">{children}</p>
);

const Text = ({ children }: { children: React.ReactNode }) => (
  <p className="text-[0.9rem] leading-[1.9] text-warm max-w-[720px] mb-10">{children}</p>
);

const ROTINA = [
  { label: "Pauta", value: "Calendário e o assunto de cada post" },
  { label: "Texto", value: "Legenda, carrossel, roteiro de Reels" },
  { label: "Arte", value: "Feed e stories dentro da identidade da marca" },
  { label: "Vídeo", value: "Corte, legenda na tela, trilha e capa" },
];

const SocialMedia = () => {
  const [lightbox, setLightbox] = useState<{ images: string[]; index: number } | null>(null);
  const [video, setVideo] = useState<string | null>(null);
  const open = (images: string[], index: number) => setLightbox({ images, index });
  const activeVideo = DAYSE_VIDEOS.find((v) => v.key === video);

  return (
    <PageLayout
      eyebrow="07 · Social Media"
      title="Social Media"
      subtitle="Cuido do perfil da marca da pauta ao post publicado."
    >
      <FadeIn>
        <p className="text-[0.95rem] leading-[1.9] text-warm max-w-[760px] mb-12">
          Escrevo a legenda, faço a arte e edito o vídeo. Por isso o post sai inteiro da
          mesma mão, e a marca não muda de voz entre o texto e a imagem. Abaixo estão os
          perfis que eu toquei, com as peças que publiquei em cada um.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0.5 mb-24">
          {ROTINA.map((item) => (
            <div key={item.label} className="bg-bg3 p-6">
              <p className="text-[0.62rem] tracking-[0.18em] uppercase text-primary mb-2">{item.label}</p>
              <p className="text-[0.85rem] text-warm leading-relaxed">{item.value}</p>
            </div>
          ))}
        </div>
      </FadeIn>

      {/* 01 · Belavia */}
      <FadeIn>
        <CaseHead
          num="01"
          name="Belavia"
          role="Construtora de pavimentação · Freela pela Quatro Comunicação"
          when="2026, em andamento"
        />
        <Text>
          Faço o feed e os stories da Belavia. A série Engenharia Explica pega assunto de obra,
          como drenagem, inclinação da via e as camadas debaixo do asfalto, e explica para quem
          só vê a rua pronta. O sistema visual também é meu, então cada post novo já nasce
          dentro da marca.
        </Text>
        <Label>Feed · clique para ampliar</Label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-10">
          {BELAVIA_IMGS.map((img, i) => (
            <Thumb key={img} src={img} alt={`Belavia, post ${i + 1}`} className="aspect-[4/5]" onClick={() => open(BELAVIA_IMGS, i)} />
          ))}
        </div>
        <Label>Stories · série Engenharia Explica</Label>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-6">
          {BELAVIA_STORIES.map((img, i) => (
            <Thumb key={img} src={img} alt={`Belavia, story ${i + 1}`} className="aspect-[9/16]" onClick={() => open(BELAVIA_STORIES, i)} />
          ))}
        </div>
        <div className="mb-24">
          <Tags items={["Feed", "Stories", "Série de conteúdo", "Construção civil"]} />
        </div>
      </FadeIn>

      {/* 02 · Campanha 40222 */}
      <FadeIn>
        <CaseHead
          num="02"
          name="Campanha 40222"
          role="Dayse Amarilio, eleita deputada distrital · Vídeo e redação"
          when="ago a out 2026"
        />
        <Text>
          Em 53 dias foram mais de 70 peças: corte de discurso, meme, ranking, motion e
          entrevista reeditada para o celular. Seis delas estão aqui. Clique para assistir e
          ler o que eu fiz em cada uma.
        </Text>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-24">
          {DAYSE_VIDEOS.map((v, i) => (
            <VideoCard
              key={v.key}
              num={String(i + 1).padStart(2, "0")}
              kind={v.kind}
              title={v.title}
              subtitle={v.subtitle}
              tags={v.tags}
              poster={v.poster}
              onClick={() => setVideo(v.key)}
            />
          ))}
        </div>
      </FadeIn>

      {/* 03 · VGDF */}
      <FadeIn>
        <CaseHead
          num="03"
          name="VGDF"
          role="Vice-Governadoria do Distrito Federal · Assessoria de Comunicação"
          when="abr a jun 2026"
        />
        <Text>
          Fiz as peças das redes da Vice-Governadoria: feed informativo e stories sobre
          mobilidade, meio ambiente, inclusão social e agenda do governo. Perfil de governo
          tem que explicar serviço público em um quadrado, e o cidadão precisa entender sem
          abrir a legenda.
        </Text>
        <Label>Feed · clique para ampliar</Label>
        <div className="grid grid-cols-3 md:grid-cols-5 gap-1.5 mb-10">
          {GDF_FEED.map((img, i) => (
            <Thumb key={i} src={img} alt={`Feed VGDF ${i + 1}`} className="aspect-square" onClick={() => open(GDF_FEED, i)} />
          ))}
        </div>
        <Label>Stories</Label>
        <div className="grid grid-cols-3 md:grid-cols-5 gap-1.5 mb-6">
          {GDF_STORY.map((img, i) => (
            <Thumb key={i} src={img} alt={`Story VGDF ${i + 1}`} className="aspect-[9/16]" onClick={() => open(GDF_STORY, i)} />
          ))}
        </div>
        <div className="mb-24">
          <Tags items={["Comunicação pública", "Feed", "Stories", "Governo"]} />
        </div>
      </FadeIn>

      {/* 04 · Tarea */}
      <FadeIn>
        <CaseHead num="04" name="Tarea" role="Tarea Management · Estágio em marketing" when="2023 a 2024" />
        <Text>
          A Tarea não tinha perfil institucional, e eu montei a presença dela do zero. O feed
          fala com dois públicos ao mesmo tempo: quem já trabalha lá e quem ainda pode vir a
          trabalhar. Fotografia de gente de verdade e um card de texto que se repete viraram a
          assinatura do perfil.
        </Text>
        <Label>Feed · clique para ampliar</Label>
        <div className="columns-2 md:columns-4 gap-3 mb-6 [&>*]:mb-3">
          {TAREA_REDES.map((img, i) => (
            <Thumb key={img} src={img} alt={`Tarea, post ${i + 1}`} className="break-inside-avoid" onClick={() => open(TAREA_REDES, i)} />
          ))}
        </div>
        <div className="mb-24">
          <Tags items={["Perfil do zero", "Employer branding", "Feed"]} />
        </div>
      </FadeIn>

      {/* 05 · Vivo */}
      <FadeIn>
        <CaseHead num="05" name="Vivo" role="Telefônica Brasil · Estágio em marketing e comunicação" when="2024 a 2026" />
        <Text>
          Na Vivo eu fazia post e story para o Centro-Oeste dentro da régua nacional da marca,
          incluindo a campanha Coração do Brasil com a Ana Castela. A peça regional tinha que
          parecer Vivo e falar com quem mora aqui.
        </Text>
        <div className="columns-2 md:columns-4 gap-3 mb-6 [&>*]:mb-3">
          {VIVO_PUB.map((img, i) => (
            <Thumb key={img} src={img} alt={`Vivo, peça ${i + 1}`} className="break-inside-avoid" onClick={() => open(VIVO_PUB, i)} />
          ))}
        </div>
        <Tags items={["Marca nacional", "Regional", "Post", "Story"]} />
      </FadeIn>

      <AnimatePresence>
        {lightbox && (
          <Lightbox images={lightbox.images} startIndex={lightbox.index} onClose={() => setLightbox(null)} />
        )}
      </AnimatePresence>
      {activeVideo && <VideoModal piece={activeVideo} onClose={() => setVideo(null)} />}
    </PageLayout>
  );
};

export default SocialMedia;
