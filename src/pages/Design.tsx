import { motion } from "framer-motion";
import { Aba, Projeto, Grupo, Faixa, Mosaico, Telas, useVisor } from "@/home/aba/Kit";
import {
  GDF_LOGO, GDF_FEED, GDF_STORY, ABPC_IMGS, BELAVIA_IMGS, BELAVIA_STORIES,
  VIVO_PUB, VIVO_ENDO, TAREA_REDES, TAREA_KIT, COLINHA_IMGS, PORTFOLIO_IMGS,
} from "@/data/pecas";

const Design = () => {
  const { abrir, visor } = useVisor();
  return (
    <Aba
      title="Arte / design"
      sub={<p>Recebo uma logo. Devolvo um sistema.</p>}
      fotos={[BELAVIA_IMGS[0], VIVO_PUB[0], TAREA_REDES[0], GDF_FEED[2], ABPC_IMGS[0]]}
    >
      <Projeto
        nome="Bela Via"
        nota="chegou só uma logo. o resto saiu do asfalto."
        meta="Construtora de pavimentação · freela pela Quatro Comunicação"
        quando="Brasília, 2026"
        tags={["Direção de arte", "Identidade visual", "Social media", "Construção civil"]}
        historia={[
          "A Bela Via faz recapeamento de asfalto e viadutos em Brasília. Quando o projeto chegou até mim, existia uma logo. Só isso. Sem paleta, tipografia, grid, tratamento de imagem ou regra de aplicação.",
          "O preto é asfalto, a cor do produto que a empresa entrega. O amarelo veio da sinalização viária, a cor que existe para ser vista antes de todas as outras, e entra sempre em um único ponto por peça. Fotografia em preto e branco, com o amarelo só onde a informação pede: um grifo, uma linha, o diagrama técnico sobre a foto aérea.",
          "O trabalho segue com o feed e os stories da série Engenharia Explica: drenagem, inclinação da via, as camadas debaixo do asfalto. Assunto técnico explicado para quem só vê a rua pronta.",
        ]}
      >
        <Faixa imgs={BELAVIA_IMGS} alt="Bela Via, peça" onOpen={abrir} />
        <Grupo>stories da série Engenharia Explica</Grupo>
        <Telas imgs={BELAVIA_STORIES} alt="Bela Via, story" onOpen={abrir} />
      </Projeto>

      <Projeto
        nome="Vivo"
        nota="a régua já existe. o trabalho é caber nela e ainda parecer daqui."
        meta="Telefônica Brasil · estágio em marketing e comunicação"
        quando="Brasília, 2024 a 2026"
        tags={["Direção de arte", "Publicidade", "Endomarketing", "Branding"]}
        historia={[
          "Dentro da maior telecom do país a régua já existe: roxo, tipografia, tom. O trabalho é fazer a peça regional caber nela e ainda parecer feita para quem vai ver.",
          "Na publicidade, post, story e material de loja para o Centro-Oeste, incluindo a campanha \"Coração do Brasil\" com a Ana Castela. No endomarketing a régua afrouxa e dá para brincar: logos para times regionais, mascote, uniforme e campanha interna.",
        ]}
      >
        <Mosaico imgs={VIVO_PUB} alt="Vivo, publicidade" onOpen={abrir} />
        <Grupo>endomarketing e marcas internas</Grupo>
        <Faixa imgs={VIVO_ENDO} alt="Vivo, endomarketing" altura="h-[260px] md:h-[340px]" onOpen={abrir} />
      </Projeto>

      <Projeto
        nome="VGDF"
        nota="comunicação pública com cara de quem quer ser lida."
        meta="Vice-Governadoria do Distrito Federal · diretor de arte e designer"
        quando="Brasília, abr a jun 2026"
        tags={["Direção de arte", "Identidade visual", "Comunicação de governo"]}
        historia={[
          "Fiz as peças institucionais das redes da Vice-Governadoria do DF: feed informativo, stories e material de comunicação pública sobre mobilidade, meio ambiente, inclusão social e ações do governo.",
          "A identidade saiu da nova marca do GDF, adaptada para a paleta azul e roxo da VGDF.",
        ]}
      >
        <div className="grid lg:grid-cols-[220px_1fr] gap-6 lg:gap-10 items-start">
          <motion.button
            type="button"
            onClick={() => abrir([GDF_LOGO], 0)}
            data-cursor="ampliar"
            whileHover={{ rotate: -3, scale: 1.04 }}
            className="w-[160px] lg:w-full bg-[var(--bone)] p-4"
          >
            <img src={GDF_LOGO} alt="Logo da VGDF" className="w-full h-auto" />
          </motion.button>
          <Mosaico imgs={GDF_FEED} alt="Feed VGDF" cols="columns-3 md:columns-4 lg:columns-5" onOpen={abrir} />
        </div>
        <Grupo>stories</Grupo>
        <Telas imgs={GDF_STORY} alt="Story VGDF" onOpen={abrir} />
      </Projeto>

      <Projeto
        nome="Tarea"
        nota="um perfil que fala com quem já trabalha lá e com quem ainda vai."
        meta="Tarea Management · estágio em marketing"
        quando="Brasília, 2023 a 2024"
        tags={["Direção de arte", "Social media", "Employer branding"]}
        historia={[
          "A Tarea não tinha perfil institucional. Montei a presença do zero, com laranja e azul-marinho tirados da marca, fotografia de gente de verdade e um card de texto que se repete como assinatura visual.",
          "Junto veio o kit do colaborador: assinatura de e-mail, capa e fundo de tela.",
        ]}
      >
        <Mosaico imgs={TAREA_REDES.filter((x) => !TAREA_KIT.includes(x))} alt="Tarea, peça" onOpen={abrir} />
        <Grupo>kit do colaborador</Grupo>
        <Faixa imgs={TAREA_KIT} alt="Tarea, kit" altura="h-[200px] md:h-[300px]" onOpen={abrir} />
      </Projeto>

      <Projeto
        nome="APBC Evolução"
        nota="tinha que aguentar ficar do lado da Bayer."
        meta="Associação de Pesquisa Brasil Central · evento, 1ª edição"
        quando="2026"
        tags={["Identidade visual", "Logo", "Evento", "Agronegócio"]}
        historia={[
          "Assinei a identidade da 1ª edição do APBC Evolução: logo, paleta em verde e dourado e aplicações. O mote era Pesquisa que Conecta, Evolução que Transforma o Agro.",
          "A peça ia dividir espaço com Bayer, Nutrimax e Agripon, então precisava se sustentar ao lado delas.",
        ]}
      >
        <Faixa imgs={ABPC_IMGS} alt="APBC Evolução" altura="h-[240px] md:h-[380px]" onOpen={abrir} />
      </Projeto>

      <Projeto
        nome="Web"
        nota="design e código, do rabisco ao ar."
        meta="Landing pages · design e código"
        quando="2026"
        tags={["Web design", "UX mobile", "React", "Motion"]}
      >
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <p className="font-tank uppercase text-[2rem] leading-none mb-2">Colinha 40222</p>
            <p className="text-[1rem] leading-[1.6] mb-5 max-w-[46ch]" style={{ color: "rgba(243,239,230,0.8)" }}>
              Gerador de colinha eleitoral para a campanha da Dayse Amarilio. O eleitor monta os seis votos na ordem da urna, com os dados públicos do TSE.
            </p>
            <Faixa imgs={COLINHA_IMGS} alt="Colinha 40222, tela" altura="h-[300px] md:h-[380px]" onOpen={abrir} />
            <a href="/colinha" target="_blank" rel="noopener noreferrer" data-cursor="abrir" className="inline-flex items-center gap-2 mt-4 px-5 py-3 font-medium" style={{ background: "var(--pen)", color: "var(--ink)" }}>
              ver funcionando
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden><path d="M7 17 L17 7 M9 7 H17 V15" /></svg>
            </a>
          </div>
          <div>
            <p className="font-tank uppercase text-[2rem] leading-none mb-2">Este portfólio</p>
            <p className="text-[1rem] leading-[1.6] mb-5 max-w-[46ch]" style={{ color: "rgba(243,239,230,0.8)" }}>
              Desenhado e construído do zero, sem template: React, TypeScript, Tailwind e framer-motion, publicado na Vercel.
            </p>
            <Faixa imgs={PORTFOLIO_IMGS} alt="Portfólio, tela" altura="h-[220px] md:h-[280px]" onOpen={abrir} />
          </div>
        </div>
      </Projeto>
      {visor}
    </Aba>
  );
};

export default Design;
