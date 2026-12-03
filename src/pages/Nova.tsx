import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import CustomCursor from "@/components/CustomCursor";

/* Campanha especulativa para o Sebrae DF, feita para a vaga de redação da NOVA (Brasília).
   Guerrilha de baixo orçamento: a cultura material do concurso público, que já ocupa a rua
   de Brasília de graça, vira mídia para quem abre um negócio.
   As peças são diagramadas em HTML/CSS para o texto sair exato. */

const SEBRAE_BLUE = "#0a56a6";

/* ---------- Peça 1: o edital colado no poste ---------- */
const POSTER_SCRAPS = [
  { t: "TURMA INTENSIVA PCDF", c: "#e8c61c", r: -7, x: "-6%", y: "4%" },
  { t: "SEU NOME NO DODF", c: "#d93a2b", r: 5, x: "62%", y: "-2%" },
  { t: "APROVAÇÃO TJDFT", c: "#2a6fd6", r: -3, x: "70%", y: "70%" },
  { t: "CURSINHO 24H · MATRÍCULAS", c: "#f2f2f2", r: 8, x: "-10%", y: "74%" },
];

const Edital = () => (
  <div
    className="relative overflow-hidden aspect-[4/5] md:aspect-[5/6]"
    style={{
      background:
        "radial-gradient(circle at 30% 20%, #b9b4ab 0%, #9f9a90 45%, #8c877d 100%)",
    }}
  >
    {POSTER_SCRAPS.map((p) => (
      <div
        key={p.t}
        className="absolute w-[46%] p-3 font-grot font-black wdth-cond text-[0.78rem] leading-tight shadow-sm"
        style={{
          left: p.x,
          top: p.y,
          transform: `rotate(${p.r}deg)`,
          background: p.c,
          color: p.c === "#f2f2f2" ? "#111" : "#fff",
          clipPath: "polygon(0 4%, 96% 0, 100% 88%, 70% 100%, 3% 95%)",
        }}
      >
        {p.t}
        <div className="h-16" />
      </div>
    ))}
    <div className="absolute left-1/2 top-1/2 w-[74%] -translate-x-1/2 -translate-y-1/2 -rotate-[1.2deg] bg-[#fdfcf8] text-[#111] shadow-[0_6px_18px_rgba(0,0,0,.35)] px-5 py-6 md:px-7 md:py-8">
      <div className="flex items-start justify-between gap-3 border-b-2 border-[#111] pb-3 mb-3">
        <div>
          <p className="font-grot font-black wdth-cond text-[1.05rem] md:text-[1.35rem] leading-none">EDITAL Nº 001/2027</p>
          <p className="font-grot font-bold wdth-cond text-[0.62rem] md:text-[0.72rem] mt-1">
            CONCURSO PÚBLICO PARA DONO DO PRÓPRIO NEGÓCIO
          </p>
        </div>
        <img src="/img/nova/sebrae-white.png" alt="Sebrae" className="h-6 md:h-7 w-auto brightness-0" />
      </div>
      <ol className="font-mono text-[0.56rem] md:text-[0.64rem] leading-[1.5] space-y-1.5">
        <li><b>1. DO CARGO.</b> Dono. Acumula as funções de caixa, entregador, social media, contador e faxineiro.</li>
        <li><b>2. DAS VAGAS.</b> Ilimitadas. Só no DF, mais de 356 mil já tomaram posse.</li>
        <li><b>3. DA REMUNERAÇÃO.</b> Variável. Em alguns meses, nenhuma.</li>
        <li><b>4. DA JORNADA.</b> Não há. Férias, só no edital dos outros.</li>
        <li><b>5. DO ESTÁGIO PROBATÓRIO.</b> Dois anos. No DF, 4 em cada 10 não passam.</li>
        <li><b>6. DA PREPARAÇÃO.</b> Gratuita, no Sebrae DF.</li>
        <li><b>7. DA INSCRIÇÃO.</b> Aponte a câmera.</li>
      </ol>
      <div className="mt-4 flex items-end justify-between gap-3">
        <p className="font-grot font-black wdth-cond text-[0.8rem] md:text-[0.95rem] leading-none">
          SEBRAE DF.
          <br />
          CURSINHO DE DONO.
        </p>
        <div
          aria-hidden
          className="w-11 h-11 md:w-14 md:h-14 shrink-0"
          style={{
            background:
              "conic-gradient(#111 0 25%, #fff 0 50%, #111 0 75%, #fff 0) 0 0/25% 25%",
            outline: "3px solid #111",
          }}
        />
      </div>
    </div>
  </div>
);

