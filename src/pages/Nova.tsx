import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import CustomCursor from "@/components/CustomCursor";

/* Campanha especulativa para o Sebrae, feita para a vaga de redação da NOVA (Brasília).
   Não usa logo nem identidade do Sebrae: é ideia, não peça finalizada. */

const PLACAS = [
  {
    front: "FIADO SÓ AMANHÃ",
    reply: "Organizar o caixa pode ser hoje.",
    tema: "Curso gratuito de finanças para pequenos negócios",
  },
  {
    front: "VOLTO EM 5 MINUTOS",
    reply: "Se a loja não anda sem você, ela tem um problema de cinco minutos.",
    tema: "Gestão e delegação",
  },
  {
    front: "NÃO ACEITAMOS CHEQUE",
    reply: "Pix, cartão e loja online. A gente ensina a receber de todo jeito.",
    tema: "Vendas e meios de pagamento",
  },
  {
    front: "ACEITAMOS ENCOMENDAS",
    reply: "Quando a encomenda vira fila, é hora de crescer com planejamento.",
    tema: "Consultoria de crescimento",
  },
  {
    front: "PRECISA-SE DE AJUDANTE",
    reply: "Antes de contratar, faça as contas com quem entende de folha.",
    tema: "Primeiro funcionário",
  },
  {
    front: "SORRIA, VOCÊ ESTÁ SENDO FILMADO",
    reply: "Seu negócio também está sendo avaliado. Cuide da sua nota no Google.",
    tema: "Reputação e presença digital",
  },
];

const ROTEIRO: [string, string][] = [
  ["Close em um pincel atômico escrevendo em um pedaço de papelão.", "Som de rua. LOC: Todo dia, milhões de brasileiros escrevem a publicidade do próprio negócio."],
  ["Sequência rápida de plaquinhas coladas em padaria, oficina, salão e banca de feira.", "LOC: Com caneta, papelão e nenhuma verba."],
  ["Plaquinha FIADO SÓ AMANHÃ. Uma mão escreve embaixo, com a mesma letra: Organizar o caixa pode ser hoje.", "LOC: Toda plaquinha conta um problema."],
  ["VOLTO EM 5 MINUTOS e ACEITAMOS ENCOMENDAS ganham resposta do mesmo jeito.", "LOC: E pra cada uma, o Sebrae tem uma resposta. De graça."],
  ["A dona da padaria vira a plaquinha. No verso, um QR code. Lettering final.", "LOC: Sebrae. A gente lê o que o seu negócio escreve."],
];

const Divider = ({ n, children }: { n: string; children: React.ReactNode }) => (
  <div className="flex items-center gap-4 mb-10">
    <p className="text-[0.65rem] tracking-[0.22em] uppercase text-primary flex items-center gap-2.5">
      <span className="font-serif italic text-[1rem] normal-case tracking-normal text-primary/60">{n}</span>
      {children}
    </p>
    <div className="flex-1 h-px bg-border" />
  </div>
);

const Placa = ({ front, reply, tema, i }: { front: string; reply: string; tema: string; i: number }) => (
  <figure>
    <div
      className="aspect-[4/3] flex flex-col justify-between p-6 md:p-7 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.8)]"
      style={{
        background: "linear-gradient(160deg, #c9a37a 0%, #b8916a 55%, #a98260 100%)",
        transform: `rotate(${[-1.6, 1.2, -0.8, 1.8, -1.2, 0.9][i % 6]}deg)`,
        fontFamily: "'Permanent Marker', cursive",
      }}
    >
      <p className="text-[clamp(1.4rem,2.6vw,2rem)] leading-[1.05] text-[#1d1a17]">{front}</p>
      <p className="text-[clamp(0.95rem,1.5vw,1.15rem)] leading-[1.25] text-[#1f4fa3] border-t-2 border-dashed border-[#1d1a17]/30 pt-3">
        {reply}
      </p>
    </div>
    <figcaption className="text-[0.62rem] tracking-[0.16em] uppercase text-muted-foreground mt-4">{tema}</figcaption>
  </figure>
);

