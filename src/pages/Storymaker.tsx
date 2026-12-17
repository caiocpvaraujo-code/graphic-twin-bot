import { motion } from "framer-motion";
import { Aba, Projeto, Telas, Saida, Filmes, useVisor } from "@/home/aba/Kit";
import { DPP_VIDEOS } from "@/data/pecas";

import pizzamar1 from "@/assets/work-pizzamar-1.jpg";
import pizzamar2 from "@/assets/work-pizzamar-2.jpg";
import pizzamar3 from "@/assets/work-pizzamar-3.jpg";
import guardiao1 from "@/assets/work-guardiao-1.jpg";
import guardiao3 from "@/assets/work-guardiao-3.jpg";
import guardiao4 from "@/assets/work-guardiao-4.jpg";
import colabFrame1 from "@/assets/colab-frame-1.jpg";
import colabFrame2 from "@/assets/colab-frame-2.jpg";
import colabFrame3 from "@/assets/colab-frame-3.jpg";

const GUARDIOES = [guardiao3, guardiao4, guardiao1];
const COLLAB = [colabFrame1, colabFrame2, colabFrame3];
const PIZZA = [pizzamar1, pizzamar2, pizzamar3];

const KIT = [
  { k: "câmera", v: "iPhone 16 Pro Max", pose: "agachado" },
  { k: "edição", v: "CapCut Pro e Lightroom", pose: "detalhe" },
  { k: "formato", v: "Reels, Stories e cobertura ao vivo", pose: "rasteiro" },
];

const Storymaker = () => {
  const { abrir, visor } = useVisor();
  return (
    <Aba
      title="Storymaker"
      sub={<p>O evento ainda está acontecendo e o conteúdo já está no ar.</p>}
      fotos={[DPP_VIDEOS[0].poster, guardiao3, colabFrame1, DPP_VIDEOS[2].poster, pizzamar1]}
    >
      <section className="px-5 md:px-12 pb-20 md:pb-28">
        <ul className="grid md:grid-cols-3 gap-10 md:gap-6">
          {KIT.map((x, i) => (
            <motion.li
              key={x.k}
              className="flex items-end gap-4"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
            >
              <motion.img
                src={`/img/boneco/${x.pose}.webp`}
                alt=""
                className="h-[120px] md:h-[150px] w-auto shrink-0"
                whileHover={{ rotate: -8, scale: 1.08 }}
                data-cursor="gravando"
              />
              <div className="pb-2">
                <p className="italic text-[1rem]" style={{ color: "var(--pen)" }}>{x.k}</p>
                <p className="font-tank uppercase text-[1.6rem] md:text-[1.9rem] leading-[0.95]">{x.v}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </section>

      <Projeto
        nome="Método DPP"
        nota="quem vai cuidar do seu processo passou o dia aprendendo a fazer isso direito."
        meta="Assessoria de imigração para Portugal · treinamento da equipe de vendas"
        quando="Brasília, dez 2026"
        tags={["Storymaker", "Roteiro de cobertura", "Depoimentos", "Motion"]}
        boneco={{ pose: "tracking", fala: "travelling" }}
        historia={[
          "O Método DPP assessora quem quer morar em Portugal. Fui chamado para cobrir o treinamento da equipe de vendas, e a história do dia era simples: quem vai cuidar do processo do cliente passou o dia aprendendo a fazer isso direito.",
          "Antes de chegar, montei o mapa da sala com cinco pontos de câmera, o roteiro de cada story e as perguntas dos depoimentos, com uma lista do que não podia aparecer: meta, comissão, preço e qualquer promessa de visto.",
          "Gravei no celular e editei com o texto no padrão do perfil: título curto em caixa alta e a frase dita em caixa branca.",
        ]}
      >
        <Filmes filmes={DPP_VIDEOS} />
      </Projeto>

      <Projeto
        nome="Guardiões"
        nota="enquanto uma pauta era gravada, a anterior já estava no Stories."
        meta="Cobertura completa · evento institucional"
        quando="Brasília, 2026"
        tags={["Storymaker", "Cobertura ao vivo", "Reels", "CapCut Pro"]}
        boneco={{ pose: "agachado", fala: "ao vivo" }}
        historia={[
          "Cobri o Guardiões inteiro no iPhone 16 Pro Max, com captação, edição e publicação acontecendo ao mesmo tempo.",
          "Cuidei do planejamento de pauta, do roteiro visual e da coordenação audiovisual do começo ao fim.",
        ]}
      >
        <Telas imgs={GUARDIOES} alt="Guardiões, frame" onOpen={abrir} />
        <Saida href="https://drive.google.com/drive/folders/1uStMQZyCvWgzIyEHVU7xNNylQVBT6lil?usp=sharing">ver os vídeos no Drive</Saida>
      </Projeto>

      <Projeto
        nome="COLLAB"
        nota="o maior evento de publicidade da história da UnB, coberto do bolso."
        meta="Universidade de Brasília · coordenação audiovisual"
        tags={["Storymaker", "Mobile creator", "Roteiro", "Manual de estilo"]}
        boneco={{ pose: "plongee", fala: "de cima" }}
        historia={[
          "Coordenei toda a cobertura audiovisual do COLLAB: planejamento de pauta, roteiros de cobertura, manual de estilo visual e templates.",
          "Captação com iPhone, edição e publicação em tempo real, com cada conteúdo pensado para Stories e Reels.",
        ]}
      >
        <Telas imgs={COLLAB} alt="COLLAB UnB, frame" onOpen={abrir} />
        <Saida href="https://drive.google.com/drive/folders/1bc-GEwHI9X4IqiUyUwm68H9GC94StQ6j?usp=sharing">ver os vídeos no Drive</Saida>
      </Projeto>

      <Projeto
        nome="Pizza Mar"
        nota="ou você espera a janela abrir do jeito certo, ou o prato esfria."
        meta="Restaurante · foto e vídeo no celular"
        quando="Brasília"
        tags={["Storymaker", "Fotografia de comida", "Reels", "Lightroom"]}
        boneco={{ pose: "detalhe", fala: "close-up" }}
        historia={[
          "Conteúdo mobile para restaurante em Brasília, foto e vídeo no iPhone 16 Pro Max, para feed e stories.",
          "Comida é o assunto mais ingrato de fotografar com luz de ambiente.",
        ]}
      >
        <Telas imgs={PIZZA} alt="Pizza Mar, conteúdo" onOpen={abrir} />
        <Saida href="https://drive.google.com/drive/folders/1yGXuVojwBo9W1gOx4tu9A_IzLLsR0YSc?usp=sharing">ver os vídeos no Drive</Saida>
      </Projeto>
      {visor}
    </Aba>
  );
};

export default Storymaker;