/* ---------- Peça 2: a faixa de aprovado na fachada ---------- */
const Faixa = () => (
  <div className="relative overflow-hidden aspect-[4/3] bg-[#d9d2c3]">
    {/* parede e porta de enrolar */}
    <div className="absolute inset-x-0 top-0 h-[22%] bg-[#e9e2d2] flex items-center justify-center">
      <p className="font-pen text-[clamp(1.4rem,3.6vw,2.4rem)] text-[#7a2a1e] -rotate-1">Salão da Cida</p>
    </div>
    <div
      className="absolute left-[12%] right-[12%] top-[22%] bottom-0"
      style={{
        background:
          "repeating-linear-gradient(180deg,#a7a39b 0 7px,#8e8a82 7px 9px)",
      }}
    />
    {/* faixa */}
    <div
      className="absolute left-[4%] right-[4%] top-[30%] py-3 md:py-4 px-5 text-center shadow-[0_8px_16px_rgba(0,0,0,.25)]"
      style={{ background: "#ffd400" }}
    >
      {["left-2 top-2", "right-2 top-2", "left-2 bottom-2", "right-2 bottom-2"].map((pos) => (
        <span key={pos} className={`absolute ${pos} w-2.5 h-2.5 rounded-full bg-[#ece7d8] border border-black/30`} />
      ))}
      <p className="font-grot font-black wdth-cond text-[#d4161b] text-[clamp(1.3rem,4vw,2.7rem)] leading-[0.95] tracking-tight">
        PARABÉNS, DONA CIDA!
      </p>
      <p className="font-grot font-black wdth-cond text-[#0a3d91] text-[clamp(0.72rem,2.1vw,1.35rem)] leading-[1.05] mt-1">
        APROVADA NO ESTÁGIO PROBATÓRIO: 2 ANOS DE SALÃO ABERTO
      </p>
      <div className="mt-2 inline-flex items-center gap-2 px-2 py-1" style={{ background: SEBRAE_BLUE }}>
        <img src="/img/nova/sebrae-white.png" alt="Sebrae" className="h-3.5 md:h-4 w-auto" />
        <span className="font-grot font-bold wdth-cond text-white text-[0.55rem] md:text-[0.65rem]">CURSINHO DE DONO</span>
      </div>
    </div>
    <div className="absolute bottom-0 inset-x-0 h-[9%] bg-[#6f6a60]" />
  </div>
);