const Nova = () => (
  <>
    <CustomCursor />
    <Navbar />
    <main className="pt-[100px] min-h-screen">
      <header className="px-7 md:px-[60px] pt-14 pb-14 max-w-[1100px] mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-[0.68rem] tracking-[0.2em] uppercase text-primary mb-6 flex items-center gap-3"
        >
          <span className="w-6 h-px bg-primary inline-block" />
          Para a NOVA · Brasília
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="text-[clamp(4rem,12vw,9.5rem)] leading-[0.95] text-cream"
          style={{ fontFamily: "'Permanent Marker', cursive" }}
        >
          Volto já.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="font-serif italic text-[1.35rem] text-warm mt-8 max-w-[560px] leading-snug"
        >
          Uma campanha fantasma para o Sebrae, escrita para a vaga de redação da NOVA.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-10 border border-amber/40 bg-amber/5 px-5 py-4 max-w-[640px] text-[0.82rem] leading-[1.7] text-warm"
        >
          <span className="text-amber uppercase tracking-[0.14em] text-[0.62rem] block mb-1">Projeto especulativo</span>
          Não foi pedido, não foi veiculado e não tenho relação com o Sebrae nem com a NOVA. A conta do
          Sebrae é da casa desde outubro de 2026, e eu quis ser testado em um cliente de vocês.
        </motion.div>
      </header>

      <div className="px-7 md:px-[60px] pb-24 max-w-[1100px] mx-auto">
        <FadeIn>
          <section className="mb-24">
            <Divider n="01">O que eu vi</Divider>
            <div className="max-w-[660px] space-y-5">
              <p className="text-[1.15rem] leading-[1.75] text-cream">
                Antes de qualquer agência, o pequeno negócio brasileiro já faz a própria publicidade. Papelão,
                pincel atômico e durex no balcão.
              </p>
              <p className="text-[0.98rem] leading-[1.85] text-warm">
                Fiado só amanhã. Volto em 5 minutos. Aceitamos encomendas. Lidas de perto, essas plaquinhas são um
                retrato da gestão do país: cada uma é um problema resolvido no improviso, por quem não teve tempo de
                resolver de outro jeito.
              </p>
            </div>
          </section>
        </FadeIn>

        <FadeIn>
          <section className="mb-24">
            <Divider n="02">A ideia</Divider>
            <p className="font-serif text-[clamp(1.8rem,4vw,3rem)] leading-[1.15] text-cream max-w-[20ch] mb-8">
              O Sebrae responde as plaquinhas.
            </p>
            <p className="text-[0.98rem] leading-[1.85] text-warm max-w-[660px]">
              A campanha pega as frases mais conhecidas do comércio de bairro e escreve embaixo, com a mesma letra, a
              solução que o Sebrae já oferece de graça. O empreendedor se reconhece na frase antes de ler a marca.
            </p>
          </section>
        </FadeIn>

        <section className="mb-24">
          <FadeIn>
            <Divider n="03">As plaquinhas</Divider>
          </FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {PLACAS.map((p, i) => (
              <FadeIn key={p.front} delay={(i % 3) * 0.08}>
                <Placa {...p} i={i} />
              </FadeIn>
            ))}
          </div>
        </section>

        <FadeIn>
          <section className="mb-24">
            <Divider n="04">Filme 30″ · Letra de mão</Divider>
            <div className="border border-border">
              <div className="grid grid-cols-2 bg-bg2 text-[0.6rem] tracking-[0.2em] uppercase text-muted-foreground">
                <p className="p-4 border-r border-border">Imagem</p>
                <p className="p-4">Áudio</p>
              </div>
              {ROTEIRO.map(([img, aud], i) => (
                <div key={i} className="grid grid-cols-2 border-t border-border text-[0.88rem] leading-[1.65]">
                  <p className="p-4 md:p-5 border-r border-border text-warm">{img}</p>
                  <p className="p-4 md:p-5 font-serif text-[1.05rem] text-cream">{aud}</p>
                </div>
              ))}
            </div>
          </section>
        </FadeIn>

        <FadeIn>
          <section className="mb-24 grid md:grid-cols-2 gap-10">
            <div>
              <Divider n="05">Na rua</Divider>
              <p className="text-[0.95rem] leading-[1.85] text-warm">
                Kits de plaquinhas de papelão, com a frase clássica na frente e a resposta com QR code no verso,
                entregues por agentes do Sebrae no comércio de bairro. Em Brasília, a primeira rota passa pela Feira
                da Ceilândia e pela Avenida Comercial de Taguatinga. O comerciante pendura a plaquinha nova do lado
                da antiga.
              </p>
            </div>
            <div>
              <Divider n="06">No celular</Divider>
              <p className="text-[0.95rem] leading-[1.85] text-warm">
                O Dicionário da Plaquinha: carrossel que traduz cada frase de balcão em um tema de gestão. E um
                gerador em que o empreendedor escreve a plaquinha do próprio negócio e recebe a resposta do Sebrae,
                pronta para imprimir ou postar.
              </p>
            </div>
          </section>
        </FadeIn>

        <FadeIn>
          <section className="border-t border-border pt-16 pb-6 text-center">
            <p className="text-[0.62rem] tracking-[0.2em] uppercase text-muted-foreground mb-6">Assinatura</p>
            <p className="font-serif text-[clamp(2rem,5vw,3.8rem)] leading-[1.1] text-cream">
              Sebrae. A gente lê o que o
              <br />
              seu negócio escreve.
            </p>
          </section>
        </FadeIn>

        <div className="mt-20 flex flex-wrap gap-4 justify-center">
          <Link
            to="/#trabalhos"
            className="border border-primary text-primary px-7 py-3.5 text-[0.72rem] tracking-[0.15em] uppercase hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            Ver os outros trabalhos
          </Link>
          <Link
            to="/titulos"
            className="border border-border text-muted-foreground px-7 py-3.5 text-[0.72rem] tracking-[0.15em] uppercase hover:text-foreground hover:border-foreground transition-colors"
          >
            Ler os títulos
          </Link>
        </div>
      </div>
    </main>
    <Footer />
  </>
);

export default Nova;