/* ---------- Peça 3: o selo de porta ---------- */
const Selo = () => (
  <div className="relative aspect-square bg-gradient-to-br from-[#cfd8d6] to-[#9fb0ad] overflow-hidden">
    <div className="absolute inset-0 opacity-30" style={{ background: "linear-gradient(115deg, transparent 40%, #fff 48%, transparent 56%)" }} />
    <div className="absolute right-[8%] top-[10%] w-[30%] bg-white p-2 shadow rotate-2">
      <p className="font-grot font-bold text-[0.5rem] text-center">PIX AQUI</p>
      <div className="aspect-square mt-1" style={{ background: "conic-gradient(#111 0 25%, #fff 0 50%, #111 0 75%, #fff 0) 0 0/20% 20%" }} />
    </div>
    <svg viewBox="0 0 200 200" className="absolute left-[10%] bottom-[10%] w-[58%] drop-shadow-md">
      <defs>
        <path id="selo-c" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" />
      </defs>
      <circle cx="100" cy="100" r="96" fill={SEBRAE_BLUE} />
      <circle cx="100" cy="100" r="58" fill="#fff" />
      <text fontFamily="Archivo" fontWeight="800" fontSize="15" letterSpacing="2.2" fill="#fff">
        <textPath href="#selo-c">APROVADO NO ESTÁGIO PROBATÓRIO · SEBRAE DF ·</textPath>
      </text>
      <text x="100" y="92" textAnchor="middle" fontFamily="Archivo" fontWeight="900" fontSize="34" fill={SEBRAE_BLUE}>
        2
      </text>
      <text x="100" y="112" textAnchor="middle" fontFamily="Archivo" fontWeight="800" fontSize="11" fill="#111">
        ANOS DE
      </text>
      <text x="100" y="126" textAnchor="middle" fontFamily="Archivo" fontWeight="800" fontSize="11" fill="#111">
        PORTA ABERTA
      </text>
    </svg>
  </div>
);

/* ---------- Peça 4: a questão estilo Cebraspe ---------- */
const Questao = () => (
  <div className="bg-[#fdfcf8] text-[#111] p-6 md:p-8 border border-black/10 h-full">
    <p className="font-mono text-[0.7rem] text-black/60 mb-4">(SEBRAE DF/2027 · DONO · NÍVEL: TODO DIA)</p>
    <p className="font-grot text-[1.02rem] leading-[1.55] mb-5">
      A cliente de sempre pediu para pagar na semana que vem. A dona anotou no caderninho, na mesma página da conta de
      luz da casa e do boleto do fornecedor.
    </p>
    <p className="font-grot font-bold text-[1.02rem] leading-[1.55] mb-5">
      Julgue o item: misturar o dinheiro da loja com o dinheiro de casa ajuda a fechar o mês.
    </p>
    <div className="flex gap-6 font-mono text-[0.85rem]">
      <span>( ) Certo</span>
      <span className="pen-circle">( ) Errado</span>
    </div>
    <p className="font-mono text-[0.68rem] text-black/60 mt-6 border-t border-black/10 pt-3">
      Gabarito comentado na apostila e no grupo de WhatsApp da sua feira.
    </p>
  </div>
);

/* ---------- Peça 5: o resultado no formato do Diário Oficial ---------- */
const Resultado = () => (
  <div className="bg-[#ece5d8] p-4 md:p-6 h-full flex items-center justify-center">
    <div className="w-full max-w-[330px] bg-[#dcf8c6] rounded-lg rounded-tr-none p-2 shadow-sm">
      <div className="bg-white p-4 text-[#111]">
        <p className="font-grot font-black wdth-cond text-[0.85rem] border-b-2 border-black pb-1">
          DIÁRIO OFICIAL DO PEQUENO · Nº 12
        </p>
        <p className="font-grot font-bold text-[0.68rem] mt-2">RESULTADO FINAL DO ESTÁGIO PROBATÓRIO</p>
        <p className="font-mono text-[0.6rem] leading-[1.55] mt-2">
          A Superintendência do Sebrae DF torna público que os negócios abaixo completaram dois anos de porta aberta:
        </p>
        <ul className="font-mono text-[0.6rem] leading-[1.6] mt-2 space-y-0.5">
          <li>Salão da Cida, Ceilândia Norte</li>
          <li>Pastel do Japa, Feira do Guará</li>
          <li>Ateliê Linha Fina, Samambaia Sul</li>
          <li>Oficina do Biro, Sobradinho II</li>
        </ul>
      </div>
      <p className="font-grot text-[0.78rem] px-1 pt-2 text-[#111]">gente, saiu meu nome!!!</p>
      <p className="font-mono text-[0.55rem] text-right text-black/50 px-1">Encaminhada · 07:42</p>
    </div>
  </div>
);

const PECAS = [
  {
    n: "01",
    nome: "O edital",
    onde: "Lambe-lambe A4 nos postes, colado ao lado dos cartazes de cursinho. Em PDF, para encaminhar no grupo.",
    peca: <Edital />,
  },
  {
    n: "02",
    nome: "A faixa de aprovado",
    onde: "Brasília pendura faixa quando alguém passa em concurso. O Sebrae DF paga a faixa de quem completou dois anos de negócio com a consultoria. Ela fica na fachada, e o cliente tira foto.",
    peca: <Faixa />,
  },
  {
    n: "03",
    nome: "O selo de porta",
    onde: "Adesivo no vidro, do lado da plaquinha do Pix. Com o tempo, vira um mapa de quem passou do estágio probatório.",
    peca: <Selo />,
  },
];

/* /nova?peca=edital renderiza só a peça, para gerar a capa do case. */
const Nova = () => {
  if (typeof window !== "undefined" && new URLSearchParams(window.location.search).get("peca") === "edital") {
    return (
      <div className="w-[800px] h-[600px] overflow-hidden flex items-center justify-center bg-[#8c877d]">
        <div className="w-[800px]">
          <Edital />
        </div>
      </div>
    );
  }
  return (
  <>
    <CustomCursor />
    <Navbar />
    <main className="pt-[64px]">
      {/* Abertura */}
      <header className="px-5 md:px-12 pt-12 md:pt-16 pb-16 max-w-[1440px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center gap-x-5 gap-y-3 mb-10"
        >
          <span className="font-pen text-[1.5rem] text-primary leading-none -rotate-2">feito para a</span>
          <img src="/img/nova/nova-smile.png" alt="NOVA" className="nova-logo h-8 w-auto" />
          <span className="font-mono text-[0.72rem] border border-primary text-primary px-2 py-1">
            projeto especulativo · não veiculado · sem briefing do cliente
          </span>
        </motion.div>
        <p className="font-mono text-[0.74rem] text-muted-foreground mb-5">Sebrae DF · guerrilha de baixo orçamento</p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="font-ed text-[clamp(3.2rem,8.6vw,8.6rem)] leading-[0.92] tracking-[-0.03em] max-w-[15ch]"
        >
          A prova mais difícil de Brasília <span className="italic pen-underline">não tem edital.</span>
        </motion.h1>
      </header>

      {/* Insight com dado */}
      <section className="px-5 md:px-12 max-w-[1440px] mx-auto pb-24">
        <FadeIn>
          <div className="grid lg:grid-cols-12 gap-10 border-t border-foreground pt-10">
            <p className="lg:col-span-3 font-mono text-[0.72rem] text-primary">o problema</p>
            <div className="lg:col-span-5 space-y-6">
              <p className="font-ed text-[clamp(1.6rem,2.6vw,2.3rem)] leading-[1.2]">
                Brasília é a capital do concurso. Quem estuda tem edital, cursinho, apostila, simulado, lista de
                aprovados e faixa na porta de casa.
              </p>
              <p className="text-[1.05rem] leading-[1.75] text-warm">
                Quem abre um negócio faz uma prova por dia e não ganha nada disso. O resultado aparece nos números: o DF
                tem a menor taxa de sobrevivência de MEI do país. Só 59,3% chegam aos dois anos, contra 65,3% na média
                nacional.
              </p>
              <p className="text-[1.05rem] leading-[1.75] text-warm">
                O dado bom também é daqui. Com consultoria do Sebrae, a sobrevivência dos pequenos negócios no DF sobe 27
                pontos percentuais, a terceira maior diferença do Brasil.
              </p>
            </div>
            <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-6 self-start">
              <div className="border-l-2 border-primary pl-5">
                <p className="font-ed text-[clamp(3.4rem,6vw,5.4rem)] leading-none">4 em 10</p>
                <p className="font-mono text-[0.72rem] text-muted-foreground mt-2">MEIs do DF fecham antes de dois anos</p>
              </div>
              <div className="border-l-2 border-foreground pl-5">
                <p className="font-ed text-[clamp(3.4rem,6vw,5.4rem)] leading-none">+27 p.p.</p>
                <p className="font-mono text-[0.72rem] text-muted-foreground mt-2">de sobrevivência com consultoria do Sebrae no DF</p>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* A ideia */}
      <section className="bg-foreground text-background">
        <div className="px-5 md:px-12 max-w-[1440px] mx-auto py-20 md:py-28 grid lg:grid-cols-12 gap-10">
          <p className="lg:col-span-3 font-mono text-[0.72rem] text-primary">a ideia</p>
          <div className="lg:col-span-8">
            <p className="font-ed text-[clamp(2.2rem,4.6vw,4.2rem)] leading-[1.04] tracking-[-0.015em]">
              O Sebrae DF vira o cursinho de quem escolheu ser dono. E a mídia é a cultura do concurso, que já ocupa poste,
              fachada e grupo de WhatsApp em Brasília sem cobrar nada.
            </p>
            <p className="font-ed italic text-[clamp(2.6rem,6vw,5.4rem)] leading-none mt-12">
              Sebrae DF. <span className="text-primary">Cursinho de dono.</span>
            </p>
          </div>
        </div>
      </section>

      {/* As peças principais */}
      <section className="px-5 md:px-12 max-w-[1440px] mx-auto py-24">
        <FadeIn>
          <header className="flex items-baseline justify-between border-b border-foreground pb-4 mb-14">
            <h2 className="font-ed text-[clamp(2.4rem,5vw,4.4rem)] leading-none">As peças</h2>
            <p className="font-mono text-[0.72rem] text-muted-foreground">simulações diagramadas, não fotos</p>
          </header>
        </FadeIn>
        <div className="space-y-24">
          {PECAS.map((p, i) => (
            <FadeIn key={p.n}>
              <article className="grid lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                <div className={`lg:col-span-7 paper-shadow ${i % 2 ? "lg:order-2 rotate-[0.8deg]" : "-rotate-[0.8deg]"}`}>{p.peca}</div>
                <div className={`lg:col-span-5 ${i % 2 ? "lg:order-1" : ""}`}>
                  <p className="font-pen text-[2.2rem] text-primary leading-none">{p.n}.</p>
                  <h3 className="font-ed text-[clamp(2.2rem,4vw,3.6rem)] leading-none mt-2">{p.nome}</h3>
                  <p className="text-[1.05rem] leading-[1.75] text-warm mt-5 max-w-[46ch]">{p.onde}</p>
                </div>
              </article>
            </FadeIn>
          ))}

          <FadeIn>
            <article className="grid lg:grid-cols-2 gap-8">
              <div>
                <div className="paper-shadow">
                  <Questao />
                </div>
                <p className="font-pen text-[2.2rem] text-primary leading-none mt-8">04.</p>
                <h3 className="font-ed text-[clamp(2rem,3.4vw,3rem)] leading-none mt-2">A apostila</h3>
                <p className="text-[1.02rem] leading-[1.75] text-warm mt-4 max-w-[46ch]">
                  O conteúdo de gestão do Sebrae no formato que o brasiliense conhece de cor: questão de certo ou errado,
                  estilo Cebraspe. Distribuída em feira, na Feira Central de Ceilândia e na Feira do Guará, e em pílula
                  no WhatsApp.
                </p>
              </div>
              <div>
                <div className="paper-shadow aspect-[4/3] lg:aspect-auto lg:h-[372px]">
                  <Resultado />
                </div>
                <p className="font-pen text-[2.2rem] text-primary leading-none mt-8">05.</p>
                <h3 className="font-ed text-[clamp(2rem,3.4vw,3rem)] leading-none mt-2">O resultado final</h3>
                <p className="text-[1.02rem] leading-[1.75] text-warm mt-4 max-w-[46ch]">
                  Todo mês, a lista de quem passou do estágio probatório sai no formato do Diário Oficial. O dono encaminha
                  o próprio nome para o grupo da família, e a mídia sai de graça.
                </p>
              </div>
            </article>
          </FadeIn>
        </div>
      </section>

      {/* Por que é barato e de onde veio */}
      <section className="px-5 md:px-12 max-w-[1440px] mx-auto pb-24">
        <FadeIn>
          <div className="grid lg:grid-cols-12 gap-10 border-t border-foreground pt-10">
            <p className="lg:col-span-3 font-mono text-[0.72rem] text-primary">por que custa pouco</p>
            <div className="lg:col-span-8 space-y-6 text-[1.05rem] leading-[1.75] text-warm max-w-[64ch]">
              <p>
                Papel A4, lona de faixa, adesivo e um PDF. A campanha mora em suportes que Brasília já paga sozinha: o
                poste do cursinho, a fachada da loja, o grupo de WhatsApp. O resto vem de quem passou, porque ninguém
                guarda faixa de aprovado só para si.
              </p>
              <p>
                A referência veio de marcas que usaram o próprio pequeno negócio como mídia. A Heineken alugou a
                porta de aço dos bares fechados na pandemia. A American Express deu ao lojista o selo do Small Business
                Saturday. Lisboa prega uma placa nas Lojas com História. Aqui, a placa é a faixa de aprovado, que todo
                brasiliense já sabe ler.
              </p>
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="px-5 md:px-12 max-w-[1440px] mx-auto pb-24">
        <div className="bg-bg2 p-6 md:p-10 grid lg:grid-cols-12 gap-6">
          <p className="lg:col-span-3 font-mono text-[0.72rem] text-primary">aviso e fontes</p>
          <div className="lg:col-span-9 font-mono text-[0.72rem] leading-[1.8] text-muted-foreground space-y-3">
            <p>
              Projeto especulativo, feito por mim para a vaga de redação da NOVA em Brasília. Não foi pedido, aprovado nem
              veiculado pelo Sebrae. Logos usados só para simular as peças. Nomes de negócios na lista são fictícios.
            </p>
            <p>
              Sobrevivência de MEI no DF e no Brasil:{" "}
              <a className="underline hover:text-primary" href="https://datasebrae.com.br/wp-content/uploads/2026/03/Apresentacao-Sobrevivencia-das-empresas-mercantis-brasileiras-2021-2025.pdf" target="_blank" rel="noopener noreferrer">
                Sebrae, Sobrevivência das empresas 2021-2025
              </a>
              . Efeito da consultoria no DF:{" "}
              <a className="underline hover:text-primary" href="https://agenciasebrae.com.br/cultura-empreendedora/consultoria-do-sebrae-reduz-em-quase-70-o-risco-de-fechamento-de-pequenos-negocios-no-brasil/" target="_blank" rel="noopener noreferrer">
                Agência Sebrae, set. 2026
              </a>
              . Número de negócios no DF:{" "}
              <a className="underline hover:text-primary" href="https://www.brasildefato.com.br/2026/11/13/mais-de-215-mil-negocios-no-df-sao-comandados-por-pessoas-negras-aponta-sebrae/" target="_blank" rel="noopener noreferrer">
                Sebrae via Brasil de Fato, nov. 2026
              </a>
              .
            </p>
          </div>
        </div>
        <Link to="/#trabalhos" className="inline-block mt-14 font-mono text-[0.76rem] hover:text-primary">
          ← voltar aos trabalhos
        </Link>
      </section>
    </main>
    <Footer />
  </>
  );
};

export default Nova;
